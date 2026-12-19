/**
 * One illustration per product type, in the brand's flat style (same 400×260 frame as the area art).
 * These are drawings, not photos of a specific model: a licensed photo set in the admin panel replaces them.
 */
import { makeExtraArt } from "./product-art-extra";

const C = {
  forest: "#183d32",
  leaf: "#5b8c65",
  leafLight: "#8fbf7f",
  sand: "#f4f1e8",
  ink: "#292e2b",
  sun: "#e8a530",
  sunLight: "#f6c85f",
  panel: "#1f4f80",
  panelLine: "#8fc3ef",
  water: "#2f8fc4",
  waterLight: "#5fb6e3",
  waterPale: "#bfe3f5",
  wood: "#8a5a35",
  woodLight: "#b07a4c",
  red: "#c8553d",
  metal: "#9aa5a0",
  metalDark: "#5d6763",
  white: "#fffdf7",
};

const BG = { energy: "#f6efdc", water: "#e6f1ec", food: "#eef2df", housing: "#f1ece0" } as const;

type Area = keyof typeof BG;
type Art = { area: Area; body: React.ReactNode };

const ground = (fill = C.leaf, y = 205) => <path d={`M0 ${y} C110 ${y - 22} 270 ${y + 10} 400 ${y - 14} L400 260 L0 260Z`} fill={fill} />;
const sun = (cx = 330, cy = 62, r = 30) => (
  <g>
    <circle cx={cx} cy={cy} r={r * 1.7} fill={C.sun} opacity="0.15" />
    <circle cx={cx} cy={cy} r={r} fill={C.sun} />
  </g>
);

