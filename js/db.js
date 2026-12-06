/**
 * Kod Zirvesi – Kalıcı Çok Oyunculu Veritabanı Katmanı
 *
 * KESİNLİKLE localStorage kullanılmaz!
 * 1) Firebase Realtime Database – Tam SDK modu (apiKey + databaseURL doluysa)
 * 2) Firebase Realtime Database – Tek-URL Canlı Akış modu (sadece databaseURL doluysa)
 * 3) Yerel test / okul ağı sunucu modu (server.py + kalıcı SQLite)
 */

import * as fbCfg from "./firebase-config.js";

const FIREBASE_CONFIG = fbCfg.FIREBASE_CONFIG || fbCfg.firebaseConfig || fbCfg.default || {};
const ROOT_PATH = "kodZirvesi/players";

function getCleanDatabaseUrl() {
  const url = String(FIREBASE_CONFIG.databaseURL || "").trim().replace(/\/+$/, "");
  if (!url || url.includes("BURAYA_")) return "";
  return url;
}

function hasFullFirebaseConfig() {
  const url = getCleanDatabaseUrl();
  const apiKey = String(FIREBASE_CONFIG.apiKey || "").trim();
  return Boolean(url && apiKey && !apiKey.includes("BURAYA_"));
}

function hasDatabaseUrlOnly() {
  return Boolean(getCleanDatabaseUrl());
}

class CloudDatabase {
  constructor() {
    this.mode = "initializing"; // 'firebase' | 'firebase-rest' | 'sqlite-server' | 'unconfigured'
    this.firebaseDb = null;
    this.fbApi = null;
    this.restBaseUrl = "";
    this.listeners = new Set();
    this.playersCache = {};
    this.eventSource = null;
    this.pollTimer = null;
  }

  async init() {
    // 1) Tam Firebase SDK yapılandırması varsa
    if (hasFullFirebaseConfig()) {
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
        console.error("Firebase SDK bağlantı hatası, REST moduna geçiliyor:", err);
      }
    }

    // 2) Sadece Firebase Realtime Database URL verilmişse (veya SDK fallback)
    if (hasDatabaseUrlOnly()) {
      try {
        this.restBaseUrl = getCleanDatabaseUrl();
        const res = await fetch(`${this.restBaseUrl}/${ROOT_PATH}.json`, { cache: "no-store" });
        if (res.ok) {
          const data = await res.json();
          this.playersCache = data && typeof data === "object" ? data : {};
          this.mode = "firebase-rest";
          this._emit();
          this._startFirebaseRestStream();
          return { mode: this.mode, ok: true };
        }
      } catch (err) {
        console.error("Firebase REST bağlantı hatası:", err);
      }
    }

    // 3) Yerel kalıcı SQLite sunucusu (server.py) aktif mi kontrol et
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

