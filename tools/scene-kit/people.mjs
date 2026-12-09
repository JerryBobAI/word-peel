import { C } from './palette.mjs';

const ink = C.ink;

// 统一骨架：90 × 170，站立正面，手脚圆润，表情温和
function person({
  shirt = C.blue,
  pants = '#4a5560',
  skin = C.skin,
  hair = C.hair,
  style = 'short',
  dress = false,
  coat = null,
  extra = '',
  back = '',
} = {}) {
  const face = `
    <circle cx="45" cy="37" r="20" fill="${skin}" stroke="${ink}" stroke-width="3.4"/>
    <circle cx="38" cy="36" r="2.4" fill="${ink}"/>
    <circle cx="52" cy="36" r="2.4" fill="${ink}"/>
    <path d="M39 45 Q45 50 51 45" fill="none" stroke="${ink}" stroke-width="2.6" stroke-linecap="round"/>
    <circle cx="29" cy="40" r="2" fill="${C.redSoft}" opacity="0.7"/>
    <circle cx="61" cy="40" r="2" fill="${C.redSoft}" opacity="0.7"/>`;

  const hairArt = {
    short: `<path d="M25 36 Q24 13 45 13 Q66 13 65 36 Q58 24 45 24 Q32 24 25 36 Z" fill="${hair}" stroke="${ink}" stroke-width="2.6" stroke-linejoin="round"/>`,
    bob: `<path d="M23 48 Q19 12 45 12 Q71 12 67 48 L62 30 Q55 21 45 21 Q35 21 28 30 Z" fill="${hair}" stroke="${ink}" stroke-width="2.6" stroke-linejoin="round"/>`,
    pony: `<path d="M25 36 Q24 13 45 13 Q66 13 65 36 Q58 24 45 24 Q32 24 25 36 Z" fill="${hair}" stroke="${ink}" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M63 26 Q76 34 72 52 Q70 60 66 56" fill="none" stroke="${hair}" stroke-width="8" stroke-linecap="round"/>`,
    bun: `<path d="M25 36 Q24 13 45 13 Q66 13 65 36 Q58 24 45 24 Q32 24 25 36 Z" fill="${hair}" stroke="${ink}" stroke-width="2.6" stroke-linejoin="round"/>
      <circle cx="45" cy="9" r="8" fill="${hair}" stroke="${ink}" stroke-width="2.4"/>`,
    grey: `<path d="M25 36 Q24 14 45 14 Q66 14 65 36 Q58 25 45 25 Q32 25 25 36 Z" fill="${C.hairGrey}" stroke="${ink}" stroke-width="2.6" stroke-linejoin="round"/>`,
    none: '',
  }[style] ?? '';

  const torso = dress
    ? `<path d="M27 58 L63 58 L66 96 L24 96 Z" fill="${shirt}" stroke="${ink}" stroke-width="3.4" stroke-linejoin="round"/>
       <path d="M26 95 L64 95 L72 136 L18 136 Z" fill="${shirt}" stroke="${ink}" stroke-width="3.4" stroke-linejoin="round"/>`
    : `<rect x="27" y="58" width="36" height="52" rx="13" fill="${shirt}" stroke="${ink}" stroke-width="3.4"/>`;

  const legs = dress
    ? `<rect x="31" y="134" width="10" height="24" rx="5" fill="${skin}" stroke="${ink}" stroke-width="2.6"/>
       <rect x="49" y="134" width="10" height="24" rx="5" fill="${skin}" stroke="${ink}" stroke-width="2.6"/>
       <ellipse cx="34" cy="160" rx="10" ry="6" fill="${ink}"/>
       <ellipse cx="56" cy="160" rx="10" ry="6" fill="${ink}"/>`
    : `<path d="M32 105 L31 154" stroke="${ink}" stroke-width="13" stroke-linecap="round"/>
       <path d="M58 105 L59 154" stroke="${ink}" stroke-width="13" stroke-linecap="round"/>
       <path d="M32 105 L31 151" stroke="${pants}" stroke-width="8.5" stroke-linecap="round"/>
       <path d="M58 105 L59 151" stroke="${pants}" stroke-width="8.5" stroke-linecap="round"/>
       <ellipse cx="31" cy="156" rx="11" ry="6" fill="${ink}"/>
       <ellipse cx="59" cy="156" rx="11" ry="6" fill="${ink}"/>`;

  const arms = `
    <path d="M30 66 Q16 84 18 105" fill="none" stroke="${ink}" stroke-width="13" stroke-linecap="round"/>
    <path d="M60 66 Q74 84 72 105" fill="none" stroke="${ink}" stroke-width="13" stroke-linecap="round"/>
    <path d="M30 66 Q16 84 18 103" fill="none" stroke="${shirt}" stroke-width="8.5" stroke-linecap="round"/>
    <path d="M60 66 Q74 84 72 103" fill="none" stroke="${shirt}" stroke-width="8.5" stroke-linecap="round"/>
    <circle cx="18" cy="107" r="6.5" fill="${skin}" stroke="${ink}" stroke-width="2.6"/>
    <circle cx="72" cy="107" r="6.5" fill="${skin}" stroke="${ink}" stroke-width="2.6"/>`;

  const coatArt = coat
    ? `<path d="M27 58 L30 122 L45 130 L60 122 L63 58 L52 64 L45 74 L38 64 Z" fill="${coat}" stroke="${ink}" stroke-width="3" stroke-linejoin="round"/>`
    : '';

  return `${back}${legs}${torso}${coatArt}${arms}${face}${hairArt}${extra}`;
}

