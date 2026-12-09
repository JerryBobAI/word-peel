import { C } from './palette.mjs';

const ink = C.ink;
const S = (w = 3.4) => `stroke="${ink}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;

// 批次 2：数字 / 颜色 / 形状 / 感受 / 玩具
const CARD = (body) => ({
  w: 150,
  h: 180,
  art: `
    <rect x="8" y="8" width="134" height="164" rx="20" fill="${C.cream}" ${S()}/>
    <rect x="20" y="20" width="110" height="140" rx="14" fill="none" stroke="${C.grey}" stroke-width="2.4" stroke-dasharray="7 7" opacity="0.55"/>
    ${body}`,
});

function dots(n, color) {
  const cols = Math.min(n, 5);
  const rows = Math.ceil(n / cols);
  const gap = 31;
  let out = '';
  for (let i = 0; i < n; i += 1) {
    const r = Math.floor(i / cols);
    const c = i % cols;
    const inRow = Math.min(cols, n - r * cols);
    const x = 75 - ((inRow - 1) * gap) / 2 + c * gap;
    const y = 90 - ((rows - 1) * gap) / 2 + r * gap;
    out += `<circle cx="${x}" cy="${y}" r="11" fill="${color}" ${S(2.6)}/>`;
  }
  return out;
}

const NUM_COLORS = [C.red, C.blue, C.yellow, C.green, C.orange, C.purple, C.teal, C.brown, C.redSoft, C.greenDark];

const NUMBERS = {
  one: CARD(dots(1, NUM_COLORS[0])),
  two: CARD(dots(2, NUM_COLORS[1])),
  three: CARD(dots(3, NUM_COLORS[2])),
  four: CARD(dots(4, NUM_COLORS[3])),
  five: CARD(dots(5, NUM_COLORS[4])),
  six: CARD(dots(6, NUM_COLORS[5])),
  seven: CARD(dots(7, NUM_COLORS[6])),
  eight: CARD(dots(8, NUM_COLORS[7])),
  nine: CARD(dots(9, NUM_COLORS[8])),
  ten: CARD(dots(10, NUM_COLORS[9])),
};

const SPLAT = `
  <path d="M75 16 Q102 4 114 28 Q140 34 132 62 Q152 84 130 100 Q138 128 110 130 Q96 152 70 138 Q42 150 32 124 Q4 114 14 86 Q-4 62 20 44 Q12 18 44 18 Q56 2 75 16 Z" ${S()}/>
  <path d="M52 46 Q64 34 80 38" fill="none" stroke="${C.white}" stroke-width="5" stroke-linecap="round" opacity="0.75"/>`;

function paint(color, extra = '') {
  return {
    w: 150,
    h: 150,
    art: SPLAT.replace('<path d="M75 16', `<path fill="${color}" d="M75 16`) + extra,
  };
}

const COLORS = {
  red: paint(C.red),
  blue: paint(C.blue),
  yellow: paint(C.yellow),
  green: paint(C.green),
  purple: paint(C.purple),
  pink: paint(C.redSoft),
  brown: paint(C.brown),
  black: paint(C.ink),
  white: paint(C.white),
  grey: paint(C.grey),
};

const STAR = 'M75 14 L92 58 L140 60 L102 88 L116 134 L75 106 L34 134 L48 88 L10 60 L58 58 Z';

