/**
 * Kod Zirvesi – Katmanlı (Parallax) 2.5D Vektör Dağ Tırmanışı Sahnesi
 * Gökyüzü, hareketli bulutlar, uçan kuşlar, çam ormanları, kayalıklar,
 * 15 tırmanış istasyonu, zirve kamp ateşi, parlayan bayrak ve havai fişekler.
 */

import { renderClimberSVG } from "./avatar.js";

/**
 * 16 nokta: İstasyon 0 (Ana Kamp - 0m) -> İstasyon 15 (Zirve - 3000m)
 * Koordinatlar 900x2200 oyun sahnesi içindir.
 */
export const STATION_COORDS = [
  { station: 0,  x: 450, y: 2045, alt: 0,    zone: "Ana Kamp" },
  { station: 1,  x: 330, y: 1925, alt: 200,  zone: "Çam Ormanı" },
  { station: 2,  x: 545, y: 1805, alt: 400,  zone: "Çam Ormanı" },
  { station: 3,  x: 365, y: 1685, alt: 600,  zone: "Çam Ormanı" },
  { station: 4,  x: 570, y: 1565, alt: 800,  zone: "Orman Sınırı" },
  { station: 5,  x: 350, y: 1445, alt: 1000, zone: "Orman Sınırı" },
  { station: 6,  x: 540, y: 1325, alt: 1200, zone: "Sarp Kayalıklar" },
  { station: 7,  x: 360, y: 1205, alt: 1400, zone: "Sarp Kayalıklar" },
  { station: 8,  x: 530, y: 1085, alt: 1600, zone: "Kartal Geçidi" },
  { station: 9,  x: 380, y: 965,  alt: 1800, zone: "Kartal Geçidi" },
  { station: 10, x: 525, y: 845,  alt: 2000, zone: "Buzul Duvarı" },
  { station: 11, x: 390, y: 725,  alt: 2200, zone: "Buzul Duvarı" },
  { station: 12, x: 515, y: 605,  alt: 2400, zone: "Kar Sırtı" },
  { station: 13, x: 405, y: 485,  alt: 2600, zone: "Kar Sırtı" },
  { station: 14, x: 495, y: 365,  alt: 2800, zone: "Zirve Kapısı" },
  { station: 15, x: 450, y: 235,  alt: 3000, zone: "KOD ZİRVESİ" }
];

/**
 * Akıllı tahta geniş ekran (1200x700) için 16 istasyon koordinatları
 */
export const PROJECTION_STATIONS = [
  { station: 0,  x: 600, y: 650 },
  { station: 1,  x: 420, y: 615 },
  { station: 2,  x: 745, y: 580 },
  { station: 3,  x: 465, y: 542 },
  { station: 4,  x: 725, y: 504 },
  { station: 5,  x: 485, y: 465 },
  { station: 6,  x: 710, y: 428 },
  { station: 7,  x: 500, y: 390 },
  { station: 8,  x: 695, y: 354 },
  { station: 9,  x: 515, y: 318 },
  { station: 10, x: 675, y: 282 },
  { station: 11, x: 530, y: 246 },
  { station: 12, x: 655, y: 210 },
  { station: 13, x: 550, y: 174 },
  { station: 14, x: 635, y: 138 },
  { station: 15, x: 600, y: 92 }
];

function buildPineTreesSVG(trees) {
  return trees
    .map(({ x, y, s, color = "#15803d", dark = "#14532d" }) => {
      return `
        <g transform="translate(${x}, ${y}) scale(${s})">
          <rect x="-4" y="16" width="8" height="16" rx="2" fill="#78350f" />
          <polygon points="0,-34 -22,2 22,2" fill="${color}" />
          <polygon points="0,-20 -26,12 26,12" fill="${dark}" />
          <polygon points="0,-6 -30,22 30,22" fill="${color}" />
        </g>
      `;
    })
    .join("");
}

function buildRoutePath(coords) {
  let d = `M ${coords[0].x} ${coords[0].y}`;
  for (let i = 1; i < coords.length; i++) {
    const prev = coords[i - 1];
    const curr = coords[i];
    const midY = (prev.y + curr.y) / 2;
    d += ` C ${prev.x} ${midY}, ${curr.x} ${midY}, ${curr.x} ${curr.y}`;
  }
  return d;
}

/**
 * Oyuncu tırmanış sahnesini verilen kapsayıcıya kurar ve kontrol API'si döndürür.
 */