    // 4) Hiçbir kalıcı veritabanı bağlı değil (localStorage'a KESİNLİKLE düşme!)
    this.mode = "unconfigured";
    return { mode: this.mode, ok: false };
  }

  getModeInfo() {
    if (this.mode === "firebase" || this.mode === "firebase-rest") {
      return {
        mode: this.mode,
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
    const list = Object.values(this.playersCache).filter((p) => p && p.id);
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

  async _fetchFirebaseRestPlayers() {
    try {
      const res = await fetch(`${this.restBaseUrl}/${ROOT_PATH}.json`, { cache: "no-store" });
      if (!res.ok) return;
      const data = await res.json();
      this.playersCache = data && typeof data === "object" ? data : {};
      this._emit();
    } catch (e) {
      console.error("Firebase REST senkronizasyon hatası:", e);
    }
  }

  _startFirebaseRestStream() {
    if (typeof EventSource !== "undefined") {
      try {
        this.eventSource = new EventSource(`${this.restBaseUrl}/${ROOT_PATH}.json`);
        const applyChange = (evt) => {
          try {
            const payload = JSON.parse(evt.data);
            if (!payload) return;
            const { path, data } = payload;
            if (path === "/") {
              this.playersCache = data && typeof data === "object" ? data : {};
            } else {
              const parts = path.split("/").filter(Boolean);
              if (parts.length === 1) {
                if (data === null) delete this.playersCache[parts[0]];
                else this.playersCache[parts[0]] = data;
              } else {
                this._fetchFirebaseRestPlayers();
                return;
              }
            }
            this._emit();
          } catch {
            this._fetchFirebaseRestPlayers();
          }
        };
        this.eventSource.addEventListener("put", applyChange);
        this.eventSource.addEventListener("patch", () => this._fetchFirebaseRestPlayers());
        this.eventSource.onerror = () => {
          if (!this.pollTimer) {
            this.pollTimer = setInterval(() => this._fetchFirebaseRestPlayers(), 3000);
          }
        };
      } catch {
        this.pollTimer = setInterval(() => this._fetchFirebaseRestPlayers(), 2500);
      }
    } else {
      this.pollTimer = setInterval(() => this._fetchFirebaseRestPlayers(), 2500);
    }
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

  subscribePlayers(callback) {
    this.listeners.add(callback);
    callback(Object.values(this.playersCache).filter((p) => p && p.id));
    return () => this.listeners.delete(callback);
  }

  getAllPlayersSync() {
    return Object.values(this.playersCache).filter((p) => p && p.id);
  }

  async getPlayer(playerId) {
    if (this.playersCache[playerId]) {
      return this.playersCache[playerId];
    }
    if (this.mode === "firebase") {
      const snap = await this.fbApi.get(this.fbApi.ref(this.firebaseDb, `${ROOT_PATH}/${playerId}`));
      return snap.exists() ? snap.val() : null;
    }
    if (this.mode === "firebase-rest") {
      await this._fetchFirebaseRestPlayers();
      return this.playersCache[playerId] || null;
    }
    if (this.mode === "sqlite-server") {
      await this._fetchServerPlayers();
      return this.playersCache[playerId] || null;
    }
    return null;
  }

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

    if (this.mode === "firebase-rest") {
      const res = await fetch(
        `${this.restBaseUrl}/${ROOT_PATH}/${encodeURIComponent(clean.id)}.json`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(clean)
        }
      );
      if (!res.ok) {
        throw new Error("Firebase bulut kaydı başarısız oldu");
      }
      this.playersCache[clean.id] = clean;
      this._emit();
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

    throw new Error("Kalıcı veritabanı bağlı değil. Lütfen Firebase ayarlarını yapın.");
  }

  async resetData(branchFilter = "ALL") {
    if (this.mode === "firebase") {
      if (branchFilter === "ALL") {
        await this.fbApi.remove(this.fbApi.ref(this.firebaseDb, ROOT_PATH));
      } else {
        const updates = {};
        for (const [id, p] of Object.entries(this.playersCache)) {
          if (p && p.branch === branchFilter) {
            updates[`${ROOT_PATH}/${id}`] = null;
          }
        }
        if (Object.keys(updates).length > 0) {
          await this.fbApi.update(this.fbApi.ref(this.firebaseDb), updates);
        }
      }
      return true;
    }

    if (this.mode === "firebase-rest") {
      if (branchFilter === "ALL") {
        const res = await fetch(`${this.restBaseUrl}/${ROOT_PATH}.json`, { method: "DELETE" });
        if (!res.ok) throw new Error("Sıfırlama başarısız");
        this.playersCache = {};
        this._emit();
      } else {
        const patch = {};
        for (const [id, p] of Object.entries(this.playersCache)) {
          if (p && p.branch === branchFilter) {
            patch[id] = null;
          }
        }
        if (Object.keys(patch).length > 0) {
          const res = await fetch(`${this.restBaseUrl}/${ROOT_PATH}.json`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(patch)
          });
          if (!res.ok) throw new Error("Şube sıfırlama başarısız");
          for (const id of Object.keys(patch)) {
            delete this.playersCache[id];
          }
          this._emit();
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
