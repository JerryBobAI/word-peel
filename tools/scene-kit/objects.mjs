import { C } from './palette.mjs';

const ink = C.ink;
const S = (w = 3.4) => `stroke="${ink}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;

export const OBJECTS = {
  // —— 教室 ——
  blackboard: {
    w: 280,
    h: 160,
    art: `
      <rect x="4" y="4" width="272" height="132" rx="8" fill="${C.wood}" ${S(5)}/>
      <rect x="16" y="16" width="248" height="108" rx="4" fill="${C.board}"/>
      <path d="M40 44 Q60 36 80 44 M40 62 Q66 70 92 58 M120 42 L118 96 M128 50 L152 50 M160 44 Q178 38 196 46 M120 108 L200 108" fill="none" stroke="#e8f2ec" stroke-width="3.4" opacity="0.85" stroke-linecap="round"/>
      <rect x="4" y="140" width="272" height="14" rx="6" fill="${C.brown}" ${S(3)}/>
      <rect x="36" y="132" width="34" height="10" rx="4" fill="${C.white}" ${S(2.2)}/>`,
  },

  computer: {
    w: 140,
    h: 120,
    art: `
      <rect x="14" y="4" width="112" height="74" rx="6" fill="${C.greyDark}" ${S(4)}/>
      <rect x="22" y="12" width="96" height="58" rx="3" fill="${C.bluePale}"/>
      <path d="M30 26 L54 26 M30 38 L70 38 M30 50 L62 50" stroke="${C.blue}" stroke-width="3.4" stroke-linecap="round"/>
      <rect x="58" y="78" width="24" height="14" fill="${C.greyDark}" ${S(2.6)}/>
      <rect x="34" y="90" width="72" height="8" rx="4" fill="${C.greyDark}" ${S(2.6)}/>
      <rect x="10" y="100" width="120" height="20" rx="5" fill="${C.white}" ${S(3)}/>
      <g stroke="${C.grey}" stroke-width="2"><path d="M20 106 L20 114 M30 106 L30 114 M40 106 L40 114 M50 106 L50 114 M60 106 L60 114 M70 106 L70 114 M80 106 L80 114 M90 106 L90 114 M100 106 L100 114 M110 106 L110 114"/></g>`,
  },

  fan: {
    w: 110,
    h: 120,
    art: `
      <circle cx="55" cy="52" r="44" fill="${C.bluePale}" ${S(4)}/>
      <g fill="${C.blue}">
        <path d="M55 52 Q30 30 44 12 Q64 18 55 52 Z" transform="rotate(0 55 52)"/>
        <path d="M55 52 Q30 30 44 12 Q64 18 55 52 Z" transform="rotate(120 55 52)"/>
        <path d="M55 52 Q30 30 44 12 Q64 18 55 52 Z" transform="rotate(240 55 52)"/>
      </g>
      <circle cx="55" cy="52" r="7" fill="${C.white}" ${S(2.6)}/>
      <rect x="48" y="96" width="14" height="18" rx="4" fill="${C.greyDark}" ${S(2.6)}/>
      <rect x="28" y="112" width="54" height="7" rx="3.5" fill="${C.greyDark}" ${S(2.4)}/>`,
  },

  picture: {
    w: 116,
    h: 96,
    art: `
      <rect x="4" y="4" width="108" height="88" rx="5" fill="${C.yellow}" ${S(4.4)}/>
      <rect x="13" y="13" width="90" height="70" fill="${C.bluePale}"/>
      <circle cx="82" cy="30" r="9" fill="${C.yellow}"/>
      <path d="M13 83 L44 40 L66 68 L78 54 L103 83 Z" fill="${C.green}"/>
      <path d="M13 83 L36 56 L52 78 L13 78 Z" fill="${C.greenDark}" opacity="0.7"/>`,
  },

  schoolbag: {
    w: 96,
    h: 106,
    art: `
      <path d="M30 18 Q30 4 48 4 Q66 4 66 18" fill="none" ${S(5)} stroke="${C.brownDark}"/>
      <path d="M16 26 Q10 26 10 36 L10 88 Q10 100 24 100 L72 100 Q86 100 86 88 L86 36 Q86 26 80 26 Z" fill="${C.blue}" ${S()}/>
      <rect x="10" y="40" width="76" height="10" fill="${C.blueSoft}" opacity="0.7"/>
      <rect x="26" y="58" width="44" height="30" rx="8" fill="${C.blueSoft}" ${S(2.8)}/>
      <rect x="40" y="66" width="16" height="8" rx="3" fill="${C.yellow}" ${S(2.2)}/>
      <path d="M10 44 L-2 30 M86 44 L98 30" ${S(3)}/>`,
  },

  ruler: {
    w: 140,
    h: 34,
    art: `
      <rect x="4" y="6" width="132" height="22" rx="4" fill="${C.yellow}" ${S(3)}/>
      <g stroke="${C.inkSoft}" stroke-width="2">
        <path d="M22 6 L22 16 M34 6 L34 12 M46 6 L46 16 M58 6 L58 12 M70 6 L70 16 M82 6 L82 12 M94 6 L94 16 M106 6 L106 12 M118 6 L118 16"/>
      </g>`,
  },

  pencil: {
    w: 140,
    h: 30,
    art: `
      <rect x="24" y="7" width="86" height="16" fill="${C.yellow}" ${S(3)}/>
      <path d="M24 7 L4 15 L24 23 Z" fill="#efd9b4" ${S(3)}/>
      <path d="M12 13 L4 15 L12 17 Z" fill="${ink}"/>
      <rect x="110" y="7" width="12" height="16" fill="${C.redSoft}" ${S(2.8)}/>
      <rect x="100" y="6" width="12" height="18" fill="${C.grey}" ${S(2.4)}/>`,
  },

  eraser: {
    w: 80,
    h: 42,
    art: `
      <rect x="4" y="6" width="72" height="30" rx="6" fill="${C.redSoft}" ${S(3)}/>
      <rect x="4" y="6" width="30" height="30" rx="6" fill="${C.white}" ${S(3)}/>
      <path d="M12 14 Q20 10 26 14" fill="none" stroke="${C.grey}" stroke-width="2.4"/>`,
  },

  crayon: {
    w: 92,
    h: 30,
    art: `
      <rect x="14" y="7" width="64" height="16" rx="3" fill="${C.red}" ${S(3)}/>
      <path d="M14 7 L2 15 L14 23 Z" fill="${C.red}" ${S(3)}/>
      <rect x="30" y="7" width="26" height="16" fill="${C.yellow}" stroke="${ink}" stroke-width="2"/>
      <rect x="78" y="6" width="10" height="18" rx="3" fill="${C.redSoft}" ${S(2.6)}/>`,
  },

  // —— 餐具 ——
  spoon: {
    w: 120,
    h: 40,
    art: `
      <path d="M78 20 L10 20" stroke="${ink}" stroke-width="8" stroke-linecap="round"/>
      <path d="M78 20 L11 20" stroke="${C.grey}" stroke-width="4" stroke-linecap="round"/>
      <ellipse cx="97" cy="20" rx="19" ry="12" fill="${C.grey}" ${S(3)}/>
      <path d="M90 14 Q95 11 102 14" fill="none" stroke="${C.white}" stroke-width="3" stroke-linecap="round"/>`,
  },

  fork: {
    w: 120,
    h: 42,
    art: `
      <path d="M20 21 L84 21" stroke="${ink}" stroke-width="8" stroke-linecap="round"/>
      <path d="M20 21 L85 21" stroke="${C.grey}" stroke-width="4" stroke-linecap="round"/>
      <path d="M84 21 L86 21" ${S(3)}/>
      <path d="M94 6 L94 26 M102 4 L102 28 M110 6 L110 26" ${S(4.4)} stroke="${C.grey}"/>
      <path d="M94 6 L94 26 M102 4 L102 28 M110 6 L110 26" ${S(1.6)} stroke="${ink}" opacity="0.4"/>
      <path d="M88 20 Q96 32 110 20" fill="none" ${S(3)} stroke="${C.grey}"/>`,
  },

  knife: {
    w: 130,
    h: 34,
    art: `
      <path d="M16 26 L16 14 Q60 6 108 12 L108 26 Z" fill="${C.grey}" ${S(3.2)}/>
      <path d="M16 26 L108 26" ${S(3.2)}/>
      <rect x="108" y="12" width="20" height="14" rx="4" fill="${C.brownDark}" ${S(2.8)}/>
      <path d="M26 18 Q60 12 96 16" fill="none" stroke="${C.white}" stroke-width="3" opacity="0.7"/>`,
  },

  bowl: {
    w: 130,
    h: 82,
    art: `
      <path d="M8 30 L122 30 Q118 78 65 78 Q12 78 8 30 Z" fill="${C.white}" ${S()}/>
      <ellipse cx="65" cy="30" rx="57" ry="9" fill="${C.blueSoft}" stroke="${ink}" stroke-width="3"/>
      <path d="M26 50 Q65 58 104 50" fill="none" stroke="${C.blue}" stroke-width="3" opacity="0.5"/>`,
  },

  plate: {
    w: 140,
    h: 70,
    art: `
      <ellipse cx="70" cy="42" rx="64" ry="24" fill="${C.white}" ${S()}/>
      <ellipse cx="70" cy="38" rx="64" ry="24" fill="${C.white}" ${S()}/>
      <ellipse cx="70" cy="38" rx="46" ry="16" fill="none" stroke="${C.grey}" stroke-width="2.6"/>
      <path d="M26 30 Q70 18 114 30" fill="none" stroke="${C.grey}" stroke-width="2.4" opacity="0.7"/>`,
  },

  chopsticks: {
    w: 140,
    h: 60,
    art: `
      <g transform="rotate(-12 70 30)">
        <rect x="8" y="20" width="124" height="8" rx="4" fill="${C.brownDark}" ${S(2.8)}/>
        <rect x="8" y="36" width="124" height="8" rx="4" fill="${C.brown}" ${S(2.8)}/>
        <path d="M8 24 L132 24 M8 40 L132 40" stroke="${C.brownDark}" stroke-width="1.4" opacity="0.5"/>
      </g>`,
  },

  // —— 家居 ——
  house: {
    w: 170,
    h: 150,
    art: `
      <path d="M10 70 L85 10 L160 70 Z" fill="${C.red}" ${S(4.4)}/>
      <rect x="24" y="68" width="122" height="74" fill="#f4d9a0" ${S(4.4)}/>
      <rect x="70" y="96" width="30" height="46" rx="3" fill="${C.brownDark}" ${S(3)}/>
      <circle cx="94" cy="120" r="2.6" fill="${C.yellow}"/>
      <rect x="34" y="82" width="24" height="20" fill="${C.bluePale}" ${S(2.8)}/>
      <rect x="112" y="82" width="24" height="20" fill="${C.bluePale}" ${S(2.8)}/>
      <path d="M46 82 L46 102 M34 92 L58 92 M124 82 L124 102 M112 92 L136 92" stroke="${ink}" stroke-width="2"/>
      <rect x="118" y="26" width="14" height="24" fill="${C.wood}" ${S(3)}/>`,
  },

  table: {
    w: 160,
    h: 120,
    art: `
      <rect x="8" y="18" width="144" height="16" rx="6" fill="${C.wood}" ${S(4)}/>
      <rect x="20" y="34" width="12" height="74" fill="${C.brownDark}" ${S(3)}/>
      <rect x="128" y="34" width="12" height="74" fill="${C.brownDark}" ${S(3)}/>
      <path d="M20 76 L140 76" ${S(3)}/>`,
  },

  sofa: {
    w: 180,
    h: 120,
    art: `
      <rect x="14" y="26" width="152" height="44" rx="14" fill="${C.teal}" ${S(4)}/>
      <rect x="6" y="52" width="30" height="50" rx="12" fill="${C.teal}" ${S(4)}/>
      <rect x="144" y="52" width="30" height="50" rx="12" fill="${C.teal}" ${S(4)}/>
      <rect x="28" y="60" width="124" height="38" rx="10" fill="${C.mint}" ${S(3.4)}/>
      <path d="M60 60 L60 98 M120 60 L120 98" stroke="${ink}" stroke-width="2.4" opacity="0.4"/>
      <rect x="24" y="98" width="10" height="12" rx="3" fill="${C.brownDark}"/>
      <rect x="146" y="98" width="10" height="12" rx="3" fill="${C.brownDark}"/>`,
  },

  fridge: {
    w: 120,
    h: 180,
    art: `
      <rect x="12" y="8" width="96" height="164" rx="10" fill="#d7e8ef" ${S(4.4)}/>
      <path d="M12 66 L108 66" ${S(3.6)}/>
      <rect x="88" y="28" width="6" height="26" rx="3" fill="${C.greyDark}"/>
      <rect x="88" y="82" width="6" height="34" rx="3" fill="${C.greyDark}"/>
      <circle cx="34" cy="34" r="5" fill="${C.red}" opacity="0.8"/>
      <path d="M24 24 Q30 16 40 18" fill="none" stroke="${C.white}" stroke-width="3" opacity="0.8"/>`,
  },

  tv: {
    w: 160,
    h: 116,
    art: `
      <rect x="8" y="6" width="144" height="86" rx="8" fill="${C.inkSoft}" ${S(4.4)}/>
      <rect x="16" y="14" width="128" height="70" rx="4" fill="${C.bluePale}"/>
      <path d="M16 70 L48 40 L72 62 L96 28 L144 70 Z" fill="${C.blue}" opacity="0.6"/>
      <path d="M70 92 L58 108 M90 92 L102 108" ${S(4)}/>
      <rect x="46" y="104" width="68" height="8" rx="4" fill="${C.inkSoft}" ${S(2.6)}/>`,
  },

  lamp: {
    w: 100,
    h: 160,
    art: `
      <path d="M22 28 L14 60 L86 60 L78 28 Z" fill="${C.yellow}" ${S(4)}/>
      <path d="M50 60 L50 142" ${S(5)} stroke="${C.inkSoft}"/>
      <ellipse cx="50" cy="146" rx="26" ry="9" fill="${C.inkSoft}" ${S(3)}/>
      <path d="M34 60 Q34 76 50 78 Q66 76 66 60" fill="${C.yellow}" opacity="0.5"/>`,
  },

  // —— 服装 ——
  cap: {
    w: 120,
    h: 76,
    art: `
      <path d="M18 48 Q18 12 60 12 Q102 12 102 48 Z" fill="${C.blue}" ${S(4)}/>
      <path d="M102 44 Q118 44 118 52 Q118 58 100 58 L100 48 Z" fill="${C.blueSoft}" ${S(3)}/>
      <path d="M60 14 L60 44" stroke="${C.blueSoft}" stroke-width="3" opacity="0.7"/>
      <circle cx="60" cy="18" r="4" fill="${C.blueSoft}" ${S(2.2)}/>`,
  },

  dress: {
    w: 120,
    h: 150,
    art: `
      <path d="M34 16 L52 22 L60 34 L68 22 L86 16 L102 66 L80 74 L80 138 L40 138 L40 74 L18 66 Z" fill="${C.redSoft}" ${S(4)}/>
      <path d="M40 70 Q60 82 80 70" fill="none" stroke="${C.white}" stroke-width="3.4" opacity="0.8"/>
      <circle cx="60" cy="100" r="4" fill="${C.white}" opacity="0.8"/>
      <circle cx="60" cy="118" r="4" fill="${C.white}" opacity="0.8"/>`,
  },

  skirt: {
    w: 120,
    h: 110,
    art: `
      <rect x="34" y="8" width="52" height="16" rx="5" fill="${C.lilac}" ${S(3.6)}/>
      <path d="M34 24 L86 24 L104 94 L16 94 Z" fill="${C.lilac}" ${S(4)}/>
      <path d="M48 30 L40 90 M60 30 L60 90 M72 30 L80 90" stroke="${C.white}" stroke-width="2.6" opacity="0.7"/>`,
  },

  coat: {
    w: 130,
    h: 150,
    art: `
      <path d="M44 14 L58 24 L65 14 L72 24 L86 14 L104 36 L108 120 L96 120 L96 140 L34 140 L34 120 L22 120 L26 36 Z" fill="${C.brown}" ${S(4)}/>
      <path d="M65 24 L65 138" ${S(2.8)}/>
      <circle cx="65" cy="46" r="3" fill="${C.yellow}"/>
      <circle cx="65" cy="70" r="3" fill="${C.yellow}"/>
      <circle cx="65" cy="94" r="3" fill="${C.yellow}"/>
      <path d="M22 120 L34 120 M96 120 L108 120" ${S(3)}/>`,
  },

  sweater: {
    w: 130,
    h: 130,
    art: `
      <path d="M42 14 L60 24 L70 24 L88 14 L110 30 L102 72 L94 66 L94 118 L36 118 L36 66 L28 72 L20 30 Z" fill="${C.green}" ${S(4)}/>
      <path d="M36 100 L94 100 M36 110 L94 110" stroke="${C.greenDark}" stroke-width="3" opacity="0.7"/>
      <path d="M36 112 L94 112" stroke="${ink}" stroke-width="3" opacity="0.4"/>`,
  },

  sock: {
    w: 70,
    h: 110,
    art: `
      <path d="M20 12 L50 12 L50 64 Q50 76 64 80 Q78 82 76 94 Q74 103 62 102 L26 102 Q18 102 18 92 L18 12 Z" fill="${C.orange}" ${S(3.6)}/>
      <path d="M20 20 L50 20 M20 28 L50 28" stroke="${C.white}" stroke-width="3" opacity="0.8"/>
      <path d="M18 90 Q40 96 72 94" stroke="${C.red}" stroke-width="4" fill="none"/>`,
  },

  jacket: {
    w: 130,
    h: 140,
    art: `
      <path d="M44 14 L60 26 L66 16 L72 26 L86 14 L108 32 L102 76 L96 70 L96 128 L34 128 L34 70 L28 76 L22 32 Z" fill="${C.blue}" ${S(4)}/>
      <path d="M66 26 L66 128" ${S(2.6)}/>
      <path d="M60 26 L46 44 L54 52 L66 40 Z" fill="${C.blueSoft}" ${S(2.6)}/>
      <path d="M72 26 L86 44 L78 52 L66 40 Z" fill="${C.blueSoft}" ${S(2.6)}/>
      <circle cx="66" cy="66" r="3" fill="${C.yellow}"/>`,
  },

  shirt: {
    w: 130,
    h: 130,
    art: `
      <path d="M44 14 L58 24 L65 16 L72 24 L86 14 L106 30 L100 64 L94 60 L94 116 L36 116 L36 60 L30 64 L24 30 Z" fill="${C.white}" ${S(4)}/>
      <path d="M58 24 L65 38 L72 24 Z" fill="${C.bluePale}" ${S(2.6)}/>
      <circle cx="65" cy="54" r="2.6" fill="${C.greyDark}"/>
      <circle cx="65" cy="72" r="2.6" fill="${C.greyDark}"/>
      <circle cx="65" cy="90" r="2.6" fill="${C.greyDark}"/>`,
  },

  clothes: {
    w: 116,
    h: 120,
    art: `
      <path d="M58 10 L58 26 M58 10 L30 26 Q26 32 32 34 L44 28 L44 30 L72 30 L72 28 L84 34 Q90 32 86 26 Z" fill="none" ${S(3.4)} stroke="${C.brownDark}"/>
      <path d="M36 32 L80 32 L96 54 L80 60 L80 112 L36 112 L36 60 L20 54 Z" fill="${C.blue}" ${S(4)}/>
      <path d="M58 32 L58 112" ${S(2.4)}/>
      <circle cx="58" cy="50" r="2.8" fill="${C.yellow}"/><circle cx="58" cy="70" r="2.8" fill="${C.yellow}"/>`,
  },

  // —— 公园 ——
  basketball: {
    w: 100,
    h: 100,
    art: `
      <circle cx="50" cy="50" r="44" fill="${C.orange}" ${S(4.4)}/>
      <path d="M6 50 Q50 34 94 50 M50 6 Q34 50 50 94" fill="none" ${S(3.4)}/>
      <path d="M14 20 Q50 50 86 20 M14 80 Q50 50 86 80" fill="none" stroke="${ink}" stroke-width="2.6" opacity="0.6"/>`,
  },

  playground: {
    w: 190,
    h: 150,
    art: `
      <path d="M24 132 L24 42 L40 42 L40 132" fill="${C.blue}" ${S(3.6)}/>
      <path d="M40 42 L112 102 L96 112 L24 52 Z" fill="${C.yellow}" ${S(3.6)}/>
      <path d="M112 102 L116 132 L100 132 L96 112 Z" fill="${C.orange}" ${S(3.6)}/>
      <path d="M40 42 L56 42 M32 52 L48 52 M24 62 L40 62 M24 72 L40 72 M24 82 L40 82 M24 92 L40 92 M24 102 L40 102 M24 112 L40 112 M24 122 L40 122" stroke="${C.white}" stroke-width="3.4"/>
      <path d="M138 40 L138 32 Q158 24 178 32 L178 40" fill="none" ${S(4)} stroke="${C.inkSoft}"/>
      <path d="M144 40 L144 130 M172 40 L172 130" ${S(4)} stroke="${C.inkSoft}"/>
      <rect x="136" y="62" width="44" height="10" rx="5" fill="${C.red}" ${S(3)}/>`,
  },

  park: {
    w: 180,
    h: 140,
    art: `
      <rect x="82" y="60" width="18" height="66" rx="4" fill="${C.brownDark}" ${S(3)}/>
      <circle cx="90" cy="44" r="34" fill="${C.green}" ${S(3.6)}/>
      <circle cx="66" cy="56" r="22" fill="${C.greenDark}" ${S(3)}/>
      <circle cx="116" cy="54" r="20" fill="${C.green}" ${S(3)}/>
      <rect x="18" y="96" width="72" height="10" rx="4" fill="${C.wood}" ${S(3)}/>
      <rect x="24" y="106" width="8" height="18" fill="${C.brownDark}" ${S(2.4)}/>
      <rect x="76" y="106" width="8" height="18" fill="${C.brownDark}" ${S(2.4)}/>
      <path d="M18 96 L18 84 L88 84 L88 96" fill="${C.wood}" ${S(3)}/>`,
  },

  game: {
    w: 150,
    h: 110,
    art: `
      <rect x="10" y="14" width="112" height="84" rx="8" fill="#f4e4c8" ${S(4)}/>
      <g stroke="${C.brownDark}" stroke-width="2.4" opacity="0.7">
        <path d="M38 14 L38 98 M66 14 L66 98 M94 14 L94 98 M10 42 L122 42 M10 70 L122 70"/>
      </g>
      <circle cx="38" cy="42" r="9" fill="${C.red}" ${S(2.4)}/>
      <circle cx="94" cy="70" r="9" fill="${C.blue}" ${S(2.4)}/>
      <circle cx="66" cy="28" r="7" fill="${C.yellow}" ${S(2.2)}/>
      <rect x="118" y="62" width="26" height="26" rx="5" fill="${C.white}" ${S(3)} transform="rotate(12 131 75)"/>
      <circle cx="126" cy="70" r="2.4" fill="${ink}"/><circle cx="135" cy="78" r="2.4" fill="${ink}"/><circle cx="131" cy="84" r="2.4" fill="${ink}"/>`,
  },

  sport: {
    w: 130,
    h: 100,
    art: `
      <path d="M18 60 Q10 40 28 34 L58 34 Q70 34 70 44 Q70 54 58 54 L38 54 Q30 72 14 76 Z" fill="${C.yellow}" ${S(3.6)}/>
      <circle cx="64" cy="44" r="12" fill="${C.grey}" ${S(3)}/>
      <path d="M92 20 L118 20 M92 30 L112 30" stroke="${C.inkSoft}" stroke-width="4" stroke-linecap="round"/>
      <path d="M104 1 L96 12 L108 15 L99 27" fill="none" stroke="${C.red}" stroke-width="4"/>
      <circle cx="96" cy="70" r="24" fill="${C.white}" ${S(3.4)}/>
      <path d="M96 46 L96 94 M72 70 L120 70" stroke="${C.ink}" stroke-width="2.4" opacity="0.4"/>`,
  },

  picnic: {
    w: 170,
    h: 120,
    art: `
      <path d="M14 56 L156 56 L144 108 L26 108 Z" fill="${C.redSoft}" ${S(4)}/>
      <g stroke="${C.white}" stroke-width="2.6" opacity="0.8"><path d="M34 56 L30 108 M58 56 L56 108 M82 56 L82 108 M106 56 L108 108 M130 56 L134 108 M14 76 L156 76 M18 92 L152 92"/></g>
      <path d="M40 56 Q50 26 84 26 Q118 26 130 56" fill="none" ${S(5)} stroke="${C.brownDark}"/>
      <rect x="50" y="40" width="60" height="22" rx="6" fill="${C.brown}" ${S(3)}/>
      <path d="M50 50 L110 50" ${S(2.4)}/>`,
  },

  // —— 小镇与店铺 ——
  supermarket: {
    w: 190,
    h: 160,
    art: `
      <rect x="16" y="40" width="158" height="112" fill="#f2e6d2" ${S(4.4)}/>
      <path d="M10 40 L180 40 L168 18 L22 18 Z" fill="${C.red}" ${S(4)}/>
      <path d="M30 40 L42 18 M58 40 L66 18 M86 40 L90 18 M114 40 L114 18 M142 40 L138 18 M170 40 L162 18" stroke="${C.white}" stroke-width="3"/>
      <rect x="38" y="66" width="62" height="58" fill="${C.bluePale}" ${S(3)}/>
      <path d="M58 84 L58 108 L92 108 M62 90 L66 78 L90 78" fill="none" ${S(3)} stroke="${C.blue}"/>
      <circle cx="66" cy="112" r="4" fill="${C.blue}"/><circle cx="88" cy="112" r="4" fill="${C.blue}"/>
      <rect x="128" y="78" width="30" height="74" fill="${C.brownDark}" ${S(3)}/>`,
  },

  bookstore: {
    w: 180,
    h: 170,
    art: `
      <rect x="14" y="34" width="152" height="120" fill="#f7e9cf" ${S(4.4)}/>
      <path d="M8 34 L172 34 L158 10 L22 10 Z" fill="${C.teal}" ${S(4)}/>
      <rect x="34" y="60" width="60" height="70" fill="${C.bluePale}" ${S(3)}/>
      <path d="M46 104 Q52 84 70 84 Q88 84 92 104 Q82 96 70 96 Q58 96 46 104 Z" fill="${C.white}" ${S(2.6)}/>
      <path d="M70 88 L70 100" ${S(2)}/>
      <rect x="118" y="84" width="30" height="70" fill="${C.brownDark}" ${S(3)}/>
      <rect x="120" y="60" width="26" height="20" rx="3" fill="${C.yellow}" ${S(2.6)}/>`,
  },

  cinema: {
    w: 190,
    h: 170,
    art: `
      <rect x="12" y="46" width="166" height="112" fill="#e9dfe9" ${S(4.4)}/>
      <path d="M4 46 L186 46 L176 24 L14 24 Z" fill="${C.purple}" ${S(4)}/>
      <circle cx="32" cy="35" r="4" fill="${C.yellow}"/><circle cx="62" cy="35" r="4" fill="${C.yellow}"/><circle cx="92" cy="35" r="4" fill="${C.yellow}"/><circle cx="122" cy="35" r="4" fill="${C.yellow}"/><circle cx="152" cy="35" r="4" fill="${C.yellow}"/>
      <rect x="52" y="70" width="86" height="88" fill="#d9cfe0" ${S(3)}/>
      <path d="M74 104 L74 92 L108 104 L122 92 L122 132 L74 132 Z" fill="${C.inkSoft}"/>
      <circle cx="86" cy="102" r="3" fill="${C.white}"/><circle cx="104" cy="102" r="3" fill="${C.white}"/><circle cx="114" cy="102" r="3" fill="${C.white}"/>
      <rect x="32" y="96" width="14" height="40" rx="4" fill="${C.brownDark}" ${S(2.6)}/>
      <rect x="144" y="96" width="14" height="40" rx="4" fill="${C.brownDark}" ${S(2.6)}/>`,
  },

  museum: {
    w: 190,
    h: 170,
    art: `
      <path d="M14 48 L95 12 L176 48 Z" fill="#e8d9c0" ${S(4.4)}/>
      <rect x="18" y="48" width="154" height="108" fill="#f2e7d4" ${S(4.4)}/>
      <g fill="${C.white}" ${S(2.6)}>
        <rect x="34" y="64" width="18" height="80"/><rect x="66" y="64" width="18" height="80"/>
        <rect x="98" y="64" width="18" height="80"/><rect x="130" y="64" width="18" height="80"/>
      </g>
      <path d="M18 154 L172 154" ${S(4)}/>
      <circle cx="95" cy="34" r="8" fill="${C.yellow}" ${S(2.6)}/>`,
  },

  hospital: {
    w: 190,
    h: 160,
    art: `
      <rect x="18" y="34" width="154" height="118" fill="#eef3f5" ${S(4.4)}/>
      <rect x="76" y="8" width="38" height="38" rx="6" fill="${C.white}" ${S(3.4)}/>
      <path d="M95 16 L95 38 M84 27 L106 27" stroke="${C.red}" stroke-width="8" stroke-linecap="round"/>
      <rect x="38" y="60" width="34" height="30" fill="${C.bluePale}" ${S(2.8)}/>
      <rect x="118" y="60" width="34" height="30" fill="${C.bluePale}" ${S(2.8)}/>
      <rect x="76" y="98" width="38" height="54" rx="3" fill="${C.blue}" ${S(3)}/>
      <path d="M38 112 L38 128 M44 120 L32 120" stroke="${C.red}" stroke-width="5"/>`,
  },

  library: {
    w: 190,
    h: 170,
    art: `
      <rect x="16" y="40" width="158" height="116" fill="#f2ecdd" ${S(4.4)}/>
      <path d="M12 40 L178 40 L168 16 L22 16 Z" fill="#c9b9d6" ${S(4)}/>
      <rect x="34" y="60" width="122" height="66" fill="${C.white}" ${S(3)}/>
      <g><rect x="44" y="70" width="10" height="46" fill="${C.red}" ${S(2)}/><rect x="56" y="70" width="10" height="46" fill="${C.blue}" ${S(2)}/><rect x="68" y="70" width="10" height="46" fill="${C.yellow}" ${S(2)}/><rect x="80" y="70" width="10" height="46" fill="${C.green}" ${S(2)}/><rect x="92" y="70" width="10" height="46" fill="${C.orange}" ${S(2)}/><rect x="104" y="70" width="10" height="46" fill="${C.lilac}" ${S(2)}/><rect x="116" y="70" width="10" height="46" fill="${C.teal}" ${S(2)}/><rect x="128" y="70" width="10" height="46" fill="${C.redSoft}" ${S(2)}/></g>
      <rect x="80" y="126" width="30" height="30" fill="${C.brownDark}" ${S(2.6)}/>
      <path d="M20 156 L170 156" ${S(3.4)}/>`,
  },

  farm: {
    w: 210,
    h: 180,
    art: `
      <path d="M16 78 L105 12 L194 78 Z" fill="${C.red}" ${S(4.4)}/>
      <rect x="30" y="76" width="150" height="92" fill="#d9534a" ${S(4.4)}/>
      <rect x="86" y="104" width="38" height="64" fill="${C.brownDark}" ${S(3)}/>
      <path d="M86 104 L105 88 L124 104" fill="${C.brown}" ${S(3)}/>
      <path d="M105 92 L105 168 M86 122 L124 122" ${S(2.6)}/>
      <rect x="46" y="96" width="26" height="24" fill="${C.white}" ${S(2.8)}/>
      <path d="M46 108 L72 108 M59 96 L59 120" stroke="${ink}" stroke-width="2"/>
      <rect x="144" y="30" width="20" height="34" fill="${C.brownDark}" ${S(3)}/>
      <path d="M154 64 Q170 58 172 44 Q172 34 164 32" fill="none" ${S(3)} stroke="${C.greyDark}" opacity="0.6"/>`,
  },

  // —— 天气 ——
  sun: {
    w: 120,
    h: 120,
    art: `
      <g stroke="${C.orange}" stroke-width="7" stroke-linecap="round">
        <path d="M60 8 L60 22 M60 98 L60 112 M8 60 L22 60 M98 60 L112 60 M23 23 L33 33 M87 87 L97 97 M97 23 L87 33 M33 87 L23 97"/>
      </g>
      <circle cx="60" cy="60" r="30" fill="${C.yellow}" ${S(3.6)}/>
      <circle cx="50" cy="54" r="3" fill="${ink}"/><circle cx="70" cy="54" r="3" fill="${ink}"/>
      <path d="M52 68 Q60 74 68 68" fill="none" stroke="${ink}" stroke-width="2.8"/>`,
  },

  cloud: {
    w: 150,
    h: 90,
    art: `
      <path d="M34 66 Q14 66 14 50 Q14 36 30 34 Q34 14 56 14 Q72 14 80 26 Q88 18 100 22 Q120 26 120 44 Q138 46 138 58 Q138 70 120 70 Z" fill="${C.white}" ${S(3.6)}/>
      <path d="M46 54 Q54 44 66 48" fill="none" stroke="${C.grey}" stroke-width="3" opacity="0.6"/>`,
  },

  windy: {
    w: 150,
    h: 130,
    art: `
      <path d="M14 36 Q64 24 92 38 Q112 46 100 58 Q90 66 78 58" fill="none" ${S(4.4)} stroke="${C.blue}"/>
      <path d="M26 64 Q72 54 104 66 Q124 74 112 86 Q104 92 94 84" fill="none" ${S(4.4)} stroke="${C.blueSoft}"/>
      <path d="M20 90 Q52 84 70 92" fill="none" ${S(4)} stroke="${C.blue}"/>
      <path d="M108 84 Q128 72 136 54" fill="none" ${S(3)} stroke="${C.brown}"/>
      <path d="M118 96 Q132 92 140 78" fill="none" ${S(3)} stroke="${C.greenDark}"/>
      <path d="M110 62 L118 54 L126 62 L118 70 Z" fill="${C.orange}" ${S(2.2)}/>
      <path d="M132 40 L138 34 L144 40 L138 46 Z" fill="${C.yellow}" ${S(2)}/>`,
  },

  rainy: {
    w: 150,
    h: 130,
    art: `
      <path d="M34 52 Q14 52 14 38 Q14 24 30 22 Q34 4 56 4 Q72 4 80 16 Q88 8 100 12 Q120 16 120 34 Q138 36 138 46 Q138 58 120 58 Z" fill="${C.grey}" ${S(3.4)}/>
      <g stroke="${C.blue}" stroke-width="5" stroke-linecap="round">
        <path d="M38 74 L30 98 M62 74 L54 98 M86 74 L78 98 M110 74 L102 98"/>
      </g>
      <ellipse cx="48" cy="116" rx="10" ry="5" fill="${C.blueSoft}" opacity="0.7"/>
      <ellipse cx="96" cy="118" rx="8" ry="4" fill="${C.blueSoft}" opacity="0.7"/>`,
  },

  snowy: {
    w: 150,
    h: 130,
    art: `
      <path d="M34 48 Q14 48 14 34 Q14 20 30 18 Q34 0 56 0 Q72 0 80 12 Q88 4 100 8 Q120 12 120 30 Q138 32 138 42 Q138 54 120 54 Z" fill="${C.bluePale}" ${S(3.2)}/>
      <g stroke="${C.blue}" stroke-width="3.4">
        <path d="M40 78 L40 96 M32 82 L48 92 M48 82 L32 92"/>
        <path d="M76 74 L76 92 M68 78 L84 88 M84 78 L68 88"/>
        <path d="M108 80 L108 98 M100 84 L116 94 M116 84 L100 94"/>
      </g>`,
  },

  degree: {
    w: 90,
    h: 160,
    art: `
      <rect x="34" y="10" width="22" height="94" rx="11" fill="${C.white}" ${S(3.4)}/>
      <circle cx="45" cy="118" r="22" fill="${C.white}" ${S(3.4)}/>
      <rect x="39" y="34" width="12" height="76" rx="6" fill="${C.red}"/>
      <circle cx="45" cy="118" r="12" fill="${C.red}"/>
      <g stroke="${ink}" stroke-width="2.2"><path d="M60 30 L70 30 M60 44 L68 44 M60 58 L70 58 M60 72 L68 72 M60 86 L70 86"/></g>`,
  },

  // —— 自然 ——
  forest: {
    w: 200,
    h: 160,
    art: `
      <rect x="44" y="86" width="14" height="60" fill="${C.brownDark}" ${S(3)}/>
      <path d="M51 8 L94 78 L8 78 Z" fill="${C.greenDark}" ${S(3.4)}/>
      <path d="M51 40 L88 100 L14 100 Z" fill="${C.green}" ${S(3.2)}/>
      <rect x="142" y="70" width="12" height="72" fill="${C.brownDark}" ${S(3)}/>
      <circle cx="148" cy="48" r="40" fill="${C.green}" ${S(3.4)}/>
      <circle cx="124" cy="62" r="22" fill="${C.greenDark}" ${S(3)}/>`,
  },

  lake: {
    w: 190,
    h: 100,
    art: `
      <ellipse cx="95" cy="62" rx="88" ry="30" fill="${C.blue}" ${S(3.4)}/>
      <ellipse cx="95" cy="56" rx="70" ry="20" fill="${C.blueSoft}" opacity="0.8"/>
      <path d="M30 56 Q50 50 70 56 M110 64 Q130 58 154 64 M60 72 Q80 68 100 72" fill="none" stroke="${C.bluePale}" stroke-width="3" stroke-linecap="round"/>
      <path d="M158 48 L158 22 M158 34 Q150 26 144 30 M158 30 Q166 22 172 28" fill="none" ${S(2.6)} stroke="${C.greenDark}"/>`,
  },

  hill: {
    w: 190,
    h: 110,
    art: `
      <path d="M8 98 Q60 12 118 66 Q146 90 182 98 Z" fill="${C.green}" ${S(3.6)}/>
      <path d="M30 96 Q74 40 116 74" fill="none" stroke="${C.greenDark}" stroke-width="3" opacity="0.6"/>
      <circle cx="148" cy="78" r="6" fill="${C.yellow}"/>
      <path d="M42 92 Q50 82 60 92" fill="none" stroke="${C.greenDark}" stroke-width="2.6"/>`,
  },

  island: {
    w: 180,
    h: 130,
    art: `
      <ellipse cx="90" cy="102" rx="76" ry="22" fill="${C.sand}" ${S(3.4)}/>
      <path d="M90 96 Q70 60 88 24 Q96 40 92 64" fill="none" ${S(4)} stroke="${C.brownDark}"/>
      <path d="M88 26 Q56 12 36 26 Q60 36 88 30 Q116 38 140 22 Q118 6 88 26 Z" fill="${C.green}" ${S(3)}/>
      <path d="M140 100 Q156 98 164 108 Q150 112 138 108 Z" fill="${C.greenDark}"/>
      <path d="M28 104 Q20 96 26 88 Q34 96 32 104 Z" fill="${C.greenDark}"/>`,
  },

  cave: {
    w: 190,
    h: 140,
    art: `
      <path d="M8 132 L8 64 Q24 20 70 8 L120 8 Q166 20 182 64 L182 132 L132 132 L132 92 Q132 56 95 56 Q58 56 58 92 L58 132 Z" fill="${C.greyDark}" ${S(4)}/>
      <path d="M42 132 L42 100 Q42 74 64 66 Q84 60 102 72 Q116 82 116 104 L116 132 Z" fill="${C.ink}" opacity="0.75"/>
      <path d="M26 40 Q46 22 70 16 M150 30 Q160 40 166 56" fill="none" stroke="${C.grey}" stroke-width="3" opacity="0.6"/>`,
  },

  bamboo: {
    w: 130,
    h: 180,
    art: `
      <g stroke="${C.greenDark}" stroke-width="4" fill="none">
        <path d="M40 172 L44 8 M62 172 L60 20 M86 172 L86 30"/>
        <path d="M36 40 L48 40 M38 80 L50 80 M38 120 L50 120 M38 156 L50 156 M56 52 L66 52 M56 94 L66 94 M56 136 L66 136 M82 60 L94 60 M82 104 L94 104 M82 146 L94 146"/>
      </g>
      <g fill="${C.green}" ${S(2.2)}>
        <path d="M44 34 Q74 20 96 34 Q70 44 44 38 Z"/>
        <path d="M60 64 Q34 50 14 62 Q40 74 62 70 Z"/>
        <path d="M86 44 Q112 36 128 48 Q106 58 84 50 Z"/>
        <path d="M44 96 Q74 84 94 96 Q70 106 44 100 Z"/>
      </g>`,
  },

  leaf: {
    w: 100,
    h: 100,
    art: `
      <path d="M50 8 L60 22 L60 40 L78 32 L70 52 L88 56 L68 68 L78 88 L56 80 L50 98 L40 80 L20 90 L28 68 L8 60 L28 52 L14 34 L38 40 L40 20 Z" fill="${C.orange}" ${S(3)}/>
      <path d="M50 20 L50 84 M50 40 L66 50 M50 48 L36 56 M50 60 L62 70" stroke="${C.brownDark}" stroke-width="2.6" stroke-linecap="round"/>`,
  },

  plant: {
    w: 100,
    h: 116,
    art: `
      <path d="M30 60 Q28 24 46 6 Q52 22 46 44 Q58 16 78 10 Q76 34 56 52" fill="${C.green}" ${S(3)}/>
      <path d="M38 58 Q36 38 26 26 Q18 44 30 58" fill="${C.greenDark}" ${S(3)}/>
      <path d="M18 62 L72 62 L66 104 L24 104 Z" fill="${C.wood}" ${S(4)}/>
      <rect x="14" y="58" width="62" height="10" rx="5" fill="${C.brown}" ${S(3)}/>`,
  },

  // —— 季节 ——
  summer: {
    w: 160,
    h: 150,
    art: `
      <path d="M20 118 L114 24" ${S(5)} stroke="${C.brownDark}"/>
      <path d="M30 8 Q88 0 122 46 Q88 70 30 44 Z" fill="${C.redSoft}" ${S(3.6)}/>
      <path d="M38 18 L104 40 M38 38 L94 12" stroke="${C.white}" stroke-width="2.6" opacity="0.7"/>
      <path d="M20 118 Q12 128 20 136 Q28 128 20 118 Z" fill="${C.sand}"/>
      <circle cx="136" cy="120" r="16" fill="${C.yellow}" ${S(3)}/>
      <path d="M136 96 L136 104 M136 136 L136 144 M112 120 L120 120 M152 120 L160 120" stroke="${C.orange}" stroke-width="4" stroke-linecap="round"/>`,
  },

  autumn: {
    w: 170,
    h: 160,
    art: `
      <rect x="78" y="76" width="16" height="76" fill="${C.brownDark}" ${S(3.4)}/>
      <circle cx="86" cy="52" r="34" fill="${C.orange}" ${S(3.4)}/>
      <circle cx="58" cy="66" r="22" fill="${C.sand}" ${S(3)}/>
      <circle cx="114" cy="64" r="20" fill="${C.redSoft}" ${S(3)}/>
      <path d="M34 100 Q26 94 30 86 Q38 90 38 100 Z" fill="${C.redSoft}"/>
      <path d="M132 92 Q140 86 138 78 Q130 82 128 92 Z" fill="${C.sand}"/>
      <path d="M52 130 Q46 124 50 118 Q56 122 56 130 Z" fill="${C.orange}"/>`,
  },

  winter: {
    w: 120,
    h: 120,
    art: `
      <g stroke="${C.blue}" stroke-width="4.4" stroke-linecap="round">
        <path d="M60 10 L60 110 M10 60 L110 60 M25 25 L95 95 M95 25 L25 95"/>
        <path d="M60 10 L50 22 M60 10 L70 22 M60 110 L50 98 M60 110 L70 98 M10 60 L22 50 M10 60 L22 70 M110 60 L98 50 M110 60 L98 70"/>
      </g>
      <circle cx="60" cy="60" r="10" fill="${C.white}" ${S(2.6)}/>`,
  },

  snowman: {
    w: 140,
    h: 160,
    art: `
      <circle cx="70" cy="116" r="38" fill="${C.white}" ${S(3.6)}/>
      <circle cx="70" cy="64" r="28" fill="${C.white}" ${S(3.6)}/>
      <circle cx="70" cy="24" r="20" fill="${C.white}" ${S(3.4)}/>
      <path d="M50 16 L62 2 L70 14 L78 2 L90 16 Z" fill="${C.inkSoft}" ${S(2.6)}/>
      <path d="M70 24 L82 26 L70 32 Z" fill="${C.orange}" ${S(2)}/>
      <circle cx="63" cy="22" r="2.2" fill="${ink}"/><circle cx="77" cy="22" r="2.2" fill="${ink}"/>
      <path d="M54 58 Q70 66 86 58" fill="none" stroke="${C.blue}" stroke-width="5"/>
      <circle cx="70" cy="60" r="2.4" fill="${ink}"/>
      <path d="M40 100 L56 92 M100 100 L84 92" ${S(3.4)} stroke="${C.brownDark}"/>
      <circle cx="70" cy="106" r="3" fill="${C.inkSoft}"/><circle cx="70" cy="122" r="3" fill="${C.inkSoft}"/>
      <path d="M34 84 L42 64 M106 84 L98 64" ${S(3.4)} stroke="${C.brownDark}"/>`,
  },

  christmas: {
    w: 150,
    h: 180,
    art: `
      <path d="M40 180 L110 180 L104 160 L46 160 Z" fill="${C.brownDark}" ${S(3.2)}/>
      <path d="M75 12 L128 78 L104 78 L140 128 L104 128 L140 160 L10 160 L46 128 L10 128 L46 78 L22 78 Z" fill="${C.greenDark}" ${S(3.6)}/>
      <path d="M75 6 L80 18 L92 18 L82 26 L86 38 L75 30 L64 38 L68 26 L58 18 L70 18 Z" fill="${C.yellow}" ${S(2.2)}/>
      <circle cx="52" cy="96" r="5" fill="${C.red}" ${S(1.6)}/><circle cx="94" cy="104" r="5" fill="${C.yellow}" ${S(1.6)}/>
      <circle cx="66" cy="132" r="5" fill="${C.blue}" ${S(1.6)}/><circle cx="98" cy="144" r="5" fill="${C.redSoft}" ${S(1.6)}/>
      <circle cx="48" cy="146" r="5" fill="${C.yellow}" ${S(1.6)}/>`,
  },

  // —— 校园扩充 ——
  tree: {
    w: 150,
    h: 190,
    art: `
      <rect x="66" y="126" width="18" height="60" rx="6" fill="${C.brown}" ${S(3.4)}/>
      <path d="M75 132 Q62 120 54 104" fill="none" stroke="${C.brownDark}" stroke-width="4" stroke-linecap="round"/>
      <circle cx="75" cy="74" r="50" fill="${C.green}" ${S(3.6)}/>
      <circle cx="36" cy="98" r="28" fill="${C.greenDark}" ${S(3)}/>
      <circle cx="116" cy="98" r="26" fill="${C.greenDark}" ${S(3)}/>
      <circle cx="92" cy="48" r="22" fill="${C.green}" opacity="0.9"/>
      <circle cx="58" cy="60" r="8" fill="${C.redSoft}" opacity="0.85"/>
      <circle cx="96" cy="82" r="7" fill="${C.yellow}" opacity="0.9"/>
      <circle cx="42" cy="86" r="6" fill="${C.yellow}" opacity="0.85"/>`,
  },

  flower: {
    w: 100,
    h: 150,
    art: `
      <path d="M50 146 Q46 108 50 72" fill="none" stroke="${C.greenDark}" stroke-width="6" stroke-linecap="round"/>
      <path d="M50 112 Q30 104 24 88 Q44 88 52 104 Z" fill="${C.green}" ${S(3)}/>
      <path d="M50 126 Q70 120 78 104 Q58 102 48 118 Z" fill="${C.green}" ${S(3)}/>
      <g fill="${C.redSoft}" ${S(3)}>
        <circle cx="50" cy="20" r="15"/>
        <circle cx="70" cy="34" r="15"/>
        <circle cx="62" cy="58" r="15"/>
        <circle cx="38" cy="58" r="15"/>
        <circle cx="30" cy="34" r="15"/>
      </g>
      <circle cx="50" cy="42" r="13" fill="${C.yellow}" ${S(3)}/>`,
  },

  bench: {
    w: 190,
    h: 110,
    art: `
      <rect x="10" y="14" width="170" height="12" rx="6" fill="${C.wood}" ${S(3.4)}/>
      <rect x="14" y="28" width="162" height="10" rx="5" fill="${C.brown}" ${S(3)}/>
      <rect x="10" y="50" width="170" height="14" rx="7" fill="${C.wood}" ${S(3.4)}/>
      <path d="M24 64 L18 102 M46 64 L52 102 M144 64 L138 102 M166 64 L172 102" stroke="${ink}" stroke-width="6" stroke-linecap="round"/>
      <path d="M16 16 L16 62 M174 16 L174 62" stroke="${ink}" stroke-width="4.6" stroke-linecap="round"/>
      <rect x="12" y="98" width="166" height="8" rx="4" fill="${C.greyDark}" opacity="0.6"/>`,
  },

  flag: {
    w: 110,
    h: 190,
    art: `
      <rect x="52" y="12" width="6" height="176" rx="3" fill="${C.greyDark}" ${S(2.4)}/>
      <circle cx="55" cy="10" r="6" fill="${C.yellow}" ${S(2.4)}/>
      <path d="M58 18 Q80 10 102 22 Q80 34 58 30 Z" fill="none" stroke="${ink}" stroke-width="2.6"/>
      <path d="M58 22 Q82 12 102 24 Q82 34 58 38 Q70 30 58 22 Z" fill="${C.red}" ${S(3.4)}/>
      <circle cx="68" cy="29" r="4" fill="${C.yellow}"/>`,
  },

  vacation: {
    w: 150,
    h: 130,
    art: `
      <path d="M58 24 Q58 6 75 6 Q92 6 92 24" fill="none" ${S(5)} stroke="${C.brownDark}"/>
      <rect x="16" y="24" width="118" height="96" rx="12" fill="${C.orange}" ${S(4.4)}/>
      <path d="M16 56 L134 56 M16 90 L134 90" ${S(3)}/>
      <rect x="54" y="44" width="12" height="18" rx="3" fill="${C.greyDark}"/>
      <rect x="84" y="44" width="12" height="18" rx="3" fill="${C.greyDark}"/>
      <rect x="54" y="100" width="12" height="12" rx="3" fill="${C.greyDark}"/>
      <rect x="84" y="100" width="12" height="12" rx="3" fill="${C.greyDark}"/>
      <circle cx="34" cy="74" r="10" fill="${C.yellow}" opacity="0.85"/>`,
  },
};