const ART: Record<string, Art> = {
  tomato: {
    area: "food",
    body: (
      <>
        {sun(336, 56, 26)}
        {ground(C.leaf, 214)}
        <path d="M120 222 V60 M280 222 V60" stroke={C.wood} strokeWidth="7" strokeLinecap="round" />
        {[120, 280].map((x) => (
          <g key={x}>
            <path d={`M${x} 214 C${x - 30} 170 ${x + 30} 130 ${x} 86`} stroke={C.forest} strokeWidth="6" fill="none" strokeLinecap="round" />
            {[[-34, 180, -1], [30, 150, 1], [-30, 118, -1], [26, 96, 1]].map(([dx, y, f], i) => (
              <path key={i} d={`M${x} ${y} c${18 * f} -6 ${30 * f} -2 ${36 * f + (dx as number) * 0} 10 c${-14 * f} 8 ${-28 * f} 6 ${-36 * f} -10Z`} fill={i % 2 ? C.leafLight : C.leaf} />
            ))}
          </g>
        ))}
        {[[102, 160, 17], [138, 134, 15], [110, 110, 13], [262, 172, 18], [298, 140, 15], [268, 112, 12]].map(([x, y, r], i) => (
          <g key={i}>
            <circle cx={x} cy={y} r={r} fill={i === 5 ? "#e9a23b" : C.red} />
            <circle cx={x - r * 0.35} cy={y - r * 0.35} r={r * 0.28} fill="#fff" opacity="0.35" />
            <path d={`M${x - 6} ${y - r + 2} l6 4 6-4`} stroke={C.forest} strokeWidth="3" fill="none" strokeLinecap="round" />
          </g>
        ))}
        <g transform="translate(176 150)">
          <ellipse cx="24" cy="58" rx="34" ry="8" fill={C.forest} opacity="0.18" />
          <path d="M-8 20 h64 l-8 38 h-48Z" fill={C.woodLight} stroke={C.wood} strokeWidth="3" />
          <circle cx="10" cy="16" r="11" fill={C.red} />
          <circle cx="32" cy="12" r="12" fill={C.red} />
          <path d="M44 18 c8 -10 18 -8 20 -2 c-6 8 -14 8 -20 2Z" fill={C.leafLight} />
          <path d="M30 14 c-2 -10 6 -14 10 -10" stroke={C.forest} strokeWidth="3" fill="none" />
        </g>
      </>
    ),
  },
  cabbage: {
    area: "food",
    body: (
      <>
        <circle cx="330" cy="60" r="22" fill={C.sunLight} opacity="0.7" />
        {[[70, 40], [150, 70], [250, 36], [360, 110], [40, 120]].map(([x, y], i) => (
          <path key={i} d={`M${x} ${y} l4 8 8 -2 -6 6 6 6 -8 -2 -4 8 -4 -8 -8 2 6 -6 -6 -6 8 2Z`} fill="#dfeef5" />
        ))}
        <rect x="0" y="200" width="400" height="60" fill="#7a5a3a" />
        <g transform="translate(118 196)">
          <ellipse cx="0" cy="0" rx="74" ry="14" fill={C.forest} opacity="0.2" />
          {[-60, -30, 30, 60].map((dx, i) => (
            <path key={i} d={`M0 -10 C${dx} -20 ${dx * 1.25} -70 ${dx * 0.4} -86 C${dx * 0.1} -60 0 -30 0 -10Z`} fill={i % 2 ? "#6f9e78" : C.leaf} />
          ))}
          <circle cx="0" cy="-44" r="38" fill="#9cc79a" />
          <path d="M-30 -60 C-10 -78 14 -78 30 -58 C16 -68 -14 -70 -30 -60Z" fill="#b8dcb0" />
          <path d="M0 -82 V-10" stroke="#7fb07c" strokeWidth="3" />
          <path d="M-26 -38 C-10 -52 10 -52 26 -38" stroke="#7fb07c" strokeWidth="3" fill="none" />
        </g>
        <g transform="translate(252 200)">
          {[-26, -8, 10, 28].map((dx, i) => (
            <path key={i} d={`M${dx} 0 C${dx - 18} -34 ${dx - 4} -64 ${dx + 4} -70 C${dx + 12} -54 ${dx + 10} -24 ${dx} 0Z`} fill={i % 2 ? C.leafLight : C.leaf} />
          ))}
        </g>
        <g transform="translate(324 202)">
          {[0, 22, 44].map((dx) => (
            <g key={dx}>
              <ellipse cx={dx} cy="-6" rx="9" ry="10" fill="#f3ead9" stroke="#d8c6a6" strokeWidth="2" />
              <path d={`M${dx} -16 V-56`} stroke={C.leaf} strokeWidth="4" strokeLinecap="round" />
            </g>
          ))}
        </g>
      </>
    ),
  },
  potato: {
    area: "food",
    body: (
      <>
        {sun(64, 58, 24)}
        <path d="M0 138 C120 124 280 146 400 132 L400 260 L0 260Z" fill="#7a5a3a" />
        <path d="M0 138 C120 124 280 146 400 132 L400 150 C280 162 120 142 0 156Z" fill="#8d6a46" />
        {[110, 290].map((x) => (
          <g key={x}>
            {[[-34, 112, -30], [34, 112, 30], [-22, 94, -20], [22, 94, 20], [-8, 84, -6], [10, 86, 8], [-44, 128, -50], [44, 128, 50], [-12, 106, -35], [14, 108, 35]].map(([dx, y, r], i) => (
              <g key={i}>
                <path d={`M${x} 136 L${x + dx} ${y}`} stroke={C.forest} strokeWidth="3" />
                <ellipse cx={x + dx} cy={y} rx="15" ry="9" transform={`rotate(${r} ${x + dx} ${y})`} fill={i % 2 ? C.leaf : C.leafLight} />
              </g>
            ))}
            {[[-6, 84], [26, 96], [-30, 100]].map(([dx, y], i) => (
              <g key={`f${i}`} transform={`translate(${x + dx} ${y})`}>
                {[0, 72, 144, 216, 288].map((a) => (
                  <ellipse key={a} cx="0" cy="-4.5" rx="3" ry="4.5" fill="#fbf8f0" transform={`rotate(${a})`} />
                ))}
                <circle r="2.4" fill="#e8a530" />
              </g>
            ))}
            <path d={`M${x} 138 C${x - 10} 160 ${x - 40} 170 ${x - 56} 196 M${x} 138 C${x + 6} 168 ${x + 36} 178 ${x + 52} 206 M${x} 138 V210`} stroke="#c9b28c" strokeWidth="3" fill="none" />
            {[[-58, 200, 20, 15], [52, 210, 22, 16], [0, 220, 18, 13], [-24, 178, 13, 10]].map(([dx, y, rx, ry], i) => (
              <g key={i}>
                <ellipse cx={x + dx} cy={y} rx={rx} ry={ry} fill="#d8b07a" />
                <circle cx={x + dx - rx * 0.3} cy={y - 3} r="2" fill="#a9824f" />
                <circle cx={x + dx + rx * 0.35} cy={y + 3} r="2" fill="#a9824f" />
              </g>
            ))}
          </g>
        ))}
      </>
    ),
  },
  fruit_tree: {
    area: "food",
    body: (
      <>
        {sun(340, 56, 24)}
        {ground(C.leaf, 212)}
        <path d="M196 214 C192 180 198 160 200 140 M200 168 C182 156 168 140 160 126 M200 158 C220 146 234 132 242 118" stroke={C.wood} strokeWidth="12" fill="none" strokeLinecap="round" />
        <circle cx="200" cy="92" r="66" fill={C.leaf} />
        <circle cx="150" cy="112" r="40" fill="#6f9e78" />
        <circle cx="252" cy="110" r="42" fill="#6f9e78" />
        <circle cx="200" cy="66" r="40" fill={C.leafLight} opacity="0.8" />
        {[[160, 100], [196, 76], [236, 96], [176, 132], [222, 128], [256, 124], [146, 128], [210, 104]].map(([x, y], i) => (
          <g key={i}>
            <circle cx={x} cy={y} r="9" fill={i % 3 === 0 ? "#e8a530" : C.red} />
            <circle cx={x - 3} cy={y - 3} r="2.5" fill="#fff" opacity="0.4" />
          </g>
        ))}
        <g transform="translate(288 184)">
          <path d="M0 6 h52 l-6 30 h-40Z" fill={C.woodLight} stroke={C.wood} strokeWidth="3" />
          <circle cx="14" cy="6" r="9" fill={C.red} /><circle cx="30" cy="2" r="9" fill="#e8a530" /><circle cx="42" cy="8" r="8" fill={C.red} />
        </g>
        <path d="M96 214 l-6 -60 M90 154 l-14 6" stroke={C.metalDark} strokeWidth="4" strokeLinecap="round" />
      </>
    ),
  },
  berries: {
    area: "food",
    body: (
      <>
        {sun(340, 52, 22)}
        {ground(C.leaf, 218)}
        <g transform="translate(96 214)">
          {[-40, -14, 12, 38].map((dx, i) => (
            <path key={i} d={`M${dx} 0 C${dx - 4} -50 ${dx + 6} -100 ${dx + 2} -130`} stroke="#7a4a35" strokeWidth="5" fill="none" strokeLinecap="round" />
          ))}
          {[[-44, -60], [-16, -90], [10, -50], [36, -96], [-30, -110], [24, -76]].map(([x, y], i) => (
            <g key={i}>
              <path d={`M${x} ${y} c14 -10 26 -4 26 4 c-10 8 -22 8 -26 -4Z`} fill={C.leaf} />
              <g transform={`translate(${x + 6} ${y + 12})`}>
                {[[0, 0], [5, 0], [2.5, 4], [-2.5, 4], [7.5, 4], [2.5, 8], [5, 8]].map(([a, b], j) => <circle key={j} cx={a} cy={b} r="3" fill="#c8344f" />)}
              </g>
            </g>
          ))}
        </g>
        <g transform="translate(220 214)">
          <ellipse cx="0" cy="-36" rx="46" ry="40" fill="#4f7d5a" />
          <ellipse cx="-14" cy="-50" rx="26" ry="22" fill={C.leaf} />
          {[[-20, -30], [-6, -24], [10, -40], [22, -22], [-26, -52], [6, -58], [26, -48]].map(([x, y], i) => (
            <g key={i}>
              <circle cx={x} cy={y} r="6" fill="#3a4f8a" />
              <circle cx={x - 2} cy={y - 2} r="1.8" fill="#a8b6dc" />
            </g>
          ))}
        </g>
        <g transform="translate(318 218)">
          {[[-26, 0], [0, -4], [24, 2]].map(([x, y], i) => (
            <g key={i}>
              <path d={`M${x - 14} ${y} c4 -12 24 -12 28 0`} fill={C.leaf} />
              <path d={`M${x} ${y - 2} c-9 0 -12 10 -8 16 c3 5 13 5 16 0 c4 -6 1 -16 -8 -16Z`} fill={C.red} />
              <path d={`M${x - 5} ${y - 2} l5 -5 5 5`} stroke={C.forest} strokeWidth="2.5" fill="none" />
            </g>
          ))}
        </g>
        <g transform="translate(300 64)">
          <path d="M-40 0 H60" stroke={C.wood} strokeWidth="5" />
          <path d="M10 0 c-4 16 4 22 0 30" stroke={C.forest} strokeWidth="3" fill="none" />
          {[[0, 30], [10, 30], [20, 30], [5, 40], [15, 40], [10, 50], [-5, 40]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="6" fill="#7a3b6b" />)}
          <path d="M24 6 c14 -8 26 0 24 10 c-12 4 -22 0 -24 -10Z" fill={C.leaf} />
        </g>
      </>
    ),
  },
  herbs: {
    area: "food",
    body: (
      <>
        {sun(336, 54, 24)}
        <rect x="0" y="206" width="400" height="54" fill="#c9b48d" />
        <g transform="translate(92 206)">
          <path d="M-32 -46 h64 l-7 46 h-50Z" fill="#c8693f" />
          <rect x="-36" y="-54" width="72" height="10" rx="3" fill="#b45c35" />
          {[-24, -12, 0, 12, 24].map((dx, i) => (
            <g key={i}>
              <path d={`M${dx} -54 C${dx - 6} -90 ${dx + 6} -120 ${dx - 2} -140`} stroke="#5d7a5f" strokeWidth="3" fill="none" />
              {[-70, -86, -102, -118, -132].map((y, j) => (
                <path key={j} d={`M${dx} ${y} l${j % 2 ? 9 : -9} -4`} stroke="#7fa184" strokeWidth="3" strokeLinecap="round" />
              ))}
            </g>
          ))}
          {[-16, 8].map((dx) => <circle key={dx} cx={dx} cy={-128} r="3" fill="#8f86c9" />)}
        </g>
        <g transform="translate(206 206)">
          <rect x="-34" y="-46" width="68" height="46" rx="4" fill="#b45c35" />
          <rect x="-38" y="-52" width="76" height="10" rx="3" fill="#c8693f" />
          {[-24, -8, 8, 24].map((dx, i) => (
            <g key={i}>
              <path d={`M${dx} -52 V-84`} stroke={C.forest} strokeWidth="3" />
              {[-62, -74, -86].map((y) => (
                <g key={y}>
                  <ellipse cx={dx - 7} cy={y} rx="8" ry="5" fill={i % 2 ? C.leafLight : "#7cc08a"} />
                  <ellipse cx={dx + 7} cy={y - 4} rx="8" ry="5" fill={i % 2 ? "#7cc08a" : C.leafLight} />
                </g>
              ))}
            </g>
          ))}
        </g>
        <g transform="translate(310 206)">
          <path d="M-30 0 C-30 -20 30 -20 30 0Z" fill="#8a9c86" />
          {[-24, -12, 0, 12, 24].map((dx, i) => (
            <path key={i} d={`M${dx} -8 C${dx - 8} -30 ${dx + 4} -40 ${dx} -52`} stroke="#6b8a6e" strokeWidth="3" fill="none" />
          ))}
          {[-20, -6, 8, 20, -12, 14].map((dx, i) => <circle key={i} cx={dx} cy={-30 - (i % 3) * 8} r="3.5" fill={i % 2 ? "#e3b7d8" : "#c99ad0"} />)}
        </g>
        <g transform="translate(330 120)">
          <path d="M-36 -6 C-28 -24 -8 -26 0 -14 C10 -28 30 -22 34 -6" stroke={C.forest} strokeWidth="0" fill="none" />
        </g>
      </>
    ),
  },
  solar_panel: {
    area: "energy",
    body: (
      <>
        {sun(335, 58, 28)}
        {ground()}
        <g transform="translate(70 92) skewX(-20)">
          <rect width="200" height="96" rx="5" fill={C.panel} />
          {[1, 2, 3, 4, 5].map((c) => <line key={c} x1={c * 33.3} y1="0" x2={c * 33.3} y2="96" stroke={C.panelLine} strokeWidth="1.5" opacity="0.7" />)}
          {[1, 2].map((r) => <line key={r} x1="0" y1={r * 32} x2="200" y2={r * 32} stroke={C.panelLine} strokeWidth="1.5" opacity="0.7" />)}
          <rect width="200" height="96" rx="5" fill="none" stroke="#dfe7ee" strokeWidth="3" />
        </g>
        <rect x="118" y="186" width="7" height="26" fill={C.ink} />
        <rect x="232" y="186" width="7" height="22" fill={C.ink} />
        <path d="M300 104 L282 122 M312 120 L300 142" stroke={C.sun} strokeWidth="4" strokeLinecap="round" />
      </>
    ),
  },
  inverter: {
    area: "energy",
    body: (
      <>
        <rect x="0" y="0" width="400" height="200" fill="#efe6cf" />
        <rect x="0" y="200" width="400" height="60" fill="#d9ccb0" />
        <rect x="140" y="42" width="120" height="150" rx="12" fill={C.white} stroke={C.forest} strokeWidth="5" />
        <rect x="160" y="64" width="80" height="44" rx="5" fill={C.forest} />
        <path d="M172 92 L186 78 L198 90 L212 72 L228 86" stroke={C.leafLight} strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="178" cy="132" r="6" fill={C.leaf} />
        <circle cx="200" cy="132" r="6" fill={C.sun} />
        <circle cx="222" cy="132" r="6" fill={C.metal} />
        {[0, 1, 2, 3].map((i) => <rect key={i} x={166 + i * 18} y="158" width="10" height="20" rx="2" fill={C.metal} />)}
        <path d="M150 192 C150 222 90 210 60 232" stroke={C.ink} strokeWidth="6" fill="none" strokeLinecap="round" />
        <path d="M250 192 C250 222 310 210 340 232" stroke={C.red} strokeWidth="6" fill="none" strokeLinecap="round" />
        <path d="M76 50 l-12 22 h12 l-10 22" stroke={C.sun} strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
  },
  battery: {
    area: "energy",
    body: (
      <>
        <rect x="0" y="0" width="400" height="205" fill="#efe6cf" />
        <rect x="0" y="205" width="400" height="55" fill="#d9ccb0" />
        {[0, 1].map((i) => (
          <g key={i} transform={`translate(${108 + i * 104} 70)`}>
            <rect width="84" height="138" rx="10" fill={i ? C.forest : C.leaf} />
            <rect x="22" y="-12" width="40" height="16" rx="4" fill={C.ink} />
            <rect x="14" y="22" width="56" height="18" rx="4" fill={C.white} opacity="0.9" />
            {[0, 1, 2, 3].map((b) => <rect key={b} x="16" y={58 + b * 18} width="52" height="12" rx="3" fill={b < (i ? 4 : 3) ? C.leafLight : "#ffffff33"} />)}
            <text x="42" y="36" textAnchor="middle" fontSize="13" fontWeight="700" fill={C.forest} fontFamily="sans-serif">LFP</text>
          </g>
        ))}
        <path d="M60 60 l-14 26 h14 l-12 26" stroke={C.sun} strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M336 70 l-14 26 h14 l-12 26" stroke={C.sun} strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
  },
  charge_controller: {
    area: "energy",
    body: (
      <>
        {sun(70, 56, 24)}
        {ground(C.leaf, 220)}
        <g transform="translate(30 116) skewX(-18)">
          <rect width="96" height="54" rx="4" fill={C.panel} />
          {[1, 2, 3].map((c) => <line key={c} x1={c * 24} y1="0" x2={c * 24} y2="54" stroke={C.panelLine} strokeWidth="1.2" opacity="0.7" />)}
        </g>
        <rect x="168" y="70" width="96" height="120" rx="10" fill={C.panel} stroke={C.forest} strokeWidth="4" />
        <rect x="182" y="86" width="68" height="34" rx="4" fill={C.waterPale} />
        <text x="216" y="109" textAnchor="middle" fontSize="16" fontWeight="700" fill={C.forest} fontFamily="sans-serif">MPPT</text>
        {[0, 1, 2, 3].map((i) => <rect key={i} x={180 + i * 19} y="160" width="12" height="18" rx="2" fill={C.metal} />)}
        <circle cx="200" cy="138" r="5" fill={C.leafLight} />
        <circle cx="232" cy="138" r="5" fill={C.sun} />
        <rect x="300" y="120" width="62" height="86" rx="8" fill={C.leaf} />
        <rect x="318" y="110" width="26" height="12" rx="3" fill={C.ink} />
        <path d="M110 160 C140 170 150 160 170 160" stroke={C.ink} strokeWidth="5" fill="none" strokeLinecap="round" />
        <path d="M264 165 C284 170 290 160 302 160" stroke={C.red} strokeWidth="5" fill="none" strokeLinecap="round" />
      </>
    ),
  },
  generator: {
    area: "energy",
    body: (
      <>
        {ground(C.leaf, 210)}
        <rect x="110" y="88" width="180" height="116" rx="22" fill={C.red} />
        <rect x="126" y="104" width="148" height="70" rx="12" fill="#a84330" />
        {[0, 1, 2, 3, 4].map((i) => <line key={i} x1={150 + i * 24} y1="114" x2={150 + i * 24} y2="164" stroke="#d97a63" strokeWidth="5" strokeLinecap="round" />)}
        <path d="M136 88 C150 58 250 58 264 88" stroke={C.ink} strokeWidth="10" fill="none" strokeLinecap="round" />
        <rect x="120" y="202" width="28" height="10" rx="4" fill={C.ink} />
        <rect x="252" y="202" width="28" height="10" rx="4" fill={C.ink} />
        <rect x="244" y="182" width="34" height="14" rx="3" fill={C.white} />
        <circle cx="254" cy="189" r="3" fill={C.ink} />
        <circle cx="268" cy="189" r="3" fill={C.ink} />
        <path d="M60 70 l-14 26 h14 l-12 26" stroke={C.sun} strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
  },
  rain_kit: {
    area: "water",
    body: (
      <>
        <rect width="400" height="80" fill="#cfdad6" />
        {[...Array(12)].map((_, i) => <line key={i} x1={20 + i * 34} y1={14 + (i % 3) * 18} x2={14 + i * 34} y2={34 + (i % 3) * 18} stroke={C.water} strokeWidth="3" strokeLinecap="round" opacity="0.7" />)}
        {ground(C.leaf, 230)}
        <path d="M40 120 L150 70 L260 120Z" fill={C.forest} />
        <rect x="58" y="120" width="184" height="104" fill={C.white} />
        <rect x="128" y="160" width="40" height="64" fill={C.leaf} />
        <rect x="40" y="116" width="226" height="10" rx="4" fill={C.metal} />
        <path d="M262 122 V150 C262 160 270 166 284 166 H296" stroke={C.metal} strokeWidth="12" fill="none" strokeLinejoin="round" />
        <rect x="292" y="148" width="74" height="80" rx="10" fill={C.water} />
        <rect x="292" y="148" width="74" height="16" rx="6" fill={C.forest} />
        <rect x="306" y="186" width="46" height="34" rx="5" fill={C.waterLight} opacity="0.6" />
        <rect x="356" y="208" width="18" height="6" rx="2" fill={C.ink} />
      </>
    ),
  },
  water_tank: {
    area: "water",
    body: (
      <>
        {ground(C.leaf, 208)}
        <ellipse cx="200" cy="74" rx="92" ry="20" fill="#5aa6d4" />
        <rect x="108" y="74" width="184" height="128" fill={C.water} />
        <ellipse cx="200" cy="202" rx="92" ry="20" fill={C.water} />
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M108 ${100 + i * 26} Q200 ${116 + i * 26} 292 ${100 + i * 26}`} stroke="#5aa6d4" strokeWidth="4" fill="none" />)}
        <rect x="190" y="56" width="20" height="12" rx="3" fill={C.forest} />
        <path d="M292 180 H322 V196" stroke={C.metalDark} strokeWidth="8" fill="none" strokeLinecap="round" />
        <path d="M322 206 C318 214 326 220 322 226" stroke={C.waterLight} strokeWidth="4" fill="none" strokeLinecap="round" />
        <path d="M60 156 C60 156 44 178 44 188 C44 197 51 204 60 204 C69 204 76 197 76 188 C76 178 60 156 60 156Z" fill={C.waterLight} />
      </>
    ),
  },
  water_pump: {
    area: "water",
    body: (
      <>
        <rect x="0" y="0" width="400" height="120" fill="#e6f1ec" />
        <rect x="0" y="120" width="400" height="140" fill="#b89c74" />
        <rect x="0" y="120" width="400" height="16" fill={C.leaf} />
        <rect x="170" y="120" width="60" height="140" fill="#8f7655" />
        <rect x="184" y="120" width="32" height="140" fill={C.water} opacity="0.85" />
        <rect x="190" y="182" width="20" height="56" rx="6" fill={C.metal} stroke={C.metalDark} strokeWidth="2" />
        <line x1="200" y1="182" x2="200" y2="92" stroke={C.ink} strokeWidth="5" />
        <path d="M200 92 H272 V72" stroke={C.metalDark} strokeWidth="10" fill="none" strokeLinejoin="round" />
        <path d="M262 62 H300" stroke={C.metalDark} strokeWidth="10" strokeLinecap="round" />
        <path d="M300 72 C296 82 304 90 300 100" stroke={C.waterLight} strokeWidth="5" fill="none" strokeLinecap="round" />
        <rect x="102" y="66" width="56" height="42" rx="6" fill={C.forest} />
        <circle cx="130" cy="87" r="10" fill={C.waterPale} />
        <path d="M158 86 H200" stroke={C.ink} strokeWidth="4" />
      </>
    ),
  },
  water_filter: {
    area: "water",
    body: (
      <>
        <rect x="0" y="206" width="400" height="54" fill="#d6e2da" />
        <rect x="140" y="30" width="120" height="86" rx="12" fill="#e2ecef" stroke={C.metalDark} strokeWidth="4" />
        <rect x="140" y="112" width="120" height="96" rx="12" fill="#e2ecef" stroke={C.metalDark} strokeWidth="4" />
        <rect x="148" y="44" width="104" height="62" rx="8" fill={C.waterLight} opacity="0.45" />
        <rect x="168" y="50" width="20" height="70" rx="8" fill={C.white} stroke={C.metal} strokeWidth="2" />
        <rect x="212" y="50" width="20" height="70" rx="8" fill={C.white} stroke={C.metal} strokeWidth="2" />
        <rect x="148" y="150" width="104" height="50" rx="8" fill={C.water} opacity="0.6" />
        <path d="M260 176 H286 V184" stroke={C.metalDark} strokeWidth="8" fill="none" strokeLinecap="round" />
        <rect x="282" y="196" width="40" height="12" rx="4" fill={C.metal} />
        <path d="M286 190 V200" stroke={C.waterLight} strokeWidth="4" strokeLinecap="round" />
        <path d="M72 120 C72 120 52 148 52 160 C52 171 61 180 72 180 C83 180 92 171 92 160 C92 148 72 120 72 120Z" fill={C.water} />
        <path d="M64 156 l6 6 12-14" stroke={C.white} strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
  },
  seeds: {
    area: "food",
    body: (
      <>
        {sun(336, 54, 24)}
        <rect x="0" y="196" width="400" height="64" fill="#7a5a3a" />
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i} transform={`translate(${48 + i * 74} 196)`}>
            <path d="M0 0 V-20" stroke={C.leaf} strokeWidth="4" strokeLinecap="round" />
            <path d="M0 -14 C-14 -18 -18 -30 -14 -34 C-6 -32 0 -24 0 -14Z" fill={C.leafLight} />
            <path d="M0 -18 C14 -24 20 -36 16 -40 C6 -38 0 -30 0 -18Z" fill={C.leaf} />
          </g>
        ))}
        <g transform="translate(118 46) rotate(-8)">
          <rect width="96" height="128" rx="6" fill={C.white} stroke={C.forest} strokeWidth="4" />
          <rect x="10" y="12" width="76" height="62" rx="4" fill={C.red} />
          <circle cx="48" cy="44" r="20" fill="#e0715a" />
          <path d="M40 26 l8 6 8-6" stroke={C.leaf} strokeWidth="4" fill="none" strokeLinecap="round" />
          <rect x="14" y="86" width="68" height="8" rx="3" fill={C.forest} opacity="0.7" />
          <rect x="14" y="102" width="48" height="8" rx="3" fill={C.forest} opacity="0.4" />
        </g>
        <g transform="translate(214 56) rotate(7)">
          <rect width="96" height="128" rx="6" fill={C.white} stroke={C.forest} strokeWidth="4" />
          <rect x="10" y="12" width="76" height="62" rx="4" fill={C.leaf} />
          <path d="M48 66 C30 52 34 26 48 18 C62 26 66 52 48 66Z" fill={C.leafLight} />
          <rect x="14" y="86" width="68" height="8" rx="3" fill={C.forest} opacity="0.7" />
          <rect x="14" y="102" width="48" height="8" rx="3" fill={C.forest} opacity="0.4" />
        </g>
      </>
    ),
  },
  garden_tools: {
    area: "food",
    body: (
      <>
        <rect x="0" y="196" width="400" height="64" fill="#7a5a3a" />
        <g transform="rotate(-24 150 130)">
          <rect x="140" y="20" width="18" height="120" rx="8" fill={C.woodLight} />
          <path d="M131 136 H167 L162 206 C160 222 138 222 136 206Z" fill={C.metal} stroke={C.metalDark} strokeWidth="3" />
        </g>
        <g transform="rotate(16 250 130)">
          <rect x="242" y="36" width="16" height="120" rx="7" fill={C.wood} />
          <path d="M226 150 H274 V160 H226Z" fill={C.metalDark} />
          {[0, 1, 2, 3].map((i) => <rect key={i} x={228 + i * 13} y="158" width="6" height="40" rx="2" fill={C.metal} />)}
        </g>
        <g transform="translate(300 80) rotate(30)">
          <path d="M0 0 L40 60" stroke={C.red} strokeWidth="14" strokeLinecap="round" />
          <path d="M30 0 L-6 60" stroke={C.red} strokeWidth="14" strokeLinecap="round" />
          <path d="M14 22 L-6 -30 M18 22 L42 -30" stroke={C.metal} strokeWidth="7" strokeLinecap="round" />
        </g>
        <path d="M60 196 V170" stroke={C.leaf} strokeWidth="4" />
        <path d="M60 178 C44 172 40 158 46 152 C56 156 60 166 60 178Z" fill={C.leafLight} />
      </>
    ),
  },
  drip_irrigation: {
    area: "food",
    body: (
      <>
        <rect x="0" y="170" width="400" height="90" fill="#7a5a3a" />
        <path d="M0 172 H400" stroke={C.ink} strokeWidth="8" />
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i} transform={`translate(${50 + i * 75} 0)`}>
            <path d="M0 168 V120" stroke={C.leaf} strokeWidth="5" strokeLinecap="round" />
            <path d="M0 140 C-22 134 -28 112 -22 104 C-10 108 0 122 0 140Z" fill={C.leaf} />
            <path d="M0 128 C22 120 28 98 22 92 C10 96 0 110 0 128Z" fill={C.leafLight} />
            {i % 2 === 0 && <circle cx="10" cy="150" r="8" fill={C.red} />}
            <rect x="-4" y="168" width="8" height="8" rx="2" fill={C.metalDark} />
            <path d="M0 182 C-3 188 3 192 0 198" stroke={C.waterLight} strokeWidth="3" fill="none" strokeLinecap="round" />
          </g>
        ))}
        <rect x="320" y="36" width="56" height="64" rx="8" fill={C.forest} />
        <circle cx="348" cy="62" r="14" fill={C.waterPale} />
        <path d="M348 62 V52 M348 62 L356 66" stroke={C.forest} strokeWidth="3" strokeLinecap="round" />
      </>
    ),
  },
  greenhouse: {
    area: "food",
    body: (
      <>
        {sun(64, 54, 22)}
        {ground(C.leaf, 214)}
        <path d="M80 210 V120 C80 64 320 64 320 120 V210Z" fill={C.waterPale} opacity="0.75" stroke={C.forest} strokeWidth="5" />
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M${128 + i * 48} 210 V${i === 0 || i === 3 ? 88 : 76}`} stroke={C.forest} strokeWidth="4" />)}
        <path d="M80 140 H320" stroke={C.forest} strokeWidth="4" />
        <rect x="178" y="150" width="44" height="60" fill={C.white} stroke={C.forest} strokeWidth="4" />
        {[100, 140, 248, 288].map((x) => (
          <g key={x}>
            <path d={`M${x} 208 V186`} stroke={C.leaf} strokeWidth="4" />
            <circle cx={x} cy="182" r="11" fill={C.leaf} />
            <circle cx={x + 5} cy="190" r="5" fill={C.red} />
          </g>
        ))}
      </>
    ),
  },
  chicken_coop: {
    area: "food",
    body: (
      <>
        {ground(C.leaf, 212)}
        <path d="M70 110 L160 56 L250 110Z" fill={C.red} />
        <rect x="86" y="110" width="148" height="70" fill={C.woodLight} />
        {[0, 1, 2, 3].map((i) => <line key={i} x1="86" y1={126 + i * 16} x2="234" y2={126 + i * 16} stroke={C.wood} strokeWidth="2" />)}
        <path d="M138 180 V140 C138 128 182 128 182 140 V180Z" fill={C.ink} />
        <path d="M182 180 L214 212" stroke={C.wood} strokeWidth="9" strokeLinecap="round" />
        <rect x="94" y="180" width="8" height="30" fill={C.wood} />
        <rect x="218" y="180" width="8" height="30" fill={C.wood} />
        <g transform="translate(296 166)">
          <ellipse cx="0" cy="12" rx="30" ry="24" fill={C.white} />
          <circle cx="24" cy="-10" r="14" fill={C.white} />
          <path d="M20 -26 l4 -8 4 8 4 -8 2 10Z" fill={C.red} />
          <path d="M37 -10 l9 3 -9 3Z" fill={C.sun} />
          <circle cx="28" cy="-12" r="2.5" fill={C.ink} />
          <path d="M-6 36 V46 M6 36 V46" stroke={C.sun} strokeWidth="3" strokeLinecap="round" />
          <path d="M-28 4 C-40 -6 -38 -18 -30 -20 C-30 -10 -24 -4 -18 0Z" fill="#e9e1cf" />
        </g>
        <ellipse cx="340" cy="210" rx="8" ry="10" fill="#efe2c4" />
      </>
    ),
  },
  duck: {
    area: "food",
    body: (
      <>
        {sun(68, 56, 24)}
        {ground(C.leaf, 200)}
        <ellipse cx="250" cy="214" rx="120" ry="26" fill={C.water} opacity="0.85" />
        <ellipse cx="236" cy="208" rx="70" ry="10" fill="#7fc0e3" opacity="0.6" />
        <path d="M120 200 C112 176 130 168 136 186 C140 164 160 170 154 196Z" fill={C.leafLight} />
        <g transform="translate(250 196) scale(1 1)">
          <ellipse cx="0" cy="0" rx="34" ry="20" fill={C.white} />
          <path d="M-30 -6 C-44 -16 -44 -2 -34 4Z" fill={C.white} />
          <path d="M-14 -4 C0 -14 18 -10 20 2 C8 4 -6 4 -14 -4Z" fill="#e9e1cf" />
          <path d="M18 -8 C16 -26 22 -38 34 -38 C46 -38 48 -24 38 -18 C32 -14 28 -10 26 -4Z" fill={C.white} />
          <circle cx="37" cy="-30" r="2.6" fill={C.ink} />
          <path d="M44 -30 C56 -30 60 -26 58 -23 C52 -22 46 -24 44 -25Z" fill={C.sun} />
          <path d="M-6 18 V28 M8 18 V28" stroke={C.sun} strokeWidth="3.5" strokeLinecap="round" />
        </g>
        <g transform="translate(110 178) scale(-1 1)">
          <ellipse cx="0" cy="0" rx="34" ry="20" fill={C.white} />
          <path d="M-30 -6 C-44 -16 -44 -2 -34 4Z" fill={C.white} />
          <path d="M-14 -4 C0 -14 18 -10 20 2 C8 4 -6 4 -14 -4Z" fill="#e9e1cf" />
          <path d="M18 -8 C16 -26 22 -38 34 -38 C46 -38 48 -24 38 -18 C32 -14 28 -10 26 -4Z" fill={C.white} />
          <circle cx="37" cy="-30" r="2.6" fill={C.ink} />
          <path d="M44 -30 C56 -30 60 -26 58 -23 C52 -22 46 -24 44 -25Z" fill={C.sun} />
          <path d="M-6 18 V28 M8 18 V28" stroke={C.sun} strokeWidth="3.5" strokeLinecap="round" />
        </g>
      </>
    ),
  },
  beehive: {
    area: "food",
    body: (
      <>
        {sun(330, 58, 26)}
        {ground(C.leaf, 212)}
        <path d="M40 212 C40 190 60 182 70 196 C76 176 100 180 98 204Z" fill={C.leafLight} />
        <rect x="128" y="196" width="10" height="18" fill={C.wood} />
        <rect x="236" y="196" width="10" height="18" fill={C.wood} />
        <rect x="112" y="186" width="150" height="12" rx="2" fill={C.wood} />
        <rect x="120" y="138" width="134" height="48" rx="3" fill={C.sun} stroke={C.wood} strokeWidth="3" />
        <rect x="120" y="94" width="134" height="44" rx="3" fill="#f0c25c" stroke={C.wood} strokeWidth="3" />
        <path d="M110 94 L264 94 L256 76 L118 76Z" fill={C.forest} />
        <rect x="168" y="174" width="38" height="7" rx="3" fill={C.ink} />
        <rect x="150" y="112" width="74" height="8" rx="4" fill={C.wood} opacity="0.35" />
        <rect x="150" y="156" width="74" height="8" rx="4" fill={C.wood} opacity="0.35" />
        {[[300, 130, 0], [330, 160, 25], [80, 120, -15]].map(([x, y, r], i) => (
          <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}>
            <ellipse cx="-6" cy="-9" rx="7" ry="5" fill={C.white} opacity="0.85" />
            <ellipse cx="6" cy="-9" rx="7" ry="5" fill={C.white} opacity="0.85" />
            <ellipse cx="0" cy="0" rx="11" ry="7.5" fill={C.sun} />
            <path d="M-3 -7 V7 M3 -7 V7" stroke={C.ink} strokeWidth="2.5" />
            <circle cx="11" cy="0" r="3.5" fill={C.ink} />
          </g>
        ))}
        <path d="M262 150 C280 140 286 156 300 138" stroke={C.ink} strokeWidth="2" strokeDasharray="3 5" fill="none" />
      </>
    ),
  },
  preservation: {
    area: "food",
    body: (
      <>
        <rect x="0" y="0" width="400" height="200" fill="#efe9d6" />
        <rect x="0" y="196" width="400" height="64" fill={C.woodLight} />
        <rect x="0" y="192" width="400" height="10" fill={C.wood} />
        {[
          { x: 70, fill: C.red, h: 110 },
          { x: 160, fill: C.sun, h: 128 },
          { x: 250, fill: C.leaf, h: 100 },
        ].map((j) => (
          <g key={j.x}>
            <rect x={j.x} y={192 - j.h} width="80" height={j.h} rx="14" fill={C.white} stroke={C.metalDark} strokeWidth="3" opacity="0.95" />
            <rect x={j.x + 8} y={192 - j.h + 26} width="64" height={j.h - 34} rx="10" fill={j.fill} opacity="0.85" />
            <rect x={j.x + 6} y={192 - j.h - 14} width="68" height="18" rx="4" fill={C.metal} />
            <rect x={j.x + 16} y={192 - j.h / 2 - 6} width="48" height="22" rx="3" fill={C.white} />
          </g>
        ))}
      </>
    ),
  },
  insulation: {
    area: "housing",
    body: (
      <>
        <rect width="400" height="260" fill="#dfe8ee" />
        {[...Array(7)].map((_, i) => <path key={i} d={`M${20 + i * 56} 30 l6 10 M${44 + i * 56} 60 l6 10`} stroke={C.white} strokeWidth="3" strokeLinecap="round" />)}
        <path d="M60 230 V140 L200 60 L340 140 V230Z" fill={C.white} stroke={C.forest} strokeWidth="5" />
        <path d="M92 134 L200 74 L308 134 V150 L200 90 L92 150Z" fill={C.sunLight} />
        {[0, 1, 2, 3, 4, 5, 6].map((i) => <path key={i} d={`M${104 + i * 28} ${128 - (i < 4 ? i * 14 : (6 - i) * 14)} q6 8 0 16`} stroke="#e3a93c" strokeWidth="3" fill="none" />)}
        <rect x="86" y="150" width="20" height="80" fill={C.sunLight} />
        <rect x="294" y="150" width="20" height="80" fill={C.sunLight} />
        <rect x="170" y="166" width="60" height="64" fill={C.leaf} />
        <path d="M200 190 c-10 -14 10 -22 0 -36 c18 10 18 30 0 36Z" fill={C.red} opacity="0.85" />
        <path d="M30 60 l8 -8 M30 52 l8 8" stroke={C.water} strokeWidth="3" strokeLinecap="round" />
      </>
    ),
  },
  heating: {
    area: "housing",
    body: (
      <>
        <rect width="400" height="260" fill="#efe6d6" />
        <rect x="0" y="206" width="400" height="54" fill={C.woodLight} />
        <rect x="160" y="0" width="34" height="70" fill={C.metalDark} />
        <path d="M120 206 V94 C120 80 130 70 144 70 H210 C224 70 234 80 234 94 V206Z" fill={C.ink} />
        <rect x="136" y="100" width="82" height="66" rx="8" fill="#3a2a22" stroke={C.metalDark} strokeWidth="4" />
        <path d="M177 160 c-20 -18 -6 -32 0 -48 c6 14 22 22 14 40 c8 -6 10 -14 8 -20 c10 14 4 30 -22 28Z" fill={C.sun} />
        <path d="M178 158 c-8 -8 -2 -16 0 -24 c4 8 10 12 4 22Z" fill={C.sunLight} />
        <rect x="112" y="200" width="132" height="10" rx="3" fill={C.metalDark} />
        <g transform="translate(274 120)">
          <rect width="96" height="70" rx="10" fill={C.white} stroke={C.forest} strokeWidth="4" />
          <circle cx="34" cy="35" r="22" fill="none" stroke={C.forest} strokeWidth="4" />
          <path d="M34 35 l0 -16 M34 35 l14 8 M34 35 l-14 8" stroke={C.forest} strokeWidth="4" strokeLinecap="round" />
          <rect x="66" y="18" width="18" height="34" rx="3" fill={C.leaf} />
        </g>
        <path d="M60 120 q10 -14 0 -28 q-10 -14 0 -28" stroke={C.red} strokeWidth="4" fill="none" strokeLinecap="round" opacity="0.6" />
      </>
    ),
  },
  biomass: {
    area: "housing",
    body: (
      <>
        {ground(C.leaf, 210)}
        <path d="M0 150 C70 120 140 140 210 118 C290 94 350 126 400 112 V210 H0Z" fill="#c9d8b9" opacity="0.6" />
        {/* Leñero cubierto */}
        <path d="M40 96 L196 80 L200 96 L44 112Z" fill={C.forest} />
        <rect x="52" y="108" width="8" height="102" fill={C.wood} />
        <rect x="182" y="94" width="8" height="116" fill={C.wood} />
        {[0, 1, 2, 3].map((r) =>
          [0, 1, 2, 3, 4].map((c) => (
            <g key={`${r}-${c}`} transform={`translate(${70 + c * 23 + (r % 2) * 11} ${188 - r * 22})`}>
              <circle r="11" fill={C.woodLight} stroke={C.wood} strokeWidth="3" />
              <circle r="4" fill="none" stroke={C.wood} strokeWidth="2" />
            </g>
          )),
        )}
        {/* Tocón con hacha */}
        <rect x="236" y="168" width="54" height="42" rx="4" fill={C.wood} />
        <ellipse cx="263" cy="168" rx="27" ry="8" fill={C.woodLight} stroke={C.wood} strokeWidth="3" />
        <path d="M262 166 L232 96" stroke={C.ink} strokeWidth="7" strokeLinecap="round" />
        <path d="M250 150 l24 -6 l2 22 l-22 2Z" fill={C.red} />
        <path d="M254 166 l18 -2" stroke={C.metal} strokeWidth="4" strokeLinecap="round" />
        {/* Saco de pellets */}
        <g transform="translate(296 128)">
          <path d="M6 0 H62 L68 82 H0Z" fill={C.white} stroke={C.forest} strokeWidth="4" />
          <rect x="14" y="22" width="40" height="22" rx="4" fill={C.leaf} />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <rect key={i} x={10 + i * 9} y="58" width="7" height="12" rx="3" fill={C.woodLight} />
          ))}
        </g>
        {sun(320, 52, 22)}
      </>
    ),
  },
  rural_equipment: {
    area: "housing",
    body: (
      <>
        {ground(C.leaf, 200)}
        <path d="M0 130 C60 100 120 120 180 100 C260 72 330 104 400 90 V200 H0Z" fill="#c9d8b9" opacity="0.6" />
        <g transform="translate(70 104)">
          <rect x="30" y="20" width="110" height="56" rx="10" fill={C.red} />
          <rect x="44" y="0" width="56" height="30" rx="6" fill={C.ink} />
          <path d="M140 46 L196 22" stroke={C.ink} strokeWidth="7" strokeLinecap="round" />
          <path d="M196 22 L220 12" stroke={C.metalDark} strokeWidth="9" strokeLinecap="round" />
          <circle cx="60" cy="92" r="26" fill={C.ink} />
          <circle cx="60" cy="92" r="10" fill={C.metal} />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <path key={i} d={`M${16 + i * 16} 104 l6 14`} stroke={C.metalDark} strokeWidth="5" strokeLinecap="round" />
          ))}
        </g>
        <g transform="translate(288 82) rotate(-14)">
          <rect width="70" height="34" rx="8" fill={C.sun} />
          <rect x="68" y="10" width="54" height="14" rx="6" fill={C.metal} />
          {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={72 + i * 10} y="5" width="4" height="5" fill={C.metalDark} />)}
          <rect x="10" y="-12" width="32" height="14" rx="5" fill={C.ink} />
        </g>
      </>
    ),
  },
  toolkit: {
    area: "housing",
    body: (
      <>
        <rect width="400" height="260" fill="#ece5d4" />
        <rect x="0" y="206" width="400" height="54" fill={C.woodLight} />
        <rect x="70" y="126" width="180" height="84" rx="10" fill={C.red} />
        <rect x="70" y="126" width="180" height="22" rx="8" fill="#a84330" />
        <path d="M126 126 V108 C126 98 194 98 194 108 V126" stroke={C.ink} strokeWidth="8" fill="none" />
        <rect x="148" y="156" width="24" height="12" rx="3" fill={C.metal} />
        <g transform="translate(270 96) rotate(18)">
          <rect x="0" y="0" width="70" height="34" rx="10" fill={C.sun} />
          <rect x="66" y="12" width="40" height="10" rx="3" fill={C.metalDark} />
          <rect x="16" y="30" width="26" height="66" rx="8" fill={C.ink} />
          <rect x="10" y="92" width="38" height="18" rx="5" fill={C.forest} />
        </g>
        <g transform="translate(110 40) rotate(-30)">
          <rect x="0" y="0" width="12" height="90" rx="5" fill={C.wood} />
          <rect x="-18" y="-10" width="48" height="20" rx="4" fill={C.metalDark} />
        </g>
        <path d="M300 200 l40 -40" stroke={C.metalDark} strokeWidth="8" strokeLinecap="round" />
        <circle cx="344" cy="156" r="12" fill="none" stroke={C.metalDark} strokeWidth="7" />
      </>
    ),
  },
};

ART.beekeeping = ART.beehive;
Object.assign(ART, makeExtraArt({ C, ground, sun }));

export function hasProductArt(kind: string) {
  return kind in ART;
}

export function ProductArt({ kind, className, title }: { kind: string; className?: string; title?: string }) {
  const art = ART[kind];
  if (!art) return null;
  return (
    <svg viewBox="0 0 400 260" className={className} role="img" aria-label={title} preserveAspectRatio="xMidYMid slice">
      <rect width="400" height="260" fill={BG[art.area]} />
      {art.body}
    </svg>
  );
}