const SHAPES = {
  circle: {
    w: 150,
    h: 150,
    art: `<circle cx="75" cy="75" r="62" fill="${C.blue}" ${S()}/><path d="M40 42 Q52 30 68 32" fill="none" stroke="${C.white}" stroke-width="6" stroke-linecap="round" opacity="0.6"/>`,
  },
  square: {
    w: 150,
    h: 150,
    art: `<rect x="16" y="16" width="118" height="118" rx="10" fill="${C.red}" ${S()}/>`,
  },
  triangle: {
    w: 150,
    h: 150,
    art: `<path d="M75 16 L140 134 L10 134 Z" fill="${C.yellow}" ${S()}/>`,
  },
  rectangle: {
    w: 160,
    h: 130,
    art: `<rect x="10" y="28" width="140" height="74" rx="8" fill="${C.green}" ${S()}/>`,
  },
  star: {
    w: 150,
    h: 150,
    art: `<path d="${STAR}" fill="${C.orange}" ${S()}/>`,
  },
  heart: {
    w: 150,
    h: 150,
    art: `<path d="M75 132 Q10 90 14 50 Q18 18 48 18 Q66 18 75 38 Q84 18 102 18 Q132 18 136 50 Q140 90 75 132 Z" fill="${C.redSoft}" ${S()}/>`,
  },
  oval: {
    w: 160,
    h: 120,
    art: `<ellipse cx="80" cy="60" rx="70" ry="48" fill="${C.lilac}" ${S()}/>`,
  },
  diamond: {
    w: 150,
    h: 150,
    art: `<path d="M75 12 L138 75 L75 138 L12 75 Z" fill="${C.teal}" ${S()}/>`,
  },
  cross: {
    w: 150,
    h: 150,
    art: `
      <path d="M56 16 L94 16 L94 56 L134 56 L134 94 L94 94 L94 134 L56 134 L56 94 L16 94 L16 56 L56 56 Z" fill="${C.purple}" ${S()}/>`,
  },
  arrow: {
    w: 170,
    h: 120,
    art: `<path d="M14 44 L104 44 L104 18 L158 60 L104 102 L104 76 L14 76 Z" fill="${C.brown}" ${S()}/>`,
  },
};

const HEAD = `<circle cx="75" cy="78" r="62" fill="${C.yellow}" ${S(4)}/>`;

