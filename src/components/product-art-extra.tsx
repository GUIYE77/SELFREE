/** Illustrations for the extended catalogue, in the same flat style and 400×260 frame as product-art.tsx. */
type Palette = Record<"forest" | "leaf" | "leafLight" | "sand" | "ink" | "sun" | "sunLight" | "panel" | "panelLine" | "water" | "waterLight" | "waterPale" | "wood" | "woodLight" | "red" | "metal" | "metalDark" | "white", string>;
type Kit = { C: Palette; ground: (fill?: string, y?: number) => React.ReactNode; sun: (cx?: number, cy?: number, r?: number) => React.ReactNode };
type Art = { area: "energy" | "water" | "food" | "housing"; body: React.ReactNode };

export function makeExtraArt({ C, ground, sun }: Kit): Record<string, Art> {
  const table = (y = 214, fill = "#dccfb4") => <rect x="0" y={y} width="400" height={260 - y} fill={fill} />;
  const wall = (fill = "#e9e1cf") => <rect x="0" y="0" width="400" height="214" fill={fill} opacity="0.6" />;
  const flame = (x: number, y: number, s = 1) => (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 0 C-10 -12 -4 -26 0 -34 C4 -26 10 -12 0 0Z" fill={C.sun} />
      <path d="M0 -4 C-4 -10 -2 -18 0 -22 C2 -18 4 -10 0 -4Z" fill={C.sunLight} />
    </g>
  );
  const plant = (x: number, y: number, s = 1, f = C.leaf) => (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 0 V-26" stroke={C.forest} strokeWidth="3" strokeLinecap="round" />
      <path d="M0 -10 C-16 -14 -20 -26 -18 -30 C-8 -28 -2 -20 0 -10Z" fill={f} />
      <path d="M0 -18 C14 -22 18 -34 16 -38 C6 -36 0 -28 0 -18Z" fill={C.leafLight} />
    </g>
  );
  const jar = (x: number, y: number, w: number, h: number, fill: string, lid = C.sun) => (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="8" fill={C.waterPale} stroke={C.metalDark} strokeWidth="2" opacity="0.95" />
      <rect x={x + 4} y={y + h * 0.3} width={w - 8} height={h * 0.66} rx="5" fill={fill} />
      <rect x={x - 2} y={y - 10} width={w + 4} height="12" rx="3" fill={lid} />
    </g>
  );
  const bolt = (x: number, y: number, s = 1, fill = C.sun) => <path transform={`translate(${x} ${y}) scale(${s})`} d="M6 0 L-8 18 H2 L-4 34 L12 12 H2 Z" fill={fill} />;

  return {
    power_station: {
      area: "energy",
      body: (
        <>
          {sun(338, 54, 24)}
          {ground(C.leaf, 216)}
          <rect x="70" y="96" width="170" height="114" rx="16" fill={C.forest} />
          <rect x="110" y="80" width="90" height="22" rx="10" fill="none" stroke={C.ink} strokeWidth="9" />
          <rect x="88" y="112" width="70" height="40" rx="6" fill={C.panelLine} />
          <rect x="96" y="124" width="40" height="16" rx="3" fill={C.leafLight} />
          {[[176, 120], [208, 120], [176, 156], [208, 156]].map(([x, y]) => <g key={`${x}${y}`}><rect x={x - 12} y={y} width="24" height="24" rx="5" fill={C.white} /><circle cx={x - 4} cy={y + 12} r="2.5" fill={C.ink} /><circle cx={x + 4} cy={y + 12} r="2.5" fill={C.ink} /></g>)}
          <rect x="88" y="168" width="18" height="8" rx="2" fill={C.white} /><rect x="112" y="168" width="18" height="8" rx="2" fill={C.white} />
          <path d="M240 180 C280 186 284 150 300 140" stroke={C.ink} strokeWidth="5" fill="none" />
          <g transform="translate(290 98) rotate(-12)"><rect x="0" y="0" width="80" height="54" rx="4" fill={C.panel} /><path d="M27 0 V54 M53 0 V54 M0 27 H80" stroke={C.panelLine} strokeWidth="2" /></g>
        </>
      ),
    },
    folding_solar: {
      area: "energy",
      body: (
        <>
          {sun(70, 56, 26)}
          {ground(C.leafLight, 210)}
          {[0, 1].map((i) => (
            <g key={i} transform={`translate(${130 + i * 104} 70) skewY(${i ? -8 : 8})`}>
              <rect x="0" y="0" width="100" height="120" rx="6" fill={C.forest} />
              <rect x="6" y="6" width="88" height="108" rx="3" fill={C.panel} />
              <path d="M36 6 V114 M64 6 V114 M6 42 H94 M6 78 H94" stroke={C.panelLine} strokeWidth="2" />
            </g>
          ))}
          <path d="M150 204 L180 178 M310 206 L282 178" stroke={C.metalDark} strokeWidth="6" strokeLinecap="round" />
          <path d="M232 110 C232 170 250 214 300 222" stroke={C.ink} strokeWidth="4" fill="none" />
          <rect x="296" y="206" width="56" height="34" rx="7" fill={C.forest} />
        </>
      ),
    },
    wind_turbine: {
      area: "energy",
      body: (
        <>
          <path d="M0 190 C80 150 160 180 220 160 C300 136 360 160 400 150 V260 H0Z" fill={C.leafLight} />
          {ground(C.leaf, 222)}
          <path d="M196 226 L204 226 L203 104 L197 104Z" fill={C.metal} />
          <path d="M200 226 L140 104 M200 226 L260 104" stroke={C.metalDark} strokeWidth="1.5" opacity="0.6" />
          <rect x="196" y="92" width="34" height="18" rx="8" fill={C.white} />
          <path d="M230 101 L252 92 L252 110Z" fill={C.forest} />
          <g transform="translate(196 101)">
            {[0, 120, 240].map((a) => <path key={a} transform={`rotate(${a})`} d="M0 -4 C12 -30 10 -70 2 -84 C-6 -70 -8 -30 0 -4Z" fill={C.white} stroke={C.metalDark} strokeWidth="1.5" />)}
            <circle r="7" fill={C.forest} />
          </g>
          {[[300, 60], [330, 78], [80, 70]].map(([x, y], i) => <path key={i} d={`M${x} ${y} h40 M${x + 10} ${y + 10} h30`} stroke={C.white} strokeWidth="4" strokeLinecap="round" opacity="0.8" />)}
        </>
      ),
    },
    solar_thermal: {
      area: "energy",
      body: (
        <>
          {sun(64, 52, 24)}
          <path d="M40 260 V150 L200 80 L360 150 V260Z" fill={C.white} />
          <path d="M20 156 L200 76 L380 156" stroke={C.red} strokeWidth="14" fill="none" strokeLinejoin="round" />
          <g transform="translate(120 96) rotate(-24)">
            <rect x="0" y="0" width="140" height="62" rx="4" fill={C.metalDark} />
            {Array.from({ length: 10 }).map((_, i) => <rect key={i} x={8 + i * 13} y="6" width="8" height="50" rx="4" fill={C.panel} stroke={C.panelLine} strokeWidth="1.5" />)}
          </g>
          <rect x="246" y="56" width="92" height="34" rx="17" fill={C.metal} stroke={C.metalDark} strokeWidth="3" />
          <path d="M260 90 V116 M320 90 V140" stroke={C.metalDark} strokeWidth="5" />
          <rect x="170" y="190" width="40" height="70" fill={C.wood} />
          <path d="M290 200 c-6 -12 6 -16 0 -28 M308 200 c-6 -12 6 -16 0 -28" stroke={C.red} strokeWidth="4" fill="none" strokeLinecap="round" />
        </>
      ),
    },
    energy_monitor: {
      area: "energy",
      body: (
        <>
          {wall()}
          {table()}
          <rect x="60" y="40" width="150" height="160" rx="10" fill={C.metal} stroke={C.metalDark} strokeWidth="3" />
          {[0, 1, 2, 3].map((i) => <rect key={i} x={78 + i * 30} y="64" width="22" height="46" rx="3" fill={C.white} />)}
          {[0, 1].map((i) => <g key={i}><path d={`M${96 + i * 44} 110 V150`} stroke={C.ink} strokeWidth="6" /><circle cx={96 + i * 44} cy="146" r="13" fill="none" stroke={C.sun} strokeWidth="8" /></g>)}
          <path d="M150 170 C200 190 220 150 250 150" stroke={C.ink} strokeWidth="3" fill="none" strokeDasharray="6 6" />
          <rect x="250" y="56" width="96" height="170" rx="16" fill={C.ink} />
          <rect x="258" y="72" width="80" height="136" rx="6" fill={C.white} />
          {[40, 70, 50, 90, 64, 30].map((h, i) => <rect key={i} x={264 + i * 12} y={170 - h} width="8" height={h} rx="2" fill={i === 3 ? C.sun : C.leaf} />)}
          <path d="M264 186 H332" stroke={C.metal} strokeWidth="3" />
        </>
      ),
    },
    micro_hydro: {
      area: "energy",
      body: (
        <>
          <path d="M0 40 C80 60 140 120 220 150 C280 172 340 176 400 180 V260 H0Z" fill={C.leaf} />
          <path d="M0 56 C60 70 120 110 190 146 C250 176 320 192 400 196 V214 C320 212 240 196 176 166 C110 134 60 96 0 80Z" fill={C.waterLight} />
          <path d="M40 74 C90 92 140 130 200 160" stroke={C.waterPale} strokeWidth="4" fill="none" strokeLinecap="round" />
          <path d="M70 70 C120 110 150 150 210 186" stroke={C.metalDark} strokeWidth="10" fill="none" strokeLinecap="round" />
          <rect x="200" y="168" width="64" height="50" rx="8" fill={C.forest} />
          <circle cx="232" cy="193" r="16" fill={C.metal} /><path d="M232 177 V209 M216 193 H248" stroke={C.metalDark} strokeWidth="3" />
          <path d="M264 190 C300 180 310 140 336 128" stroke={C.ink} strokeWidth="4" fill="none" />
          <path d="M320 130 L350 108 L380 130 V160 H320Z" fill={C.white} /><path d="M314 132 L350 104 L386 132" stroke={C.red} strokeWidth="6" fill="none" />
          {bolt(340, 52, 1.1)}
        </>
      ),
    },
    gravity_filter: {
      area: "water",
      body: (
        <>
          {wall()}
          {table()}
          <rect x="140" y="40" width="110" height="84" rx="12" fill={C.metal} stroke={C.metalDark} strokeWidth="3" />
          <rect x="132" y="30" width="126" height="16" rx="8" fill={C.metalDark} />
          <rect x="140" y="128" width="110" height="84" rx="12" fill={C.metal} stroke={C.metalDark} strokeWidth="3" />
          <path d="M140 126 H250" stroke={C.metalDark} strokeWidth="4" />
          <rect x="164" y="54" width="18" height="56" rx="8" fill={C.white} opacity="0.9" /><rect x="206" y="54" width="18" height="56" rx="8" fill={C.white} opacity="0.9" />
          <path d="M250 190 h22 v12" stroke={C.metalDark} strokeWidth="8" strokeLinecap="round" fill="none" />
          <path d="M272 210 v6" stroke={C.water} strokeWidth="4" strokeLinecap="round" />
          <path d="M256 222 h34 l-4 -2" fill="none" />
          <path d="M262 214 L292 214 L288 250 L266 250Z" fill={C.waterPale} stroke={C.metalDark} strokeWidth="2" />
          <path d="M266 228 H288 L286 250 H268Z" fill={C.waterLight} />
          {[[100, 90], [96, 120], [306, 100]].map(([x, y], i) => <path key={i} d={`M${x} ${y} c-8 10 -8 16 0 18 c8 -2 8 -8 0 -18Z`} fill={C.waterLight} />)}
        </>
      ),
    },
    uv_purifier: {
      area: "water",
      body: (
        <>
          {wall("#dfece6")}
          {table(220, "#cbd9d1")}
          <path d="M20 150 H90 M310 150 H380" stroke={C.metalDark} strokeWidth="14" />
          <rect x="90" y="124" width="220" height="52" rx="26" fill={C.metal} stroke={C.metalDark} strokeWidth="3" />
          <rect x="104" y="140" width="192" height="20" rx="10" fill="#8b6cf0" opacity="0.85" />
          <rect x="104" y="140" width="192" height="20" rx="10" fill="#c9b8ff" opacity="0.6" />
          {[130, 170, 210, 250].map((x) => <path key={x} d={`M${x} 124 v-16 M${x} 176 v16`} stroke="#8b6cf0" strokeWidth="3" strokeLinecap="round" opacity="0.7" />)}
          <rect x="300" y="60" width="64" height="44" rx="8" fill={C.forest} /><circle cx="318" cy="82" r="6" fill={C.leafLight} /><rect x="330" y="76" width="24" height="12" rx="3" fill={C.white} />
          <path d="M310 150 C330 130 330 110 332 104" stroke={C.ink} strokeWidth="3" fill="none" />
          {[40, 60].map((x) => <path key={x} d={`M${x} 136 c-6 8 -6 12 0 14 c6 -2 6 -6 0 -14Z`} fill={C.waterLight} />)}
        </>
      ),
    },
    water_test: {
      area: "water",
      body: (
        <>
          {wall("#dfece6")}
          {table(206, "#cbd9d1")}
          <rect x="60" y="60" width="150" height="120" rx="10" fill={C.white} stroke={C.metal} strokeWidth="3" />
          {[[C.sun, "#d9c34a", C.leafLight, C.leaf], ["#f0b0c0", "#e07a95", "#c04870", "#8a2a50"], [C.waterPale, C.waterLight, C.water, C.panel]].map((row, r) => row.map((c, i) => <rect key={`${r}${i}`} x={74 + i * 32} y={74 + r * 34} width="24" height="24" rx="5" fill={c} />))}
          <g transform="translate(250 40) rotate(14)">
            <rect x="0" y="0" width="16" height="150" rx="3" fill={C.white} stroke={C.metal} strokeWidth="2" />
            {[C.leafLight, "#e07a95", C.waterLight, C.sun].map((c, i) => <rect key={i} x="2" y={10 + i * 22} width="12" height="14" fill={c} />)}
          </g>
          <rect x="300" y="100" width="34" height="100" rx="8" fill={C.waterPale} stroke={C.metalDark} strokeWidth="2" />
          <rect x="304" y="140" width="26" height="56" rx="5" fill={C.waterLight} />
          <rect x="298" y="90" width="38" height="14" rx="4" fill={C.forest} />
        </>
      ),
    },
    hand_pump: {
      area: "water",
      body: (
        <>
          {ground(C.leaf, 210)}
          <rect x="140" y="180" width="120" height="50" rx="6" fill={C.metal} />
          <path d="M140 186 H260" stroke={C.metalDark} strokeWidth="4" />
          <rect x="184" y="70" width="40" height="114" rx="10" fill={C.forest} />
          <rect x="176" y="62" width="56" height="18" rx="6" fill={C.ink} />
          <path d="M184 104 H140 l-6 14" stroke={C.forest} strokeWidth="16" strokeLinecap="round" fill="none" />
          <path d="M224 74 L320 44" stroke={C.ink} strokeWidth="10" strokeLinecap="round" />
          <circle cx="320" cy="44" r="9" fill={C.ink} />
          <path d="M134 128 v18 M134 154 v10" stroke={C.water} strokeWidth="6" strokeLinecap="round" />
          <path d="M108 170 L160 170 L154 214 L114 214Z" fill={C.wood} /><path d="M112 178 H156" stroke={C.waterLight} strokeWidth="8" />
        </>
      ),
    },
    greywater: {
      area: "water",
      body: (
        <>
          {sun(340, 46, 20)}
          <rect x="20" y="60" width="120" height="150" fill={C.white} />
          <path d="M10 66 L80 20 L150 66" stroke={C.red} strokeWidth="12" fill="none" strokeLinejoin="round" />
          <rect x="44" y="100" width="40" height="40" rx="4" fill={C.waterPale} />
          {ground("#a77b4f", 214)}
          <path d="M120 180 C170 180 180 220 210 224 H360" stroke={C.metalDark} strokeWidth="9" fill="none" strokeLinecap="round" />
          {[230, 270, 310, 350].map((x) => <circle key={x} cx={x} cy="224" r="4" fill={C.waterLight} />)}
          <path d="M200 226 C240 210 330 210 380 226" stroke="#6e4b2a" strokeWidth="6" fill="none" />
          {[230, 290, 350].map((x, i) => <g key={x}><path d={`M${x} 214 V170`} stroke={C.wood} strokeWidth="6" /><circle cx={x} cy="152" r={26 - i * 3} fill={i % 2 ? C.leafLight : C.leaf} /></g>)}
          {[[60, 150], [70, 168]].map(([x, y], i) => <path key={i} d={`M${x} ${y} c-6 8 -6 12 0 14 c6 -2 6 -6 0 -14Z`} fill={C.waterLight} />)}
        </>
      ),
    },
    composting_toilet: {
      area: "water",
      body: (
        <>
          {wall()}
          {table(220, "#cdb892")}
          <path d="M0 220 H400" stroke={C.wood} strokeWidth="4" />
          <rect x="250" y="20" width="16" height="132" fill={C.metal} />
          <path d="M250 140 C250 160 230 162 220 162" stroke={C.metal} strokeWidth="16" fill="none" />
          <rect x="130" y="130" width="120" height="90" rx="14" fill={C.white} stroke={C.metal} strokeWidth="3" />
          <ellipse cx="190" cy="128" rx="70" ry="16" fill={C.white} stroke={C.metal} strokeWidth="3" />
          <ellipse cx="190" cy="126" rx="44" ry="8" fill={C.forest} />
          <rect x="130" y="60" width="120" height="58" rx="10" fill={C.white} stroke={C.metal} strokeWidth="3" />
          <path d="M150 220 v-8 M230 220 v-8" stroke={C.metalDark} strokeWidth="6" />
          <rect x="60" y="166" width="46" height="54" rx="6" fill={C.wood} /><path d="M58 166 h50" stroke={C.woodLight} strokeWidth="6" />
          <path d="M70 160 c4 -10 18 -10 26 0" fill={C.woodLight} />
          {plant(330, 220, 1.4)}
        </>
      ),
    },
    wastewater: {
      area: "water",
      body: (
        <>
          <rect x="0" y="0" width="400" height="96" fill={BG_SKY} />
          <path d="M0 96 H400 V260 H0Z" fill="#a77b4f" />
          <path d="M0 96 H400" stroke={C.leaf} strokeWidth="10" />
          <rect x="60" y="120" width="150" height="100" rx="18" fill={C.metal} stroke={C.metalDark} strokeWidth="4" />
          <path d="M135 120 V220" stroke={C.metalDark} strokeWidth="4" />
          <rect x="64" y="160" width="68" height="56" rx="12" fill={C.waterLight} /><rect x="138" y="150" width="68" height="66" rx="12" fill={C.waterPale} />
          <rect x="120" y="92" width="30" height="30" fill={C.metalDark} />
          <path d="M0 140 H60 M210 150 H250" stroke={C.metalDark} strokeWidth="9" />
          <rect x="250" y="120" width="140" height="70" fill="#c9a877" />
          {[268, 296, 324, 352, 380].map((x, i) => <g key={x}><path d={`M${x} 120 V62`} stroke={C.forest} strokeWidth="4" /><path d={`M${x} 92 C${x - 14} 80 ${x - 16} 66 ${x - 14} 60 M${x} 84 C${x + 14} 72 ${x + 16} 60 ${x + 12} 54`} stroke={i % 2 ? C.leafLight : C.leaf} strokeWidth="4" fill="none" /><ellipse cx={x} cy="58" rx="4" ry="12" fill={C.wood} /></g>)}
        </>
      ),
    },
    composter: {
      area: "food",
      body: (
        <>
          {ground(C.leaf, 214)}
          <path d="M90 214 L130 120 M250 214 L210 120 M150 214 L130 120 M190 214 L210 120" stroke={C.metalDark} strokeWidth="7" strokeLinecap="round" />
          <g transform="rotate(-8 170 116)">
            <rect x="90" y="70" width="160" height="96" rx="22" fill={C.ink} />
            {[0, 1, 2, 3].map((i) => <path key={i} d={`M${112 + i * 38} 74 V162`} stroke="#3d4440" strokeWidth="5" />)}
            <rect x="140" y="90" width="58" height="34" rx="6" fill="#3d4440" />
          </g>
          <circle cx="170" cy="118" r="9" fill={C.metal} />
          {[[300, 206], [330, 206], [316, 186]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx="22" ry="12" fill={i === 2 ? "#4b3423" : "#6e4b2a"} />)}
          <path d="M290 178 c6 -14 16 -10 18 -22" stroke={C.leafLight} strokeWidth="5" fill="none" strokeLinecap="round" />
          <circle cx="342" cy="176" r="8" fill={C.red} /><path d="M354 170 l12 -6" stroke={C.sun} strokeWidth="6" strokeLinecap="round" />
        </>
      ),
    },
    wormery: {
      area: "food",
      body: (
        <>
          {wall()}
          {table()}
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <rect x="120" y={64 + i * 44} width="160" height="40" rx="6" fill={C.forest} />
              <rect x="128" y={70 + i * 44} width="144" height="10" rx="3" fill={i === 0 ? C.leafLight : "#4b3423"} opacity="0.9" />
            </g>
          ))}
          <rect x="110" y="54" width="180" height="14" rx="5" fill={C.ink} />
          <rect x="128" y="196" width="14" height="18" fill={C.ink} /><rect x="258" y="196" width="14" height="18" fill={C.ink} />
          <path d="M280 180 h18 v8" stroke={C.sun} strokeWidth="7" fill="none" strokeLinecap="round" />
          <path d="M60 200 C70 186 84 200 94 188 C104 176 116 190 124 182" stroke="#d9827a" strokeWidth="9" fill="none" strokeLinecap="round" />
          <circle cx="124" cy="182" r="2" fill={C.ink} />
          {plant(330, 214, 1.1)}
        </>
      ),
    },
    seed_trays: {
      area: "food",
      body: (
        <>
          {wall()}
          {table(210)}
          <path d="M60 110 C60 40 340 40 340 110" fill={C.waterPale} opacity="0.55" stroke={C.white} strokeWidth="4" />
          <rect x="50" y="150" width="300" height="56" rx="6" fill={C.ink} />
          <rect x="58" y="112" width="284" height="44" rx="4" fill="#3d4440" />
          {Array.from({ length: 8 }).map((_, i) => (
            <g key={i}>
              <rect x={64 + i * 35} y="118" width="29" height="32" rx="3" fill="#4b3423" />
              <g transform={`translate(${78 + i * 35} 120) scale(${0.45 + (i % 3) * 0.08})`}>
                <path d="M0 0 V-22" stroke={C.forest} strokeWidth="4" />
                <path d="M0 -18 C-14 -22 -18 -32 -16 -36 C-6 -34 0 -26 0 -18Z M0 -18 C14 -22 18 -32 16 -36 C6 -34 0 -26 0 -18Z" fill={C.leafLight} />
              </g>
            </g>
          ))}
        </>
      ),
    },
    seed_storage: {
      area: "food",
      body: (
        <>
          {wall()}
          {table(200)}
          {jar(70, 92, 70, 104, "#c8a46a", C.forest)}
          {jar(156, 112, 60, 84, "#6e4b2a", C.forest)}
          {[[90, 140], [106, 160], [100, 176], [120, 150]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx="5" ry="3" fill="#8a6a3a" />)}
          <g transform="translate(236 120) rotate(-6)"><rect x="0" y="0" width="70" height="90" rx="4" fill={C.white} stroke={C.metal} strokeWidth="2" /><path d="M0 18 L35 40 L70 18" fill="none" stroke={C.metal} strokeWidth="2" /><rect x="12" y="52" width="46" height="8" rx="2" fill={C.leaf} /><rect x="12" y="66" width="30" height="6" rx="2" fill={C.metal} /></g>
          <g transform="translate(300 136) rotate(8)"><rect x="0" y="0" width="60" height="76" rx="4" fill="#f3e3b8" stroke={C.metal} strokeWidth="2" /><rect x="10" y="40" width="40" height="8" rx="2" fill={C.sun} /></g>
          <rect x="170" y="180" width="34" height="16" rx="3" fill={C.white} /><circle cx="180" cy="188" r="2.5" fill={C.waterLight} /><circle cx="188" cy="188" r="2.5" fill={C.waterLight} /><circle cx="196" cy="188" r="2.5" fill={C.waterLight} />
        </>
      ),
    },
    shredder: {
      area: "food",
      body: (
        <>
          {ground(C.leaf, 214)}
          <path d="M150 90 L250 90 L234 140 L166 140Z" fill={C.leaf} stroke={C.forest} strokeWidth="4" />
          <rect x="156" y="136" width="88" height="66" rx="12" fill={C.forest} />
          <circle cx="200" cy="168" r="12" fill={C.leafLight} />
          <path d="M150 202 H250" stroke={C.ink} strokeWidth="8" />
          <circle cx="164" cy="210" r="12" fill={C.ink} /><circle cx="236" cy="210" r="12" fill={C.ink} />
          <path d="M200 40 L190 94 M186 56 l-18 -8 M196 66 l18 -10" stroke={C.wood} strokeWidth="7" strokeLinecap="round" />
          <path d="M168 50 c-10 -6 -16 0 -14 6 M214 56 c10 -8 16 -2 14 4" stroke={C.leafLight} strokeWidth="6" fill="none" strokeLinecap="round" />
          <path d="M244 186 L286 200" stroke={C.forest} strokeWidth="18" strokeLinecap="round" />
          {[[300, 206], [318, 200], [312, 214], [334, 210], [326, 196], [346, 216], [296, 220]].map(([x, y], i) => <rect key={i} x={x} y={y} width="10" height="5" rx="2" fill={i % 2 ? C.woodLight : C.wood} transform={`rotate(${i * 30} ${x} ${y})`} />)}
        </>
      ),
    },
    soil_test: {
      area: "food",
      body: (
        <>
          {ground("#a77b4f", 186)}
          <rect x="70" y="110" width="160" height="22" rx="6" fill={C.wood} />
          {[C.leafLight, C.panelLine, C.sun, "#e07a95"].map((c, i) => (
            <g key={i}>
              <rect x={84 + i * 36} y="54" width="20" height="96" rx="9" fill={C.waterPale} stroke={C.metalDark} strokeWidth="2" />
              <rect x={86 + i * 36} y="96" width="16" height="50" rx="7" fill={c} />
              <rect x={82 + i * 36} y="48" width="24" height="12" rx="3" fill={[C.leaf, C.panel, C.sun, C.red][i]} />
            </g>
          ))}
          <path d="M300 70 V196" stroke={C.metal} strokeWidth="6" />
          <rect x="276" y="40" width="48" height="40" rx="8" fill={C.forest} /><rect x="284" y="48" width="32" height="16" rx="3" fill={C.leafLight} />
          {plant(360, 186, 1.2)}
          <path d="M40 200 c10 -6 20 0 30 -4 M120 220 c10 -6 22 0 30 -4" stroke="#6e4b2a" strokeWidth="4" fill="none" />
        </>
      ),
    },
    hydroponics: {
      area: "food",
      body: (
        <>
          {wall()}
          {table()}
          <rect x="80" y="160" width="240" height="54" rx="20" fill={C.white} stroke={C.metal} strokeWidth="3" />
          <rect x="96" y="186" width="40" height="10" rx="4" fill={C.waterLight} />
          <path d="M300 160 V48 H140" stroke={C.metalDark} strokeWidth="8" fill="none" strokeLinecap="round" />
          <rect x="120" y="42" width="190" height="14" rx="7" fill={C.ink} />
          <path d="M130 56 L110 110 M300 56 L320 110" stroke={C.sunLight} strokeWidth="2" opacity="0.6" />
          <path d="M128 58 L290 58 L320 150 L100 150Z" fill={C.sunLight} opacity="0.18" />
          {[140, 200, 260].map((x, i) => (
            <g key={x}>
              <path d={`M${x} 160 V120`} stroke={C.forest} strokeWidth="4" />
              {[0, 1, 2].map((j) => <path key={j} d={`M${x} ${150 - j * 12} C${x - 22} ${144 - j * 12} ${x - 26} ${128 - j * 12} ${x - 24} ${122 - j * 12} C${x - 10} ${124 - j * 12} ${x - 2} ${136 - j * 12} ${x} ${150 - j * 12}Z`} fill={j % 2 ? C.leafLight : C.leaf} transform={j === 1 ? `scale(-1 1) translate(${-2 * x} 0)` : undefined} />)}
              <circle cx={x} cy="160" r="9" fill={C.metal} />
              {i === 1 && <circle cx={x} cy="104" r="6" fill={C.red} />}
            </g>
          ))}
        </>
      ),
    },
    food_buckets: {
      area: "food",
      body: (
        <>
          {wall()}
          {table(208)}
          {[[60, 90], [160, 110], [260, 90]].map(([x, y], i) => (
            <g key={i}>
              <path d={`M${x} ${y + 12} L${x + 90} ${y + 12} L${x + 82} ${208} L${x + 8} ${208}Z`} fill={C.white} stroke={C.metal} strokeWidth="3" />
              <rect x={x - 4} y={y} width="98" height="18" rx="5" fill={[C.forest, C.sun, C.red][i]} />
              <circle cx={x + 45} cy={y + 9} r="16" fill={[C.forest, C.sun, C.red][i]} stroke={C.white} strokeWidth="3" />
              <rect x={x + 18} y={y + 70} width="54" height="26" rx="3" fill={C.sand} />
              <path d={`M${x + 24} ${y + 80} h40 M${x + 24} ${y + 88} h26`} stroke={C.metalDark} strokeWidth="3" />
            </g>
          ))}
          <g transform="translate(352 120)">{[0, 1, 2, 3].map((i) => <ellipse key={i} cx={(i % 2) * 8 - 4} cy={i * 14} rx="5" ry="8" fill={C.sunLight} transform={`rotate(${i % 2 ? 20 : -20} ${(i % 2) * 8 - 4} ${i * 14})`} />)}<path d="M0 -6 V88" stroke={C.sun} strokeWidth="3" /></g>
        </>
      ),
    },
    canning_jars: {
      area: "food",
      body: (
        <>
          {wall()}
          {table(206)}
          {jar(70, 100, 64, 104, C.red)}
          {jar(150, 82, 70, 122, C.sun)}
          {jar(236, 110, 56, 94, C.leaf)}
          <path d="M310 70 L360 70 L344 104 L326 104Z" fill={C.metal} stroke={C.metalDark} strokeWidth="2" /><rect x="328" y="104" width="14" height="22" fill={C.metal} />
          <path d="M318 150 C318 196 352 196 352 150" stroke={C.ink} strokeWidth="6" fill="none" /><path d="M308 150 h20 M342 150 h20" stroke={C.sun} strokeWidth="8" strokeLinecap="round" />
          {[[96, 150], [110, 170], [86, 180]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="6" fill="#e9876e" />)}
        </>
      ),
    },
    pressure_canner: {
      area: "food",
      body: (
        <>
          {wall()}
          {table(214)}
          <rect x="96" y="200" width="208" height="14" rx="4" fill={C.ink} />
          <path d="M110 110 H290 V190 C290 202 280 204 270 204 H130 C120 204 110 202 110 190Z" fill={C.metal} stroke={C.metalDark} strokeWidth="3" />
          <path d="M100 104 H300 C300 80 250 70 200 70 C150 70 100 80 100 104Z" fill={C.metal} stroke={C.metalDark} strokeWidth="3" />
          <path d="M84 116 H112 M288 116 H316" stroke={C.ink} strokeWidth="12" strokeLinecap="round" />
          <circle cx="170" cy="64" r="20" fill={C.white} stroke={C.metalDark} strokeWidth="4" /><path d="M170 64 L182 52" stroke={C.red} strokeWidth="3" strokeLinecap="round" />
          <rect x="222" y="48" width="18" height="24" rx="4" fill={C.ink} />
          {[214, 232, 250].map((x, i) => <path key={x} d={`M${x} ${40 - i * 2} c-8 -10 8 -16 0 -28`} stroke={C.white} strokeWidth="5" fill="none" strokeLinecap="round" />)}
          <path d="M120 212 l10 10 M160 212 l0 12 M240 212 l0 12 M280 212 l-10 10" stroke={C.sun} strokeWidth="4" strokeLinecap="round" />
        </>
      ),
    },
    grain_mill: {
      area: "food",
      body: (
        <>
          {wall()}
          {table(170)}
          <rect x="0" y="170" width="400" height="14" fill={C.wood} />
          <path d="M150 40 L250 40 L224 96 L176 96Z" fill={C.metal} stroke={C.metalDark} strokeWidth="3" />
          {[[180, 52], [196, 60], [212, 50], [220, 64], [188, 72]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx="5" ry="3" fill={C.sun} />)}
          <rect x="164" y="96" width="72" height="62" rx="10" fill={C.forest} />
          <circle cx="236" cy="126" r="14" fill={C.metalDark} />
          <path d="M236 126 L300 96" stroke={C.metalDark} strokeWidth="9" strokeLinecap="round" />
          <rect x="294" y="74" width="14" height="30" rx="6" fill={C.wood} />
          <path d="M172 158 V196 H228 V158" stroke={C.metalDark} strokeWidth="8" fill="none" />
          <path d="M170 220 C180 200 220 200 230 220Z" fill={C.white} />
          <path d="M140 230 H260" stroke="#c9b89a" strokeWidth="6" />
          <g transform="translate(70 200)"><rect x="-26" y="0" width="52" height="40" rx="8" fill="#f3e3b8" /><path d="M-22 0 c8 -10 36 -10 44 0" fill={C.white} /></g>
        </>
      ),
    },
    fermenter: {
      area: "food",
      body: (
        <>
          {wall()}
          {table(212)}
          <path d="M120 80 C100 80 92 100 94 140 C96 190 110 212 140 212 H260 C290 212 304 190 306 140 C308 100 300 80 280 80Z" fill="#b37a50" />
          <path d="M100 130 C160 140 240 140 300 130" stroke="#d8a77b" strokeWidth="6" fill="none" />
          <ellipse cx="200" cy="80" rx="88" ry="14" fill="#8a5a35" />
          <ellipse cx="200" cy="78" rx="78" ry="9" fill={C.waterLight} />
          <path d="M140 74 C140 44 260 44 260 74Z" fill="#c78d5e" stroke="#8a5a35" strokeWidth="3" />
          <rect x="190" y="40" width="20" height="12" rx="5" fill="#8a5a35" />
          <path d="M80 110 C66 110 64 132 80 134 M320 110 C334 110 336 132 320 134" stroke="#8a5a35" strokeWidth="7" fill="none" />
          <g transform="translate(340 180)"><circle r="26" fill={C.leafLight} /><path d="M-20 -6 C-6 -2 6 -2 20 -6 M-22 6 C-6 10 6 10 22 6" stroke={C.leaf} strokeWidth="3" fill="none" /></g>
          <g transform="translate(52 190)"><ellipse rx="20" ry="22" fill={C.white} stroke={C.metal} strokeWidth="2" /><circle cx="-6" cy="-4" r="3" fill={C.metal} /></g>
        </>
      ),
    },
    root_storage: {
      area: "food",
      body: (
        <>
          <rect x="0" y="0" width="400" height="260" fill="#d9ccb0" />
          <rect x="0" y="212" width="400" height="48" fill="#b59f78" />
          {[[60, 130], [220, 130], [140, 40]].map(([x, y], k) => (
            <g key={k}>
              {[[x + 30, y + 30, "#c49a5a"], [x + 70, y + 26, "#d8b36e"], [x + 100, y + 34, "#b88648"]].map(([cx, cy, c], i) => <ellipse key={i} cx={cx as number} cy={cy as number} rx="20" ry="14" fill={k === 1 ? ["#c9874a", "#e0a55c", "#ba7840"][i] : (c as string)} />)}
              {k === 1 && <path d={`M${x + 70} ${y + 12} c2 -10 6 -14 10 -16`} stroke={C.leaf} strokeWidth="3" fill="none" />}
              {[0, 1, 2].map((i) => <rect key={i} x={x} y={y + 40 + i * 14} width="140" height="9" rx="2" fill={C.woodLight} />)}
              <rect x={x} y={y + 36} width="10" height="44" fill={C.wood} /><rect x={x + 130} y={y + 36} width="10" height="44" fill={C.wood} />
            </g>
          ))}
          <rect x="300" y="60" width="18" height="60" rx="8" fill={C.white} stroke={C.metal} strokeWidth="2" /><rect x="305" y="84" width="8" height="32" rx="4" fill={C.waterLight} />
        </>
      ),
    },
    solar_oven: {
      area: "food",
      body: (
        <>
          {sun(330, 52, 26)}
          {ground(C.leafLight, 212)}
          <path d="M310 70 L250 110" stroke={C.sunLight} strokeWidth="3" opacity="0.8" /><path d="M300 90 L250 120" stroke={C.sunLight} strokeWidth="3" opacity="0.8" />
          <path d="M100 120 L60 50 L180 40 L200 120Z" fill={C.metal} stroke={C.metalDark} strokeWidth="2" />
          <path d="M200 120 L230 46 L320 90 L280 130Z" fill="#c8ced0" stroke={C.metalDark} strokeWidth="2" />
          <rect x="90" y="120" width="200" height="80" rx="8" fill={C.ink} />
          <rect x="104" y="128" width="172" height="44" rx="4" fill={C.panelLine} opacity="0.5" />
          <rect x="160" y="140" width="56" height="28" rx="6" fill={C.forest} /><rect x="154" y="134" width="68" height="8" rx="3" fill={C.ink} />
          <path d="M176 126 c-6 -8 6 -12 0 -20 M200 126 c-6 -8 6 -12 0 -20" stroke={C.white} strokeWidth="4" fill="none" strokeLinecap="round" />
        </>
      ),
    },
    incubator: {
      area: "food",
      body: (
        <>
          {wall()}
          {table(206)}
          <ellipse cx="200" cy="196" rx="140" ry="16" fill={C.forest} />
          <path d="M70 190 C70 110 330 110 330 190Z" fill={C.waterPale} opacity="0.75" stroke={C.white} strokeWidth="4" />
          <rect x="60" y="186" width="280" height="22" rx="8" fill={C.forest} />
          {[110, 150, 190, 230, 270].map((x, i) => <ellipse key={x} cx={x} cy="176" rx="15" ry="19" fill={i % 2 ? "#e6c9a0" : C.white} stroke={C.metal} strokeWidth="1.5" />)}
          <path d="M140 170 l6 -6 6 6 6 -6" stroke={C.metalDark} strokeWidth="2" fill="none" />
          <rect x="174" y="192" width="52" height="12" rx="3" fill={C.leafLight} />
          <g transform="translate(330 150)"><circle r="14" fill={C.sunLight} /><circle cx="-4" cy="-3" r="2" fill={C.ink} /><path d="M10 0 l8 2 -8 3" fill={C.sun} /></g>
        </>
      ),
    },
    feeder: {
      area: "food",
      body: (
        <>
          {ground(C.leaf, 220)}
          <path d="M120 20 V50" stroke={C.ink} strokeWidth="3" />
          <path d="M90 50 H150 L144 150 H96Z" fill={C.metal} stroke={C.metalDark} strokeWidth="3" />
          <rect x="70" y="150" width="100" height="18" rx="8" fill={C.metalDark} />
          {[[96, 158], [110, 160], [134, 157], [146, 160]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="3" fill={C.sun} />)}
          <path d="M260 20 V44" stroke={C.ink} strokeWidth="3" />
          <rect x="230" y="44" width="60" height="96" rx="10" fill={C.white} stroke={C.metal} strokeWidth="3" />
          <rect x="236" y="80" width="48" height="56" rx="6" fill={C.waterLight} />
          <path d="M240 140 v12 M260 140 v12 M280 140 v12" stroke={C.red} strokeWidth="5" strokeLinecap="round" />
          <g transform="translate(310 190)">
            <ellipse cx="0" cy="0" rx="34" ry="26" fill={C.white} />
            <path d="M-30 -10 C-50 -30 -40 -40 -28 -30Z" fill={C.white} />
            <circle cx="26" cy="-24" r="14" fill={C.white} />
            <path d="M24 -38 c4 -8 10 -6 10 0 c4 -6 10 -2 6 4Z" fill={C.red} />
            <path d="M38 -24 l10 4 -10 4Z" fill={C.sun} /><circle cx="30" cy="-26" r="2.5" fill={C.ink} />
            <path d="M-6 24 v12 M8 24 v12" stroke={C.sun} strokeWidth="4" />
          </g>
        </>
      ),
    },
    electric_fence: {
      area: "food",
      body: (
        <>
          {sun(60, 50, 20)}
          {ground(C.leaf, 210)}
          {[40, 140, 240, 340].map((x) => <path key={x} d={`M${x} 214 V110`} stroke={C.white} strokeWidth="6" strokeLinecap="round" />)}
          {[120, 146, 172, 196].map((y) => <path key={y} d={`M40 ${y} C90 ${y + 6} 190 ${y - 6} 340 ${y}`} stroke={C.sun} strokeWidth="2.5" fill="none" />)}
          {[60, 90, 120, 160, 190, 220, 260, 290, 320].map((x) => <path key={x} d={`M${x} 120 V200`} stroke={C.sun} strokeWidth="1.5" opacity="0.8" />)}
          <rect x="190" y="36" width="70" height="44" rx="6" fill={C.forest} />
          <g transform="translate(184 18) rotate(-10)"><rect width="80" height="24" rx="3" fill={C.panel} /><path d="M26 0 V24 M54 0 V24" stroke={C.panelLine} strokeWidth="2" /></g>
          {bolt(218, 44, 0.9)}
          <path d="M240 80 C246 100 240 110 240 118" stroke={C.ink} strokeWidth="3" fill="none" />
          <g transform="translate(370 190)"><path d="M-20 0 C-20 -18 0 -28 20 -18 L30 -24 L28 -8 C30 6 10 14 -6 10Z" fill={C.red} /><circle cx="18" cy="-12" r="2" fill={C.ink} /></g>
        </>
      ),
    },
    milking: {
      area: "food",
      body: (
        <>
          {wall()}
          {table(214, "#cdb892")}
          <path d="M110 120 L190 120 L182 212 L118 212Z" fill={C.metal} stroke={C.metalDark} strokeWidth="3" />
          <ellipse cx="150" cy="120" rx="40" ry="9" fill={C.white} />
          <path d="M112 120 C112 90 188 90 188 120" stroke={C.metalDark} strokeWidth="4" fill="none" />
          <rect x="210" y="150" width="70" height="62" rx="10" fill={C.forest} />
          <path d="M230 150 V96" stroke={C.ink} strokeWidth="8" strokeLinecap="round" /><path d="M214 96 H248" stroke={C.ink} strokeWidth="10" strokeLinecap="round" />
          <path d="M150 112 C150 60 260 50 300 90" stroke={C.ink} strokeWidth="4" fill="none" /><path d="M160 112 C170 70 270 70 316 104" stroke={C.ink} strokeWidth="4" fill="none" />
          {[[300, 92], [318, 106]].map(([x, y], i) => <rect key={i} x={x} y={y} width="14" height="34" rx="6" fill={C.metal} stroke={C.metalDark} strokeWidth="2" />)}
          <path d="M60 190 c-6 10 -6 16 0 18 c6 -2 6 -8 0 -18Z" fill={C.white} stroke={C.metal} strokeWidth="2" />
        </>
      ),
    },
    cheese: {
      area: "food",
      body: (
        <>
          {wall()}
          {table(190)}
          <rect x="0" y="186" width="400" height="10" fill={C.wood} />
          <path d="M60 140 C60 120 200 120 200 140 V180 C200 196 60 196 60 180Z" fill="#f0c45a" />
          <ellipse cx="130" cy="140" rx="70" ry="16" fill="#f6d77e" />
          <path d="M200 150 L250 170 L250 196 L200 176Z" fill="#f0c45a" /><path d="M200 150 L250 170" stroke="#e0a832" strokeWidth="2" />
          {[[90, 162], [150, 170], [120, 178], [230, 182]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="5" fill="#e0a832" />)}
          <rect x="270" y="110" width="64" height="70" rx="6" fill={C.white} stroke={C.metal} strokeWidth="3" />
          {[0, 1, 2].map((r) => [0, 1, 2].map((c) => <circle key={`${r}${c}`} cx={286 + c * 16} cy={126 + r * 18} r="3" fill={C.metal} />))}
          <g transform="translate(350 60) rotate(20)"><rect x="-5" y="0" width="10" height="110" rx="5" fill={C.white} stroke={C.metal} strokeWidth="2" /><rect x="-2" y="40" width="4" height="66" fill={C.red} /><circle cy="112" r="9" fill={C.red} /></g>
        </>
      ),
    },
    wood_cookstove: {
      area: "housing",
      body: (
        <>
          {wall()}
          {table(220, "#b59f78")}
          <rect x="230" y="0" width="30" height="96" fill={C.ink} />
          <rect x="80" y="96" width="240" height="18" rx="4" fill={C.ink} />
          <rect x="88" y="114" width="224" height="98" rx="6" fill={C.forest} />
          <rect x="104" y="128" width="78" height="64" rx="6" fill={C.ink} />
          <path d="M120 176 c4 -16 10 -8 16 -22 c4 12 14 10 14 22Z" fill={C.sun} /><path d="M132 178 c2 -8 6 -4 8 -10 c2 6 6 4 6 10Z" fill={C.sunLight} />
          <rect x="196" y="128" width="100" height="64" rx="6" fill="#2a5244" stroke={C.ink} strokeWidth="3" />
          <path d="M210 140 H282" stroke={C.metal} strokeWidth="5" strokeLinecap="round" />
          <path d="M96 212 v8 M304 212 v8" stroke={C.ink} strokeWidth="8" />
          <path d="M110 96 V70 H170 V96Z" fill={C.metalDark} /><path d="M104 70 H176" stroke={C.ink} strokeWidth="6" />
          <path d="M126 60 c-6 -10 6 -14 0 -24 M150 60 c-6 -10 6 -14 0 -24" stroke={C.white} strokeWidth="4" fill="none" strokeLinecap="round" />
          <g transform="translate(350 220)">{[0, 1, 2].map((i) => <rect key={i} x={-30 + i * 6} y={-14 - i * 14} width="56" height="14" rx="7" fill={i % 2 ? C.woodLight : C.wood} />)}</g>
        </>
      ),
    },
    soap: {
      area: "housing",
      body: (
        <>
          {wall()}
          {table(200)}
          {[[80, 150, "#e9d8b4"], [96, 118, "#c9dfc0"], [112, 86, "#f2c9b0"]].map(([x, y, c], i) => <g key={i}><rect x={x as number} y={y as number} width="110" height="34" rx="8" fill={c as string} /><path d={`M${(x as number) + 14} ${(y as number) + 10} h30`} stroke={C.white} strokeWidth="4" strokeLinecap="round" opacity="0.7" /></g>)}
          <rect x="74" y="184" width="122" height="16" rx="5" fill={C.wood} />
          <rect x="236" y="120" width="110" height="80" rx="10" fill={C.leaf} />
          {[0, 1].map((r) => [0, 1, 2].map((c) => <rect key={`${r}${c}`} x={246 + c * 34} y={130 + r * 34} width="26" height="26" rx="6" fill={C.leafLight} />))}
          {plant(220, 116, 0.9, C.leaf)}
          {[[300, 80, 10], [320, 60, 7], [280, 56, 6]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill={C.white} stroke={C.waterLight} strokeWidth="2" />)}
        </>
      ),
    },
    manual_laundry: {
      area: "housing",
      body: (
        <>
          {wall()}
          {table(214, "#cdb892")}
          <path d="M80 110 L210 110 L196 214 L94 214Z" fill={C.metal} stroke={C.metalDark} strokeWidth="3" />
          <ellipse cx="145" cy="110" rx="65" ry="12" fill={C.waterLight} />
          {[[120, 104], [150, 100], [170, 106]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="8" fill={C.white} stroke={C.waterPale} strokeWidth="2" />)}
          <path d="M150 104 V24" stroke={C.wood} strokeWidth="9" strokeLinecap="round" />
          <path d="M126 24 H174" stroke={C.wood} strokeWidth="10" strokeLinecap="round" />
          <path d="M130 112 C130 96 170 96 170 112Z" fill={C.forest} />
          <rect x="250" y="70" width="90" height="144" rx="8" fill={C.woodLight} />
          <rect x="262" y="96" width="66" height="96" fill={C.metal} />
          {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M262 ${102 + i * 10} H328`} stroke={C.metalDark} strokeWidth="3" />)}
        </>
      ),
    },
    clothesline: {
      area: "housing",
      body: (
        <>
          {sun(340, 50, 24)}
          {ground(C.leaf, 216)}
          <path d="M200 220 V60" stroke={C.metalDark} strokeWidth="7" />
          <path d="M60 90 L200 60 L340 90 M70 120 L200 60 L330 120" stroke={C.metalDark} strokeWidth="4" fill="none" />
          <path d="M60 90 L70 120 M340 90 L330 120" stroke={C.metal} strokeWidth="2" />
          <path d="M80 88 h40 v40 h-10 v-24 h-20 v24 h-10Z" fill={C.panel} />
          <rect x="140" y="76" width="44" height="54" rx="3" fill={C.red} />
          <path d="M220 74 h50 v60 l-25 -10 l-25 10Z" fill={C.white} stroke={C.metal} strokeWidth="1.5" />
          <path d="M286 82 h40 l-4 46 h-32Z" fill={C.sunLight} />
          {[96, 162, 245, 306].map((x) => <rect key={x} x={x} y="78" width="6" height="12" rx="2" fill={C.wood} />)}
          <path d="M60 160 c20 -10 40 10 60 0 M280 170 c20 -10 40 10 60 0" stroke={C.white} strokeWidth="3" fill="none" opacity="0.7" />
        </>
      ),
    },
    workbench: {
      area: "housing",
      body: (
        <>
          {wall()}
          <rect x="70" y="30" width="260" height="96" rx="4" fill={C.woodLight} />
          {Array.from({ length: 5 }).map((_, r) => Array.from({ length: 12 }).map((_, c) => <circle key={`${r}${c}`} cx={84 + c * 21} cy={42 + r * 18} r="2" fill={C.wood} />))}
          <path d="M100 50 v40 M96 50 h8" stroke={C.metalDark} strokeWidth="5" strokeLinecap="round" />
          <g transform="translate(150 48) rotate(30)"><rect width="10" height="56" rx="3" fill={C.wood} /><rect x="-12" y="-8" width="34" height="14" rx="3" fill={C.metalDark} /></g>
          <path d="M220 46 l34 34" stroke={C.red} strokeWidth="10" strokeLinecap="round" /><path d="M250 80 l22 22" stroke={C.metal} strokeWidth="5" strokeLinecap="round" />
          <circle cx="296" cy="72" r="16" fill="none" stroke={C.metalDark} strokeWidth="5" />
          <rect x="50" y="140" width="300" height="22" rx="3" fill={C.wood} />
          <rect x="64" y="162" width="16" height="74" fill={C.wood} /><rect x="320" y="162" width="16" height="74" fill={C.wood} />
          <rect x="190" y="166" width="120" height="44" rx="4" fill={C.woodLight} /><path d="M190 188 H310" stroke={C.wood} strokeWidth="3" /><circle cx="250" cy="177" r="3" fill={C.metalDark} /><circle cx="250" cy="199" r="3" fill={C.metalDark} />
          <rect x="80" y="210" width="240" height="10" fill={C.wood} />
        </>
      ),
    },
    vise: {
      area: "housing",
      body: (
        <>
          {wall()}
          <rect x="0" y="176" width="400" height="28" fill={C.wood} />
          <rect x="0" y="204" width="400" height="56" fill="#cdb892" />
          <rect x="110" y="150" width="150" height="28" rx="6" fill={C.forest} />
          <rect x="120" y="96" width="60" height="58" rx="6" fill={C.forest} />
          <rect x="200" y="104" width="50" height="50" rx="6" fill={C.forest} />
          <rect x="168" y="84" width="14" height="40" fill={C.metal} /><rect x="198" y="84" width="14" height="40" fill={C.metal} />
          <rect x="120" y="80" width="40" height="18" rx="3" fill={C.metalDark} />
          <path d="M250 128 H330" stroke={C.metal} strokeWidth="10" />
          <path d="M330 104 V152" stroke={C.metalDark} strokeWidth="10" strokeLinecap="round" />
          <rect x="182" y="66" width="16" height="70" rx="2" fill={C.woodLight} />
          {[[150, 150], [230, 150]].map(([x, y], i) => <circle key={i} cx={x} cy={y + 14} r="5" fill={C.metalDark} />)}
        </>
      ),
    },
    welder: {
      area: "housing",
      body: (
        <>
          <rect x="0" y="0" width="400" height="214" fill="#3a3f3c" opacity="0.18" />
          {table(214, "#cdb892")}
          <rect x="60" y="120" width="110" height="90" rx="10" fill={C.red} />
          <rect x="74" y="134" width="50" height="26" rx="4" fill={C.ink} /><rect x="80" y="140" width="26" height="14" rx="2" fill={C.sunLight} />
          <circle cx="146" cy="148" r="12" fill={C.ink} /><circle cx="146" cy="148" r="5" fill={C.metal} />
          <path d="M100 210 v4 M140 210 v4" stroke={C.ink} strokeWidth="6" />
          <path d="M160 190 C220 230 240 170 270 160" stroke={C.ink} strokeWidth="6" fill="none" />
          <path d="M270 160 L300 140" stroke={C.forest} strokeWidth="12" strokeLinecap="round" />
          <path d="M300 140 L314 154" stroke={C.metalDark} strokeWidth="4" />
          <rect x="250" y="190" width="130" height="16" fill={C.metal} />
          {[[0, -30], [24, -20], [30, 6], [-20, -24], [14, -36], [-30, 0]].map(([dx, dy], i) => <path key={i} d={`M318 186 l${dx} ${dy}`} stroke={i % 2 ? C.sunLight : C.sun} strokeWidth="3" strokeLinecap="round" />)}
          <circle cx="318" cy="188" r="8" fill={C.white} />
          <g transform="translate(250 40)"><path d="M0 50 C0 10 80 10 80 50 L72 80 H8Z" fill={C.ink} /><rect x="18" y="42" width="44" height="18" rx="3" fill={C.leaf} opacity="0.8" /></g>
        </>
      ),
    },
    compressor: {
      area: "housing",
      body: (
        <>
          {wall()}
          {table(214, "#cdb892")}
          <rect x="70" y="120" width="200" height="80" rx="40" fill={C.red} />
          <path d="M100 120 V200 M240 120 V200" stroke="#a9432e" strokeWidth="4" />
          <rect x="130" y="80" width="80" height="44" rx="8" fill={C.forest} />
          <rect x="140" y="62" width="14" height="22" fill={C.ink} /><rect x="186" y="62" width="14" height="22" fill={C.ink} />
          <circle cx="248" cy="96" r="18" fill={C.white} stroke={C.metalDark} strokeWidth="4" /><path d="M248 96 l-10 -8" stroke={C.ink} strokeWidth="3" strokeLinecap="round" />
          <path d="M210 104 H232" stroke={C.metalDark} strokeWidth="5" />
          <circle cx="96" cy="208" r="10" fill={C.ink} /><circle cx="244" cy="208" r="10" fill={C.ink} />
          <path d="M270 160 C320 160 300 220 340 220 C370 220 360 180 360 160" stroke={C.sun} strokeWidth="6" fill="none" />
          <path d="M360 160 V130" stroke={C.metalDark} strokeWidth="10" strokeLinecap="round" />
        </>
      ),
    },
    sharpener: {
      area: "housing",
      body: (
        <>
          {wall()}
          {table(180)}
          <rect x="60" y="150" width="240" height="40" rx="6" fill={C.wood} />
          <rect x="74" y="132" width="212" height="24" rx="4" fill={C.metalDark} />
          <rect x="74" y="132" width="106" height="24" rx="4" fill="#4a7fa6" />
          <g transform="translate(110 96) rotate(-14)">
            <path d="M0 18 L150 6 L170 18 L0 30Z" fill={C.metal} stroke={C.metalDark} strokeWidth="2" />
            <path d="M150 6 L170 18" stroke={C.white} strokeWidth="2" />
            <rect x="-70" y="12" width="74" height="22" rx="8" fill={C.forest} />
          </g>
          {[[230, 120], [246, 112], [240, 130]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="3" fill={C.waterLight} />)}
          <g transform="translate(330 196) rotate(-20)"><rect x="-6" y="-80" width="12" height="80" rx="4" fill={C.wood} /><path d="M-30 -96 L20 -96 L24 -76 L-26 -72Z" fill={C.metalDark} /></g>
        </>
      ),
    },
    co_detector: {
      area: "housing",
      body: (
        <>
          <rect x="0" y="0" width="400" height="260" fill="#ebe4d3" />
          <rect x="0" y="214" width="400" height="46" fill="#cdb892" />
          <rect x="130" y="50" width="140" height="140" rx="30" fill={C.white} stroke={C.metal} strokeWidth="3" />
          <rect x="158" y="76" width="84" height="40" rx="6" fill={C.ink} />
          <text x="200" y="105" textAnchor="middle" fontFamily="Barlow, sans-serif" fontWeight="700" fontSize="24" fill={C.leafLight}>CO 0</text>
          {[0, 1, 2, 3].map((i) => <rect key={i} x={160 + i * 22} y="132" width="14" height="4" rx="2" fill={C.metal} />)}
          {[0, 1, 2, 3].map((i) => <rect key={i} x={160 + i * 22} y="144" width="14" height="4" rx="2" fill={C.metal} />)}
          <circle cx="200" cy="170" r="7" fill={C.leaf} />
          <g transform="translate(70 214)"><rect x="-30" y="-70" width="60" height="70" rx="6" fill={C.forest} /><rect x="-18" y="-52" width="36" height="30" rx="4" fill={C.ink} />{flame(0, -24, 0.6)}</g>
          <path d="M300 70 c14 10 14 30 0 40 M318 60 c22 16 22 44 0 60" stroke={C.red} strokeWidth="5" fill="none" strokeLinecap="round" />
        </>
      ),
    },
    smoke_detector: {
      area: "housing",
      body: (
        <>
          <rect x="0" y="0" width="400" height="40" fill="#d8ccb2" />
          <rect x="0" y="40" width="400" height="220" fill="#ebe4d3" />
          <path d="M120 40 H280 C280 70 250 86 200 86 C150 86 120 70 120 40Z" fill={C.white} stroke={C.metal} strokeWidth="3" />
          {[150, 170, 190, 210, 230, 250].map((x) => <path key={x} d={`M${x} 54 V70`} stroke={C.metal} strokeWidth="3" strokeLinecap="round" />)}
          <circle cx="200" cy="76" r="5" fill={C.red} />
          <path d="M160 214 C120 190 170 170 140 150 C110 130 160 110 150 96" stroke={C.metal} strokeWidth="14" fill="none" strokeLinecap="round" opacity="0.5" />
          <path d="M230 214 C260 190 210 170 250 150 C280 130 230 116 240 100" stroke={C.metal} strokeWidth="10" fill="none" strokeLinecap="round" opacity="0.4" />
          <path d="M300 60 c14 10 14 30 0 40 M318 50 c22 16 22 44 0 60 M100 60 c-14 10 -14 30 0 40 M82 50 c-22 16 -22 44 0 60" stroke={C.red} strokeWidth="5" fill="none" strokeLinecap="round" />
          <rect x="0" y="214" width="400" height="46" fill="#cdb892" />
        </>
      ),
    },
    extinguisher: {
      area: "housing",
      body: (
        <>
          {wall()}
          {table(220, "#cdb892")}
          <rect x="160" y="80" width="80" height="140" rx="36" fill={C.red} />
          <rect x="166" y="130" width="68" height="44" rx="4" fill={C.white} />
          <rect x="174" y="140" width="52" height="8" rx="2" fill={C.ink} /><rect x="174" y="154" width="34" height="6" rx="2" fill={C.metal} />
          <rect x="186" y="50" width="28" height="34" rx="4" fill={C.ink} />
          <path d="M186 54 L150 40" stroke={C.ink} strokeWidth="8" strokeLinecap="round" />
          <path d="M214 56 L250 46" stroke={C.metalDark} strokeWidth="8" strokeLinecap="round" />
          <circle cx="226" cy="70" r="10" fill={C.white} stroke={C.metalDark} strokeWidth="3" />
          <path d="M200 52 C140 50 110 90 120 140 C126 170 130 190 120 214" stroke={C.ink} strokeWidth="7" fill="none" />
          <rect x="300" y="60" width="50" height="60" rx="6" fill={C.white} stroke={C.red} strokeWidth="4" />
          <path d="M325 74 c-10 12 -10 24 0 30 c10 -6 10 -18 0 -30Z" fill={C.red} />
        </>
      ),
    },
    crank_radio: {
      area: "housing",
      body: (
        <>
          {wall()}
          {table(206)}
          <path d="M270 110 L330 30" stroke={C.metalDark} strokeWidth="4" strokeLinecap="round" /><circle cx="330" cy="30" r="5" fill={C.metalDark} />
          <rect x="80" y="100" width="220" height="106" rx="18" fill={C.forest} />
          <rect x="94" y="88" width="192" height="20" rx="6" fill={C.panel} /><path d="M126 88 V108 M158 88 V108 M190 88 V108 M222 88 V108 M254 88 V108" stroke={C.panelLine} strokeWidth="1.5" />
          <circle cx="140" cy="156" r="32" fill={C.ink} />
          {[0, 1, 2].map((i) => <circle key={i} cx="140" cy="156" r={10 + i * 8} fill="none" stroke="#3d4440" strokeWidth="2" />)}
          <rect x="190" y="126" width="90" height="26" rx="4" fill={C.sunLight} /><path d="M200 140 H270" stroke={C.ink} strokeWidth="2" /><path d="M232 130 V150" stroke={C.red} strokeWidth="3" />
          <circle cx="210" cy="176" r="10" fill={C.metal} /><circle cx="250" cy="176" r="10" fill={C.metal} />
          <path d="M300 150 H330 V190" stroke={C.ink} strokeWidth="8" strokeLinecap="round" fill="none" /><rect x="322" y="186" width="16" height="22" rx="6" fill={C.sun} />
          <path d="M80 140 H58" stroke={C.ink} strokeWidth="10" /><path d="M58 128 L36 116 V164 L58 152Z" fill={C.sunLight} opacity="0.9" />
        </>
      ),
    },
    candles: {
      area: "housing",
      body: (
        <>
          <rect x="0" y="0" width="400" height="260" fill="#2f3a35" opacity="0.18" />
          {table(208)}
          {[[110, 90, 36], [170, 120, 30], [230, 70, 40]].map(([x, y, w], i) => (
            <g key={i}>
              <circle cx={x + w / 2} cy={y - 26} r="34" fill={C.sunLight} opacity="0.18" />
              <rect x={x} y={y} width={w} height={208 - y} rx="6" fill={i === 1 ? C.white : "#f2d27a"} />
              {i !== 1 && Array.from({ length: Math.floor((208 - y) / 18) }).map((_, k) => <path key={k} d={`M${x} ${y + 12 + k * 18} H${x + w}`} stroke="#e0b450" strokeWidth="2" />)}
              <path d={`M${x + w / 2} ${y} v-8`} stroke={C.ink} strokeWidth="2" />
              {flame(x + w / 2, y - 6, 0.8)}
            </g>
          ))}
          <g transform="translate(320 168)">
            {[[0, 0], [20, 0], [10, -17], [30, -17], [-10, -17], [20, -34], [0, -34]].map(([x, y], i) => <path key={i} d={`M${x} ${y - 10} l9 5 v10 l-9 5 l-9 -5 v-10Z`} fill={C.sun} stroke="#c98a1e" strokeWidth="1.5" />)}
          </g>
        </>
      ),
    },
    sewing: {
      area: "housing",
      body: (
        <>
          {wall()}
          {table(190)}
          <rect x="40" y="130" width="160" height="80" rx="4" fill={C.panel} />
          <rect x="96" y="150" width="56" height="44" rx="3" fill={C.leafLight} />
          <path d="M96 150 h56 v44 h-56Z" fill="none" stroke={C.white} strokeWidth="2.5" strokeDasharray="5 4" />
          <g transform="translate(240 120)"><rect x="-6" y="-10" width="56" height="8" rx="2" fill={C.wood} /><rect x="0" y="-2" width="44" height="54" fill={C.red} /><path d="M0 8 H44 M0 20 H44 M0 32 H44 M0 44 H44" stroke="#a9432e" strokeWidth="2" /><rect x="-6" y="52" width="56" height="8" rx="2" fill={C.wood} /></g>
          <path d="M210 160 C240 150 250 190 290 186" stroke={C.red} strokeWidth="2.5" fill="none" />
          <path d="M290 186 L360 120" stroke={C.metal} strokeWidth="3" strokeLinecap="round" /><ellipse cx="356" cy="124" rx="3" ry="6" fill="none" stroke={C.metalDark} strokeWidth="1.5" transform="rotate(45 356 124)" />
          <g transform="translate(320 200) rotate(-30)"><path d="M0 0 L70 -6 M0 0 L70 6" stroke={C.metal} strokeWidth="6" strokeLinecap="round" /><circle cx="-12" cy="-10" r="10" fill="none" stroke={C.forest} strokeWidth="6" /><circle cx="-12" cy="10" r="10" fill="none" stroke={C.forest} strokeWidth="6" /></g>
          {[[70, 100], [100, 90], [130, 104]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r="10" fill={[C.sun, C.white, C.leaf][i]} /><circle cx={x - 3} cy={y} r="1.6" fill={C.ink} /><circle cx={x + 3} cy={y} r="1.6" fill={C.ink} /></g>)}
        </>
      ),
    },
    woodworking: {
      area: "housing",
      body: (
        <>
          {wall()}
          {table(170, C.woodLight)}
          {[0, 1, 2].map((i) => <path key={i} d={`M0 ${190 + i * 22} C120 ${184 + i * 22} 280 ${196 + i * 22} 400 ${188 + i * 22}`} stroke={C.wood} strokeWidth="2" fill="none" opacity="0.6" />)}
          <g transform="translate(40 60)"><path d="M0 0 H170 V40 L0 56Z" fill={C.metal} stroke={C.metalDark} strokeWidth="2" /><path d="M10 50 l6 -8 6 8 6 -8 6 8 6 -8 6 8 6 -8 6 8 6 -8 6 8" stroke={C.metalDark} strokeWidth="2" fill="none" /><rect x="-40" y="-4" width="46" height="52" rx="12" fill={C.wood} /><rect x="-30" y="8" width="24" height="22" rx="8" fill={BG_HOUSING} /></g>
          <g transform="translate(260 150)"><path d="M0 0 H100 L110 20 H0Z" fill={C.forest} /><rect x="30" y="-24" width="30" height="26" rx="10" fill={C.wood} /><path d="M80 -10 l16 14" stroke={C.wood} strokeWidth="10" strokeLinecap="round" /></g>
          <g transform="translate(240 70) rotate(18)"><rect x="0" y="0" width="70" height="16" rx="6" fill={C.wood} /><path d="M70 2 H124 L130 8 L124 14 H70Z" fill={C.metal} stroke={C.metalDark} strokeWidth="1.5" /></g>
          {[[150, 176], [170, 182], [196, 174]].map(([x, y], i) => <path key={i} d={`M${x} ${y} c6 -10 16 -8 18 0`} stroke={C.sunLight} strokeWidth="4" fill="none" strokeLinecap="round" />)}
        </>
      ),
    },
    shoe_repair: {
      area: "housing",
      body: (
        <>
          {wall()}
          {table(206)}
          <path d="M200 206 V170" stroke={C.ink} strokeWidth="14" />
          <rect x="170" y="196" width="60" height="12" rx="4" fill={C.ink} />
          <path d="M120 60 H190 V140 C230 140 290 144 300 170 H110 C104 140 110 100 120 60Z" fill={C.wood} />
          <path d="M110 170 H300 V184 H110Z" fill={C.ink} />
          <path d="M130 76 H180 M130 94 H180 M130 112 H180" stroke={C.woodLight} strokeWidth="3" strokeDasharray="4 4" />
          <path d="M190 120 C220 128 260 132 290 150" stroke={C.woodLight} strokeWidth="3" fill="none" />
          <rect x="112" y="52" width="82" height="12" rx="4" fill="#6e4b2a" />
          <g transform="translate(320 120) rotate(30)"><rect x="-8" y="0" width="16" height="44" rx="7" fill={C.wood} /><path d="M0 -40 V0" stroke={C.metal} strokeWidth="4" strokeLinecap="round" /></g>
          <circle cx="60" cy="186" r="20" fill={C.sun} /><circle cx="60" cy="186" r="7" fill={C.white} />
          <path d="M80 186 C110 196 150 160 170 150" stroke={C.sun} strokeWidth="2.5" fill="none" />
        </>
      ),
    },
  };
}

const BG_SKY = "#dfeee8";
const BG_HOUSING = "#f1ece0";
