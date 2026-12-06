/**
 * Kod Zirvesi – Liderlik Tablosu, Podyum ve Otomatik Rozet Sistemi
 */

import { renderClimberSVG } from "./avatar.js";

export const STANDARD_BRANCHES = ["9-A", "9-B", "9-C", "9-D", "9-E", "9-F"];

export const BADGE_DEFS = {
  zirve_fatihi: {
    id: "zirve_fatihi",
    name: "Zirve Fatihi",
    icon: "🏆",
    desc: "Hiç düşmeden (3/3 halatla) zirveye ulaştı!",
    color: "#f59e0b"
  },
  hiz_tirmanicisi: {
    id: "hiz_tirmanicisi",
    name: "Hız Tırmanıcısı",
    icon: "⚡",
    desc: "En kısa sürede zirveye çıkan ilk 3 öğrenci arasında!",
    color: "#38bdf8"
  },
  isimlendirme_ustasi: {
    id: "isimlendirme_ustasi",
    name: "İsimlendirme Ustası",
    icon: "🔤",
    desc: "Değişken isimlendirme sorularının tamamını doğru bildi!",
    color: "#a855f7"
  },
  pes_etmeyen: {
    id: "pes_etmeyen",
    name: "Pes Etmeyen Dağcı",
    icon: "🧗",
    desc: "Düşüp son halatıyla zirveye ulaşmayı başardı!",
    color: "#10b981"
  }
};

export function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function formatDuration(ms) {
  const totalSec = Math.max(0, Math.round((Number(ms) || 0) / 1000));
  const m = Math.floor(totalSec / 60);
  const s = totalSec % 60;
  return m > 0 ? `${m}dk ${String(s).padStart(2, "0")}sn` : `${s}sn`;
}

/**
 * Bireysel performans rozetlerini hesaplar (Hız Tırmanıcısı hariç; o grup içinde hesaplanır).
 */
export function evaluateIndividualBadges(player) {
  const badges = [];
  if (player.status === "summit" && (player.wrongCount || 0) === 0 && (player.ropesLeft || 0) === 3) {
    badges.push("zirve_fatihi");
  }
  if ((player.namingTotal || 0) >= 3 && (player.namingCorrect || 0) === (player.namingTotal || 0)) {
    badges.push("isimlendirme_ustasi");
  }
  if (player.status === "summit" && Boolean(player.fellOnce) && (player.ropesLeft || 0) === 1) {
    badges.push("pes_etmeyen");
  }
  return badges;
}

/**
 * Tüm oyuncular arasında en kısa sürede zirveye ulaşan ilk 3 kişiye
 * "Hız Tırmanıcısı" rozetini dinamik olarak ekler.
 */
export function enrichPlayersWithBadges(players = []) {
  const summitFinishers = players
    .filter((p) => p.status === "summit" && (p.elapsedMs || 0) > 0)
    .sort((a, b) => (a.elapsedMs || Infinity) - (b.elapsedMs || Infinity));

  const fastestIds = new Set(summitFinishers.slice(0, 3).map((p) => p.id));

  return players.map((p) => {
    const base = new Set([...(Array.isArray(p.badges) ? p.badges : []), ...evaluateIndividualBadges(p)]);
    if (fastestIds.has(p.id)) {
      base.add("hiz_tirmanicisi");
    }
    return {
      ...p,
      effectiveBadges: Array.from(base)
    };
  });
}

export function sortLeaderboard(players = []) {
  return [...players].sort((a, b) => {
    const scoreDiff = (b.score || 0) - (a.score || 0);
    if (scoreDiff !== 0) return scoreDiff;
    const stationDiff = (b.station || 0) - (a.station || 0);
    if (stationDiff !== 0) return stationDiff;
    return (a.elapsedMs || Infinity) - (b.elapsedMs || Infinity);
  });
}

export function getAvailableBranches(players = []) {
  const set = new Set(STANDARD_BRANCHES);
  for (const p of players) {
    if (p.branch) set.add(p.branch);
  }
  return Array.from(set);
}

export function renderBadgeChips(badgeIds = []) {
  if (!badgeIds || badgeIds.length === 0) {
    return `<span class="badge-none">—</span>`;
  }
  return badgeIds
    .map((id) => {
      const def = BADGE_DEFS[id];
      if (!def) return "";
      return `<span class="badge-chip" style="--badge-color:${def.color}" title="${escapeHtml(def.desc)}">${def.icon} ${escapeHtml(def.name)}</span>`;
    })
    .join("");
}

/**
 * Tam Liderlik Tablosu bileşenini (Filtre + İlk 3 Podyum + Tam Liste) render eder.
 */
