/**
 * Kod Zirvesi: Sabit ve Değişkenler Tırmanışı
 * Ana Oyun Kontrolcüsü
 */

import { db } from "./db.js";
import { sound } from "./sound.js";
import {
  AVATAR_COLORS,
  AVATAR_GEARS,
  AVATAR_HATS,
  DEFAULT_AVATAR,
  renderClimberSVG
} from "./avatar.js";
import {
  buildBalancedQuestionDeck,
  CATEGORIES,
  prepareQuestionInstance,
  QUESTION_BANK
} from "./questions.js";
import { createMountainScene, STATION_COORDS } from "./mountain-scene.js";
import {
  BADGE_DEFS,
  enrichPlayersWithBadges,
  escapeHtml,
  evaluateIndividualBadges,
  formatDuration,
  renderBadgeChips,
  renderLeaderboardUI,
  STANDARD_BRANCHES
} from "./leaderboard.js";
import { createTeacherController } from "./teacher.js";

const TOTAL_STATIONS = 15;
const MAX_ROPES = 3;

const state = {
  view: "lobby", // 'lobby' | 'game' | 'result' | 'leaderboard'
  allPlayers: [],
  lbBranchFilter: "ALL",
  selectedBranch: "9-A",
  isCustomRoom: false,
  avatar: { ...DEFAULT_AVATAR },
  game: null
};

let mountain = null;
let timerInterval = null;
let teacherCtrl = null;

// DOM Referansları
const els = {
  dbBadge: document.getElementById("db-status-badge"),
  dbUnconfiguredBanner: document.getElementById("db-unconfigured-banner"),
  soundBtn: document.getElementById("sound-toggle-btn"),
  leaderboardNavBtn: document.getElementById("nav-leaderboard-btn"),
  teacherNavBtn: document.getElementById("nav-teacher-btn"),
  homeLogoBtn: document.getElementById("home-logo-btn"),

  lobbyView: document.getElementById("view-lobby"),
  gameView: document.getElementById("view-game"),
  resultView: document.getElementById("view-result"),
  leaderboardView: document.getElementById("view-leaderboard"),

  // Lobi
  entryForm: document.getElementById("student-entry-form"),
  nameInput: document.getElementById("student-name-input"),
  branchGrid: document.getElementById("branch-selector-grid"),
  customRoomWrap: document.getElementById("custom-room-wrap"),
  customRoomInput: document.getElementById("custom-room-input"),
  avatarPreview: document.getElementById("avatar-studio-preview"),
  colorOptions: document.getElementById("avatar-color-options"),
  hatOptions: document.getElementById("avatar-hat-options"),
  gearOptions: document.getElementById("avatar-gear-options"),
  lobbyError: document.getElementById("lobby-error"),
  lobbyStatsCount: document.getElementById("lobby-live-count"),

  // Oyun HUD & Sahne
  mountainMount: document.getElementById("mountain-scene-mount"),
  hudAvatar: document.getElementById("hud-avatar"),
  hudName: document.getElementById("hud-player-name"),
  hudBranch: document.getElementById("hud-player-branch"),
  hudStation: document.getElementById("hud-station"),
  hudZone: document.getElementById("hud-zone"),
  hudProgressFill: document.getElementById("hud-progress-fill"),
  hudAltitude: document.getElementById("hud-altitude"),
  hudScore: document.getElementById("hud-score"),
  hudCombo: document.getElementById("hud-combo"),
  hudRopes: document.getElementById("hud-ropes"),
  hudTimer: document.getElementById("hud-timer"),
  comboToast: document.getElementById("combo-fire-toast"),

  // Soru & Kayalar & Jokerler
  qCategoryBadge: document.getElementById("question-category-badge"),
  qStationTag: document.getElementById("question-station-tag"),
  qText: document.getElementById("question-text"),
  rockGrid: document.getElementById("rock-handholds-grid"),
  joker5050Btn: document.getElementById("joker-5050-btn"),
  jokerShieldBtn: document.getElementById("joker-shield-btn"),

  // İpucu Kartı
  tipOverlay: document.getElementById("tip-card-overlay"),
  tipBadge: document.getElementById("tip-card-badge"),
  tipTitle: document.getElementById("tip-card-title"),
  tipMessage: document.getElementById("tip-card-message"),
  tipContinueBtn: document.getElementById("tip-continue-btn"),

  // Sonuç Ekranı
  resultHero: document.getElementById("result-hero-card"),
  resultLeaderboardMount: document.getElementById("result-leaderboard-mount"),
  playAgainBtn: document.getElementById("result-play-again-btn"),
  backToLobbyBtn: document.getElementById("result-lobby-btn"),

  // Bağımsız Liderlik Ekranı
  fullLeaderboardMount: document.getElementById("full-leaderboard-mount"),
  lbBackBtn: document.getElementById("lb-back-btn"),

  // Öğretmen Modali & Paneli
  teacherPinModal: document.getElementById("teacher-pin-modal"),
  teacherPanelView: document.getElementById("teacher-panel-view")
};