export function createMountainScene(containerEl) {
  const routeD = buildRoutePath(STATION_COORDS);

  const pineTrees = [
    { x: 95, y: 2060, s: 1.4, color: "#15803d", dark: "#166534" },
    { x: 165, y: 2010, s: 1.15, color: "#16a34a", dark: "#15803d" },
    { x: 225, y: 2085, s: 1.3, color: "#14532d", dark: "#052e16" },
    { x: 75, y: 1890, s: 1.05, color: "#15803d", dark: "#14532d" },
    { x: 155, y: 1785, s: 0.95, color: "#16a34a", dark: "#15803d" },
    { x: 205, y: 1630, s: 0.85, color: "#15803d", dark: "#14532d" },
    { x: 790, y: 2050, s: 1.45, color: "#15803d", dark: "#14532d" },
    { x: 715, y: 2085, s: 1.25, color: "#16a34a", dark: "#166534" },
    { x: 835, y: 1930, s: 1.1, color: "#14532d", dark: "#052e16" },
    { x: 750, y: 1825, s: 1.0, color: "#15803d", dark: "#166534" },
    { x: 700, y: 1685, s: 0.9, color: "#16a34a", dark: "#15803d" },
    { x: 675, y: 1530, s: 0.8, color: "#15803d", dark: "#14532d" },
    { x: 245, y: 1495, s: 0.78, color: "#166534", dark: "#14532d" }
  ];

  const stationsSVG = STATION_COORDS.map((st) => {
    if (st.station === 0) {
      // Ana Kamp çadırı
      return `
        <g class="station-node" data-station="0" transform="translate(${st.x}, ${st.y})">
          <ellipse cx="0" cy="18" rx="68" ry="15" fill="#166534" opacity="0.55" />
          <!-- Kamp çadırı -->
          <polygon points="-76,12 -46,-26 -16,12" fill="#f97316" stroke="#7c2d12" stroke-width="2.2" />
          <polygon points="-56,12 -46,-10 -36,12" fill="#7c2d12" />
          <rect x="-32" y="18" width="64" height="22" rx="11" fill="#0f172a" opacity="0.82" />
          <text x="0" y="33" text-anchor="middle" fill="#fef08a" font-size="11" font-weight="800">ANA KAMP</text>
        </g>
      `;
    }
    const isSummit = st.station === 15;
    return `
      <g class="station-node ${isSummit ? "station-summit" : ""}" data-station="${st.station}" transform="translate(${st.x}, ${st.y})">
        <!-- Kaya basamağı -->
        <path d="M-46,12 Q-38,-4 0,-6 Q38,-4 46,12 Q32,26 0,24 Q-32,26 -46,12 Z" fill="${isSummit ? "#f8fafc" : "#64748b"}" stroke="#1e293b" stroke-width="2.4" />
        <path d="M-36,8 Q0,-2 36,8 Q18,15 0,14 Q-18,15 -36,8 Z" fill="${isSummit ? "#e2e8f0" : "#94a3b8"}" opacity="0.85" />
        <!-- İstasyon numarası rozeti -->
        <circle class="station-ring" cx="0" cy="10" r="15" fill="#1e293b" stroke="#cbd5e1" stroke-width="2.5" />
        <text class="station-num" x="0" y="15" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="800">${st.station}</text>
        <text x="${st.station % 2 === 0 ? 54 : -54}" y="14" text-anchor="${st.station % 2 === 0 ? "start" : "end"}" fill="#ffffff" font-size="12" font-weight="700" stroke="#0f172a" stroke-width="3" paint-order="stroke">${st.alt}m</text>
      </g>
    `;
  }).join("");

  containerEl.innerHTML = `
    <div class="mountain-camera" id="mountain-camera">
      <!-- Parallax Gökyüzü ve Atmosfer -->
      <svg class="mountain-world-svg" viewBox="0 0 900 2200" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="alpineSkyGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#0f172a" />
            <stop offset="16%" stop-color="#1e3a8a" />
            <stop offset="40%" stop-color="#0284c7" />
            <stop offset="72%" stop-color="#38bdf8" />
            <stop offset="100%" stop-color="#bae6fd" />
          </linearGradient>
          <linearGradient id="mainPeakGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#f1f5f9" />
            <stop offset="22%" stop-color="#94a3b8" />
            <stop offset="56%" stop-color="#64748b" />
            <stop offset="82%" stop-color="#475569" />
            <stop offset="100%" stop-color="#15803d" />
          </linearGradient>
          <linearGradient id="snowCapGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#ffffff" />
            <stop offset="100%" stop-color="#cbd5e1" />
          </linearGradient>
          <radialGradient id="summitGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#fde047" stop-opacity="0.7" />
            <stop offset="60%" stop-color="#f97316" stop-opacity="0.22" />
            <stop offset="100%" stop-color="#f97316" stop-opacity="0" />
          </radialGradient>
        </defs>

        <!-- Gökyüzü Arka Planı -->
        <rect x="0" y="0" width="900" height="2200" fill="url(#alpineSkyGrad)" />

        <!-- Zirve Yıldızları -->
        <g class="sky-stars" opacity="0.85">
          <circle cx="110" cy="95" r="2.5" fill="#fef9c3" />
          <circle cx="240" cy="60" r="2" fill="#ffffff" />
          <circle cx="340" cy="140" r="3" fill="#fde047" />
          <circle cx="585" cy="75" r="2.5" fill="#ffffff" />
          <circle cx="710" cy="130" r="3" fill="#fef08a" />
          <circle cx="810" cy="80" r="2" fill="#ffffff" />
          <circle cx="170" cy="210" r="2" fill="#e0f2fe" />
          <circle cx="775" cy="245" r="2.5" fill="#fef9c3" />
        </g>

        <!-- Güneş / Ay Işığı -->
        <circle cx="740" cy="430" r="64" fill="#fef08a" opacity="0.22" />
        <circle cx="740" cy="430" r="38" fill="#fde047" opacity="0.92" />

        <!-- Hareketli Bulutlar -->
        <g class="clouds-layer">
          <g transform="translate(80, 320)">
            <g class="cloud-drift cloud-slow">
              <ellipse cx="45" cy="24" rx="45" ry="18" fill="#ffffff" opacity="0.82" />
              <ellipse cx="22" cy="16" rx="26" ry="16" fill="#ffffff" opacity="0.88" />
              <ellipse cx="64" cy="18" rx="28" ry="15" fill="#ffffff" opacity="0.85" />
            </g>
          </g>
          <g transform="translate(560, 620)">
            <g class="cloud-drift cloud-med">
              <ellipse cx="55" cy="24" rx="54" ry="20" fill="#ffffff" opacity="0.78" />
              <ellipse cx="30" cy="16" rx="30" ry="18" fill="#ffffff" opacity="0.85" />
              <ellipse cx="78" cy="17" rx="32" ry="16" fill="#ffffff" opacity="0.82" />
            </g>
          </g>
          <g transform="translate(130, 1020)">
            <g class="cloud-drift cloud-fast">
              <ellipse cx="50" cy="22" rx="48" ry="18" fill="#ffffff" opacity="0.75" />
              <ellipse cx="28" cy="14" rx="26" ry="15" fill="#ffffff" opacity="0.82" />
              <ellipse cx="72" cy="16" rx="28" ry="14" fill="#ffffff" opacity="0.8" />
            </g>
          </g>
          <g transform="translate(610, 1380)">
            <g class="cloud-drift cloud-slow">
              <ellipse cx="48" cy="22" rx="46" ry="17" fill="#ffffff" opacity="0.72" />
              <ellipse cx="26" cy="15" rx="24" ry="14" fill="#ffffff" opacity="0.78" />
            </g>
          </g>
        </g>

        <!-- Uçan Kuşlar -->
        <g class="birds-layer" fill="none" stroke="#1e293b" stroke-width="2.5" stroke-linecap="round">
          <g transform="translate(180, 760)">
            <g class="bird-fly bird-1"><path d="M0,6 Q8,-4 16,4 Q24,-4 32,6" /></g>
          </g>
          <g transform="translate(225, 790) scale(0.75)">
            <g class="bird-fly bird-2"><path d="M0,6 Q8,-4 16,4 Q24,-4 32,6" /></g>
          </g>
          <g transform="translate(620, 1180) scale(0.9)">
            <g class="bird-fly bird-3"><path d="M0,6 Q8,-4 16,4 Q24,-4 32,6" /></g>
          </g>
          <g transform="translate(140, 1540) scale(0.85)">
            <g class="bird-fly bird-1"><path d="M0,6 Q8,-4 16,4 Q24,-4 32,6" /></g>
          </g>
        </g>

        <!-- Uzak Arka Plan Dağ Sırası (Parallax Derinlik) -->
        <g class="far-mountains">
          <polygon points="-40,2200 175,920 430,2200" fill="#1e3a5f" opacity="0.55" />
          <polygon points="175,920 125,1120 185,1085 232,1135" fill="#e2e8f0" opacity="0.65" />
          <polygon points="500,2200 760,840 960,2200" fill="#1e3a5f" opacity="0.55" />
          <polygon points="760,840 705,1055 768,1015 820,1065" fill="#e2e8f0" opacity="0.65" />
        </g>

        <!-- ANA TIRMANIŞ DAĞI -->
        <g class="main-mountain">
          <!-- Ana dağ silueti -->
          <polygon points="-30,2200 180,1450 280,820 390,340 450,210 515,340 625,820 730,1460 930,2200" fill="url(#mainPeakGrad)" stroke="#1e293b" stroke-width="3" />
          <!-- Gölge yüzeyi (2.5D derinlik) -->
          <polygon points="450,210 515,340 625,820 730,1460 930,2200 470,2200 490,1300 450,720" fill="#0f172a" opacity="0.18" />
          <!-- Kayalık yamaç dokuları -->
          <polygon points="270,1180 340,1040 420,1220 320,1300" fill="#475569" opacity="0.45" />
          <polygon points="560,1260 635,1090 670,1340 530,1390" fill="#334155" opacity="0.45" />
          <polygon points="325,790 415,670 465,860 355,910" fill="#64748b" opacity="0.4" />
          <!-- Zirve Kar Örtüsü -->
          <polygon points="450,210 388,345 346,545 415,495 458,565 510,505 562,550 514,342" fill="url(#snowCapGrad)" />
          <!-- Alt Etek Çayırları -->
          <path d="M-20,2200 L-20,1920 Q180,1840 450,1910 Q720,1830 920,1920 L920,2200 Z" fill="#16a34a" />
          <path d="M-20,2200 L-20,2030 Q260,1965 450,2020 Q680,1975 920,2030 L920,2200 Z" fill="#15803d" />
        </g>

        <!-- Çam Ormanları -->
        <g class="pine-forest">
          ${buildPineTreesSVG(pineTrees)}
        </g>

        <!-- Zirve Parlayan Kamp Ateşi & Bayrak -->
        <g class="summit-landmarks" transform="translate(450, 215)">
          <circle cx="0" cy="-12" r="88" fill="url(#summitGlow)" />
          <!-- Parlayan Zirve Bayrağı -->
          <g transform="translate(36, -54)">
            <line x1="0" y1="62" x2="0" y2="0" stroke="#f8fafc" stroke-width="4.5" stroke-linecap="round" />
            <circle cx="0" cy="0" r="4.5" fill="#fde047" />
            <path d="M2,4 L54,18 L2,34 Z" fill="#ef4444" stroke="#fef08a" stroke-width="2">
              <animate attributeName="d" values="M2,4 L54,18 L2,34 Z;M2,4 L50,23 L2,34 Z;M2,4 L54,18 L2,34 Z" dur="1.6s" repeatCount="indefinite" />
            </path>
            <polygon points="18,14 20,19 25,19 21,22 22,27 18,24 14,27 15,22 11,19 16,19" fill="#fef08a" />
          </g>
          <!-- Zirve Kamp Ateşi -->
          <g transform="translate(-44, 6)">
            <rect x="-14" y="2" width="28" height="6" rx="3" fill="#78350f" transform="rotate(14)" />
            <rect x="-14" y="2" width="28" height="6" rx="3" fill="#92400e" transform="rotate(-14)" />
            <path d="M-12,2 Q-4,-24 0,-30 Q6,-22 12,2 Z" fill="#f97316">
              <animate attributeName="d" values="M-12,2 Q-4,-24 0,-30 Q6,-22 12,2 Z;M-11,2 Q-2,-28 2,-34 Q8,-20 11,2 Z;M-12,2 Q-4,-24 0,-30 Q6,-22 12,2 Z" dur="0.45s" repeatCount="indefinite" />
            </path>
            <path d="M-6,2 Q0,-16 6,2 Z" fill="#fde047">
              <animate attributeName="d" values="M-6,2 Q0,-16 6,2 Z;M-5,2 Q1,-22 5,2 Z;M-6,2 Q0,-16 6,2 Z" dur="0.35s" repeatCount="indefinite" />
            </path>
          </g>
        </g>

        <!-- Tırmanış Rota Çizgisi -->
        <path d="${routeD}" fill="none" stroke="#ffffff" stroke-width="4" stroke-dasharray="10 10" opacity="0.52" />

        <!-- 15 Tırmanış İstasyonu -->
        <g id="stations-layer">
          ${stationsSVG}
        </g>

        <!-- Kanca & Halat Animasyon Katmanı -->
        <g id="rope-fx-layer" opacity="0">
          <line id="rope-fx-line" x1="450" y1="2045" x2="330" y2="1925" stroke="#fde047" stroke-width="4.5" stroke-linecap="round" />
          <g id="rope-fx-hook" transform="translate(330, 1925)">
            <path d="M-9,5 L0,-9 L9,5" fill="none" stroke="#e2e8f0" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" />
            <circle cx="0" cy="-9" r="3.5" fill="#fde047" />
          </g>
        </g>

        <!-- Diğer Sınıf Arkadaşları (Canlı Hayalet/Çok Oyunculu Dağcılar) -->
        <g id="peer-climbers-layer"></g>

        <!-- Parçacık Efekt Katmanı (Yıldızlar / Toz / Kıvılcım) -->
        <g id="particles-layer"></g>

        <!-- Ana Oyuncu Dağcı Katmanı -->
        <g id="player-climber-wrap" style="transform: translate(450px, 2045px)">
          <g id="player-climber-inner" transform="translate(-52, -108)"></g>
        </g>
      </svg>

      <!-- Havai Fişek Canvas (Zirve Kutlaması) -->
      <canvas id="fireworks-canvas" class="fireworks-canvas"></canvas>
    </div>
  `;

  const cameraEl = containerEl.querySelector("#mountain-camera");
  const svgEl = containerEl.querySelector(".mountain-world-svg");
  const playerWrap = containerEl.querySelector("#player-climber-wrap");
  const playerInner = containerEl.querySelector("#player-climber-inner");
  const ropeLayer = containerEl.querySelector("#rope-fx-layer");
  const ropeLine = containerEl.querySelector("#rope-fx-line");
  const ropeHook = containerEl.querySelector("#rope-fx-hook");
  const particlesLayer = containerEl.querySelector("#particles-layer");
  const peersLayer = containerEl.querySelector("#peer-climbers-layer");
  const fireworksCanvas = containerEl.querySelector("#fireworks-canvas");

  let currentStation = 0;
  let fireworksRaf = null;

  function updateStationStyles(station) {
    const nodes = containerEl.querySelectorAll(".station-node");
    nodes.forEach((node) => {
      const idx = Number(node.dataset.station);
      const ring = node.querySelector(".station-ring");
      if (!ring) return;
      if (idx < station) {
        ring.setAttribute("fill", "#10b981");
        ring.setAttribute("stroke", "#fef08a");
      } else if (idx === station) {
        ring.setAttribute("fill", "#f97316");
        ring.setAttribute("stroke", "#ffffff");
      } else {
        ring.setAttribute("fill", "#1e293b");
        ring.setAttribute("stroke", "#94a3b8");
      }
    });
  }

  function focusCameraOnStation(stationIdx, immediate = false) {
    const coord = STATION_COORDS[Math.max(0, Math.min(15, stationIdx))];
    // viewBox yüksekliği 2200; görünür alan yaklaşık %38'lik pencere
    // İstasyonu kameranın ortasına yakın konumlandır
    const targetRatio = Math.max(0, Math.min(1, (coord.y - 360) / (2200 - 760)));
    const translatePct = targetRatio * 64; // SVG yüksekliği %280 -> %0 (zirve) ile -%64 (etek) arası
    svgEl.style.transition = immediate ? "none" : "transform 0.9s cubic-bezier(0.22, 1, 0.36, 1)";
    svgEl.style.transform = `translateY(${-translatePct}%)`;
  }

  function setPlayerVisual(avatar, opts = {}) {
    playerInner.innerHTML = renderClimberSVG(avatar, {
      size: 104,
      state: opts.state || "idle",
      comboLevel: opts.comboLevel || 0,
      shielded: Boolean(opts.shielded)
    });
  }

  function placePlayerAtStation(stationIdx, avatar, opts = {}, immediate = false) {
    currentStation = Math.max(0, Math.min(15, stationIdx));
    const coord = STATION_COORDS[currentStation];
    playerWrap.style.transition = immediate ? "none" : "transform 0.72s cubic-bezier(0.22, 1.28, 0.36, 1)";
    playerWrap.style.transform = `translate(${coord.x}px, ${coord.y}px)`;
    setPlayerVisual(avatar, opts);
    updateStationStyles(currentStation);
    focusCameraOnStation(currentStation, immediate);
  }

  function spawnParticles(x, y, type = "stars") {
    const colors =
      type === "stars"
        ? ["#fde047", "#facc15", "#fb923c", "#ffffff", "#34d399"]
        : type === "shield"
          ? ["#38bdf8", "#bae6fd", "#ffffff", "#7dd3fc"]
          : ["#d6d3d1", "#a8a29e", "#78716c", "#e7e5e4"];
    const count = type === "stars" ? 18 : 14;
    const ns = "http://www.w3.org/2000/svg";
    const group = document.createElementNS(ns, "g");

    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
      const dist = (type === "dust" ? 30 : 48) + Math.random() * 48;
      const dx = Math.cos(angle) * dist;
      const dy = Math.sin(angle) * dist + (type === "dust" ? 18 : -16);
      const circle = document.createElementNS(ns, "circle");
      circle.setAttribute("cx", String(x));
      circle.setAttribute("cy", String(y));
      circle.setAttribute("r", String(type === "dust" ? 6 + Math.random() * 7 : 3.5 + Math.random() * 4));
      circle.setAttribute("fill", colors[i % colors.length]);
      circle.style.transition = "all 0.75s cubic-bezier(0.16, 1, 0.3, 1)";
      group.appendChild(circle);

      requestAnimationFrame(() => {
        circle.setAttribute("cx", String(x + dx));
        circle.setAttribute("cy", String(y + dy));
        circle.setAttribute("opacity", "0");
        circle.setAttribute("r", "1");
      });
    }

    particlesLayer.appendChild(group);
    setTimeout(() => group.remove(), 820);
  }

  function spawnFloatingText(x, y, text, color = "#fde047") {
    const ns = "http://www.w3.org/2000/svg";
    const el = document.createElementNS(ns, "text");
    el.setAttribute("x", String(x));
    el.setAttribute("y", String(y - 38));
    el.setAttribute("text-anchor", "middle");
    el.setAttribute("fill", color);
    el.setAttribute("stroke", "#0f172a");
    el.setAttribute("stroke-width", "5");
    el.setAttribute("paint-order", "stroke");
    el.setAttribute("font-size", "26");
    el.setAttribute("font-weight", "900");
    el.textContent = text;
    el.style.transition = "all 1.05s cubic-bezier(0.16, 1, 0.3, 1)";
    particlesLayer.appendChild(el);
    requestAnimationFrame(() => {
      el.setAttribute("y", String(y - 115));
      el.setAttribute("opacity", "0");
    });
    setTimeout(() => el.remove(), 1100);
  }

  /**
   * Doğru cevapta halat fırlatma + dinamik sıçrayış animasyonu
   */
  async function animateClimbTo(targetStation, avatar, opts = {}, floatingLabel = "+200m") {
    const from = STATION_COORDS[currentStation];
    const to = STATION_COORDS[Math.max(0, Math.min(15, targetStation))];

    // 1) Halatı hedef kayaya fırlat
    ropeLine.setAttribute("x1", String(from.x));
    ropeLine.setAttribute("y1", String(from.y - 45));
    ropeLine.setAttribute("x2", String(to.x));
    ropeLine.setAttribute("y2", String(to.y + 4));
    ropeHook.setAttribute("transform", `translate(${to.x}, ${to.y + 4})`);
    ropeLayer.setAttribute("opacity", "1");

    setPlayerVisual(avatar, { ...opts, state: "climbing" });

    await new Promise((r) => setTimeout(r, 170));

    // 2) Dağcı yukarı sıçrar
    currentStation = to.station;
    playerWrap.style.transition = "transform 0.65s cubic-bezier(0.22, 1.25, 0.36, 1)";
    playerWrap.style.transform = `translate(${to.x}px, ${to.y}px)`;
    updateStationStyles(currentStation);
    focusCameraOnStation(currentStation, false);

    // 3) Yıldız partikülleri & +200m yazısı
    spawnParticles(to.x, to.y - 10, "stars");
    spawnFloatingText(to.x, to.y, floatingLabel, opts.comboLevel >= 1 ? "#fb923c" : "#fde047");

    await new Promise((r) => setTimeout(r, 620));
    ropeLayer.setAttribute("opacity", "0");
    setPlayerVisual(avatar, {
      ...opts,
      state: currentStation === 15 ? "celebrate" : "holding"
    });
  }

  /**
   * Yanlış cevapta kayma, halatla aşağı sarkma ve toz bulutu efekti
   */
  async function animateSlip(avatar, opts = {}) {
    const curr = STATION_COORDS[currentStation];
    // Emniyet halatı mevcut noktaya bağlı kalsın
    ropeLine.setAttribute("x1", String(curr.x));
    ropeLine.setAttribute("y1", String(curr.y));
    ropeLine.setAttribute("x2", String(curr.x));
    ropeLine.setAttribute("y2", String(curr.y + 72));
    ropeHook.setAttribute("transform", `translate(${curr.x}, ${curr.y})`);
    ropeLayer.setAttribute("opacity", "1");

    setPlayerVisual(avatar, { ...opts, state: "panic" });
    spawnParticles(curr.x, curr.y + 12, "dust");
    spawnFloatingText(curr.x, curr.y, "Kaydın! -1 Halat", "#fca5a5");

    // Birkaç metre aşağı sark
    playerWrap.style.transition = "transform 0.35s cubic-bezier(0.55, 0.05, 0.67, 0.19)";
    playerWrap.style.transform = `translate(${curr.x + 10}px, ${curr.y + 72}px)`;

    await new Promise((r) => setTimeout(r, 560));

    // Tekrar basamağa tutunarak çekil
    playerWrap.style.transition = "transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)";
    playerWrap.style.transform = `translate(${curr.x}px, ${curr.y}px)`;
    await new Promise((r) => setTimeout(r, 520));
    ropeLayer.setAttribute("opacity", "0");
    setPlayerVisual(avatar, { ...opts, state: "holding" });
  }

  /**
   * Çelik Kanca kalkanı yanlış kayayı engellediğinde parlama efekti
   */
  function animateShieldSave(avatar, opts = {}) {
    const curr = STATION_COORDS[currentStation];
    spawnParticles(curr.x, curr.y - 25, "shield");
    spawnFloatingText(curr.x, curr.y, "🛡️ Kalkan Korudu!", "#7dd3fc");
    setPlayerVisual(avatar, { ...opts, state: "holding", shielded: false });
  }

  /**
   * Aynı şubedeki diğer tırmanan öğrencileri arka planda canlı gösterir
   */
  function updatePeerClimbers(peers, selfId) {
    if (!peersLayer) return;
    const others = (peers || []).filter((p) => p.id !== selfId).slice(0, 12);
    peersLayer.innerHTML = others
      .map((p, idx) => {
        const st = STATION_COORDS[Math.max(0, Math.min(15, p.station || 0))];
        const offsetX = ((idx % 2 === 0 ? 1 : -1) * (36 + (idx % 3) * 18));
        const safeName = String(p.name || "").slice(0, 10).replace(/[<>&"]/g, "");
        return `
          <g class="peer-climber" transform="translate(${st.x + offsetX}, ${st.y - 12})" opacity="0.82">
            <g transform="translate(-24, -50)">
              ${renderClimberSVG(p.avatar, { size: 48, state: p.status === "summit" ? "celebrate" : "holding" })}
            </g>
            <rect x="-32" y="2" width="64" height="16" rx="8" fill="rgba(15,23,42,0.78)" />
            <text x="0" y="13" text-anchor="middle" fill="#e2e8f0" font-size="9.5" font-weight="700">${safeName}</text>
          </g>
        `;
      })
      .join("");
  }

  /**
   * Zirve havai fişek kutlamasını başlatır
   */
  function startFireworks() {
    stopFireworks();
    const canvas = fireworksCanvas;
    const ctx = canvas.getContext("2d");
    const resize = () => {
      canvas.width = cameraEl.clientWidth || 600;
      canvas.height = cameraEl.clientHeight || 500;
    };
    resize();

    const sparks = [];
    const palette = ["#fde047", "#f97316", "#38bdf8", "#a855f7", "#34d399", "#fb7185"];

    function burst() {
      const cx = canvas.width * (0.18 + Math.random() * 0.64);
      const cy = canvas.height * (0.12 + Math.random() * 0.42);
      const color = palette[Math.floor(Math.random() * palette.length)];
      for (let i = 0; i < 34; i++) {
        const angle = (Math.PI * 2 * i) / 34 + Math.random() * 0.2;
        const speed = 1.6 + Math.random() * 3.8;
        sparks.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1,
          color,
          r: 2 + Math.random() * 2.5
        });
      }
    }

    burst();
    let tick = 0;

    function loop() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      tick++;
      if (tick % 36 === 0 && tick < 280) {
        burst();
      }
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.vy += 0.055;
        s.life -= 0.016;
        if (s.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = s.life;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      if (tick < 340 || sparks.length > 0) {
        fireworksRaf = requestAnimationFrame(loop);
      }
    }
    fireworksRaf = requestAnimationFrame(loop);
  }

  function stopFireworks() {
    if (fireworksRaf) {
      cancelAnimationFrame(fireworksRaf);
      fireworksRaf = null;
    }
    const ctx = fireworksCanvas.getContext("2d");
    ctx.clearRect(0, 0, fireworksCanvas.width, fireworksCanvas.height);
  }

  return {
    placePlayerAtStation,
    animateClimbTo,
    animateSlip,
    animateShieldSave,
    setPlayerVisual,
    updatePeerClimbers,
    startFireworks,
    stopFireworks
  };
}

