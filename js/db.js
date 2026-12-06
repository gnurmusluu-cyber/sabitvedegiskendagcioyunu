/**
 * Kod Zirvesi – Kalıcı Çok Oyunculu Veritabanı Katmanı
 *
 * KESİNLİKLE localStorage kullanılmaz!
 * 1) Öncelikli mod: Firebase Realtime Database (okul/ev tüm ağlarda canlı bulut senkronizasyonu)
 * 2) Yerel test/LAN sunucu modu: server.py üzerindeki kalıcı SQLite veritabanı + SSE canlı yayın
 */

import * as fbCfg from "./firebase-config.js";

const FIREBASE_CONFIG = fbCfg.FIREBASE_CONFIG || fbCfg.firebaseConfig || fbCfg.default || {};

function isFirebaseConfigured() {
  if (typeof fbCfg.isFirebaseConfigured === "function") {
    return fbCfg.isFirebaseConfigured();
  }
  return Boolean(
    FIREBASE_CONFIG.databaseURL &&
    !String(FIREBASE_CONFIG.databaseURL).includes("BURAYA_") &&
    FIREBASE_CONFIG.apiKey &&
    !String(FIREBASE_CONFIG.apiKey).includes("BURAYA_")
  );
}

const ROOT_PATH = "kodZirvesi/players";

class CloudDatabase {
  constructor() {
    this.mode = "initializing"; // 'firebase' | 'sqlite-server' | 'unconfigured'
    this.firebaseDb = null;
    this.fbApi = null;
    this.listeners = new Set();
    this.playersCache = {};
    this.eventSource = null;
    this.pollTimer = null;
  }

  async init() {
    // 1) Firebase Realtime Database yapılandırılmışsa doğrudan buluta bağlan
    if (isFirebaseConfigured()) {
      try {
        const [appMod, dbMod] = await Promise.all([
          import("https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js"),
          import("https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js")
        ]);
        const app = appMod.initializeApp(FIREBASE_CONFIG);
        this.firebaseDb = dbMod.getDatabase(app);
        this.fbApi = dbMod;
        this.mode = "firebase";
        this._startFirebaseListener();
        return { mode: this.mode, ok: true };
      } catch (err) {
        console.error("Firebase bağlantı hatası:", err);
      }
    }

    // 2) Yerel kalıcı SQLite sunucusu (server.py) aktif mi kontrol et
    try {
      const res = await fetch("/api/health", { cache: "no-store" });
      if (res.ok) {
        const info = await res.json();
        if (info && info.ok) {
          this.mode = "sqlite-server";
          await this._fetchServerPlayers();
          this._startServerStream();
          return { mode: this.mode, ok: true };
        }
      }
    } catch {
      // server.py çalışmıyor
    }

    // 3) Hiçbir kalıcı veritabanı bağlı değil (localStorage'a KESİNLİKLE düşme!)
    this.mode = "unconfigured";
    return { mode: this.mode, ok: false };
  }

  getModeInfo() {
    if (this.mode === "firebase") {
      return {
        mode: "firebase",
        label: "Firebase Bulut DB (Canlı)",
        badgeClass: "db-badge-cloud",
        ok: true
      };
    }
    if (this.mode === "sqlite-server") {
      return {
        mode: "sqlite-server",
        label: "Kalıcı Sunucu DB (SQLite Canlı)",
        badgeClass: "db-badge-server",
        ok: true
      };
    }
    return {
      mode: "unconfigured",
      label: "Veritabanı Yapılandırılmadı",
      badgeClass: "db-badge-warn",
      ok: false
    };
  }

  _emit() {
    const list = Object.values(this.playersCache);
    for (const cb of this.listeners) {
      try {
        cb(list);
      } catch (e) {
        console.error("Listener hatası:", e);
      }
    }
  }

  _startFirebaseListener() {
    const playersRef = this.fbApi.ref(this.firebaseDb, ROOT_PATH);
    this.fbApi.onValue(playersRef, (snapshot) => {
      const val = snapshot.val() || {};
      this.playersCache = val;
      this._emit();
    });
  }

  async _fetchServerPlayers() {
    try {
      const res = await fetch("/api/players", { cache: "no-store" });
      if (!res.ok) return;
      const data = await res.json();
      const map = {};
      for (const p of data.players || []) {
        map[p.id] = p;
      }
      this.playersCache = map;
      this._emit();
    } catch (e) {
      console.error("Sunucu verisi okunamadı:", e);
    }
  }