function switchView(viewName) {
  state.view = viewName;
  els.lobbyView.classList.toggle("hidden", viewName !== "lobby");
  els.gameView.classList.toggle("hidden", viewName !== "game");
  els.resultView.classList.toggle("hidden", viewName !== "result");
  els.leaderboardView.classList.toggle("hidden", viewName !== "leaderboard");

  if (viewName === "leaderboard") {
    renderFullLeaderboard();
  }
  if (viewName !== "game" && viewName !== "result" && mountain) {
    mountain.stopFireworks();
  }
}

/* =========================================================
 * AVATAR STÜDYOSU VE ŞUBE SEÇİCİ
 * ========================================================= */
function renderAvatarStudio() {
  els.avatarPreview.innerHTML = renderClimberSVG(state.avatar, {
    size: 152,
    state: "idle",
    comboLevel: 0
  });

  els.colorOptions.innerHTML = AVATAR_COLORS.map(
    (c) => `
      <button type="button" class="swatch-btn ${state.avatar.color === c.id ? "active" : ""}" data-color="${c.id}" title="${c.label}">
        <span class="swatch-dot" style="background:${c.main}"></span>
        <span>${c.label}</span>
      </button>
    `
  ).join("");

  els.hatOptions.innerHTML = AVATAR_HATS.map(
    (h) => `
      <button type="button" class="option-pill ${state.avatar.hat === h.id ? "active" : ""}" data-hat="${h.id}">
        <span>${h.icon}</span> ${h.label}
      </button>
    `
  ).join("");

  els.gearOptions.innerHTML = AVATAR_GEARS.map(
    (g) => `
      <button type="button" class="option-pill ${state.avatar.gear === g.id ? "active" : ""}" data-gear="${g.id}">
        <span>${g.icon}</span> ${g.label}
      </button>
    `
  ).join("");

  els.colorOptions.querySelectorAll("button").forEach((btn) => {
    btn.addEventListener("click", () => {
      sound.click();
      state.avatar.color = btn.dataset.color;
      renderAvatarStudio();
    });
  });
  els.hatOptions.querySelectorAll("button").forEach((btn) => {
    btn.addEventListener("click", () => {
      sound.click();
      state.avatar.hat = btn.dataset.hat;
      renderAvatarStudio();
    });
  });
  els.gearOptions.querySelectorAll("button").forEach((btn) => {
    btn.addEventListener("click", () => {
      sound.click();
      state.avatar.gear = btn.dataset.gear;
      renderAvatarStudio();
    });
  });
}

