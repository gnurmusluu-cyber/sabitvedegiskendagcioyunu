/**
 * Kod Zirvesi – Dağcı Avatar Stüdyosu ve SVG Karakter Motoru
 */

export const AVATAR_COLORS = [
  { id: "orange", label: "Turuncu", main: "#f97316", dark: "#c2410c", light: "#fdba74", accent: "#fef3c7" },
  { id: "ice", label: "Buz Mavisi", main: "#38bdf8", dark: "#0369a1", light: "#bae6fd", accent: "#e0f2fe" },
  { id: "emerald", label: "Zümrüt Yeşili", main: "#10b981", dark: "#047857", light: "#6ee7b7", accent: "#d1fae5" },
  { id: "purple", label: "Mor", main: "#a855f7", dark: "#6b21a8", light: "#d8b4fe", accent: "#f3e8ff" },
  { id: "red", label: "Kırmızı", main: "#ef4444", dark: "#b91c1c", light: "#fca5a5", accent: "#fee2e2" }
];

export const AVATAR_HATS = [
  { id: "helmet", label: "Tırmanış Kaskı", icon: "⛑️" },
  { id: "beanie", label: "Kış Beresi", icon: "🧶" },
  { id: "explorer", label: "Kâşif Şapkası", icon: "🤠" },
  { id: "headphones", label: "Kulaklık", icon: "🎧" }
];

export const AVATAR_GEARS = [
  { id: "backpack", label: "Kamp Çantası", icon: "🎒" },
  { id: "jetpack", label: "Jet-Pack", icon: "🚀" },
  { id: "flagpack", label: "Bayraklı Çanta", icon: "🚩" },
  { id: "ropeset", label: "İp Seti", icon: "🪢" }
];

export const DEFAULT_AVATAR = {
  color: "orange",
  hat: "helmet",
  gear: "backpack"
};

export function getColorPalette(colorId) {
  return AVATAR_COLORS.find((c) => c.id === colorId) || AVATAR_COLORS[0];
}

/**
 * Özelleştirilmiş SVG Dağcı karakterini döndürür.
 * @param {object} avatar { color, hat, gear }
 * @param {object} opts { state: 'idle'|'climbing'|'holding'|'panic'|'celebrate', comboLevel: 0|1|2, shielded: boolean, size: number, className: string }
 */