/**
 * Öğretmen Akıllı Tahta Projeksiyon Modu: Tüm sınıfın canlı tırmanış haritası
 */
export function renderTeacherMountainSVG(players = []) {
  const routeD = buildRoutePath(PROJECTION_STATIONS);

  // Aynı istasyondaki öğrencileri yatay dağıtarak üst üste binmelerini önle
  const byStation = new Map();
  for (const p of players) {
    const st = Math.max(0, Math.min(15, Number(p.station) || 0));
    if (!byStation.has(st)) byStation.set(st, []);
    byStation.get(st).push(p);
  }

  const climbersSVG = [];
  for (const [stIdx, group] of byStation.entries()) {
    const base = PROJECTION_STATIONS[stIdx];
    const count = group.length;
    group.forEach((p, i) => {
      const spread = Math.min(54, 240 / Math.max(1, count));
      const offsetX = (i - (count - 1) / 2) * spread;
      const offsetY = (i % 2 === 0 ? 0 : -14);
      const safeName = String(p.name || "Öğrenci").slice(0, 12).replace(/[<>&"]/g, "");
      const state = p.status === "summit" ? "celebrate" : p.status === "camp" ? "idle" : "holding";
      const comboLevel = (p.combo || 0) >= 5 ? 2 : (p.combo || 0) >= 3 ? 1 : 0;
      const statusTag = p.status === "summit" ? "🚩" : p.status === "camp" ? "⛺" : "";
      climbersSVG.push(`
        <g class="teacher-climber" transform="translate(${base.x + offsetX}, ${base.y + offsetY})">
          <g transform="translate(-26, -54)">
            ${renderClimberSVG(p.avatar, { size: 52, state, comboLevel })}
          </g>
          <rect x="-42" y="2" width="84" height="20" rx="10" fill="${p.status === "summit" ? "#15803d" : "#0f172a"}" stroke="#ffffff" stroke-width="1.4" opacity="0.92" />
          <text x="0" y="15" text-anchor="middle" fill="#ffffff" font-size="10.5" font-weight="800">${statusTag} ${safeName}</text>
        </g>
      `);
    });
  }

  const stationDots = PROJECTION_STATIONS.map((s) => {
    if (s.station === 0) return "";
    return `
      <g transform="translate(${s.x}, ${s.y})">
        <ellipse cx="0" cy="7" rx="22" ry="7" fill="${s.station === 15 ? "#fef08a" : "#475569"}" stroke="#1e293b" stroke-width="1.6" />
        <circle cx="0" cy="4" r="9" fill="${s.station === 15 ? "#f59e0b" : "#1e293b"}" stroke="#cbd5e1" stroke-width="1.5" />
        <text x="0" y="7.5" text-anchor="middle" fill="#ffffff" font-size="9" font-weight="800">${s.station}</text>
      </g>
    `;
  }).join("");

  return `
    <svg class="teacher-mountain-svg" viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="tSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#0f172a" />
          <stop offset="32%" stop-color="#0369a1" />
          <stop offset="76%" stop-color="#38bdf8" />
          <stop offset="100%" stop-color="#bae6fd" />
        </linearGradient>
        <linearGradient id="tPeak" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#f8fafc" />
          <stop offset="28%" stop-color="#94a3b8" />
          <stop offset="72%" stop-color="#475569" />
          <stop offset="100%" stop-color="#15803d" />
        </linearGradient>
      </defs>
      <rect width="1200" height="700" fill="url(#tSky)" />
      <!-- Bulutlar -->
      <g opacity="0.8">
        <ellipse cx="180" cy="145" rx="68" ry="22" fill="#ffffff" />
        <ellipse cx="150" cy="135" rx="34" ry="18" fill="#ffffff" />
        <ellipse cx="990" cy="180" rx="74" ry="24" fill="#ffffff" />
        <ellipse cx="955" cy="168" rx="38" ry="18" fill="#ffffff" />
        <ellipse cx="260" cy="340" rx="52" ry="18" fill="#ffffff" opacity="0.65" />
      </g>
      <!-- Uzak dağlar -->
      <polygon points="-20,700 220,250 480,700" fill="#1e3a5f" opacity="0.45" />
      <polygon points="730,700 990,220 1230,700" fill="#1e3a5f" opacity="0.45" />
      <!-- Ana Dağ -->
      <polygon points="100,700 340,390 490,190 600,82 710,190 860,390 1100,700" fill="url(#tPeak)" stroke="#1e293b" stroke-width="3" />
      <polygon points="600,82 518,166 492,226 555,198 602,228 648,198 708,226 682,166" fill="#ffffff" />
      <!-- Alt etek çayır & çamlar -->
      <path d="M0,700 L0,615 Q300,580 600,610 Q900,578 1200,615 L1200,700 Z" fill="#16a34a" />
      ${buildPineTreesSVG([
        { x: 110, y: 635, s: 1.1 },
        { x: 195, y: 650, s: 0.95 },
        { x: 280, y: 630, s: 0.85 },
        { x: 920, y: 635, s: 0.9 },
        { x: 1015, y: 648, s: 1.05 },
        { x: 1105, y: 632, s: 1.15 }
      ])}
      <!-- Zirve Bayrağı ve Kamp Ateşi -->
      <g transform="translate(600, 82)">
        <line x1="22" y1="6" x2="22" y2="-40" stroke="#ffffff" stroke-width="3.5" />
        <path d="M24,-38 L62,-26 L24,-14 Z" fill="#ef4444" stroke="#fde047" stroke-width="1.5" />
        <path d="M-26,6 Q-22,-12 -18,-16 Q-14,-12 -10,6 Z" fill="#f97316" />
        <path d="M-22,6 Q-18,-6 -14,6 Z" fill="#fde047" />
      </g>
      <!-- Rota -->
      <path d="${routeD}" fill="none" stroke="#ffffff" stroke-width="3" stroke-dasharray="8 8" opacity="0.55" />
      ${stationDots}
      <!-- Canlı Öğrenci Dağcıları -->
      ${climbersSVG.join("")}
    </svg>
  `;
}