function renderBranchSelector() {
  els.branchGrid.innerHTML = `
    ${STANDARD_BRANCHES.map(
      (b) => `
        <button type="button" class="branch-btn ${!state.isCustomRoom && state.selectedBranch === b ? "active" : ""}" data-branch="${b}">${b}</button>
      `
    ).join("")}
    <button type="button" class="branch-btn branch-btn-custom ${state.isCustomRoom ? "active" : ""}" data-branch="__CUSTOM__">🔑 Özel Oda Kodu</button>
  `;

  els.customRoomWrap.classList.toggle("hidden", !state.isCustomRoom);

  els.branchGrid.querySelectorAll("button").forEach((btn) => {
    btn.addEventListener("click", () => {
      sound.click();
      if (btn.dataset.branch === "__CUSTOM__") {
        state.isCustomRoom = true;
      } else {
        state.isCustomRoom = false;
        state.selectedBranch = btn.dataset.branch;
      }
      renderBranchSelector();
      if (state.isCustomRoom) {
        els.customRoomInput.focus();
      }
    });
  });
}

/* =========================================================
 * OYUN BAŞLATMA VE DURUM SENKRONİZASYONU
 * ========================================================= */
function generatePlayerId() {
  const rand = Math.random().toString(36).slice(2, 8);
  return `p_${Date.now()}_${rand}`;
}

function buildPlayerSnapshot(g) {
  const elapsedMs = g.finishedAt ? g.finishedAt - g.startedAt : Date.now() - g.startedAt;
  const base = {
    id: g.id,
    name: g.name,
    branch: g.branch,
    avatar: { ...g.avatar },
    status: g.status, // 'climbing' | 'summit' | 'camp'
    station: g.station,
    altitude: g.altitude,
    score: g.score,
    ropesLeft: g.ropesLeft,
    combo: g.combo,
    maxCombo: g.maxCombo,
    correctCount: g.correctCount,
    wrongCount: g.wrongCount,
    namingTotal: g.namingTotal,
    namingCorrect: g.namingCorrect,
    fellOnce: g.fellOnce,
    elapsedMs,
    startedAt: g.startedAt,
    finishedAt: g.finishedAt || null
  };
  base.badges = evaluateIndividualBadges(base);
  return base;
}

async function syncGameToCloud() {
  if (!state.game) return;
  try {
    await db.upsertPlayer(buildPlayerSnapshot(state.game));
  } catch (err) {
    console.error("Bulut kayıt hatası:", err);
  }
}

async function startClimb(name, branch) {
  const modeInfo = db.getModeInfo();
  if (!modeInfo.ok) {
    els.lobbyError.textContent =
      "Kalıcı veritabanı bağlantısı bulunamadı! Lütfen Firebase ayarlarını yapın veya yerel sunucuyu (server.py) çalıştırın.";
    return;
  }

  els.lobbyError.textContent = "";
  const deck = buildBalancedQuestionDeck();

  state.game = {
    id: generatePlayerId(),
    name,
    branch,
    avatar: { ...state.avatar },
    status: "climbing",
    station: 0,
    altitude: 0,
    score: 0,
    ropesLeft: MAX_ROPES,
    combo: 0,
    maxCombo: 0,
    correctCount: 0,
    wrongCount: 0,
    namingTotal: 0,
    namingCorrect: 0,
    fellOnce: false,
    startedAt: Date.now(),
    finishedAt: null,
    questions: deck.questions,
    reserves: deck.reserves,
    currentQuestion: deck.questions[0],
    used5050: false,
    usedShield: false,
    shieldActive: false,
    locked: false
  };

  switchView("game");

  if (!mountain) {
    mountain = createMountainScene(els.mountainMount);
  }
  mountain.stopFireworks();
  mountain.placePlayerAtStation(0, state.game.avatar, { state: "idle", comboLevel: 0, shielded: false }, true);
  updatePeerClimbersOnMountain();

  startTimer();
  updateHUD();
  renderCurrentQuestion();
  await syncGameToCloud();
}

function startTimer() {
  stopTimer();
  timerInterval = setInterval(() => {
    if (!state.game || state.game.status !== "climbing") return;
    const sec = Math.floor((Date.now() - state.game.startedAt) / 1000);
    const mm = String(Math.floor(sec / 60)).padStart(2, "0");
    const ss = String(sec % 60).padStart(2, "0");
    els.hudTimer.textContent = `${mm}:${ss}`;
  }, 500);
}