// 单人：通用参数 → 90 × 170 画布
const man = opt => ({ w: 90, h: 170, art: person(opt) });

// 老人：灰发 + 拐杖 / 眼镜
const elder = (opt = {}) => man({
  hair: C.hairGrey,
  style: 'grey',
  extra: `<path d="M79 96 L79 150 Q79 158 71 158" fill="none" stroke="${C.brownDark}" stroke-width="5" stroke-linecap="round"/>
    <circle cx="38" cy="36" r="7" fill="none" stroke="${ink}" stroke-width="2"/>
    <circle cx="52" cy="36" r="7" fill="none" stroke="${ink}" stroke-width="2"/>
    <path d="M45 36 L45 36" stroke="${ink}" stroke-width="2"/>`,
  ...opt,
});

export const PEOPLE = {
  // —— 校园人物 ——
  boy: man({ shirt: C.blue, pants: '#4a5560', style: 'short' }),
  girl: man({ shirt: C.redSoft, pants: C.blue, style: 'pony', dress: true }),
  student: man({
    shirt: C.greenDark,
    pants: '#4a5560',
    style: 'short',
    back: `<rect x="16" y="60" width="12" height="40" rx="6" fill="${C.orange}" stroke="${ink}" stroke-width="2.8"/>`,
    extra: `<rect x="52" y="86" width="24" height="16" rx="2.5" fill="${C.bluePale}" stroke="${ink}" stroke-width="2.4" transform="rotate(-8 64 94)"/>`,
  }),
  pupil: man({ shirt: C.yellow, pants: C.teal, style: 'bob' }),
  kid: man({
    shirt: C.orange,
    pants: C.greenDark,
    style: 'short',
    extra: `<path d="M26 18 Q45 4 64 18 L66 23 L24 23 Z" fill="${C.red}" stroke="${ink}" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M24 22 Q12 23 9 29 Q17 33 26 28 Z" fill="${C.red}" stroke="${ink}" stroke-width="2.4" stroke-linejoin="round"/>
      <circle cx="45" cy="10" r="3.4" fill="${C.yellow}" stroke="${ink}" stroke-width="1.8"/>`,
  }),
  cousin: man({ shirt: C.orange, pants: C.greenDark, style: 'short', dress: true }),
  children: {
    w: 250,
    h: 160,
    art: [
      [10, person({ shirt: C.blue, style: 'short', pants: '#4a5560' })].join(''),
      `<g transform="translate(86 14) scale(0.92)">${person({ shirt: C.redSoft, style: 'pony', dress: true })}</g>`,
      `<g transform="translate(160 22) scale(0.82)">${person({ shirt: C.yellow, style: 'bob', pants: C.teal })}</g>`,
    ].join(''),
  },

  // —— 家庭 ——
  father: man({ shirt: C.blue, pants: '#3f4a55', style: 'short' }),
  mother: man({ shirt: C.redSoft, pants: C.lilac, style: 'bob', dress: true }),
  grandmother: elder({ shirt: C.lilac, dress: true }),
  grandfather: elder({ shirt: C.teal, pants: '#56606a' }),
  uncle: man({ shirt: C.green, pants: C.brown, style: 'short' }),
  aunt: man({ shirt: C.orange, pants: C.teal, style: 'bun', dress: true }),
  parents: {
    w: 190,
    h: 170,
    art: `<g transform="translate(0 0)">${person({ shirt: C.blue, pants: '#3f4a55', style: 'short' })}</g>
      <g transform="translate(100 8)">${person({ shirt: C.redSoft, pants: C.lilac, style: 'bob', dress: true })}</g>`,
  },

  // —— 职业 ——
  doctor: man({
    shirt: C.mint,
    pants: '#56606a',
    coat: C.white,
    style: 'short',
    extra: `<path d="M33 60 Q30 78 45 82 Q60 78 57 60" fill="none" stroke="${C.greyDark}" stroke-width="3.4"/>
      <circle cx="45" cy="86" r="6" fill="${C.blueSoft}" stroke="${ink}" stroke-width="2.4"/>`,
  }),
  nurse: man({
    shirt: C.bluePale,
    dress: true,
    style: 'bun',
    extra: `<rect x="34" y="8" width="22" height="8" rx="3" fill="${C.white}" stroke="${ink}" stroke-width="2.2"/>
      <path d="M45 10 L45 14 M43 12 L47 12" stroke="${C.red}" stroke-width="1.8"/>`,
  }),
  cook: man({
    shirt: C.white,
    pants: '#56606a',
    style: 'short',
    extra: `<circle cx="45" cy="6" r="9" fill="${C.white}" stroke="${ink}" stroke-width="2.4"/>
      <circle cx="33" cy="12" r="7" fill="${C.white}" stroke="${ink}" stroke-width="2.4"/>
      <circle cx="57" cy="12" r="7" fill="${C.white}" stroke="${ink}" stroke-width="2.4"/>`,
  }),
  driver: man({
    shirt: C.teal,
    pants: '#3f4a55',
    style: 'short',
    extra: `<path d="M30 15 Q45 6 60 15 L60 20 L30 20 Z" fill="${C.blue}" stroke="${ink}" stroke-width="2.4"/>
      <circle cx="45" cy="112" r="16" fill="none" stroke="${ink}" stroke-width="5"/>
      <path d="M45 96 L45 128 M29 112 L61 112" stroke="${ink}" stroke-width="3"/>`,
  }),
  farmer: man({
    shirt: C.green,
    pants: C.brown,
    style: 'grey',
    extra: `<ellipse cx="45" cy="16" rx="30" ry="7" fill="${C.sand}" stroke="${ink}" stroke-width="2.6"/>
      <path d="M28 16 Q32 2 45 2 Q58 2 62 16 Z" fill="${C.sand}" stroke="${ink}" stroke-width="2.6"/>
      <path d="M82 44 L82 160 M74 44 L90 44 M74 52 L90 52 M74 60 L90 60" stroke="${C.brownDark}" stroke-width="3" stroke-linecap="round"/>`,
  }),
  teacher: man({
    shirt: C.teal,
    pants: '#56606a',
    style: 'bun',
    extra: `<rect x="52" y="84" width="26" height="20" rx="2.6" fill="${C.yellow}" stroke="${ink}" stroke-width="2.4" transform="rotate(-10 65 94)"/>
      <path d="M58 88 L58 100 M64 88 L64 100 M70 88 L70 100" stroke="${C.brownDark}" stroke-width="1.6"/>`,
  }),
  police: man({
    shirt: '#44536b',
    pants: '#3f4a55',
    style: 'short',
    extra: `<path d="M30 14 Q45 4 60 14 L60 20 Q45 14 30 20 Z" fill="#44536b" stroke="${ink}" stroke-width="2.4"/>
      <rect x="36" y="8" width="18" height="8" rx="3" fill="#44536b" stroke="${ink}" stroke-width="2.2"/>
      <circle cx="45" cy="12" r="3" fill="${C.yellow}" stroke="${ink}" stroke-width="1.6"/>
      <rect x="36" y="72" width="18" height="12" rx="2" fill="${C.yellow}" stroke="${ink}" stroke-width="2"/>`,
  }),
  singer: man({
    shirt: C.purple,
    pants: '#3f4a55',
    style: 'short',
    extra: `<g transform="translate(70 112)">
        <rect x="0" y="-2" width="10" height="22" rx="4" transform="rotate(-18 5 9)" fill="${C.greyDark}" stroke="${ink}" stroke-width="2.2"/>
        <circle cx="3" cy="22" r="8" fill="${C.inkSoft}" stroke="${ink}" stroke-width="2.4"/>
      </g>
      <path d="M84 8 L84 32 M84 8 L94 4 L94 14 L84 18" fill="none" stroke="${C.greenDark}" stroke-width="3" stroke-linecap="round"/>`,
  }),
};

