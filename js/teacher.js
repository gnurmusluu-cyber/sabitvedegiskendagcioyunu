/**
 * Kod Zirvesi – Öğretmen Kontrol Paneli (PIN: 1234)
 * Canlı Akıllı Tahta Projeksiyon İzleme, CSV/Excel Dışa Aktarım ve Güvenli Sıfırlama.
 */

import { db } from "./db.js";
import { renderTeacherMountainSVG } from "./mountain-scene.js";
import {
  BADGE_DEFS,
  enrichPlayersWithBadges,
  escapeHtml,
  formatDuration,
  getAvailableBranches,
  renderBadgeChips,
  sortLeaderboard
} from "./leaderboard.js";
import { renderClimberSVG } from "./avatar.js";
import { sound } from "./sound.js";

const TEACHER_PIN = "1234";

export function createTeacherController({
  pinModalEl,
  panelViewEl,
  onClosePanel
}) {
  let authenticated = false;
  let activeBranch = "ALL";
  let latestPlayers = [];

  const pinInput = pinModalEl.querySelector("#teacher-pin-input");
  const pinError = pinModalEl.querySelector("#teacher-pin-error");
  const pinForm = pinModalEl.querySelector("#teacher-pin-form");
  const pinCloseBtn = pinModalEl.querySelector("#teacher-pin-close");

  function openPinPrompt() {
    if (authenticated) {
      showPanel();
      return;
    }
    pinError.textContent = "";
    pinInput.value = "";
    pinModalEl.classList.remove("hidden");
    setTimeout(() => pinInput.focus(), 60);
  }

  function closePinPrompt() {
    pinModalEl.classList.add("hidden");
  }

  pinCloseBtn.addEventListener("click", () => {
    sound.click();
    closePinPrompt();
  });

  pinModalEl.addEventListener("click", (e) => {
    if (e.target === pinModalEl) closePinPrompt();
  });

  pinForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const entered = (pinInput.value || "").trim();
    if (entered === TEACHER_PIN) {
      sound.climbSuccess(2);
      authenticated = true;
      closePinPrompt();
      showPanel();
    } else {
      sound.rockCrack();
      pinError.textContent = "Hatalı PIN! (Varsayılan Öğretmen PIN: 1234)";
      pinInput.select();
    }
  });

  function showPanel() {
    panelViewEl.classList.remove("hidden");
    render();
  }

  function hidePanel() {
    if (document.fullscreenElement === panelViewEl) {
      document.exitFullscreen().catch(() => {});
    }
    panelViewEl.classList.add("hidden");
    if (onClosePanel) onClosePanel();
  }

  function setPlayers(players) {
    latestPlayers = players || [];
    if (!panelViewEl.classList.contains("hidden")) {
      render();
    }
  }

  function exportToCSV(filteredPlayers) {
    const sorted = sortLeaderboard(filteredPlayers);
    const headers = [
      "Sira",
      "Ad / Takma Ad",
      "Sube / Oda",
      "Durum",
      "Istasyon (15)",
      "Irtifa (m)",
      "Irtifa Puani",
      "Dogru",
      "Yanlis",
      "Kalan Halat",
      "Maks Kombo",
      "Sure (sn)",
      "Rozetler",
      "Son Guncelleme"
    ];

    const csvEscape = (val) => {
      const s = String(val ?? "");
      return `"${s.replace(/"/g, '""')}"`;
    };

    const rows = sorted.map((p, i) => {
      const statusLabel =
        p.status === "summit" ? "Zirve" : p.status === "camp" ? "Kamp" : "Tirmaniyor";
      const badgeNames = (p.effectiveBadges || [])
        .map((id) => BADGE_DEFS[id]?.name || id)
        .join(" | ");
      const dateStr = p.updatedAt
        ? new Date(p.updatedAt).toLocaleString("tr-TR")
        : "";
      return [
        i + 1,
        p.name || "",
        p.branch || "",
        statusLabel,
        `${p.station || 0}/15`,
        p.altitude || 0,
        p.score || 0,
        p.correctCount || 0,
        p.wrongCount || 0,
        p.ropesLeft ?? 0,
        p.maxCombo || 0,
        Math.round((p.elapsedMs || 0) / 1000),
        badgeNames || "-",
        dateStr
      ]
        .map(csvEscape)
        .join(",");
    });

    // UTF-8 BOM ekleyerek Excel'de Türkçe karakterlerin kusursuz açılmasını sağla
    const csvContent = "\uFEFF" + [headers.map(csvEscape).join(","), ...rows].join("\r\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    const stamp = new Date().toISOString().slice(0, 10);
    const branchTag = activeBranch === "ALL" ? "tum_siniflar" : activeBranch.replace(/[^a-zA-Z0-9_-]/g, "");
    a.href = url;
    a.download = `kod_zirvesi_${branchTag}_${stamp}.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function render() {
    const enriched = enrichPlayersWithBadges(latestPlayers);
    const branches = getAvailableBranches(enriched);
    const filtered =
      activeBranch === "ALL"
        ? enriched
        : enriched.filter((p) => p.branch === activeBranch);
    const sorted = sortLeaderboard(filtered);

    const totalCount = filtered.length;
    const climbingCount = filtered.filter((p) => p.status === "climbing").length;
    const summitCount = filtered.filter((p) => p.status === "summit").length;
    const avgAltitude =
      totalCount > 0
        ? Math.round(filtered.reduce((acc, p) => acc + (p.altitude || 0), 0) / totalCount)
        : 0;

    const dbInfo = db.getModeInfo();

    panelViewEl.innerHTML = `
      <div class="teacher-shell">
        <header class="teacher-header">
          <div class="teacher-title-group">
            <h2>🎓 Öğretmen Kontrol Paneli — Canlı Projeksiyon</h2>
            <span class="db-badge ${dbInfo.badgeClass}">${escapeHtml(dbInfo.label)}</span>
          </div>
          <div class="teacher-actions">
            <button type="button" class="btn btn-secondary" id="teacher-fullscreen-btn">📺 Tam Ekran Projeksiyon</button>
            <button type="button" class="btn btn-success" id="teacher-export-btn">📊 CSV / Excel İndir</button>
            <button type="button" class="btn btn-danger" id="teacher-reset-btn">🗑️ ${activeBranch === "ALL" ? "Tümünü Sıfırla" : `${escapeHtml(activeBranch)} Sıfırla`}</button>
            <button type="button" class="btn btn-ghost" id="teacher-close-btn">✕ Kapat</button>
          </div>
        </header>

        <div class="teacher-filters">
          <button type="button" class="filter-chip ${activeBranch === "ALL" ? "active" : ""}" data-branch="ALL">🌐 Tüm Şubeler (${enriched.length})</button>
          ${branches
            .map((b) => {
              const cnt = enriched.filter((p) => p.branch === b).length;
              return `<button type="button" class="filter-chip ${activeBranch === b ? "active" : ""}" data-branch="${escapeHtml(b)}">${escapeHtml(b)} (${cnt})</button>`;
            })
            .join("")}
        </div>

        <div class="teacher-stats-grid">
          <div class="stat-card">
            <span class="stat-label">Toplam Katılımcı</span>
            <strong class="stat-value">${totalCount}</strong>
          </div>
          <div class="stat-card stat-climb">
            <span class="stat-label">Şu An Tırmanan</span>
            <strong class="stat-value">${climbingCount}</strong>
          </div>
          <div class="stat-card stat-summit">
            <span class="stat-label">Zirveye Ulaşan</span>
            <strong class="stat-value">🚩 ${summitCount}</strong>
          </div>
          <div class="stat-card stat-alt">
            <span class="stat-label">Ortalama İrtifa</span>
            <strong class="stat-value">${avgAltitude}m</strong>
          </div>
        </div>

        <section class="teacher-projection-card">
          <div class="projection-head">
            <h3>🏔️ Canlı Dağ Yamacı Tırmanış Haritası</h3>
            <span class="live-dot-badge"><span class="live-dot"></span> Anlık Güncelleniyor</span>
          </div>
          <div class="teacher-mountain-wrap">
            ${renderTeacherMountainSVG(filtered)}
          </div>
        </section>

        <section class="teacher-table-card">
          <h3>📋 Canlı Sınıf İlerleme ve Skor Tablosu</h3>
          <div class="lb-table-wrap">
            <table class="lb-table">
              <thead>
                <tr>
                  <th>Sıra</th>
                  <th>Öğrenci</th>
                  <th>Şube</th>
                  <th>Durum</th>
                  <th>İstasyon</th>
                  <th>İrtifa Puanı</th>
                  <th>D / Y</th>
                  <th>Halat</th>
                  <th>Süre</th>
                  <th>Rozetler</th>
                </tr>
              </thead>
              <tbody>
                ${
                  sorted.length === 0
                    ? `<tr><td colspan="10" class="lb-empty">Seçili şubede henüz aktif veya kayıtlı öğrenci yok.</td></tr>`
                    : sorted
                        .map((p, idx) => {
                          const miniAvatar = renderClimberSVG(p.avatar, {
                            size: 38,
                            state: p.status === "summit" ? "celebrate" : "idle"
                          });
                          const statusHtml =
                            p.status === "summit"
                              ? `<span class="status-pill status-summit">🚩 Zirve</span>`
                              : p.status === "camp"
                                ? `<span class="status-pill status-camp">⛺ Kamp</span>`
                                : `<span class="status-pill status-climb">🧗 Tırmanıyor</span>`;
                          const ropes = "🪢".repeat(Math.max(0, p.ropesLeft ?? 0)) || "—";
                          return `
                            <tr>
                              <td><strong>#${idx + 1}</strong></td>
                              <td>
                                <div class="player-cell">
                                  <span class="mini-avatar">${miniAvatar}</span>
                                  <span class="player-name">${escapeHtml(p.name)}</span>
                                </div>
                              </td>
                              <td><span class="branch-pill">${escapeHtml(p.branch)}</span></td>
                              <td>${statusHtml}</td>
                              <td><strong>${p.station || 0} / 15</strong></td>
                              <td><strong>${p.score || 0}</strong> <small>(${p.altitude || 0}m)</small></td>
                              <td><span class="text-green">${p.correctCount || 0}</span> / <span class="text-red">${p.wrongCount || 0}</span></td>
                              <td>${ropes}</td>
                              <td>${formatDuration(p.elapsedMs)}</td>
                              <td>${renderBadgeChips(p.effectiveBadges)}</td>
                            </tr>
                          `;
                        })
                        .join("")
                }
              </tbody>
            </table>
          </div>
        </section>
      </div>
    `;

    // Olay dinleyicileri
    panelViewEl.querySelector("#teacher-close-btn").addEventListener("click", () => {
      sound.click();
      hidePanel();
    });

    panelViewEl.querySelector("#teacher-fullscreen-btn").addEventListener("click", () => {
      sound.click();
      if (!document.fullscreenElement) {
        panelViewEl.requestFullscreen?.().catch(() => {});
      } else {
        document.exitFullscreen?.().catch(() => {});
      }
    });

    panelViewEl.querySelector("#teacher-export-btn").addEventListener("click", () => {
      sound.click();
      exportToCSV(filtered);
    });

    panelViewEl.querySelector("#teacher-reset-btn").addEventListener("click", async () => {
      sound.click();
      const targetText =
        activeBranch === "ALL"
          ? "TÜM şubelerdeki tüm öğrenci skorlarını ve rozetlerini"
          : `${activeBranch} şubesindeki tüm kayıtları`;
      const confirmed = window.confirm(
        `⚠️ DİKKAT!\n\nKalıcı veritabanından ${targetText} kalıcı olarak silmek istediğinize emin misiniz?\n\n(Öncesinde CSV/Excel indirmeniz önerilir.)`
      );
      if (!confirmed) return;
      try {
        await db.resetData(activeBranch);
        sound.detector5050();
      } catch (err) {
        alert("Sıfırlama sırasında hata oluştu: " + err.message);
      }
    });

    panelViewEl.querySelectorAll(".teacher-filters .filter-chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        sound.click();
        activeBranch = btn.dataset.branch;
        render();
      });
    });
  }

  return {
    openPinPrompt,
    setPlayers
  };
}