function stopTimer() {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
}

function getComboLevel(combo) {
  if (combo >= 5) return 2;
  if (combo >= 3) return 1;
  return 0;
}

function getComboMultiplier(combo) {
  if (combo >= 5) return 3;
  if (combo >= 3) return 2;
  return 1;
}

function updateHUD() {
  const g = state.game;
  if (!g) return;

  els.hudAvatar.innerHTML = renderClimberSVG(g.avatar, {
    size: 46,
    state: g.status === "summit" ? "celebrate" : "idle",
    comboLevel: getComboLevel(g.combo),
    shielded: g.shieldActive
  });
  els.hudName.textContent = g.name;
  els.hudBranch.textContent = g.branch;
  els.hudStation.textContent = `${g.station} / ${TOTAL_STATIONS}`;
  const coord = STATION_COORDS[Math.min(TOTAL_STATIONS, g.station)];
  els.hudZone.textContent = coord ? coord.zone : "Kod Zirvesi";
  els.hudProgressFill.style.width = `${Math.round((g.station / TOTAL_STATIONS) * 100)}%`;

  els.hudAltitude.textContent = `${g.altitude}m`;
  els.hudScore.textContent = `${g.score}`;

  // Kombo göstergesi
  const mult = getComboMultiplier(g.combo);
  if (g.combo >= 5) {
    els.hudCombo.innerHTML = `⚡ x3 SÜPER KOMBO (${g.combo})`;
    els.hudCombo.className = "hud-combo combo-super";
  } else if (g.combo >= 3) {
    els.hudCombo.innerHTML = `🔥 x2 KOMBO ATEŞİ (${g.combo})`;
    els.hudCombo.className = "hud-combo combo-fire";
  } else {
    els.hudCombo.innerHTML = `Kombo: ${g.combo} (x${mult})`;
    els.hudCombo.className = "hud-combo";
  }

  // 3 Tırmanış Halatı
  let ropesHtml = "";
  for (let i = 0; i < MAX_ROPES; i++) {
    const alive = i < g.ropesLeft;
    ropesHtml += `<span class="rope-icon ${alive ? "rope-alive" : "rope-broken"}" title="${alive ? "Sağlam Halat" : "Kopmuş Halat"}">🪢</span>`;
  }
  els.hudRopes.innerHTML = ropesHtml;

  // Joker buton durumları
  els.joker5050Btn.disabled = g.used5050 || g.locked;
  els.joker5050Btn.classList.toggle("joker-used", g.used5050);

  els.jokerShieldBtn.disabled = g.usedShield || g.shieldActive || g.locked;
  els.jokerShieldBtn.classList.toggle("joker-used", g.usedShield && !g.shieldActive);
  els.jokerShieldBtn.classList.toggle("joker-active", g.shieldActive);
}

function showComboBanner(text, superMode = false) {
  els.comboToast.textContent = text;
  els.comboToast.className = `combo-fire-toast show ${superMode ? "super" : ""}`;
  setTimeout(() => {
    els.comboToast.classList.remove("show");
  }, 1900);
}

/* =========================================================
 * SORU VE KAYA TUTAMAKLARI (ROCK HANDHOLDS)
 * ========================================================= */
function renderCurrentQuestion() {
  const g = state.game;
  if (!g || !g.currentQuestion) return;

  const q = g.currentQuestion;
  const cat = CATEGORIES[q.category] || CATEGORIES.concepts;

  els.qCategoryBadge.innerHTML = `${cat.icon} ${escapeHtml(cat.name)}`;
  els.qCategoryBadge.style.setProperty("--cat-color", cat.color);
  els.qStationTag.textContent = `İstasyon ${g.station + 1} / ${TOTAL_STATIONS}`;
  els.qText.textContent = q.question;

  const letters = ["A", "B", "C", "D"];
  els.rockGrid.innerHTML = q.options
    .map(
      (opt, idx) => `
        <button type="button" class="rock-handhold rock-shape-${idx}" data-index="${idx}">
          <span class="rock-letter">${letters[idx]}</span>
          <span class="rock-label">${escapeHtml(opt)}</span>
          <span class="rock-crack-svg" aria-hidden="true"></span>
        </button>
      `
    )
    .join("");

  els.rockGrid.querySelectorAll(".rock-handhold").forEach((btn) => {
    btn.addEventListener("click", () => handleRockChoice(Number(btn.dataset.index), btn));
  });
}