// —— 身体部件 ——
export const BODY = {
  head: {
    w: 90,
    h: 96,
    art: `<circle cx="45" cy="45" r="30" fill="${C.skin}" stroke="${ink}" stroke-width="3.4"/>
      <path d="M15 42 Q14 10 45 10 Q76 10 75 42 Q66 26 45 26 Q24 26 15 42 Z" fill="${C.hair}" stroke="${ink}" stroke-width="2.8" stroke-linejoin="round"/>
      <circle cx="35" cy="44" r="3.2" fill="${ink}"/>
      <circle cx="55" cy="44" r="3.2" fill="${ink}"/>
      <path d="M37 56 Q45 63 53 56" fill="none" stroke="${ink}" stroke-width="2.8" stroke-linecap="round"/>
      <path d="M33 87 Q45 96 57 87" fill="${C.skin}" stroke="${ink}" stroke-width="3"/>`,
  },
  arm: {
    w: 118,
    h: 54,
    art: `<path d="M14 27 L82 27" stroke="${ink}" stroke-width="24" stroke-linecap="round"/>
      <path d="M14 27 L82 27" stroke="${C.skin}" stroke-width="17" stroke-linecap="round"/>
      <path d="M8 27 L26 27" stroke="${C.blue}" stroke-width="22" stroke-linecap="round"/>
      <circle cx="97" cy="27" r="14" fill="${C.skin}" stroke="${ink}" stroke-width="3.2"/>
      <path d="M92 20 Q96 14 104 17" fill="none" stroke="${ink}" stroke-width="2.4" stroke-linecap="round"/>`,
  },
  leg: {
    w: 74,
    h: 132,
    art: `<path d="M34 10 L34 96" stroke="${ink}" stroke-width="21" stroke-linecap="round"/>
      <path d="M34 10 L34 96" stroke="${C.skin}" stroke-width="14" stroke-linecap="round"/>
      <path d="M24 50 Q34 58 44 50" fill="none" stroke="${C.skinDark}" stroke-width="2.4"/>
      <rect x="23" y="92" width="22" height="12" rx="3" fill="${C.white}" stroke="${ink}" stroke-width="2.6"/>
      <path d="M20 104 L48 104 Q60 104 60 114 Q60 122 50 122 L20 122 Z" fill="${C.blue}" stroke="${ink}" stroke-width="3" stroke-linejoin="round"/>
      <path d="M20 118 L54 118" stroke="${C.white}" stroke-width="4" stroke-linecap="round"/>
  `,
  },
  body: {
    w: 100,
    h: 128,
    art: `<rect x="42" y="4" width="16" height="16" rx="6" fill="${C.skin}" stroke="${ink}" stroke-width="3"/>
      <path d="M22 30 Q22 14 40 14 L60 14 Q78 14 78 30 L71 106 Q70 116 60 116 L40 116 Q30 116 29 106 Z" fill="${C.skin}" stroke="${ink}" stroke-width="3.4" stroke-linejoin="round"/>
      <circle cx="50" cy="88" r="2.4" fill="${C.skinDark}"/>`,
  },
  glasses: {
    w: 100,
    h: 44,
    art: `<circle cx="30" cy="22" r="18" fill="#dff1fa" fill-opacity="0.7" stroke="${ink}" stroke-width="4"/>
      <circle cx="70" cy="22" r="18" fill="#dff1fa" fill-opacity="0.7" stroke="${ink}" stroke-width="4"/>
      <path d="M48 22 L52 22" stroke="${ink}" stroke-width="4"/>`,
  },
  eye: {
    w: 120,
    h: 80,
    art: `
      <path d="M8 40 Q60 2 112 40 Q60 78 8 40 Z" fill="${C.white}" stroke="${ink}" stroke-width="4" stroke-linejoin="round"/>
      <circle cx="60" cy="40" r="20" fill="${C.blue}" stroke="${ink}" stroke-width="3"/>
      <circle cx="60" cy="40" r="10" fill="${ink}"/>
      <circle cx="54" cy="33" r="4" fill="${C.white}"/>
      <path d="M22 24 Q38 12 56 10 M98 24 Q82 12 64 10" fill="none" stroke="${ink}" stroke-width="3" stroke-linecap="round"/>`,
  },
  ear: {
    w: 90,
    h: 120,
    art: `
      <path d="M34 114 Q20 98 20 64 Q20 12 52 12 Q82 12 82 50 Q82 76 64 86 Q52 92 50 104 Q48 116 38 116 Q32 116 34 106 Z" fill="${C.skin}" stroke="${ink}" stroke-width="3.6" stroke-linejoin="round"/>
      <path d="M50 26 Q34 30 34 52 Q34 70 48 76" fill="none" stroke="${C.skinDark}" stroke-width="4" stroke-linecap="round"/>
      <path d="M58 40 Q52 46 52 56 Q52 64 60 66" fill="none" stroke="${C.skinDark}" stroke-width="3.4" stroke-linecap="round"/>`,
  },
  hand: {
    w: 120,
    h: 120,
    art: `
      <rect x="30" y="42" width="56" height="54" rx="14" fill="${C.skin}" stroke="${ink}" stroke-width="3.6"/>
      <rect x="32" y="14" width="11" height="36" rx="5.5" fill="${C.skin}" stroke="${ink}" stroke-width="3"/>
      <rect x="47" y="8" width="11" height="42" rx="5.5" fill="${C.skin}" stroke="${ink}" stroke-width="3"/>
      <rect x="62" y="10" width="11" height="40" rx="5.5" fill="${C.skin}" stroke="${ink}" stroke-width="3"/>
      <rect x="77" y="18" width="11" height="32" rx="5.5" fill="${C.skin}" stroke="${ink}" stroke-width="3"/>
      <rect x="18" y="58" width="12" height="30" rx="6" fill="${C.skin}" stroke="${ink}" stroke-width="3" transform="rotate(-35 24 73)"/>
      <rect x="42" y="96" width="34" height="18" rx="7" fill="${C.skin}" stroke="${ink}" stroke-width="3.4"/>
      <path d="M44 84 Q58 90 72 84" fill="none" stroke="${C.skinDark}" stroke-width="2.8" stroke-linecap="round"/>`,
  },
  foot: {
    w: 140,
    h: 80,
    art: `
      <rect x="22" y="4" width="30" height="26" rx="9" fill="${C.skin}" stroke="${ink}" stroke-width="3.2"/>
      <path d="M14 42 Q14 26 34 26 Q48 26 56 36 L116 36 Q134 36 134 46 Q134 56 118 56 L30 56 Q14 56 14 44 Z" fill="${C.skin}" stroke="${ink}" stroke-width="3.6" stroke-linejoin="round"/>
      <path d="M96 40 L96 54 M108 40 L108 54 M120 40 L120 54" stroke="${C.skinDark}" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M20 30 Q24 36 30 38" fill="none" stroke="${C.skinDark}" stroke-width="2.4" stroke-linecap="round"/>`,
  },
};