  _startServerStream() {
    if (typeof EventSource !== "undefined") {
      try {
        this.eventSource = new EventSource("/api/stream");
        this.eventSource.onmessage = (evt) => {
          try {
            const payload = JSON.parse(evt.data);
            if (payload && Array.isArray(payload.players)) {
              const map = {};
              for (const p of payload.players) {
                map[p.id] = p;
              }
              this.playersCache = map;
              this._emit();
            }
          } catch {
            // yoksay
          }
        };
        this.eventSource.onerror = () => {
          // Bağlantı koptuğunda yedek olarak kısa aralıklı senkronizasyon
          if (!this.pollTimer) {
            this.pollTimer = setInterval(() => this._fetchServerPlayers(), 2500);
          }
        };
      } catch {
        this.pollTimer = setInterval(() => this._fetchServerPlayers(), 2000);
      }
    } else {
      this.pollTimer = setInterval(() => this._fetchServerPlayers(), 2000);
    }
  }

  /**
   * Tüm oyuncuların canlı güncellemelerine abone olur.
   */
  subscribePlayers(callback) {
    this.listeners.add(callback);
    callback(Object.values(this.playersCache));
    return () => this.listeners.delete(callback);
  }

  getAllPlayersSync() {
    return Object.values(this.playersCache);
  }

  async getPlayer(playerId) {
    if (this.playersCache[playerId]) {
      return this.playersCache[playerId];
    }
    if (this.mode === "firebase") {
      const snap = await this.fbApi.get(this.fbApi.ref(this.firebaseDb, `${ROOT_PATH}/${playerId}`));
      return snap.exists() ? snap.val() : null;
    }
    if (this.mode === "sqlite-server") {
      await this._fetchServerPlayers();
      return this.playersCache[playerId] || null;
    }
    return null;
  }

  /**
   * Öğrenci kaydını veya anlık tırmanış durumunu kalıcı veritabanına yazar.
   */
  async upsertPlayer(playerData) {
    if (!playerData || !playerData.id) {
      throw new Error("Geçersiz oyuncu verisi");
    }
    const clean = {
      ...playerData,
      updatedAt: Date.now()
    };

    if (this.mode === "firebase") {
      const playerRef = this.fbApi.ref(this.firebaseDb, `${ROOT_PATH}/${clean.id}`);
      await this.fbApi.set(playerRef, clean);
      this.playersCache[clean.id] = clean;
      return clean;
    }

    if (this.mode === "sqlite-server") {
      const res = await fetch(`/api/players/${encodeURIComponent(clean.id)}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(clean)
      });
      if (!res.ok) {
        throw new Error("Veritabanına kayıt başarısız oldu");
      }
      this.playersCache[clean.id] = clean;
      this._emit();
      return clean;
    }

    throw new Error("Kalıcı veritabanı bağlı değil. Lütfen Firebase ayarlarını yapın veya server.py başlatın.");
  }

  /**
   * Sadece Öğretmen Kontrol Paneli tarafından çağrılır:
   * Belirli bir şubenin veya tüm veritabanının temizlenmesi.
   */
  async resetData(branchFilter = "ALL") {
    if (this.mode === "firebase") {
      if (branchFilter === "ALL") {
        await this.fbApi.remove(this.fbApi.ref(this.firebaseDb, ROOT_PATH));
      } else {
        const updates = {};
        for (const [id, p] of Object.entries(this.playersCache)) {
          if (p.branch === branchFilter) {
            updates[`${ROOT_PATH}/${id}`] = null;
          }
        }
        if (Object.keys(updates).length > 0) {
          await this.fbApi.update(this.fbApi.ref(this.firebaseDb), updates);
        }
      }
      return true;
    }

    if (this.mode === "sqlite-server") {
      const url =
        branchFilter === "ALL"
          ? "/api/players"
          : `/api/players?branch=${encodeURIComponent(branchFilter)}`;
      const res = await fetch(url, { method: "DELETE" });
      if (!res.ok) throw new Error("Sıfırlama başarısız");
      await this._fetchServerPlayers();
      return true;
    }

    throw new Error("Veritabanı bağlı değil");
  }
}

export const db = new CloudDatabase();