function drawReplacementQuestion(category) {
  const g = state.game;
  if (g.reserves[category] && g.reserves[category].length > 0) {
    return g.reserves[category].shift();
  }
  // Aynı kategoride yedek kalmadıysa diğer kategorilerden çek
  for (const key of Object.keys(g.reserves)) {
    if (g.reserves[key] && g.reserves[key].length > 0) {
      return g.reserves[key].shift();
    }
  }
  // Çok nadir durumda havuzdan yeni karıştırılmış soru döndür
  const fallback = QUESTION_BANK[Math.floor(Math.random() * QUESTION_BANK.length)];
  return prepareQuestionInstance(fallback);
}

async function handleRockChoice(chosenIndex, btnEl) {
  const g = state.game;
  if (!g || g.locked || btnEl.disabled) return;
  g.locked = true;
  updateHUD();

  const q = g.currentQuestion;
  const isCorrect = chosenIndex === q.correct;

  if (isCorrect) {
    btnEl.classList.add("rock-correct");
    g.correctCount += 1;
    g.combo += 1;
    if (g.combo > g.maxCombo) g.maxCombo = g.combo;

    if (q.category === "naming") {
      g.namingTotal += 1;
      g.namingCorrect += 1;
    }

    const mult = getComboMultiplier(g.combo);
    const earnedPoints = 200 * mult;
    g.station += 1;
    g.altitude = g.station * 200;
    g.score += earnedPoints;

    const comboLevel = getComboLevel(g.combo);
    sound.climbSuccess(g.combo);
    if (g.combo === 3) {
      sound.comboFire(false);
      showComboBanner("🔥 TIRMANIŞ KOMBO ATEŞİ! x2 İrtifa Puanı!", false);
    } else if (g.combo === 5) {
      sound.comboFire(true);
      showComboBanner("⚡ SÜPER KOMBO ATEŞİ! x3 İrtifa Puanı!", true);
    }

    updateHUD();
    const floatText = mult > 1 ? `+200m  •  +${earnedPoints} (x${mult}!)` : "+200m";

    await mountain.animateClimbTo(
      g.station,
      g.avatar,
      { comboLevel, shielded: g.shieldActive },
      floatText
    );

    // Zirve kontrolü
    if (g.station >= TOTAL_STATIONS) {
      await finishGame("summit");
      return;
    }

    // Bir sonraki istasyon sorusunu yükle ve buluta senkronize et
    g.currentQuestion = g.questions[g.station] || drawReplacementQuestion(q.category);
    g.locked = false;
    updateHUD();
    renderCurrentQuestion();
    syncGameToCloud();
    return;
  }

  // ===== YANLIŞ SEÇİM =====
  if (q.category === "naming") {
    g.namingTotal += 1;
  }

  // 1) ÇELİK KANCA (KALKAN) AKTİFSE: Kaya kopmaz, halat gitmez!
  if (g.shieldActive) {
    g.shieldActive = false;
    btnEl.classList.add("rock-shielded-block");
    btnEl.disabled = true;
    sound.shieldBlock();
    mountain.animateShieldSave(g.avatar, { comboLevel: getComboLevel(g.combo) });
    updateHUD();

    showTipCard({
      badge: "🛡️ ÇELİK KANCA KORUDU!",
      badgeType: "shield",
      title: "Kaya kopmadı, halatın güvende!",
      message: q.tip,
      buttonLabel: "Doğru Kayayı Seç →",
      onContinue: () => {
        g.locked = false;
        updateHUD();
      }
    });
    return;
  }

  // 2) NORMAL YANLIŞ SEÇİM: Çürük kaya çatlar, kopar, aşağı yuvarlanır!
  btnEl.classList.add("rock-broken");
  btnEl.disabled = true;
  g.wrongCount += 1;
  g.fellOnce = true;
  g.combo = 0;
  g.ropesLeft = Math.max(0, g.ropesLeft - 1);

  sound.rockCrack();
  updateHUD();
  await mountain.animateSlip(g.avatar, { comboLevel: 0, shielded: false });
  syncGameToCloud();

  if (g.ropesLeft <= 0) {
    showTipCard({
      badge: "⛺ 3 HALAT TÜKENDİ",
      badgeType: "danger",
      title: `${g.altitude}m Yüksekliğinde Kamp Kuruluyor`,
      message: q.tip,
      buttonLabel: "Kamp Alanına Yerleş & Skoru Gör",
      onContinue: () => {
        finishGame("camp");
      }
    });
  } else {
    showTipCard({
      badge: `⚠️ ÇÜRÜK KAYA KOPTU! (Kalan Halat: ${g.ropesLeft})`,
      badgeType: "warn",
      title: "Öğretici İpucu",
      message: q.tip,
      buttonLabel: "Yeni Soruyla Tırmanışa Devam Et →",
      onContinue: () => {
        g.currentQuestion = drawReplacementQuestion(q.category);
        g.locked = false;
        updateHUD();
        renderCurrentQuestion();
      }
    });
  }
}