export function renderClimberSVG(avatar = DEFAULT_AVATAR, opts = {}) {
  const pal = getColorPalette(avatar?.color);
  const hat = avatar?.hat || "helmet";
  const gear = avatar?.gear || "backpack";
  const state = opts.state || "idle";
  const comboLevel = opts.comboLevel || 0;
  const shielded = Boolean(opts.shielded);
  const size = opts.size || 120;
  const className = opts.className || "";

  // Kombo ateşi aurası (3+ doğru: turuncu ateş, 5+ doğru: altın-mor süper aura)
  let comboAuraSVG = "";
  if (comboLevel >= 1) {
    const outerColor = comboLevel >= 2 ? "#f43f5e" : "#f97316";
    const innerColor = comboLevel >= 2 ? "#fde047" : "#fbbf24";
    comboAuraSVG = `
      <g class="climber-combo-aura">
        <ellipse cx="60" cy="72" rx="46" ry="52" fill="${outerColor}" opacity="0.22">
          <animate attributeName="rx" values="43;49;43" dur="0.7s" repeatCount="indefinite" />
          <animate attributeName="ry" values="50;56;50" dur="0.7s" repeatCount="indefinite" />
        </ellipse>
        <path d="M22,102 Q14,72 30,52 Q24,70 34,82 Z" fill="${outerColor}" opacity="0.82">
          <animateTransform attributeName="transform" type="translate" values="0,0; 0,-6; 0,0" dur="0.45s" repeatCount="indefinite" />
        </path>
        <path d="M98,102 Q106,72 90,52 Q96,70 86,82 Z" fill="${outerColor}" opacity="0.82">
          <animateTransform attributeName="transform" type="translate" values="0,0; 0,-6; 0,0" dur="0.45s" begin="0.15s" repeatCount="indefinite" />
        </path>
        <path d="M38,118 Q60,136 82,118 Q70,126 60,114 Q50,126 38,118 Z" fill="${innerColor}" opacity="0.9">
          <animateTransform attributeName="transform" type="scale" additive="sum" values="1 1; 1.05 1.15; 1 1" dur="0.35s" repeatCount="indefinite" />
        </path>
      </g>
    `;
  }

  // Çelik Kanca Kalkan aurası
  const shieldSVG = shielded
    ? `
      <g class="climber-shield-aura">
        <circle cx="60" cy="68" r="54" fill="rgba(56,189,248,0.14)" stroke="#38bdf8" stroke-width="3.5" stroke-dasharray="10 5">
          <animateTransform attributeName="transform" type="rotate" from="0 60 68" to="360 60 68" dur="8s" repeatCount="indefinite" />
        </circle>
        <circle cx="60" cy="68" r="49" fill="none" stroke="#bae6fd" stroke-width="1.5" opacity="0.7" />
      </g>
    `
    : "";

  // Ekipman / Sırt Çantası (gövdenin arkasında)
  let gearSVG = "";
  if (gear === "backpack") {
    gearSVG = `
      <g class="climber-gear">
        <rect x="26" y="64" width="68" height="36" rx="12" fill="#475569" stroke="#1e293b" stroke-width="2.5" />
        <rect x="28" y="56" width="64" height="12" rx="6" fill="#eab308" stroke="#854d0e" stroke-width="2" />
        <line x1="40" y1="56" x2="40" y2="68" stroke="#854d0e" stroke-width="2.5" />
        <line x1="80" y1="56" x2="80" y2="68" stroke="#854d0e" stroke-width="2.5" />
      </g>
    `;
  } else if (gear === "jetpack") {
    const flameVisible = comboLevel >= 1 || state === "climbing" || state === "celebrate";
    gearSVG = `
      <g class="climber-gear">
        <rect x="24" y="62" width="16" height="38" rx="8" fill="#94a3b8" stroke="#1e293b" stroke-width="2.5" />
        <rect x="80" y="62" width="16" height="38" rx="8" fill="#94a3b8" stroke="#1e293b" stroke-width="2.5" />
        <rect x="27" y="72" width="10" height="8" rx="2" fill="#ef4444" />
        <rect x="83" y="72" width="10" height="8" rx="2" fill="#ef4444" />
        <path d="M26,100 L38,100 L35,107 L29,107 Z" fill="#334155" />
        <path d="M82,100 L94,100 L91,107 L85,107 Z" fill="#334155" />
        ${
          flameVisible
            ? `
            <path d="M28,107 Q32,126 36,107 Z" fill="#f97316">
              <animate attributeName="d" values="M28,107 Q32,124 36,107 Z;M28,107 Q32,132 36,107 Z;M28,107 Q32,124 36,107 Z" dur="0.22s" repeatCount="indefinite" />
            </path>
            <path d="M84,107 Q88,126 92,107 Z" fill="#f97316">
              <animate attributeName="d" values="M84,107 Q88,124 92,107 Z;M84,107 Q88,132 92,107 Z;M84,107 Q88,124 92,107 Z" dur="0.22s" repeatCount="indefinite" />
            </path>
            <path d="M30,107 Q32,118 34,107 Z" fill="#fef08a" />
            <path d="M86,107 Q88,118 90,107 Z" fill="#fef08a" />
          `
            : `<circle cx="32" cy="110" r="3" fill="#fb923c" opacity="0.7" /><circle cx="88" cy="110" r="3" fill="#fb923c" opacity="0.7" />`
        }
      </g>
    `;
  } else if (gear === "flagpack") {
    gearSVG = `
      <g class="climber-gear">
        <rect x="28" y="65" width="64" height="34" rx="11" fill="#334155" stroke="#0f172a" stroke-width="2.5" />
        <line x1="88" y1="70" x2="96" y2="20" stroke="#cbd5e1" stroke-width="3.2" stroke-linecap="round" />
        <path d="M96,21 L118,28 L94,38 Z" fill="${pal.main}" stroke="#ffffff" stroke-width="1.5">
          <animate attributeName="d" values="M96,21 L118,28 L94,38 Z;M96,21 L115,32 L94,38 Z;M96,21 L118,28 L94,38 Z" dur="1.4s" repeatCount="indefinite" />
        </path>
      </g>
    `;
  } else if (gear === "ropeset") {
    gearSVG = `
      <g class="climber-gear">
        <rect x="30" y="66" width="60" height="33" rx="10" fill="#57534e" stroke="#1c1917" stroke-width="2.5" />
        <ellipse cx="92" cy="78" rx="10" ry="14" fill="none" stroke="#f59e0b" stroke-width="4.5" />
        <ellipse cx="92" cy="78" rx="6" ry="10" fill="none" stroke="#fde68a" stroke-width="2.5" />
        <rect x="22" y="72" width="10" height="16" rx="5" fill="none" stroke="#38bdf8" stroke-width="3" />
      </g>
    `;
  }

  // Kol pozisyonları duruma göre değişir
  let armsSVG = "";
  if (state === "climbing" || state === "celebrate") {
    // İki kol havada dinamik tutunma/sevinç
    armsSVG = `
      <path d="M40,72 Q24,54 24,36" fill="none" stroke="${pal.dark}" stroke-width="11" stroke-linecap="round" />
      <path d="M40,72 Q24,54 24,36" fill="none" stroke="${pal.main}" stroke-width="7.5" stroke-linecap="round" />
      <circle cx="24" cy="34" r="6" fill="#fed7aa" stroke="#7c2d12" stroke-width="1.8" />
      <path d="M80,72 Q96,54 96,36" fill="none" stroke="${pal.dark}" stroke-width="11" stroke-linecap="round" />
      <path d="M80,72 Q96,54 96,36" fill="none" stroke="${pal.main}" stroke-width="7.5" stroke-linecap="round" />
      <circle cx="96" cy="34" r="6" fill="#fed7aa" stroke="#7c2d12" stroke-width="1.8" />
    `;
  } else if (state === "panic") {
    // Panik halinde yanlara açılmış çırpınan kollar
    armsSVG = `
      <path d="M40,72 Q18,62 14,48" fill="none" stroke="${pal.dark}" stroke-width="11" stroke-linecap="round" />
      <path d="M40,72 Q18,62 14,48" fill="none" stroke="${pal.main}" stroke-width="7.5" stroke-linecap="round" />
      <circle cx="14" cy="46" r="6" fill="#fed7aa" stroke="#7c2d12" stroke-width="1.8" />
      <path d="M80,72 Q102,62 106,48" fill="none" stroke="${pal.dark}" stroke-width="11" stroke-linecap="round" />
      <path d="M80,72 Q102,62 106,48" fill="none" stroke="${pal.main}" stroke-width="7.5" stroke-linecap="round" />
      <circle cx="106" cy="46" r="6" fill="#fed7aa" stroke="#7c2d12" stroke-width="1.8" />
    `;
  } else if (state === "holding") {
    // Bir kol yukarı tutunuyor, diğeri belde
    armsSVG = `
      <path d="M40,72 Q24,56 26,40" fill="none" stroke="${pal.dark}" stroke-width="11" stroke-linecap="round" />
      <path d="M40,72 Q24,56 26,40" fill="none" stroke="${pal.main}" stroke-width="7.5" stroke-linecap="round" />
      <circle cx="26" cy="38" r="6" fill="#fed7aa" stroke="#7c2d12" stroke-width="1.8" />
      <path d="M80,74 Q94,82 88,92" fill="none" stroke="${pal.dark}" stroke-width="11" stroke-linecap="round" />
      <path d="M80,74 Q94,82 88,92" fill="none" stroke="${pal.main}" stroke-width="7.5" stroke-linecap="round" />
      <circle cx="88" cy="92" r="5.5" fill="#fed7aa" stroke="#7c2d12" stroke-width="1.8" />
    `;
  } else {
    // Idle: neşeli duruş
    armsSVG = `
      <path d="M40,74 Q26,82 28,94" fill="none" stroke="${pal.dark}" stroke-width="11" stroke-linecap="round" />
      <path d="M40,74 Q26,82 28,94" fill="none" stroke="${pal.main}" stroke-width="7.5" stroke-linecap="round" />
      <circle cx="28" cy="95" r="5.8" fill="#fed7aa" stroke="#7c2d12" stroke-width="1.8" />
      <path d="M80,74 Q94,82 92,94" fill="none" stroke="${pal.dark}" stroke-width="11" stroke-linecap="round" />
      <path d="M80,74 Q94,82 92,94" fill="none" stroke="${pal.main}" stroke-width="7.5" stroke-linecap="round" />
      <circle cx="92" cy="95" r="5.8" fill="#fed7aa" stroke="#7c2d12" stroke-width="1.8" />
    `;
  }

  // Yüz ifadeleri
  let faceSVG = "";
  if (state === "panic") {
    faceSVG = `
      <circle cx="51" cy="47" r="5" fill="#ffffff" stroke="#1e293b" stroke-width="1.8" />
      <circle cx="51" cy="48" r="2.2" fill="#0f172a" />
      <circle cx="69" cy="47" r="5" fill="#ffffff" stroke="#1e293b" stroke-width="1.8" />
      <circle cx="69" cy="48" r="2.2" fill="#0f172a" />
      <ellipse cx="60" cy="57" rx="4.5" ry="5.5" fill="#991b1b" stroke="#1e293b" stroke-width="1.5" />
      <path d="M44,40 L53,42" stroke="#1e293b" stroke-width="2" stroke-linecap="round" />
      <path d="M76,40 L67,42" stroke="#1e293b" stroke-width="2" stroke-linecap="round" />
      <path d="M78,38 Q84,42 80,48" fill="#38bdf8" opacity="0.85" />
    `;
  } else if (state === "celebrate") {
    faceSVG = `
      <path d="M47,47 Q51,42 55,47" fill="none" stroke="#0f172a" stroke-width="2.6" stroke-linecap="round" />
      <path d="M65,47 Q69,42 73,47" fill="none" stroke="#0f172a" stroke-width="2.6" stroke-linecap="round" />
      <circle cx="46" cy="52" r="3.4" fill="#fb7185" opacity="0.6" />
      <circle cx="74" cy="52" r="3.4" fill="#fb7185" opacity="0.6" />
      <path d="M52,53 Q60,63 68,53 Z" fill="#ef4444" stroke="#0f172a" stroke-width="1.6" />
    `;
  } else {
    faceSVG = `
      <circle cx="51" cy="47" r="3.3" fill="#0f172a" />
      <circle cx="52.2" cy="45.8" r="1.1" fill="#ffffff" />
      <circle cx="69" cy="47" r="3.3" fill="#0f172a" />
      <circle cx="70.2" cy="45.8" r="1.1" fill="#ffffff" />
      <circle cx="45" cy="52" r="3" fill="#fb7185" opacity="0.5" />
      <circle cx="75" cy="52" r="3" fill="#fb7185" opacity="0.5" />
      <path d="M53,54 Q60,60 67,54" fill="none" stroke="#0f172a" stroke-width="2.3" stroke-linecap="round" />
    `;
  }

  // Başlık / Kask
  let hatSVG = "";
  if (hat === "helmet") {
    hatSVG = `
      <g class="climber-hat">
        <path d="M37,41 C37,22 83,22 83,41 Z" fill="${pal.main}" stroke="#1e293b" stroke-width="2.4" />
        <path d="M35,40 L85,40" stroke="#1e293b" stroke-width="3" stroke-linecap="round" />
        <path d="M44,32 Q60,26 76,32" fill="none" stroke="${pal.light}" stroke-width="3" stroke-linecap="round" />
        <!-- Kafa feneri -->
        <rect x="53" y="29" width="14" height="9" rx="3" fill="#334155" stroke="#0f172a" stroke-width="1.6" />
        <circle cx="60" cy="33.5" r="3.2" fill="#fef08a" />
      </g>
    `;
  } else if (hat === "beanie") {
    hatSVG = `
      <g class="climber-hat">
        <circle cx="60" cy="18" r="7" fill="${pal.accent}" stroke="#1e293b" stroke-width="2" />
        <path d="M38,40 C38,21 82,21 82,40 Z" fill="${pal.dark}" stroke="#1e293b" stroke-width="2.4" />
        <rect x="36" y="34" width="48" height="9" rx="4.5" fill="${pal.light}" stroke="#1e293b" stroke-width="2.2" />
        <line x1="46" y1="34" x2="46" y2="43" stroke="${pal.dark}" stroke-width="1.8" />
        <line x1="55" y1="34" x2="55" y2="43" stroke="${pal.dark}" stroke-width="1.8" />
        <line x1="65" y1="34" x2="65" y2="43" stroke="${pal.dark}" stroke-width="1.8" />
        <line x1="74" y1="34" x2="74" y2="43" stroke="${pal.dark}" stroke-width="1.8" />
      </g>
    `;
  } else if (hat === "explorer") {
    hatSVG = `
      <g class="climber-hat">
        <ellipse cx="60" cy="37" rx="33" ry="6.5" fill="#92400e" stroke="#451a03" stroke-width="2.2" />
        <path d="M43,36 C44,18 76,18 77,36 Z" fill="#b45309" stroke="#451a03" stroke-width="2.2" />
        <path d="M43,33 Q60,36 77,33" fill="none" stroke="${pal.main}" stroke-width="4" />
      </g>
    `;
  } else if (hat === "headphones") {
    hatSVG = `
      <g class="climber-hat">
        <!-- Sevimli saç tutamı -->
        <path d="M42,36 Q52,25 63,31 Q71,24 78,36 Q66,33 58,35 Q49,33 42,36 Z" fill="#451a03" />
        <!-- Kulaklık bandı -->
        <path d="M36,46 C36,19 84,19 84,46" fill="none" stroke="#1e293b" stroke-width="5" stroke-linecap="round" />
        <path d="M36,46 C36,19 84,19 84,46" fill="none" stroke="${pal.main}" stroke-width="2.5" stroke-linecap="round" />
        <rect x="31" y="40" width="9" height="16" rx="4.5" fill="${pal.main}" stroke="#0f172a" stroke-width="2" />
        <rect x="80" y="40" width="9" height="16" rx="4.5" fill="${pal.main}" stroke="#0f172a" stroke-width="2" />
      </g>
    `;
  }

  return `
    <svg class="climber-svg climber-state-${state} ${className}" width="${size}" height="${size}" viewBox="0 0 120 132" xmlns="http://www.w3.org/2000/svg" aria-label="Dağcı karakteri">
      ${comboAuraSVG}
      ${shieldSVG}
      ${gearSVG}
      <!-- Bacaklar & Tırmanış Botları -->
      <g class="climber-legs">
        <rect x="44" y="97" width="12" height="17" rx="5" fill="#1e293b" />
        <rect x="64" y="97" width="12" height="17" rx="5" fill="#1e293b" />
        <rect x="41" y="110" width="17" height="10" rx="4.5" fill="#78350f" stroke="#1e293b" stroke-width="2" />
        <rect x="62" y="110" width="17" height="10" rx="4.5" fill="#78350f" stroke="#1e293b" stroke-width="2" />
      </g>
      <!-- Gövde (Mont & Tırmanış Kemeri) -->
      <g class="climber-torso">
        <rect x="38" y="64" width="44" height="38" rx="14" fill="${pal.main}" stroke="#1e293b" stroke-width="2.5" />
        <line x1="60" y1="66" x2="60" y2="101" stroke="${pal.dark}" stroke-width="2.4" />
        <!-- Tırmanış emniyet kemeri -->
        <rect x="38" y="88" width="44" height="7" rx="2" fill="#334155" />
        <rect x="54" y="87" width="12" height="9" rx="2.5" fill="#facc15" stroke="#1e293b" stroke-width="1.5" />
        <!-- Çanta askıları -->
        <path d="M46,65 L46,88" stroke="#1e293b" stroke-width="3.2" stroke-linecap="round" />
        <path d="M74,65 L74,88" stroke="#1e293b" stroke-width="3.2" stroke-linecap="round" />
      </g>
      <!-- Kollar -->
      ${armsSVG}
      <!-- Kafa -->
      <g class="climber-head">
        <circle cx="60" cy="47" r="20" fill="#fed7aa" stroke="#7c2d12" stroke-width="2.2" />
        ${faceSVG}
        ${hatSVG}
      </g>
    </svg>
  `;
}