export function renderLeaderboardUI(containerEl, allPlayers = [], activeBranch = "ALL", onBranchChange = null, highlightId = null) {
  const enrichedAll = enrichPlayersWithBadges(allPlayers);
  const branches = getAvailableBranches(enrichedAll);
  const filtered =
    activeBranch === "ALL"
      ? enrichedAll
      : enrichedAll.filter((p) => p.branch === activeBranch);

  const sorted = sortLeaderboard(filtered);
  const top3 = sorted.slice(0, 3);

  const filterHtml = `
    <div class="lb-filters" role="tablist" aria-label="Şube filtresi">
      <button type="button" class="filter-chip ${activeBranch === "ALL" ? "active" : ""}" data-branch="ALL">🌐 Tümü (${enrichedAll.length})</button>
      ${branches
        .map((br) => {
          const cnt = enrichedAll.filter((p) => p.branch === br).length;
          return `<button type="button" class="filter-chip ${activeBranch === br ? "active" : ""}" data-branch="${escapeHtml(br)}">${escapeHtml(br)} (${cnt})</button>`;
        })
        .join("")}
    </div>
  `;

  let podiumHtml = "";
  if (top3.length > 0) {
    // Podyum sırası görsel olarak: 2. (sol) - 1. (orta) - 3. (sağ)
    const visualOrder = [
      { rank: 2, player: top3[1], medal: "🥈", cls: "podium-second" },
      { rank: 1, player: top3[0], medal: "🥇", cls: "podium-first" },
      { rank: 3, player: top3[2], medal: "🥉", cls: "podium-third" }
    ];
    podiumHtml = `
      <div class="podium-stage">
        ${visualOrder
          .map(({ rank, player, medal, cls }) => {
            if (!player) {
              return `<div class="podium-slot ${cls} podium-empty"><div class="podium-pedestal"><span class="podium-rank">${medal}</span><small>Boş</small></div></div>`;
            }
            const avatarSvg = renderClimberSVG(player.avatar, {
              size: rank === 1 ? 92 : 76,
              state: player.status === "summit" ? "celebrate" : "idle",
              comboLevel: rank === 1 ? 1 : 0
            });
            return `
              <div class="podium-slot ${cls} ${player.id === highlightId ? "is-self" : ""}">
                <div class="podium-avatar">${avatarSvg}</div>
                <div class="podium-name">${escapeHtml(player.name)}</div>
                <div class="podium-meta">${escapeHtml(player.branch)} • ${formatDuration(player.elapsedMs)}</div>
                <div class="podium-pedestal">
                  <span class="podium-medal">${medal}</span>
                  <strong>${player.score || 0} Puan</strong>
                  <span>${player.altitude || 0}m</span>
                </div>
              </div>
            `;
          })
          .join("")}
      </div>
    `;
  }

  const rowsHtml =
    sorted.length === 0
      ? `<tr><td colspan="7" class="lb-empty">Bu şubede henüz tırmanış kaydı yok. İlk zirve fatihi sen ol! 🏔️</td></tr>`
      : sorted
          .map((p, idx) => {
            const rank = idx + 1;
            const statusText =
              p.status === "summit"
                ? `<span class="status-pill status-summit">🚩 Zirve</span>`
                : p.status === "camp"
                  ? `<span class="status-pill status-camp">⛺ Kamp (${p.station || 0}/15)</span>`
                  : `<span class="status-pill status-climb">🧗 Tırmanıyor (${p.station || 0}/15)</span>`;
            const miniAvatar = renderClimberSVG(p.avatar, {
              size: 42,
              state: p.status === "summit" ? "celebrate" : "idle"
            });
            return `
              <tr class="${p.id === highlightId ? "row-self" : ""}">
                <td class="col-rank">${rank <= 3 ? ["🥇", "🥈", "🥉"][rank - 1] : `#${rank}`}</td>
                <td class="col-player">
                  <div class="player-cell">
                    <span class="mini-avatar">${miniAvatar}</span>
                    <div>
                      <div class="player-name">${escapeHtml(p.name)}</div>
                      <div class="player-sub">${statusText}</div>
                    </div>
                  </div>
                </td>
                <td><span class="branch-pill">${escapeHtml(p.branch)}</span></td>
                <td class="col-score"><strong>${p.score || 0}</strong> <small>(${p.altitude || 0}m)</small></td>
                <td>${formatDuration(p.elapsedMs)}</td>
                <td class="col-badges">${renderBadgeChips(p.effectiveBadges)}</td>
              </tr>
            `;
          })
          .join("");

  containerEl.innerHTML = `
    ${filterHtml}
    ${podiumHtml}
    <div class="lb-table-wrap">
      <table class="lb-table">
        <thead>
          <tr>
            <th>Sıra</th>
            <th>Dağcı</th>
            <th>Şube / Oda</th>
            <th>İrtifa Puanı</th>
            <th>Süre</th>
            <th>Kazanılan Rozetler</th>
          </tr>
        </thead>
        <tbody>${rowsHtml}</tbody>
      </table>
    </div>
  `;

  if (onBranchChange) {
    containerEl.querySelectorAll(".filter-chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        onBranchChange(btn.dataset.branch);
      });
    });
  }
}