const FEELINGS = {
  happy: {
    w: 150,
    h: 160,
    art: `${HEAD}
      <path d="M42 66 Q56 50 70 66 M80 66 Q94 50 108 66" fill="none" ${S(5)}/>
      <path d="M48 90 Q75 122 102 90" fill="none" ${S(5)}/>
      <circle cx="38" cy="92" r="8" fill="${C.redSoft}" opacity="0.5"/><circle cx="112" cy="92" r="8" fill="${C.redSoft}" opacity="0.5"/>`,
  },
  sad: {
    w: 150,
    h: 160,
    art: `${HEAD}
      <path d="M42 60 L70 68 M108 60 L80 68" fill="none" ${S(4)}/>
      <circle cx="56" cy="84" r="7" fill="${ink}"/><circle cx="94" cy="84" r="7" fill="${ink}"/>
      <path d="M50 116 Q75 94 100 116" fill="none" ${S(5)}/>
      <path d="M96 96 Q104 108 96 116 Q88 108 96 96 Z" fill="${C.blueSoft}" ${S(2.6)}/>`,
  },
  angry: {
    w: 150,
    h: 160,
    art: `${HEAD}
      <path d="M40 56 L70 70 M110 56 L80 70" fill="none" ${S(5)}/>
      <circle cx="56" cy="86" r="7" fill="${ink}"/><circle cx="94" cy="86" r="7" fill="${ink}"/>
      <path d="M50 116 Q62 104 75 114 Q88 124 100 112" fill="none" ${S(5)}/>
      <path d="M28 30 L44 40 M122 30 L106 40" fill="none" stroke="${C.red}" stroke-width="4.5" stroke-linecap="round"/>`,
  },
  scared: {
    w: 150,
    h: 160,
    art: `${HEAD}
      <circle cx="56" cy="80" r="13" fill="${C.white}" ${S(2.8)}/><circle cx="56" cy="82" r="5" fill="${ink}"/>
      <circle cx="94" cy="80" r="13" fill="${C.white}" ${S(2.8)}/><circle cx="94" cy="82" r="5" fill="${ink}"/>
      <path d="M42 50 L62 46 M108 50 L88 46" fill="none" ${S(3.6)}/>
      <ellipse cx="75" cy="112" rx="13" ry="16" fill="${C.cream}" ${S(3.2)}/>
      <path d="M126 40 Q136 52 126 62 Q116 52 126 40 Z" fill="${C.blueSoft}" ${S(2.6)}/>`,
  },
  tired: {
    w: 150,
    h: 160,
    art: `${HEAD}
      <path d="M42 78 Q56 86 70 78 M80 78 Q94 86 108 78" fill="none" ${S(4.5)}/>
      <ellipse cx="75" cy="112" rx="14" ry="10" fill="${C.cream}" ${S(3.2)}/>
      <path d="M124 48 Q134 60 124 70 Q114 60 124 48 Z" fill="${C.blueSoft}" ${S(2.6)}/>`,
  },
  sleepy: {
    w: 150,
    h: 160,
    art: `${HEAD}
      <path d="M42 80 Q56 88 70 80 M80 80 Q94 88 108 80" fill="none" ${S(4.5)}/>
      <path d="M64 110 Q75 118 86 110" fill="none" ${S(4)}/>
      <path d="M104 20 L122 20 L104 40 L122 40" fill="none" ${S(3.4)}/>
      <path d="M126 44 L138 44 L126 58 L138 58" fill="none" ${S(3)}/>`,
  },
  hungry: {
    w: 150,
    h: 160,
    art: `${HEAD}
      <circle cx="56" cy="78" r="7" fill="${ink}"/><circle cx="94" cy="78" r="7" fill="${ink}"/>
      <ellipse cx="75" cy="112" rx="20" ry="16" fill="${C.cream}" ${S(3.4)}/>
      <ellipse cx="75" cy="120" rx="11" ry="7" fill="${C.redSoft}"/>
      <path d="M120 92 Q128 100 120 108 Q112 100 120 92 Z" fill="${C.blueSoft}" ${S(2.2)}/>`,
  },
  thirsty: {
    w: 150,
    h: 160,
    art: `${HEAD}
      <circle cx="56" cy="78" r="7" fill="${ink}"/><circle cx="94" cy="78" r="7" fill="${ink}"/>
      <ellipse cx="75" cy="110" rx="14" ry="12" fill="${C.cream}" ${S(3.2)}/>
      <path d="M118 34 Q128 46 118 56 Q108 46 118 34 Z" fill="${C.blueSoft}" ${S(2.8)}/>
      <path d="M96 46 L116 58" stroke="${C.blue}" stroke-width="4" stroke-linecap="round"/>`,
  },
  excited: {
    w: 150,
    h: 160,
    art: `${HEAD}
      <path d="M46 74 L52 62 L58 74 L70 78 L58 82 L52 94 L46 82 L34 78 Z" fill="${C.orange}" ${S(2.2)}/>
      <path d="M92 74 L98 62 L104 74 L116 78 L104 82 L98 94 L92 82 L80 78 Z" fill="${C.orange}" ${S(2.2)}/>
      <path d="M46 96 Q75 130 104 96 Z" fill="${C.cream}" ${S(3.6)}/>
      <path d="M24 22 L34 34 M126 22 L116 34" fill="none" stroke="${C.orange}" stroke-width="4" stroke-linecap="round"/>`,
  },
  surprised: {
    w: 150,
    h: 160,
    art: `${HEAD}
      <circle cx="56" cy="80" r="13" fill="${C.white}" ${S(2.8)}/><circle cx="56" cy="80" r="5" fill="${ink}"/>
      <circle cx="94" cy="80" r="13" fill="${C.white}" ${S(2.8)}/><circle cx="94" cy="80" r="5" fill="${ink}"/>
      <path d="M42 52 Q56 42 70 52 M80 52 Q94 42 108 52" fill="none" ${S(3.6)}/>
      <ellipse cx="75" cy="114" rx="11" ry="14" fill="${C.cream}" ${S(3.2)}/>`,
  },
};

