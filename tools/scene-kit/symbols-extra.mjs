import { C } from './palette.mjs';

const ink = C.ink;
const S = (w = 3.4) => `stroke="${ink}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;

// 第二批符号：把 15 个薄弱场景补到 12 词。沿用与 objects/food/animals 相同的平涂描边风格。
export const EXTRA = {
  // —— 教室 ——
  book: {
    w: 130,
    h: 100,
    art: `
      <path d="M12 10 L64 18 L64 88 L12 80 Z" fill="${C.blue}" ${S()}/>
      <path d="M118 10 L66 18 L66 88 L118 80 Z" fill="${C.blueSoft}" ${S()}/>
      <path d="M20 20 L56 26 M20 34 L56 40 M20 48 L44 52 M74 26 L110 20 M74 40 L110 34 M86 52 L110 48" stroke="${C.white}" stroke-width="3" stroke-linecap="round" opacity="0.9"/>`,
  },
  desk: {
    w: 170,
    h: 120,
    art: `
      <rect x="8" y="18" width="154" height="18" rx="5" fill="${C.wood}" ${S()}/>
      <rect x="22" y="36" width="12" height="72" fill="${C.wood}" ${S(2.8)}/>
      <rect x="136" y="36" width="12" height="72" fill="${C.wood}" ${S(2.8)}/>
      <rect x="22" y="62" width="126" height="10" fill="${C.brown}" ${S(2.4)}/>
      <rect x="40" y="6" width="58" height="10" rx="3" fill="${C.white}" ${S(2.2)}/>`,
  },
  chair: {
    w: 120,
    h: 150,
    art: `
      <rect x="26" y="8" width="68" height="20" rx="6" fill="${C.blue}" ${S()}/>
      <rect x="34" y="26" width="10" height="60" fill="${C.blue}" ${S(2.6)}/>
      <rect x="78" y="26" width="10" height="60" fill="${C.blue}" ${S(2.6)}/>
      <rect x="18" y="84" width="86" height="16" rx="5" fill="${C.blueSoft}" ${S()}/>
      <rect x="24" y="100" width="10" height="44" fill="${C.greyDark}" ${S(2.6)}/>
      <rect x="90" y="100" width="10" height="44" fill="${C.greyDark}" ${S(2.6)}/>`,
  },
  clock: {
    w: 110,
    h: 110,
    art: `
      <circle cx="55" cy="55" r="48" fill="${C.white}" ${S(4.2)}/>
      <circle cx="55" cy="55" r="40" fill="${C.cream}"/>
      <g stroke="${ink}" stroke-width="3" stroke-linecap="round">
        <path d="M55 24 L55 32 M55 78 L55 86 M24 55 L32 55 M78 55 L86 55"/>
      </g>
      <path d="M55 55 L55 34 M55 55 L72 62" stroke="${C.red}" stroke-width="4.4" stroke-linecap="round"/>
      <circle cx="55" cy="55" r="4.4" fill="${ink}"/>`,
  },

  // —— 厨房 ——
  cup: {
    w: 100,
    h: 100,
    art: `
      <path d="M16 22 L84 22 L78 84 Q76 94 64 94 L36 94 Q24 94 22 84 Z" fill="${C.white}" ${S()}/>
      <path d="M16 22 L84 22 L82 40 L18 40 Z" fill="${C.blueSoft}"/>
      <path d="M84 34 Q102 36 100 52 Q98 68 80 68" fill="none" ${S()}/>
      <path d="M34 52 L34 74 M50 52 L50 74 M66 52 L66 74" stroke="${C.grey}" stroke-width="3" stroke-linecap="round"/>`,
  },
  pot: {
    w: 150,
    h: 120,
    art: `
      <path d="M22 40 L128 40 L120 104 Q118 112 108 112 L42 112 Q32 112 30 104 Z" fill="${C.grey}" ${S()}/>
      <rect x="14" y="28" width="122" height="16" rx="8" fill="${C.greyDark}" ${S()}/>
      <circle cx="75" cy="20" r="8" fill="${C.greyDark}" ${S(2.6)}/>
      <path d="M22 62 L128 62" stroke="${C.greyDark}" stroke-width="3"/>
      <path d="M40 76 L40 96 M110 76 L110 96" stroke="${C.white}" stroke-width="4" stroke-linecap="round" opacity="0.6"/>`,
  },
  pan: {
    w: 190,
    h: 80,
    art: `
      <ellipse cx="66" cy="44" rx="56" ry="30" fill="${C.greyDark}" ${S()}/>
      <ellipse cx="66" cy="40" rx="44" ry="21" fill="${C.grey}"/>
      <path d="M118 44 L180 32" stroke="${ink}" stroke-width="9" stroke-linecap="round"/>
      <path d="M118 44 L180 32" stroke="${C.brown}" stroke-width="5" stroke-linecap="round"/>
      <ellipse cx="66" cy="40" rx="26" ry="12" fill="${C.yellow}" opacity="0.5"/>`,
  },
  kettle: {
    w: 140,
    h: 130,
    art: `
      <path d="M30 46 Q30 104 62 112 L78 112 Q110 104 110 46 Z" fill="${C.teal}" ${S()}/>
      <rect x="36" y="34" width="68" height="14" rx="7" fill="${C.teal}" ${S()}/>
      <path d="M44 34 Q70 6 96 34" fill="none" ${S(3.6)}/>
      <path d="M110 56 L130 44" stroke="${ink}" stroke-width="7" stroke-linecap="round"/>
      <path d="M110 56 L130 44" stroke="${C.teal}" stroke-width="3.4" stroke-linecap="round"/>
      <path d="M52 66 Q70 58 88 66" fill="none" stroke="${C.white}" stroke-width="3.4" stroke-linecap="round" opacity="0.7"/>`,
  },
  egg: {
    w: 90,
    h: 110,
    art: `
      <path d="M45 12 Q78 12 78 58 Q78 96 45 96 Q12 96 12 58 Q12 12 45 12 Z" fill="${C.cream}" ${S()}/>
      <path d="M30 34 Q36 26 46 26" fill="none" stroke="${C.white}" stroke-width="4" stroke-linecap="round"/>`,
  },
  bread: {
    w: 160,
    h: 100,
    art: `
      <path d="M10 58 Q10 18 46 14 Q80 10 112 16 Q150 20 150 58 L150 86 Q150 92 142 92 L18 92 Q10 92 10 86 Z" fill="${C.sand}" ${S()}/>
      <path d="M36 30 L28 70 M66 24 L58 70 M96 26 L88 70 M126 32 L118 70" stroke="${C.brown}" stroke-width="3.6" stroke-linecap="round"/>
      <path d="M10 58 L150 58" stroke="${C.brownDark}" stroke-width="2.4" opacity="0.6"/>`,
  },

  // —— 西餐厅 ——
  burger: {
    w: 150,
    h: 120,
    art: `
      <path d="M16 52 Q16 14 75 14 Q134 14 134 52 Z" fill="${C.sand}" ${S()}/>
      <circle cx="48" cy="32" r="2.6" fill="${C.cream}"/><circle cx="74" cy="26" r="2.6" fill="${C.cream}"/><circle cx="100" cy="32" r="2.6" fill="${C.cream}"/>
      <rect x="18" y="52" width="114" height="14" rx="6" fill="${C.green}" ${S(2.8)}/>
      <rect x="20" y="66" width="110" height="16" rx="5" fill="${C.brownDark}" ${S(2.8)}/>
      <path d="M22 86 L128 86 Q136 86 134 96 Q132 106 118 106 L34 106 Q20 106 18 96 Q16 86 22 86 Z" fill="${C.sand}" ${S()}/>`,
  },
  pizza: {
    w: 130,
    h: 120,
    art: `
      <path d="M14 14 L116 14 L65 110 Z" fill="${C.sand}" ${S()}/>
      <path d="M24 24 L106 24 L65 98 Z" fill="${C.yellow}"/>
      <circle cx="52" cy="42" r="9" fill="${C.red}"/>
      <circle cx="80" cy="52" r="8" fill="${C.red}"/>
      <circle cx="64" cy="68" r="7" fill="${C.red}"/>
      <circle cx="44" cy="60" r="3.4" fill="${C.greenDark}"/>
      <circle cx="88" cy="34" r="3.4" fill="${C.greenDark}"/>`,
  },
  cake: {
    w: 150,
    h: 140,
    art: `
      <rect x="20" y="60" width="110" height="52" rx="8" fill="${C.redSoft}" ${S()}/>
      <rect x="20" y="60" width="110" height="16" fill="${C.white}"/>
      <path d="M20 78 Q34 88 48 78 Q62 88 76 78 Q90 88 104 78 Q118 88 130 78" fill="none" stroke="${C.white}" stroke-width="7"/>
      <rect x="34" y="112" width="82" height="12" rx="6" fill="${C.cream}" ${S(2.6)}/>
      <path d="M75 60 L75 34" stroke="${C.blue}" stroke-width="6" stroke-linecap="round"/>
      <path d="M75 20 Q80 28 75 36 Q70 28 75 20 Z" fill="${C.orange}"/>
      <circle cx="46" cy="52" r="3.4" fill="${C.yellow}"/><circle cx="104" cy="52" r="3.4" fill="${C.green}"/>`,
  },
  milk: {
    w: 100,
    h: 130,
    art: `
      <path d="M30 30 L70 30 L82 52 L82 118 Q82 124 76 124 L24 124 Q18 124 18 118 L18 52 Z" fill="${C.bluePale}" ${S()}/>
      <path d="M30 30 L70 30 L78 44 L22 44 Z" fill="${C.white}"/>
      <rect x="28" y="60" width="44" height="34" rx="4" fill="${C.white}"/>
      <path d="M34 74 Q50 66 66 74" fill="none" stroke="${C.blue}" stroke-width="3.4" stroke-linecap="round"/>`,
  },
  coffee: {
    w: 110,
    h: 120,
    art: `
      <path d="M14 42 L86 42 L80 108 Q78 116 68 116 L32 116 Q22 116 20 108 Z" fill="${C.white}" ${S()}/>
      <path d="M14 42 L86 42 L84 58 L16 58 Z" fill="${C.brownDark}"/>
      <path d="M86 54 Q104 56 102 74 Q100 90 82 90" fill="none" ${S()}/>
      <path d="M34 24 Q40 16 34 8 M54 24 Q60 16 54 8 M74 24 Q80 16 74 8" fill="none" stroke="${C.grey}" stroke-width="3.4" stroke-linecap="round" opacity="0.8"/>`,
  },
  icecream: {
    w: 100,
    h: 150,
    art: `
      <path d="M22 62 L78 62 L50 142 Z" fill="${C.sand}" ${S()}/>
      <path d="M30 70 L42 96 M50 70 L54 88 M70 70 L58 96" stroke="${C.brown}" stroke-width="2.4" opacity="0.6"/>
      <circle cx="36" cy="50" r="22" fill="${C.redSoft}" ${S()}/>
      <circle cx="64" cy="50" r="22" fill="${C.cream}" ${S()}/>
      <circle cx="50" cy="30" r="20" fill="${C.green}" ${S()}/>
      <circle cx="50" cy="10" r="3.4" fill="${C.red}"/>`,
  },

  // —— 家居 ——
  bed: {
    w: 190,
    h: 120,
    art: `
      <rect x="8" y="30" width="28" height="82" rx="8" fill="${C.brown}" ${S()}/>
      <rect x="36" y="62" width="146" height="26" rx="6" fill="${C.blueSoft}" ${S()}/>
      <path d="M36 62 L36 88 L182 88 L182 62 Q150 78 110 78 Q70 78 36 62 Z" fill="${C.white}"/>
      <rect x="46" y="42" width="52" height="26" rx="10" fill="${C.white}" ${S(2.8)}/>
      <rect x="104" y="44" width="52" height="24" rx="10" fill="${C.cream}" ${S(2.8)}/>
      <rect x="30" y="88" width="10" height="24" fill="${C.brownDark}" ${S(2.4)}/>
      <rect x="160" y="88" width="10" height="22" fill="${C.brownDark}" ${S(2.4)}/>`,
  },
  door: {
    w: 120,
    h: 170,
    art: `
      <rect x="8" y="6" width="104" height="158" rx="6" fill="${C.wood}" ${S()}/>
      <rect x="20" y="20" width="80" height="58" rx="4" fill="${C.brown}" ${S(2.6)}/>
      <rect x="20" y="88" width="80" height="62" rx="4" fill="${C.brown}" ${S(2.6)}/>
      <circle cx="98" cy="88" r="5" fill="${C.yellow}" ${S(2.2)}/>`,
  },
  window: {
    w: 150,
    h: 140,
    art: `
      <rect x="8" y="8" width="134" height="124" rx="6" fill="${C.white}" ${S(4.2)}/>
      <rect x="18" y="18" width="114" height="104" fill="${C.bluePale}"/>
      <circle cx="100" cy="42" r="12" fill="${C.yellow}"/>
      <path d="M18 104 Q46 74 70 96 Q96 70 132 100 L132 122 L18 122 Z" fill="${C.green}"/>
      <path d="M75 18 L75 122 M18 68 L132 68" stroke="${ink}" stroke-width="4"/>`,
  },
  mirror: {
    w: 110,
    h: 150,
    art: `
      <ellipse cx="55" cy="70" rx="46" ry="60" fill="${C.sand}" ${S(4.2)}/>
      <ellipse cx="55" cy="70" rx="36" ry="50" fill="${C.bluePale}"/>
      <path d="M38 44 Q46 34 58 32 M34 64 Q36 56 42 50" fill="none" stroke="${C.white}" stroke-width="4" stroke-linecap="round"/>
      <rect x="44" y="128" width="22" height="16" rx="4" fill="${C.sand}" ${S(2.6)}/>`,
  },
  pillow: {
    w: 150,
    h: 100,
    art: `
      <path d="M18 20 Q8 30 12 48 Q16 70 30 76 Q75 88 120 76 Q134 70 138 48 Q142 30 132 20 Q75 8 18 20 Z" fill="${C.white}" ${S()}/>
      <path d="M34 30 Q74 22 116 30 M30 68 Q74 78 120 68" fill="none" stroke="${C.blueSoft}" stroke-width="3.4" stroke-linecap="round"/>`,
  },
  wardrobe: {
    w: 140,
    h: 180,
    art: `
      <rect x="10" y="6" width="120" height="154" rx="6" fill="${C.brown}" ${S()}/>
      <path d="M70 6 L70 160" stroke="${ink}" stroke-width="3.4"/>
      <rect x="22" y="20" width="36" height="126" rx="3" fill="${C.brownDark}" ${S(2.4)}/>
      <rect x="82" y="20" width="36" height="126" rx="3" fill="${C.brownDark}" ${S(2.4)}/>
      <circle cx="62" cy="86" r="4" fill="${C.yellow}" ${S(2)}/>
      <circle cx="78" cy="86" r="4" fill="${C.yellow}" ${S(2)}/>
      <rect x="18" y="160" width="12" height="16" fill="${C.brownDark}"/>
      <rect x="110" y="160" width="12" height="16" fill="${C.brownDark}"/>`,
  },

  // —— 商店 ——
  rice: {
    w: 110,
    h: 130,
    art: `
      <path d="M24 34 Q22 20 32 20 L78 20 Q88 20 86 34 L92 108 Q94 122 80 122 L30 122 Q16 122 18 108 Z" fill="${C.cream}" ${S()}/>
      <path d="M28 34 L82 34 L86 52 L24 52 Z" fill="${C.sand}"/>
      <path d="M32 74 Q48 66 64 74 M32 90 Q48 82 64 90 M46 106 Q60 98 74 106" fill="none" stroke="${C.brown}" stroke-width="3" stroke-linecap="round" opacity="0.7"/>`,
  },
  sugar: {
    w: 110,
    h: 120,
    art: `
      <rect x="20" y="34" width="70" height="76" rx="8" fill="${C.white}" ${S()}/>
      <rect x="14" y="22" width="82" height="18" rx="6" fill="${C.redSoft}" ${S()}/>
      <path d="M36 62 L44 62 L44 70 L36 70 Z M56 62 L64 62 L64 70 L56 70 Z M46 80 L54 80 L54 88 L46 88 Z" fill="${C.bluePale}" stroke="${C.blue}" stroke-width="2"/>`,
  },
  salt: {
    w: 90,
    h: 120,
    art: `
      <path d="M22 34 L68 34 L74 104 Q74 112 66 112 L24 112 Q16 112 16 104 Z" fill="${C.white}" ${S()}/>
      <rect x="18" y="22" width="54" height="16" rx="6" fill="${C.grey}" ${S()}/>
      <circle cx="34" cy="18" r="2.4" fill="${C.white}"/><circle cx="45" cy="16" r="2.4" fill="${C.white}"/><circle cx="56" cy="18" r="2.4" fill="${C.white}"/>
      <path d="M30 60 L60 60 M30 78 L52 78" stroke="${C.grey}" stroke-width="3" stroke-linecap="round"/>`,
  },
  cheese: {
    w: 140,
    h: 100,
    art: `
      <path d="M12 74 L96 18 L128 34 L128 80 Q128 88 118 88 L24 88 Q12 88 12 78 Z" fill="${C.yellow}" ${S()}/>
      <circle cx="60" cy="62" r="8" fill="${C.sand}"/>
      <circle cx="92" cy="52" r="6" fill="${C.sand}"/>
      <circle cx="44" cy="76" r="5" fill="${C.sand}"/>`,
  },
  butter: {
    w: 130,
    h: 80,
    art: `
      <path d="M10 40 L48 14 L120 14 L120 54 L82 78 L10 78 Z" fill="${C.yellow}" ${S()}/>
      <path d="M10 40 L82 40 L120 14 M82 40 L82 78" stroke="${C.sand}" stroke-width="2.6" opacity="0.7"/>
      <path d="M22 56 L70 56" stroke="${C.white}" stroke-width="3" stroke-linecap="round" opacity="0.6"/>`,
  },
  basket: {
    w: 150,
    h: 110,
    art: `
      <path d="M20 40 L130 40 L118 94 Q116 102 106 102 L44 102 Q34 102 32 94 Z" fill="${C.orange}" ${S()}/>
      <path d="M36 52 L36 92 M56 52 L56 92 M76 52 L76 92 M96 52 L96 92 M116 52 L116 92" stroke="${C.brown}" stroke-width="2.6" opacity="0.6"/>
      <path d="M40 40 Q40 12 75 12 Q110 12 110 40" fill="none" ${S(3.6)}/>`,
  },

  // —— 公园 ——
  kite: {
    w: 130,
    h: 170,
    art: `
      <path d="M65 6 L118 58 L65 118 L12 58 Z" fill="${C.redSoft}" ${S()}/>
      <path d="M65 6 L65 118 M12 58 L118 58" stroke="${C.white}" stroke-width="3" opacity="0.8"/>
      <path d="M65 118 Q52 138 72 146 Q52 158 68 168" fill="none" stroke="${ink}" stroke-width="2.6"/>
      <path d="M60 138 L50 132 M60 138 L72 132 M62 158 L50 152 M62 158 L74 152" stroke="${C.blue}" stroke-width="3" stroke-linecap="round"/>`,
  },
  swing: {
    w: 170,
    h: 160,
    art: `
      <path d="M18 150 L52 20 L64 20 L44 150 Z" fill="${C.wood}" ${S()}/>
      <path d="M152 150 L118 20 L106 20 L126 150 Z" fill="${C.wood}" ${S()}/>
      <path d="M36 34 L136 34" stroke="${ink}" stroke-width="8" stroke-linecap="round"/>
      <path d="M70 34 L70 108 M104 34 L104 108" stroke="${C.greyDark}" stroke-width="3"/>
      <rect x="58" y="106" width="58" height="12" rx="4" fill="${C.orange}" ${S(2.8)}/>`,
  },
  slide: {
    w: 180,
    h: 170,
    art: `
      <path d="M20 154 L20 76 L42 76 L42 154 Z" fill="${C.blue}" ${S()}/>
      <path d="M20 76 Q20 40 58 36 L112 70 Q132 84 152 148 L136 154 Q118 96 100 84 L52 54 Q42 58 42 76 Z" fill="${C.yellow}" ${S()}/>
      <rect x="112" y="16" width="56" height="12" rx="4" fill="${C.orange}" ${S(2.6)}/>
      <path d="M126 28 L126 70 M156 28 L156 70" stroke="${C.greyDark}" stroke-width="5"/>`,
  },
  balloon: {
    w: 100,
    h: 160,
    art: `
      <ellipse cx="50" cy="48" rx="40" ry="46" fill="${C.redSoft}" ${S()}/>
      <path d="M50 94 L44 106 L56 106 Z" fill="${C.redSoft}" ${S(2.6)}/>
      <path d="M50 106 Q44 128 54 142 Q64 152 56 158" fill="none" ${S(2.4)}/>
      <path d="M28 34 Q34 22 46 20" fill="none" stroke="${C.white}" stroke-width="4" stroke-linecap="round" opacity="0.8"/>`,
  },
  bird: {
    w: 120,
    h: 90,
    art: `
      <ellipse cx="58" cy="52" rx="34" ry="26" fill="${C.blue}" ${S()}/>
      <circle cx="88" cy="36" r="17" fill="${C.blue}" ${S()}/>
      <path d="M102 34 L118 40 L102 46 Z" fill="${C.orange}" ${S(2.4)}/>
      <circle cx="92" cy="32" r="2.6" fill="${ink}"/>
      <path d="M40 46 Q58 26 76 46 Q58 58 40 46 Z" fill="${C.blueSoft}"/>
      <path d="M28 60 Q8 54 12 70 Q22 66 28 60 Z" fill="${C.blueSoft}" ${S(2.4)}/>
      <path d="M52 76 L50 84 M66 76 L68 84" stroke="${C.orange}" stroke-width="3" stroke-linecap="round"/>`,
  },
  seesaw: {
    w: 190,
    h: 90,
    art: `
      <path d="M14 20 L176 34" stroke="${ink}" stroke-width="10" stroke-linecap="round"/>
      <path d="M14 20 L176 34" stroke="${C.yellow}" stroke-width="5" stroke-linecap="round"/>
      <path d="M95 30 L85 78 L105 78 Z" fill="${C.redSoft}" ${S()}/>
      <rect x="14" y="12" width="26" height="10" rx="4" fill="${C.blue}" ${S(2.6)}/>
      <rect x="152" y="24" width="26" height="10" rx="4" fill="${C.green}" ${S(2.6)}/>`,
  },

  // —— 小镇 ——
  bus: {
    w: 210,
    h: 130,
    art: `
      <rect x="10" y="18" width="190" height="76" rx="12" fill="${C.yellow}" ${S()}/>
      <rect x="22" y="30" width="40" height="32" rx="4" fill="${C.bluePale}"/>
      <rect x="70" y="30" width="40" height="32" rx="4" fill="${C.bluePale}"/>
      <rect x="118" y="30" width="40" height="32" rx="4" fill="${C.bluePale}"/>
      <rect x="166" y="30" width="24" height="32" rx="4" fill="${C.bluePale}"/>
      <rect x="10" y="70" width="190" height="14" fill="${C.orange}"/>
      <circle cx="50" cy="100" r="16" fill="${C.ink}" ${S(2.4)}/><circle cx="50" cy="100" r="7" fill="${C.grey}"/>
      <circle cx="162" cy="100" r="16" fill="${C.ink}" ${S(2.4)}/><circle cx="162" cy="100" r="7" fill="${C.grey}"/>`,
  },
  car: {
    w: 190,
    h: 110,
    art: `
      <path d="M12 64 Q12 46 34 44 L62 24 Q70 16 84 16 L126 16 Q140 16 148 26 L168 46 Q182 48 182 64 L182 78 Q182 86 172 86 L22 86 Q12 86 12 78 Z" fill="${C.blue}" ${S()}/>
      <path d="M66 42 L84 26 L120 26 L136 42 Z" fill="${C.bluePale}"/>
      <circle cx="48" cy="86" r="17" fill="${C.ink}" ${S(2.4)}/><circle cx="48" cy="86" r="7" fill="${C.grey}"/>
      <circle cx="146" cy="86" r="17" fill="${C.ink}" ${S(2.4)}/><circle cx="146" cy="86" r="7" fill="${C.grey}"/>
      <rect x="26" y="58" width="14" height="8" rx="3" fill="${C.yellow}"/>`,
  },
  taxi: {
    w: 190,
    h: 120,
    art: `
      <path d="M12 70 Q12 52 34 50 L62 30 Q70 22 84 22 L126 22 Q140 22 148 32 L168 52 Q182 54 182 70 L182 84 Q182 92 172 92 L22 92 Q12 92 12 84 Z" fill="${C.yellow}" ${S()}/>
      <path d="M66 48 L84 32 L120 32 L136 48 Z" fill="${C.bluePale}"/>
      <rect x="70" y="8" width="50" height="16" rx="4" fill="${C.ink}" ${S(2.2)}/>
      <path d="M78 20 L84 10 M96 20 L96 10 M112 20 L106 10" stroke="${C.yellow}" stroke-width="2.4"/>
      <circle cx="48" cy="92" r="17" fill="${C.ink}" ${S(2.4)}/><circle cx="48" cy="92" r="7" fill="${C.grey}"/>
      <circle cx="146" cy="92" r="17" fill="${C.ink}" ${S(2.4)}/><circle cx="146" cy="92" r="7" fill="${C.grey}"/>`,
  },
  trafficlight: {
    w: 90,
    h: 180,
    art: `
      <rect x="34" y="6" width="32" height="90" rx="10" fill="${C.ink}" ${S()}/>
      <circle cx="50" cy="28" r="11" fill="${C.red}" ${S(2.4)}/>
      <circle cx="50" cy="54" r="11" fill="${C.yellow}" ${S(2.4)}/>
      <circle cx="50" cy="80" r="11" fill="${C.green}" ${S(2.4)}/>
      <rect x="44" y="96" width="12" height="76" fill="${C.greyDark}" ${S(2.4)}/>
      <rect x="30" y="168" width="40" height="8" rx="4" fill="${C.greyDark}" ${S(2.2)}/>`,
  },
  crosswalk: {
    w: 180,
    h: 110,
    art: `
      <rect x="6" y="10" width="168" height="90" rx="8" fill="${C.greyDark}" ${S()}/>
      <g fill="${C.white}">
        <rect x="20" y="18" width="26" height="74" rx="3"/>
        <rect x="62" y="18" width="26" height="74" rx="3"/>
        <rect x="104" y="18" width="26" height="74" rx="3"/>
        <rect x="146" y="18" width="18" height="74" rx="3"/>
      </g>`,
  },
  streetlamp: {
    w: 120,
    h: 280,
    art: `
      <path d="M38 272 L82 272" stroke="${C.ink}" stroke-width="12" stroke-linecap="round"/>
      <path d="M60 272 L60 74 Q60 46 90 46 L98 46" fill="none" stroke="${C.ink}" stroke-width="8" stroke-linecap="round"/>
      <path d="M84 24 L108 24 Q116 24 116 32 L116 62 Q116 70 108 70 L86 70 Q80 70 80 62 L80 32 Q80 24 84 24 Z" fill="${C.yellow}" ${S(2.6)}/>`,
  },
  hotel: {
    w: 190,
    h: 170,
    art: `
      <rect x="20" y="30" width="150" height="132" rx="6" fill="${C.cream}" ${S()}/>
      <rect x="20" y="30" width="150" height="20" fill="${C.redSoft}"/>
      <rect x="34" y="64" width="30" height="26" rx="3" fill="${C.bluePale}"/>
      <rect x="76" y="64" width="30" height="26" rx="3" fill="${C.bluePale}"/>
      <rect x="118" y="64" width="30" height="26" rx="3" fill="${C.bluePale}"/>
      <rect x="34" y="104" width="30" height="26" rx="3" fill="${C.bluePale}"/>
      <rect x="118" y="104" width="30" height="26" rx="3" fill="${C.bluePale}"/>
      <rect x="76" y="104" width="30" height="58" rx="3" fill="${C.brown}" ${S(2.4)}/>
      <path d="M20 16 L95 2 L95 30 L20 30 Z" fill="${C.green}" ${S(2.4)}/>`,
  },

  // —— 天气 ——
  rainbow: {
    w: 190,
    h: 110,
    art: `
      <path d="M10 100 Q10 24 95 24 Q180 24 180 100" fill="none" stroke="${C.redSoft}" stroke-width="12"/>
      <path d="M24 100 Q24 40 95 40 Q166 40 166 100" fill="none" stroke="${C.yellow}" stroke-width="12"/>
      <path d="M38 100 Q38 54 95 54 Q152 54 152 100" fill="none" stroke="${C.green}" stroke-width="12"/>
      <path d="M52 100 Q52 68 95 68 Q138 68 138 100" fill="none" stroke="${C.blueSoft}" stroke-width="12"/>`,
  },
  storm: {
    w: 150,
    h: 130,
    art: `
      <path d="M40 64 Q18 64 18 46 Q18 28 38 28 Q42 8 66 8 Q88 8 94 24 Q118 20 124 40 Q140 42 140 56 Q140 72 120 72 L46 72 Q40 72 40 64 Z" fill="${C.greyDark}" ${S()}/>
      <path d="M76 70 L58 100 L74 102 L60 126" fill="none" stroke="${C.yellow}" stroke-width="7" stroke-linejoin="round"/>
      <path d="M40 92 L36 108 M100 92 L96 108 M120 94 L116 108" stroke="${C.blue}" stroke-width="4" stroke-linecap="round"/>`,
  },
  umbrella: {
    w: 170,
    h: 150,
    art: `
      <path d="M12 66 Q20 8 85 8 Q150 8 158 66 Q146 54 134 66 Q120 54 106 66 Q92 54 78 66 Q64 54 50 66 Q34 54 12 66 Z" fill="${C.red}" ${S()}/>
      <path d="M85 8 L85 128 Q85 142 70 142 Q58 142 58 130" fill="none" stroke="${ink}" stroke-width="8" stroke-linecap="round"/>
      <path d="M85 8 L85 128 Q85 142 70 142 Q58 142 58 130" fill="none" stroke="${C.brown}" stroke-width="4" stroke-linecap="round"/>
      <path d="M30 56 Q56 18 86 16" fill="none" stroke="${C.white}" stroke-width="4" stroke-linecap="round" opacity="0.7"/>`,
  },
  fog: {
    w: 180,
    h: 100,
    art: `
      <path d="M20 30 Q20 14 40 14 Q48 2 66 2 Q86 2 92 16 Q112 14 116 30 Z" fill="${C.grey}" ${S(2.6)}/>
      <path d="M14 52 L166 52 M28 70 L178 70 M8 88 L140 88" stroke="${C.greyDark}" stroke-width="9" stroke-linecap="round" opacity="0.55"/>`,
  },
  hot: {
    w: 100,
    h: 160,
    art: `
      <circle cx="50" cy="128" r="26" fill="${C.white}" ${S()}/>
      <rect x="40" y="40" width="20" height="82" rx="10" fill="${C.white}" ${S()}/>
      <rect x="44" y="86" width="12" height="42" rx="6" fill="${C.red}"/>
      <circle cx="50" cy="128" r="14" fill="${C.red}"/>
      <path d="M50 22 Q58 10 72 10 M50 22 Q42 10 28 10" fill="none" stroke="${C.orange}" stroke-width="4" stroke-linecap="round"/>`,
  },
  cold: {
    w: 110,
    h: 150,
    art: `
      <circle cx="55" cy="118" r="24" fill="${C.white}" ${S()}/>
      <rect x="46" y="40" width="18" height="72" rx="9" fill="${C.white}" ${S()}/>
      <rect x="50" y="84" width="10" height="36" rx="5" fill="${C.blue}"/>
      <circle cx="55" cy="118" r="12" fill="${C.blue}"/>
      <g stroke="${C.blueSoft}" stroke-width="4" stroke-linecap="round">
        <path d="M55 22 L55 40 M43 28 L67 34 M43 34 L67 28"/>
        <path d="M20 50 L32 58 M20 66 L32 58 M90 50 L78 58 M90 66 L78 58"/>
      </g>`,
  },

  // —— 服装 ——
  shoes: {
    w: 250,
    h: 80,
    art: `
      <g>
        <path d="M14 56 Q14 32 36 32 L58 32 L74 48 Q96 54 116 58 Q130 60 130 70 Q130 76 122 76 L22 76 Q14 76 14 68 Z" fill="${C.white}" ${S()}/>
        <path d="M58 32 L66 46 M48 36 L56 48" stroke="${C.blue}" stroke-width="3"/>
        <path d="M96 60 L110 60 Q120 60 120 68 L88 68 Z" fill="${C.blueSoft}"/>
        <path d="M88 76 L86 68 L94 68 L96 76 Z" fill="${C.ink}"/>
      </g>
      <g transform="translate(116 4)">
        <path d="M14 56 Q14 32 36 32 L58 32 L74 48 Q96 54 116 58 Q130 60 130 70 Q130 76 122 76 L22 76 Q14 76 14 68 Z" fill="${C.white}" ${S()}/>
        <path d="M58 32 L66 46 M48 36 L56 48" stroke="${C.blue}" stroke-width="3"/>
        <path d="M96 60 L110 60 Q120 60 120 68 L88 68 Z" fill="${C.blueSoft}"/>
        <path d="M88 76 L86 68 L94 68 L96 76 Z" fill="${C.ink}"/>
      </g>`,
  },
  pants: {
    w: 140,
    h: 170,
    art: `
      <path d="M30 8 L110 8 L112 34 L104 158 L72 158 L66 74 L58 158 L26 158 L18 34 Z" fill="${C.blue}" ${S()}/>
      <path d="M30 26 L110 26" stroke="${C.blueSoft}" stroke-width="3"/>
      <path d="M72 36 L72 60" stroke="${C.yellow}" stroke-width="3" stroke-dasharray="5 5"/>`,
  },
  boots: {
    w: 230,
    h: 150,
    art: `
      <g>
        <path d="M22 20 L62 20 L62 108 L96 108 Q108 108 108 122 Q108 138 90 138 L26 138 Q18 138 18 128 L18 30 Q18 20 22 20 Z" fill="${C.brown}" ${S()}/>
        <path d="M18 116 L108 116 L108 128 Q108 138 90 138 L26 138 Q18 138 18 128 Z" fill="${C.brownDark}"/>
        <path d="M28 56 L58 56" stroke="${C.sand}" stroke-width="4" stroke-linecap="round"/>
        <path d="M28 70 L58 70" stroke="${C.sand}" stroke-width="4" stroke-linecap="round"/>
      </g>
      <g transform="translate(112 0)">
        <path d="M22 20 L62 20 L62 108 L96 108 Q108 108 108 122 Q108 138 90 138 L26 138 Q18 138 18 128 L18 30 Q18 20 22 20 Z" fill="${C.brown}" ${S()}/>
        <path d="M18 116 L108 116 L108 128 Q108 138 90 138 L26 138 Q18 138 18 128 Z" fill="${C.brownDark}"/>
        <path d="M28 56 L58 56" stroke="${C.sand}" stroke-width="4" stroke-linecap="round"/>
        <path d="M28 70 L58 70" stroke="${C.sand}" stroke-width="4" stroke-linecap="round"/>
      </g>`,
  },
  gloves: {
    w: 210,
    h: 150,
    art: `
      <g>
        <path d="M20 54 L20 36 Q20 24 32 24 Q44 24 44 36 L44 52 L48 22 Q48 12 58 12 Q68 12 68 22 L68 52 L72 28 Q72 18 82 18 Q92 18 92 28 L92 56 L96 44 Q96 34 106 34 Q114 34 114 44 L114 76 Q114 112 88 120 L54 120 Q28 116 20 86 Z" fill="${C.redSoft}" ${S()}/>
        <rect x="24" y="112" width="70" height="22" rx="8" fill="${C.white}" ${S(2.8)}/>
      </g>
      <g transform="translate(88 2)">
        <path d="M20 54 L20 36 Q20 24 32 24 Q44 24 44 36 L44 52 L48 22 Q48 12 58 12 Q68 12 68 22 L68 52 L72 28 Q72 18 82 18 Q92 18 92 28 L92 56 L96 44 Q96 34 106 34 Q114 34 114 44 L114 76 Q114 112 88 120 L54 120 Q28 116 20 86 Z" fill="${C.redSoft}" ${S()}/>
        <rect x="24" y="112" width="70" height="22" rx="8" fill="${C.white}" ${S(2.8)}/>
      </g>`,
  },

  // —— 动物园 ——
  elephant: {
    w: 210,
    h: 170,
    art: `
      <ellipse cx="92" cy="86" rx="72" ry="56" fill="${C.grey}" ${S()}/>
      <circle cx="160" cy="70" r="38" fill="${C.grey}" ${S()}/>
      <path d="M186 84 Q202 96 196 126 Q192 146 176 148 Q166 148 166 138 Q166 130 176 128 Q184 124 180 110" fill="${C.grey}" ${S()}/>
      <path d="M160 46 Q182 30 196 48 Q204 62 190 66 Q176 68 170 58 Z" fill="${C.greyDark}" ${S(2.8)}/>
      <circle cx="172" cy="64" r="3" fill="${ink}"/>
      <path d="M46 130 L44 160 M92 136 L92 162 M138 130 L140 160" stroke="${C.greyDark}" stroke-width="9" stroke-linecap="round"/>
      <path d="M124 30 Q122 18 112 14" fill="none" stroke="${C.greyDark}" stroke-width="4" stroke-linecap="round"/>`,
  },
  lion: {
    w: 180,
    h: 180,
    art: `
      <g fill="${C.orange}" ${S()}>
        <circle cx="90" cy="26" r="17"/><circle cx="122" cy="38" r="17"/><circle cx="145" cy="62" r="17"/><circle cx="152" cy="92" r="17"/><circle cx="138" cy="120" r="17"/><circle cx="113" cy="140" r="17"/><circle cx="84" cy="146" r="17"/><circle cx="55" cy="132" r="17"/><circle cx="34" cy="106" r="17"/><circle cx="35" cy="76" r="17"/><circle cx="54" cy="46" r="17"/><circle cx="74" cy="30" r="17"/>
      </g>
      <circle cx="90" cy="82" r="54" fill="${C.orange}" ${S()}/>
      <circle cx="90" cy="86" r="42" fill="${C.sand}" ${S()}/>
      <circle cx="74" cy="78" r="5" fill="${ink}"/><circle cx="106" cy="78" r="5" fill="${ink}"/>
      <path d="M90 92 L82 102 L98 102 Z" fill="${C.brownDark}"/>
      <path d="M78 110 Q90 120 102 110" fill="none" ${S(2.6)}/>
      <path d="M42 42 Q58 28 76 30 M138 42 Q122 28 104 30" fill="none" stroke="${C.brownDark}" stroke-width="4" stroke-linecap="round"/>
      <ellipse cx="90" cy="166" rx="54" ry="10" fill="${C.greenDark}" opacity="0.2"/>`,
  },
  tiger: {
    w: 190,
    h: 170,
    art: `
      <ellipse cx="96" cy="96" rx="66" ry="48" fill="${C.orange}" ${S()}/>
      <circle cx="150" cy="70" r="36" fill="${C.orange}" ${S()}/>
      <path d="M32 76 L10 62 M40 96 L14 90 M44 116 L18 118 M120 44 L128 24 M140 40 L152 20" stroke="${ink}" stroke-width="6" stroke-linecap="round"/>
      <path d="M138 62 L150 56 M160 70 L172 66 M150 86 L164 88" stroke="${ink}" stroke-width="4" stroke-linecap="round"/>
      <circle cx="142" cy="64" r="4" fill="${ink}"/><circle cx="162" cy="64" r="4" fill="${ink}"/>
      <path d="M132 82 L120 88 L132 92 Z" fill="${C.redSoft}"/>
      <path d="M54 118 L50 158 M86 128 L86 160 M118 124 L120 158" stroke="${C.orange}" stroke-width="10" stroke-linecap="round"/>
      <path d="M54 118 L50 158 M86 128 L86 160" stroke="${C.ink}" stroke-width="6" stroke-linecap="round"/>`,
  },
  monkey: {
    w: 150,
    h: 170,
    art: `
      <ellipse cx="75" cy="112" rx="40" ry="44" fill="${C.brown}" ${S()}/>
      <ellipse cx="75" cy="116" rx="26" ry="30" fill="${C.sand}"/>
      <circle cx="75" cy="54" r="38" fill="${C.brown}" ${S()}/>
      <circle cx="75" cy="60" r="26" fill="${C.sand}"/>
      <circle cx="42" cy="48" r="12" fill="${C.brown}" ${S(2.6)}/>
      <circle cx="108" cy="48" r="12" fill="${C.brown}" ${S(2.6)}/>
      <circle cx="66" cy="54" r="4" fill="${ink}"/><circle cx="84" cy="54" r="4" fill="${ink}"/>
      <ellipse cx="75" cy="68" rx="7" ry="4" fill="${C.brownDark}"/>
      <path d="M64 74 Q75 82 86 74" fill="none" ${S(2.4)}/>
      <path d="M35 106 Q10 96 10 128 Q10 148 30 142" fill="none" ${S(6)}/>
      <path d="M115 106 Q140 96 140 128 Q140 148 120 142" fill="none" ${S(6)}/>
      <path d="M60 154 L60 166 M90 154 L90 166" stroke="${C.brown}" stroke-width="7" stroke-linecap="round"/>`,
  },

  // —— 水果 ——
  lemon: {
    w: 120,
    h: 90,
    art: `
      <ellipse cx="60" cy="48" rx="48" ry="34" fill="${C.yellow}" ${S()}/>
      <path d="M16 34 Q10 30 12 24 Q18 22 22 28 M104 34 Q110 30 108 24 Q102 22 98 28" fill="${C.yellow}" ${S(2.6)}/>
      <path d="M40 30 Q52 24 70 26" fill="none" stroke="${C.white}" stroke-width="4" stroke-linecap="round" opacity="0.8"/>`,
  },
  peach: {
    w: 120,
    h: 120,
    art: `
      <circle cx="60" cy="68" r="44" fill="${C.redSoft}" ${S()}/>
      <path d="M60 24 Q62 44 92 54" fill="none" stroke="${C.red}" stroke-width="3" stroke-linecap="round" opacity="0.6"/>
      <path d="M60 26 Q66 8 86 8 Q82 22 64 30 Z" fill="${C.green}" ${S(2.6)}/>
      <path d="M32 50 Q40 38 54 34" fill="none" stroke="${C.white}" stroke-width="4" stroke-linecap="round" opacity="0.75"/>`,
  },
  cherry: {
    w: 130,
    h: 140,
    art: `
      <path d="M64 16 Q40 60 40 92 M66 16 Q88 58 92 88" fill="none" stroke="${C.greenDark}" stroke-width="4.4" stroke-linecap="round"/>
      <path d="M64 14 Q74 4 88 8 Q80 20 66 20 Z" fill="${C.green}" ${S(2.4)}/>
      <circle cx="38" cy="104" r="22" fill="${C.red}" ${S()}/>
      <circle cx="94" cy="102" r="22" fill="${C.red}" ${S()}/>
      <circle cx="31" cy="96" r="5" fill="${C.white}" opacity="0.7"/>
      <circle cx="87" cy="94" r="5" fill="${C.white}" opacity="0.7"/>`,
  },
  mango: {
    w: 140,
    h: 110,
    art: `
      <path d="M26 58 Q30 20 74 16 Q120 14 124 52 Q126 88 84 96 Q40 102 26 58 Z" fill="${C.orange}" ${S()}/>
      <path d="M26 52 Q32 34 50 26" fill="none" stroke="${C.yellow}" stroke-width="6" stroke-linecap="round" opacity="0.8"/>
      <path d="M96 18 Q104 8 118 10 Q110 24 98 26 Z" fill="${C.green}" ${S(2.4)}/>`,
  },

  // —— 中餐 ——
  dumpling: {
    w: 130,
    h: 100,
    art: `
      <path d="M12 66 Q14 24 65 22 Q116 24 118 66 Q118 86 92 88 L38 88 Q12 86 12 66 Z" fill="${C.cream}" ${S()}/>
      <path d="M24 46 Q34 40 40 48 Q48 38 58 48 Q66 38 76 48 Q84 40 94 48 Q102 40 106 48" fill="none" ${S(3)}/>
      <ellipse cx="65" cy="92" rx="40" ry="5" fill="${C.greenDark}" opacity="0.2"/>`,
  },
  tofu: {
    w: 130,
    h: 110,
    art: `
      <path d="M18 52 L66 24 L112 46 L112 84 L64 110 L18 88 Z" fill="${C.cream}" ${S()}/>
      <path d="M18 52 L64 76 L112 46" fill="none" stroke="${C.grey}" stroke-width="2.4" opacity="0.75"/>
      <path d="M64 76 L64 110" fill="none" stroke="${C.grey}" stroke-width="2.4" opacity="0.75"/>
      <ellipse cx="52" cy="42" rx="7" ry="3.5" fill="${C.green}" opacity="0.85"/>
      <ellipse cx="86" cy="54" rx="6" ry="3" fill="${C.green}" opacity="0.85"/>`,
  },
  springroll: {
    w: 150,
    h: 90,
    art: `
      <rect x="14" y="30" width="122" height="34" rx="17" fill="${C.sand}" ${S()}/>
      <path d="M32 36 L28 58 M52 34 L48 58 M72 34 L68 58 M92 34 L88 58 M112 34 L108 58" stroke="${C.brown}" stroke-width="2.4"/>
      <path d="M22 40 Q30 34 42 34" fill="none" stroke="${C.white}" stroke-width="3" stroke-linecap="round" opacity="0.7"/>`,
  },

  // —— 大自然 ——
  river: {
    w: 200,
    h: 120,
    art: `
      <path d="M6 24 Q60 10 100 30 Q150 54 194 40 L194 84 Q150 98 100 76 Q60 54 6 68 Z" fill="${C.blueSoft}" ${S()}/>
      <path d="M28 42 Q54 36 74 46 M118 54 Q142 62 168 56 M40 58 Q60 54 74 60" fill="none" stroke="${C.white}" stroke-width="3.4" stroke-linecap="round" opacity="0.9"/>`,
  },
  rock: {
    w: 150,
    h: 100,
    art: `
      <path d="M14 82 Q8 54 36 36 Q58 16 88 22 Q124 26 136 58 Q144 80 124 86 Z" fill="${C.grey}" ${S()}/>
      <path d="M52 38 Q66 48 60 62 M96 32 Q88 46 98 58" fill="none" stroke="${C.greyDark}" stroke-width="3" stroke-linecap="round"/>
      <path d="M32 72 Q56 78 80 72" fill="none" stroke="${C.greyDark}" stroke-width="2.6" stroke-linecap="round" opacity="0.7"/>`,
  },
  sky: {
    w: 180,
    h: 110,
    art: `
      <circle cx="132" cy="40" r="24" fill="${C.yellow}" ${S()}/>
      <path d="M168 20 L178 16 M164 58 L176 62" fill="none" stroke="${C.yellow}" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M18 78 Q18 56 42 56 Q46 36 72 36 Q98 36 104 56 Q130 56 130 78 Z" fill="${C.white}" ${S()}/>`,
  },
  butterfly: {
    w: 150,
    h: 130,
    art: `
      <path d="M72 46 Q40 6 20 24 Q4 42 30 62 Q8 72 20 92 Q34 112 62 92 Z" fill="${C.orange}" ${S()}/>
      <path d="M78 46 Q110 6 130 24 Q146 42 120 62 Q142 72 130 92 Q116 112 88 92 Z" fill="${C.orange}" ${S()}/>
      <circle cx="42" cy="38" r="6" fill="${C.yellow}"/><circle cx="108" cy="38" r="6" fill="${C.yellow}"/>
      <ellipse cx="75" cy="70" rx="7" ry="28" fill="${C.brownDark}" ${S(2.6)}/>
      <path d="M70 44 Q60 26 50 22 M80 44 Q90 26 100 22" fill="none" ${S(2.2)}/>`,
  },

  // —— 农场 ——
  cow: {
    w: 210,
    h: 150,
    art: `
      <ellipse cx="96" cy="82" rx="74" ry="46" fill="${C.white}" ${S()}/>
      <circle cx="164" cy="60" r="34" fill="${C.white}" ${S()}/>
      <path d="M52 54 Q68 38 88 46 Q80 66 55 63 Z" fill="${C.ink}" opacity="0.85"/>
      <path d="M124 74 Q142 62 154 74 Q148 92 128 88 Z" fill="${C.ink}" opacity="0.85"/>
      <circle cx="152" cy="54" r="4" fill="${ink}"/><circle cx="176" cy="54" r="4" fill="${ink}"/>
      <ellipse cx="167" cy="72" rx="14" ry="9" fill="${C.redSoft}"/>
      <circle cx="162" cy="72" r="2.2" fill="${C.brownDark}"/><circle cx="172" cy="72" r="2.2" fill="${C.brownDark}"/>
      <path d="M144 34 Q136 20 126 18 M182 34 Q190 20 200 18" fill="none" stroke="${C.sand}" stroke-width="5" stroke-linecap="round"/>
      <path d="M46 118 L44 144 M88 124 L88 146 M134 120 L136 146 M176 112 L178 142" stroke="${C.ink}" stroke-width="8" stroke-linecap="round"/>`
  },
  pig: {
    w: 180,
    h: 130,
    art: `
      <ellipse cx="82" cy="78" rx="62" ry="44" fill="${C.redSoft}" ${S()}/>
      <circle cx="140" cy="62" r="32" fill="${C.redSoft}" ${S()}/>
      <path d="M124 36 L116 18 L134 26 Z M154 34 L160 16 L166 32 Z" fill="${C.redSoft}" ${S(2.6)}/>
      <circle cx="132" cy="56" r="4" fill="${ink}"/><circle cx="152" cy="56" r="4" fill="${ink}"/>
      <ellipse cx="142" cy="72" rx="14" ry="10" fill="${C.red}" ${S(2.4)}/>
      <circle cx="137" cy="72" r="2.4" fill="${C.brownDark}"/><circle cx="147" cy="72" r="2.4" fill="${C.brownDark}"/>
      <path d="M30 50 Q38 40 50 42 M58 40 Q66 32 76 36" fill="none" stroke="${C.red}" stroke-width="4" stroke-linecap="round"/>
      <path d="M50 116 L48 126 M112 120 L112 128" stroke="${C.brownDark}" stroke-width="7" stroke-linecap="round"/>`,
  },
  sheep: {
    w: 180,
    h: 150,
    art: `
      <circle cx="60" cy="74" r="30" fill="${C.white}" ${S(2.6)}/>
      <circle cx="92" cy="58" r="32" fill="${C.white}" ${S(2.6)}/>
      <circle cx="120" cy="74" r="28" fill="${C.white}" ${S(2.6)}/>
      <circle cx="84" cy="92" r="30" fill="${C.white}" ${S(2.6)}/>
      <circle cx="142" cy="70" r="26" fill="${C.grey}" ${S(2.6)}/>
      <circle cx="150" cy="62" r="4" fill="${ink}"/>
      <path d="M142 82 Q152 86 160 80" fill="none" ${S(2.4)}/>
      <path d="M132 48 Q128 36 120 32 M150 46 Q154 34 162 32" fill="none" stroke="${C.greyDark}" stroke-width="4" stroke-linecap="round"/>
      <path d="M52 118 L50 138 M92 120 L92 140 M126 116 L128 138" stroke="${C.greyDark}" stroke-width="7" stroke-linecap="round"/>`,
  },
  duck: {
    w: 160,
    h: 120,
    art: `
      <ellipse cx="64" cy="72" rx="48" ry="32" fill="${C.yellow}" ${S()}/>
      <circle cx="112" cy="48" r="26" fill="${C.yellow}" ${S()}/>
      <path d="M134 44 Q154 46 152 54 Q148 62 132 58 Z" fill="${C.orange}" ${S(2.4)}/>
      <circle cx="116" cy="42" r="3.4" fill="${ink}"/>
      <path d="M60 50 Q78 40 92 52 Q74 64 60 50 Z" fill="${C.sand}"/>
      <path d="M26 72 Q12 60 18 48 Q30 56 34 68 Z" fill="${C.yellow}" ${S(2.4)}/>
      <path d="M44 100 L44 108 M76 100 L76 108" stroke="${C.orange}" stroke-width="4" stroke-linecap="round"/>`,
  },

  // —— 季节 ——
  spring: {
    w: 160,
    h: 160,
    art: `
      <path d="M80 150 Q80 96 58 66 Q44 46 30 40" fill="none" stroke="${C.brown}" stroke-width="7" stroke-linecap="round"/>
      <path d="M64 96 Q82 78 104 84 M58 70 Q40 54 20 60" fill="none" stroke="${C.brown}" stroke-width="5" stroke-linecap="round"/>
      <g fill="${C.redSoft}" stroke="${ink}" stroke-width="2">
        <circle cx="28" cy="36" r="10"/><circle cx="46" cy="30" r="10"/><circle cx="38" cy="18" r="10"/>
        <circle cx="108" cy="82" r="10"/><circle cx="124" cy="76" r="10"/><circle cx="116" cy="66" r="10"/>
      </g>
      <circle cx="37" cy="27" r="4" fill="${C.yellow}"/><circle cx="117" cy="74" r="4" fill="${C.yellow}"/>
      <path d="M96 132 Q114 120 132 130 Q122 144 100 140 Z" fill="${C.green}" ${S(2.4)}/>`,
  },
  rain: {
    w: 160,
    h: 150,
    art: `
      <path d="M38 58 Q18 58 18 42 Q18 26 36 26 Q42 8 64 8 Q86 8 92 24 Q114 20 120 38 Q136 40 136 52 Q136 66 118 66 L44 66 Q38 66 38 58 Z" fill="${C.blueSoft}" ${S()}/>
      <path d="M40 82 L34 102 M64 82 L58 102 M88 82 L82 102 M112 82 L106 102 M54 110 L48 130 M78 110 L72 130 M102 110 L96 130 M126 110 L120 130" stroke="${C.blue}" stroke-width="5" stroke-linecap="round"/>`,
  },
  mushroom: {
    w: 140,
    h: 140,
    art: `
      <path d="M18 62 Q18 20 70 18 Q122 20 122 62 Q96 74 70 74 Q44 74 18 62 Z" fill="${C.red}" ${S()}/>
      <circle cx="46" cy="40" r="7" fill="${C.white}"/><circle cx="74" cy="30" r="6" fill="${C.white}"/><circle cx="98" cy="46" r="7" fill="${C.white}"/>
      <path d="M52 74 L50 118 Q50 126 60 126 L84 126 Q94 126 94 118 L92 74 Z" fill="${C.cream}" ${S()}/>
      <path d="M62 92 Q70 88 78 92 M60 104 Q70 100 80 104" fill="none" stroke="${C.grey}" stroke-width="2.6" stroke-linecap="round"/>`,
  },
};