function showTipCard({ badge, badgeType, title, message, buttonLabel, onContinue }) {
  els.tipBadge.textContent = badge;
  els.tipBadge.className = `tip-badge tip-badge-${badgeType}`;
  els.tipTitle.textContent = title;
  els.tipMessage.textContent = message;
  els.tipContinueBtn.textContent = buttonLabel;
  els.tipOverlay.classList.remove("hidden");

  els.tipContinueBtn.onclick = () => {
    sound.click();
    els.tipOverlay.classList.add("hidden");
    if (onContinue) onContinue();
  };
}

/* =========================================================
 * STRATEJİK JOKERLER
 * ========================================================= */
function activateJoker5050() {
  const g = state.game;
  if (!g || g.used5050 || g.locked) return;

  const q = g.currentQuestion;
  const wrongIndices = [0, 1, 2, 3].filter((i) => i !== q.correct);
  // 2 yanlış şıkkı rastgele seç ve kır
  const shuffledWrong = wrongIndices.sort(() => Math.random() - 0.5).slice(0, 2);

  g.used5050 = true;
  sound.detector5050();

  shuffledWrong.forEach((idx) => {
    const rockBtn = els.rockGrid.querySelector(`.rock-handhold[data-index="${idx}"]`);
    if (rockBtn) {
      rockBtn.classList.add("rock-eliminated");
      rockBtn.disabled = true;
    }
  });
  updateHUD();
}

function activateJokerShield() {
  const g = state.game;
  if (!g || g.usedShield || g.shieldActive || g.locked) return;

  g.usedShield = true;
  g.shieldActive = true;
  sound.shieldBlock();
  mountain.setPlayerVisual(g.avatar, {
    state: "holding",
    comboLevel: getComboLevel(g.combo),
    shielded: true
  });
  updateHUD();
}

/* =========================================================
 * OYUN SONU: ZİRVE KUTLAMASI VEYA KAMP ALANI
 * ========================================================= */
async function finishGame(finalStatus) {
  const g = state.game;
  if (!g) return;
  g.status = finalStatus;
  g.finishedAt = Date.now();
  g.locked = true;
  stopTimer();

  const snapshot = buildPlayerSnapshot(g);
  await db.upsertPlayer(snapshot);

  if (finalStatus === "summit") {
    sound.summitFanfare();
    mountain.startFireworks();
    // Kısa kutlama anı (dağcı zirvede bayrağını dikerken havai fişekler patlasın)
    await new Promise((r) => setTimeout(r, 1500));
  } else {
    sound.campFinish();
  }

  state.lbBranchFilter = g.branch;
  renderResultScreen();
  switchView("result");
}