const TOYS = {
  ball: {
    w: 150,
    h: 150,
    art: `
      <circle cx="75" cy="75" r="62" fill="${C.white}" ${S()}/>
      <path d="M75 13 A62 62 0 0 1 75 137 A62 62 0 0 1 75 13" fill="none"/>
      <path d="M75 13 Q118 75 75 137 Q32 75 75 13 Z" fill="${C.red}" opacity="0.9"/>
      <path d="M13 75 Q75 40 137 75" fill="none" stroke="${C.blue}" stroke-width="10" opacity="0.85"/>
      <circle cx="75" cy="75" r="62" fill="none" ${S()}/>`,
  },
  doll: {
    w: 130,
    h: 180,
    art: `
      <circle cx="65" cy="42" r="30" fill="${C.skin}" ${S()}/>
      <path d="M40 34 Q44 8 65 8 Q86 8 90 34 Q78 24 65 26 Q52 24 40 34 Z" fill="${C.hair}" ${S(3)}/>
      <circle cx="54" cy="42" r="3.4" fill="${ink}"/><circle cx="76" cy="42" r="3.4" fill="${ink}"/>
      <path d="M57 54 Q65 60 73 54" fill="none" ${S(2.8)}/>
      <path d="M65 72 L96 108 L110 172 L20 172 L34 108 Z" fill="${C.redSoft}" ${S()}/>
      <path d="M44 96 Q65 108 86 96" fill="none" stroke="${C.white}" stroke-width="4" stroke-linecap="round" opacity="0.8"/>`,
  },
  robot: {
    w: 160,
    h: 170,
    art: `
      <rect x="50" y="10" width="60" height="46" rx="12" fill="${C.grey}" ${S()}/>
      <circle cx="66" cy="32" r="7" fill="${C.blue}"/><circle cx="94" cy="32" r="7" fill="${C.blue}"/>
      <path d="M65 46 L75 52 L85 46" fill="none" ${S(2.8)}/>
      <path d="M75 10 L75 0 M60 0 L90 0" fill="none" ${S(3)}/>
      <rect x="34" y="62" width="92" height="70" rx="14" fill="${C.teal}" ${S()}/>
      <rect x="52" y="80" width="56" height="30" rx="6" fill="${C.cream}" ${S(2.6)}/>
      <circle cx="66" cy="96" r="4" fill="${C.red}"/><circle cx="84" cy="96" r="4" fill="${C.green}"/>
      <rect x="16" y="70" width="14" height="46" rx="7" fill="${C.grey}" ${S(2.6)}/>
      <rect x="130" y="70" width="14" height="46" rx="7" fill="${C.grey}" ${S(2.6)}/>
      <rect x="52" y="134" width="18" height="30" rx="6" fill="${C.greyDark}" ${S(2.6)}/>
      <rect x="90" y="134" width="18" height="30" rx="6" fill="${C.greyDark}" ${S(2.6)}/>`,
  },
  train: {
    w: 190,
    h: 140,
    art: `
      <rect x="30" y="30" width="92" height="58" rx="10" fill="${C.red}" ${S()}/>
      <rect x="44" y="14" width="52" height="18" rx="6" fill="${C.greyDark}" ${S(2.6)}/>
      <rect x="52" y="44" width="22" height="20" rx="4" fill="${C.blueSoft}"/><rect x="84" y="44" width="22" height="20" rx="4" fill="${C.blueSoft}"/>
      <path d="M122 88 L122 46 L150 46 L164 66 L164 88 Z" fill="${C.yellow}" ${S()}/>
      <path d="M34 88 L160 88 L160 100 L34 100 Z" fill="${C.inkSoft}" ${S(2.6)}/>
      <circle cx="56" cy="108" r="16" fill="${C.greyDark}" ${S(3)}/><circle cx="102" cy="108" r="16" fill="${C.greyDark}" ${S(3)}/>
      <circle cx="148" cy="108" r="13" fill="${C.greyDark}" ${S(3)}/>
      <circle cx="56" cy="108" r="6" fill="${C.cream}"/><circle cx="102" cy="108" r="6" fill="${C.cream}"/><circle cx="148" cy="108" r="5" fill="${C.cream}"/>
      <circle cx="152" cy="62" r="7" fill="${C.white}" ${S(2.4)}/>`,
  },
  blocks: {
    w: 170,
    h: 160,
    art: `
      <rect x="18" y="86" width="58" height="58" rx="8" fill="${C.red}" ${S()}/>
      <rect x="80" y="86" width="58" height="58" rx="8" fill="${C.blue}" ${S()}/>
      <rect x="49" y="26" width="58" height="58" rx="8" fill="${C.yellow}" ${S()}/>
      <circle cx="47" cy="115" r="7" fill="${C.white}"/><circle cx="66" cy="115" r="7" fill="${C.white}"/>
      <circle cx="109" cy="115" r="7" fill="${C.white}"/><circle cx="126" cy="115" r="7" fill="${C.white}"/>
      <path d="M64 55 L92 55 M78 41 L78 69" stroke="${C.white}" stroke-width="7" stroke-linecap="round"/>`,
  },
  teddy: {
    w: 150,
    h: 170,
    art: `
      <circle cx="46" cy="34" r="20" fill="${C.brown}" ${S()}/><circle cx="104" cy="34" r="20" fill="${C.brown}" ${S()}/>
      <circle cx="46" cy="34" r="10" fill="${C.sand}"/><circle cx="104" cy="34" r="10" fill="${C.sand}"/>
      <circle cx="75" cy="66" r="42" fill="${C.brown}" ${S()}/>
      <ellipse cx="75" cy="80" rx="22" ry="16" fill="${C.sand}"/>
      <circle cx="60" cy="60" r="5" fill="${ink}"/><circle cx="90" cy="60" r="5" fill="${ink}"/>
      <ellipse cx="75" cy="74" rx="7" ry="5" fill="${ink}"/>
      <path d="M75 80 L75 88 M66 92 Q75 98 84 92" fill="none" ${S(2.6)}/>
      <ellipse cx="75" cy="132" rx="42" ry="34" fill="${C.brown}" ${S()}/>
      <ellipse cx="75" cy="136" rx="24" ry="18" fill="${C.sand}"/>`,
  },
  puzzle: {
    w: 180,
    h: 140,
    art: `
      <path d="M14 24 L88 24 Q88 8 104 8 Q120 8 120 24 L120 24 L120 78 Q136 78 136 94 Q136 110 120 110 L120 110 L120 126 L14 126 Z" fill="${C.blue}" ${S()}/>
      <path d="M94 40 L166 40 Q166 26 180 26 L180 26 L180 126 L96 126 L96 110 Q80 110 80 94 Q80 78 96 78 L96 78 Z" fill="${C.orange}" ${S()}/>`,
  },
  drum: {
    w: 160,
    h: 150,
    art: `
      <ellipse cx="80" cy="46" rx="54" ry="20" fill="${C.cream}" ${S()}/>
      <path d="M26 46 L26 104 Q26 132 80 132 Q134 132 134 104 L134 46" fill="${C.red}" ${S()}/>
      <path d="M26 74 L134 74 M26 100 L134 100" stroke="${C.yellow}" stroke-width="5"/>
      <path d="M52 4 L92 62 M108 4 L68 62" stroke="${C.sand}" stroke-width="5" stroke-linecap="round"/>
      <circle cx="52" cy="4" r="6" fill="${C.brown}"/><circle cx="108" cy="4" r="6" fill="${C.brown}"/>`,
  },
  yoyo: {
    w: 150,
    h: 160,
    art: `
      <path d="M75 0 Q90 40 75 78" fill="none" stroke="${C.inkSoft}" stroke-width="3.4"/>
      <circle cx="75" cy="104" r="44" fill="${C.teal}" ${S()}/>
      <circle cx="75" cy="104" r="20" fill="${C.cream}" ${S(2.8)}/>
      <path d="M44 92 Q52 76 66 72" fill="none" stroke="${C.white}" stroke-width="5" stroke-linecap="round" opacity="0.75"/>
      <circle cx="75" cy="104" r="6" fill="${C.red}"/>`,
  },
  rocket: {
    w: 140,
    h: 180,
    art: `
      <path d="M70 8 Q106 46 106 110 L106 130 L34 130 L34 110 Q34 46 70 8 Z" fill="${C.white}" ${S()}/>
      <path d="M70 8 Q88 40 88 74 L52 74 Q52 40 70 8 Z" fill="${C.red}"/>
      <circle cx="70" cy="92" r="14" fill="${C.blueSoft}" ${S(3)}/>
      <path d="M34 96 L14 140 L34 130 Z M106 96 L126 140 L106 130 Z" fill="${C.red}" ${S()}/>
      <path d="M56 130 L60 166 M70 130 L70 172 M84 130 L80 166" stroke="${C.orange}" stroke-width="7" stroke-linecap="round"/>
      <path d="M50 140 Q58 156 54 168 M90 140 Q82 156 86 168" fill="none" stroke="${C.yellow}" stroke-width="5" stroke-linecap="round"/>`,
  },
};

export const BATCH2 = {
  ...NUMBERS,
  ...COLORS,
  ...SHAPES,
  ...FEELINGS,
  ...TOYS,
};