function renderResultScreen() {
  const g = state.game;
  if (!g) return;

  const enriched = enrichPlayersWithBadges(state.allPlayers);
  const me = enriched.find((p) => p.id === g.id) || {
    ...buildPlayerSnapshot(g),
    effectiveBadges: evaluateIndividualBadges(buildPlayerSnapshot(g))
  };

  const isSummit = me.status === "summit";
  const avatarSvg = renderClimberSVG(me.avatar, {
    size: 132,
    state: isSummit ? "celebrate" : "idle",
    comboLevel: isSummit ? 2 : 0
  });

  const badgesHtml =
    me.effectiveBadges && me.effectiveBadges.length > 0
      ? me.effectiveBadges
          .map((id) => {
            const def = BADGE_DEFS[id];
            if (!def) return "";
            return `
              <div class="earned-badge-card" style="--badge-color:${def.color}">
                <span class="earned-badge-icon">${def.icon}</span>
                <div>
                  <strong>${escapeHtml(def.name)}</strong>
                  <small>${escapeHtml(def.desc)}</small>
                </div>
              </div>
            `;
          })
          .join("")
      : `<p class="no-badge-note">Tekrar tırmanarak Zirve Fatihi, Hız Tırmanıcısı veya İsimlendirme Ustası rozetlerini kazanabilirsin!</p>`;

  els.resultHero.className = `result-hero-card ${isSummit ? "result-summit" : "result-camp"}`;
  els.resultHero.innerHTML = `
    <div class="result-avatar-col">
      ${avatarSvg}
    </div>
    <div class="result-info-col">
      <div class="result-kicker">${isSummit ? "🎆 ZİRVE KUTLAMASI! BAYRAK DİKİLDİ!" : "⛺ KAMP ALANINA YERLEŞİLDİ"}</div>
      <h2>${isSummit ? `Tebrikler ${escapeHtml(me.name)}, Kod Zirvesi'ne Ulaştın!` : `Harika Mücadele ${escapeHtml(me.name)}!`}</h2>
      <p class="result-subtitle">
        ${
          isSummit
            ? "15 tırmanış istasyonunun tamamını başarıyla geçerek bayrağını 3000m zirvesine diktin!"
            : `3 halatını kullanarak ${me.altitude}m yüksekliğe ulaştın. Skorun kalıcı liderlik tablosuna kaydedildi!`
        }
      </p>
      <div class="result-metrics">
        <div class="metric-pill"><span>İrtifa Puanı</span><strong>${me.score}</strong></div>
        <div class="metric-pill"><span>Yükseklik</span><strong>${me.altitude}m</strong></div>
        <div class="metric-pill"><span>Süre</span><strong>${formatDuration(me.elapsedMs)}</strong></div>
        <div class="metric-pill"><span>Doğru / Yanlış</span><strong>${me.correctCount} / ${me.wrongCount}</strong></div>
        <div class="metric-pill"><span>Maks Kombo</span><strong>🔥 ${me.maxCombo}</strong></div>
      </div>
      <div class="earned-badges-section">
        <h4>🏅 Kazanılan Rozetler</h4>
        <div class="earned-badges-grid">${badgesHtml}</div>
      </div>
    </div>
  `;

  renderLeaderboardUI(
    els.resultLeaderboardMount,
    state.allPlayers,
    state.lbBranchFilter,
    (branch) => {
      sound.click();
      state.lbBranchFilter = branch;
      renderResultScreen();
    },
    g.id
  );
}

function renderFullLeaderboard() {
  renderLeaderboardUI(
    els.fullLeaderboardMount,
    state.allPlayers,
    state.lbBranchFilter,
    (branch) => {
      sound.click();
      state.lbBranchFilter = branch;
      renderFullLeaderboard();
    },
    state.game?.id || null
  );
}

function updatePeerClimbersOnMountain() {
  if (!mountain || !state.game) return;
  const sameBranch = state.allPlayers.filter((p) => p.branch === state.game.branch);
  mountain.updatePeerClimbers(sameBranch, state.game.id);
}

/* =========================================================
 * BAŞLATMA VE OLAY DİNLEYİCİLERİ
 * ========================================================= */
async function bootstrap() {
  window.__KOD_ZIRVESI_BOOTED__ = true;
  renderAvatarStudio();
  renderBranchSelector();

  // Öğretmen Kontrol Paneli
  teacherCtrl = createTeacherController({
    pinModalEl: els.teacherPinModal,
    panelViewEl: els.teacherPanelView,
    onClosePanel: () => {}
  });

  // Kalıcı Bulut Veritabanı Başlatma
  await db.init();
  const dbInfo = db.getModeInfo();
  els.dbBadge.textContent = dbInfo.label;
  els.dbBadge.className = `db-badge ${dbInfo.badgeClass}`;
  els.dbUnconfiguredBanner.classList.toggle("hidden", dbInfo.ok);

  // Canlı oyuncu verilerine abone ol
  db.subscribePlayers((players) => {
    state.allPlayers = players || [];
    els.lobbyStatsCount.textContent = `${state.allPlayers.length} kayıtlı tırmanış`;
    teacherCtrl.setPlayers(state.allPlayers);

    if (state.view === "game") {
      updatePeerClimbersOnMountain();
    } else if (state.view === "result") {
      renderResultScreen();
    } else if (state.view === "leaderboard") {
      renderFullLeaderboard();
    }
  });

  // Üst bar butonları
  els.soundBtn.addEventListener("click", () => {
    const muted = sound.toggleMute();
    els.soundBtn.textContent = muted ? "🔇 Ses Kapalı" : "🔊 Ses Açık";
    els.soundBtn.setAttribute("aria-pressed", String(!muted));
  });

  els.leaderboardNavBtn.addEventListener("click", () => {
    sound.click();
    switchView("leaderboard");
  });

  els.teacherNavBtn.addEventListener("click", () => {
    sound.click();
    teacherCtrl.openPinPrompt();
  });

  els.homeLogoBtn.addEventListener("click", () => {
    sound.click();
    if (state.view === "game" && state.game?.status === "climbing") {
      const ok = window.confirm("Tırmanışı bırakıp ana ekrana dönmek istiyor musun? (Şu ana kadarki puanın veritabanında kayıtlı kalır.)");
      if (!ok) return;
      stopTimer();
    }
    switchView("lobby");
  });

  // Öğrenci giriş formu
  els.entryForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = (els.nameInput.value || "").trim();
    if (name.length < 2) {
      sound.rockCrack();
      els.lobbyError.textContent = "Lütfen en az 2 karakterlik bir Ad veya Takma Ad yaz!";
      els.nameInput.focus();
      return;
    }

    let branch = state.selectedBranch;
    if (state.isCustomRoom) {
      const code = (els.customRoomInput.value || "").trim().toUpperCase().replace(/[^A-Z0-9_-]/g, "");
      if (code.length < 2) {
        sound.rockCrack();
        els.lobbyError.textContent = "Lütfen geçerli bir Özel Oda Kodu yaz (Örn: BILISIM9)!";
        els.customRoomInput.focus();
        return;
      }
      branch = `ODA:${code}`;
    }

    sound.hookThrow();
    startClimb(name, branch);
  });

  // Joker butonları
  els.joker5050Btn.addEventListener("click", activateJoker5050);
  els.jokerShieldBtn.addEventListener("click", activateJokerShield);

  // Sonuç & Liderlik dönüş butonları
  els.playAgainBtn.addEventListener("click", () => {
    sound.click();
    if (state.game) {
      startClimb(state.game.name, state.game.branch);
    } else {
      switchView("lobby");
    }
  });

  els.backToLobbyBtn.addEventListener("click", () => {
    sound.click();
    switchView("lobby");
  });

  els.lbBackBtn.addEventListener("click", () => {
    sound.click();
    switchView(state.game && state.game.status === "climbing" ? "game" : "lobby");
  });
}

bootstrap();
