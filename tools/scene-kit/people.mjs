import { C } from './palette.mjs';

const ink = C.ink;

// 骨架：成人 90×170（头身比约 1:5），儿童 80×140（头更大、四肢更短）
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
  child: isChild = false,
} = {}) {
  const g = isChild
    ? { hx: 40, hy: 31, hr: 19, neckY: 47,
        tx: 22, ty: 53, tw: 36, th: 38, rx: 12,
        armFromY: 60, handX: 18, handY: 89, handR: 5.5,
        legX1: 34, legX2: 46, legFromY: 93, legToY: 123,
        skirtTop: 86, skirtBottom: 118, skirtOut: 16,
        dressLegTop: 116, footY: 127, shoeRx: 9, shoeRy: 5,
        coatBottom: 104 }
    : { hx: 45, hy: 30, hr: 17, neckY: 45,
        tx: 22, ty: 49, tw: 46, th: 56, rx: 14,
        armFromY: 58, handX: 17, handY: 99, handR: 6,
        legX1: 34, legX2: 56, legFromY: 104, legToY: 144,
        skirtTop: 90, skirtBottom: 130, skirtOut: 14,
        dressLegTop: 128, footY: 148, shoeRx: 10, shoeRy: 5.5,
        coatBottom: 120 };
  const { hx, hy, hr } = g;

  const face = `
    <circle cx="${hx}" cy="${hy}" r="${hr}" fill="${skin}" stroke="${ink}" stroke-width="3.2"/>
    <circle cx="${hx - 7}" cy="${hy - 1}" r="2.1" fill="${ink}"/>
    <circle cx="${hx + 7}" cy="${hy - 1}" r="2.1" fill="${ink}"/>
    <path d="M${hx - 5.5} ${hy + 8} Q${hx} ${hy + 12.5} ${hx + 5.5} ${hy + 8}" fill="none" stroke="${ink}" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="${hx - 14}" cy="${hy + 3}" r="1.9" fill="${C.redSoft}" opacity="0.7"/>
    <circle cx="${hx + 14}" cy="${hy + 3}" r="1.9" fill="${C.redSoft}" opacity="0.7"/>`;

  const hairColor = style.startsWith('grey') ? C.hairGrey : hair;
  const kind = style.startsWith('grey') ? (style === 'grey' ? 'short' : style.slice(4)) : style;
  const shortHair = `M${hx - hr} ${hy} Q${hx - hr - 1} ${hy - hr - 4} ${hx} ${hy - hr - 4} Q${hx + hr + 1} ${hy - hr - 4} ${hx + hr} ${hy} Q${hx + hr * 0.62} ${hy - hr * 0.62} ${hx} ${hy - hr * 0.62} Q${hx - hr * 0.62} ${hy - hr * 0.62} ${hx - hr} ${hy} Z`;
  const hairArt = {
    short: `<path d="${shortHair}" fill="${hairColor}" stroke="${ink}" stroke-width="2.4" stroke-linejoin="round"/>`,
    bob: `<path d="M${hx - hr - 1} ${hy + hr * 0.55} Q${hx - hr - 3} ${hy - hr - 6} ${hx} ${hy - hr - 6} Q${hx + hr + 3} ${hy - hr - 6} ${hx + hr + 1} ${hy + hr * 0.55} L${hx + hr * 0.82} ${hy} Q${hx + hr * 0.45} ${hy - hr * 0.65} ${hx} ${hy - hr * 0.65} Q${hx - hr * 0.45} ${hy - hr * 0.65} ${hx - hr * 0.82} ${hy} Z" fill="${hairColor}" stroke="${ink}" stroke-width="2.4" stroke-linejoin="round"/>`,
    pony: `<path d="${shortHair}" fill="${hairColor}" stroke="${ink}" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M${hx + hr - 1} ${hy - 4} Q${hx + hr + 8} ${hy + 5} ${hx + hr + 4} ${hy + 17} Q${hx + hr + 2} ${hy + 23} ${hx + hr - 2} ${hy + 19}" fill="none" stroke="${hairColor}" stroke-width="7" stroke-linecap="round"/>`,
    bun: `<path d="${shortHair}" fill="${hairColor}" stroke="${ink}" stroke-width="2.4" stroke-linejoin="round"/>
      <circle cx="${hx}" cy="${hy - hr - 4}" r="6.5" fill="${hairColor}" stroke="${ink}" stroke-width="2.2"/>`,
    none: '',
  }[kind] ?? '';

  const neck = `<rect x="${hx - 4}" y="${g.neckY - 1}" width="8" height="7" rx="3" fill="${skin}" stroke="${ink}" stroke-width="2.4"/>`;

  const torso = dress
    ? `<path d="M${g.tx + 4} ${g.ty} L${g.tx + g.tw - 4} ${g.ty} L${g.tx + g.tw + 1} ${g.skirtTop} L${g.tx - 1} ${g.skirtTop} Z" fill="${shirt}" stroke="${ink}" stroke-width="3.2" stroke-linejoin="round"/>
       <path d="M${g.tx - 1} ${g.skirtTop - 1} L${g.tx + g.tw + 1} ${g.skirtTop - 1} L${(isChild ? 80 : 90) - g.skirtOut} ${g.skirtBottom} L${g.skirtOut} ${g.skirtBottom} Z" fill="${shirt}" stroke="${ink}" stroke-width="3.2" stroke-linejoin="round"/>`
    : `<rect x="${g.tx}" y="${g.ty}" width="${g.tw}" height="${g.th}" rx="${g.rx}" fill="${shirt}" stroke="${ink}" stroke-width="3.2"/>`;

  const legs = dress
    ? `<rect x="${g.legX1 - 4.5}" y="${g.dressLegTop}" width="9" height="${g.footY - g.dressLegTop - 2}" rx="4.5" fill="${skin}" stroke="${ink}" stroke-width="2.4"/>
       <rect x="${g.legX2 - 4.5}" y="${g.dressLegTop}" width="9" height="${g.footY - g.dressLegTop - 2}" rx="4.5" fill="${skin}" stroke="${ink}" stroke-width="2.4"/>
       <ellipse cx="${g.legX1 - 1}" cy="${g.footY}" rx="${g.shoeRx}" ry="${g.shoeRy}" fill="${ink}"/>
       <ellipse cx="${g.legX2 + 1}" cy="${g.footY}" rx="${g.shoeRx}" ry="${g.shoeRy}" fill="${ink}"/>`
    : `<path d="M${g.legX1} ${g.legFromY} L${g.legX1 - 1} ${g.legToY}" stroke="${ink}" stroke-width="13" stroke-linecap="round"/>
       <path d="M${g.legX2} ${g.legFromY} L${g.legX2 + 1} ${g.legToY}" stroke="${ink}" stroke-width="13" stroke-linecap="round"/>
       <path d="M${g.legX1} ${g.legFromY} L${g.legX1 - 1} ${g.legToY - 2}" stroke="${pants}" stroke-width="8.5" stroke-linecap="round"/>
       <path d="M${g.legX2} ${g.legFromY} L${g.legX2 + 1} ${g.legToY - 2}" stroke="${pants}" stroke-width="8.5" stroke-linecap="round"/>
       <ellipse cx="${g.legX1 - 1}" cy="${g.footY}" rx="${g.shoeRx}" ry="${g.shoeRy}" fill="${ink}"/>
       <ellipse cx="${g.legX2 + 1}" cy="${g.footY}" rx="${g.shoeRx}" ry="${g.shoeRy}" fill="${ink}"/>`;

  const armStroke = side => {
    const x1 = g.hx + side * (g.tw / 2 - 4);
    const x2 = g.hx + side * (g.hx - g.handX);
    const cx = x2 + side * 3;
    return `<path d="M${x1} ${g.armFromY} Q${cx} ${g.armFromY + 21} ${x2} ${g.handY - 3}" fill="none" stroke="${ink}" stroke-width="12" stroke-linecap="round"/>
      <path d="M${x1} ${g.armFromY} Q${cx} ${g.armFromY + 21} ${x2} ${g.handY - 5}" fill="none" stroke="${shirt}" stroke-width="7.5" stroke-linecap="round"/>
      <circle cx="${x2}" cy="${g.handY}" r="${g.handR}" fill="${skin}" stroke="${ink}" stroke-width="2.4"/>`;
  };
  const arms = armStroke(-1) + armStroke(1);

  const coatArt = coat
    ? `<path d="M${g.tx + 4} ${g.ty} L${g.tx + 7} ${g.coatBottom - 6} L${g.hx} ${g.coatBottom} L${g.tx + g.tw - 7} ${g.coatBottom - 6} L${g.tx + g.tw - 4} ${g.ty} L${g.hx + 8} ${g.ty + 8} L${g.hx} ${g.ty + 19} L${g.hx - 8} ${g.ty + 8} Z" fill="${coat}" stroke="${ink}" stroke-width="3" stroke-linejoin="round"/>`
    : '';

  return `${back}${neck}${legs}${torso}${coatArt}${arms}${face}${hairArt}${extra}`;
}

// 成人：90 × 170
const man = opt => ({ w: 90, h: 170, art: person(opt) });
// 儿童：80 × 140
const child = opt => ({ w: 80, h: 140, art: person({ ...opt, child: true }) });

// 老人：灰发 + 拐杖 + 眼镜
const elder = (opt = {}) => man({
  hair: C.hairGrey,
  style: 'grey',
  extra: `<path d="M78 92 L78 146 Q78 154 70 154" fill="none" stroke="${C.brownDark}" stroke-width="5" stroke-linecap="round"/>
    <circle cx="38" cy="29" r="6.5" fill="none" stroke="${ink}" stroke-width="2"/>
    <circle cx="52" cy="29" r="6.5" fill="none" stroke="${ink}" stroke-width="2"/>
    <path d="M44 29 L46 29" stroke="${ink}" stroke-width="1.8"/>`,
  ...opt,
});

export const PEOPLE = {
  // —— 校园人物 ——
  boy: child({ shirt: C.blue, pants: '#4a5560', style: 'short' }),
  girl: child({ shirt: C.redSoft, pants: C.blue, style: 'pony', dress: true }),
  student: child({
    shirt: C.greenDark,
    pants: '#4a5560',
    style: 'short',
    back: `<rect x="13" y="58" width="11" height="34" rx="5.5" fill="${C.orange}" stroke="${ink}" stroke-width="2.6"/>`,
    extra: `<rect x="50" y="84" width="23" height="15" rx="2.5" fill="${C.bluePale}" stroke="${ink}" stroke-width="2.4" transform="rotate(-8 61 91)"/>`,
  }),
  pupil: child({ shirt: C.yellow, pants: C.teal, style: 'bob' }),
  kid: child({
    shirt: C.orange,
    pants: C.greenDark,
    style: 'short',
    extra: `<path d="M20 19 Q40 5 60 19 L62 24 L18 24 Z" fill="${C.red}" stroke="${ink}" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M18 23 Q6 24 3 30 Q11 34 20 29 Z" fill="${C.red}" stroke="${ink}" stroke-width="2.4" stroke-linejoin="round"/>
      <circle cx="40" cy="10" r="3.2" fill="${C.yellow}" stroke="${ink}" stroke-width="1.8"/>`,
  }),
  cousin: child({ shirt: C.yellow, pants: C.greenDark, style: 'short' }),
  children: {
    w: 250,
    h: 156,
    art: [
      `<g transform="translate(0 16)">${person({ shirt: C.blue, style: 'short', pants: '#4a5560', child: true })}</g>`,
      `<g transform="translate(85 8)">${person({ shirt: C.redSoft, style: 'pony', dress: true, child: true })}</g>`,
      `<g transform="translate(170 0)">${person({ shirt: C.yellow, style: 'bob', pants: C.teal, child: true })}</g>`,
    ].join(''),
  },

  // —— 家庭 ——
  father: man({
    shirt: C.blue,
    pants: '#3f4a55',
    style: 'short',
    extra: `<path d="M38 33.5 Q45 37.5 52 33.5" fill="none" stroke="${C.brownDark}" stroke-width="2.8" stroke-linecap="round"/>
      <path d="M44 52 L40 60 L45 88 L50 60 Z" fill="${C.red}" stroke="${ink}" stroke-width="2" stroke-linejoin="round"/>`,
  }),
  mother: man({ shirt: C.redSoft, pants: C.lilac, style: 'bob', dress: true }),
  grandmother: elder({ shirt: C.lilac, dress: true, style: 'greyBun' }),
  grandfather: elder({ shirt: C.teal, pants: '#56606a' }),
  uncle: man({
    shirt: C.green,
    pants: C.brown,
    style: 'short',
    extra: `<path d="M29 16 Q31 6 45 6 Q59 6 61 16 L61 19 L29 19 Z" fill="${C.brown}" stroke="${ink}" stroke-width="2.4"/>
      <path d="M61 17 L73 19 Q73 23 65 23 L61 21 Z" fill="${C.brown}" stroke="${ink}" stroke-width="2.2"/>`,
  }),
  aunt: man({
    shirt: C.orange,
    pants: C.teal,
    style: 'bun',
    dress: true,
    extra: `<circle cx="26" cy="37" r="2.2" fill="${C.yellow}" stroke="${ink}" stroke-width="1.4"/>
      <circle cx="64" cy="37" r="2.2" fill="${C.yellow}" stroke="${ink}" stroke-width="1.4"/>`,
  }),
  parents: {
    w: 190,
    h: 170,
    art: `<g transform="translate(0 0)">${person({
      shirt: C.blue,
      pants: '#3f4a55',
      style: 'short',
      extra: `<path d="M38 33.5 Q45 37.5 52 33.5" fill="none" stroke="${C.brownDark}" stroke-width="2.8" stroke-linecap="round"/>
        <path d="M44 52 L40 60 L45 88 L50 60 Z" fill="${C.red}" stroke="${ink}" stroke-width="2" stroke-linejoin="round"/>`,
    })}</g>
      <g transform="translate(100 0)">${person({ shirt: C.redSoft, pants: C.lilac, style: 'bob', dress: true })}</g>`,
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
    extra: `<rect x="33" y="10" width="24" height="8" rx="3" fill="${C.white}" stroke="${ink}" stroke-width="2.2"/>
      <path d="M45 12 L45 16 M43 14 L47 14" stroke="${C.red}" stroke-width="1.8"/>`,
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

// —— 身体部件（毛绒宠物玩偶的拼装零件）——
const plush = '#e9c9a2';
const plushLight = '#f7e3c6';
const plushPink = '#f2b7b0';
const stitch = '#c99e72';

export const BODY = {
  head: {
    w: 120,
    h: 110,
    art: `<circle cx="60" cy="58" r="42" fill="${plush}" stroke="${ink}" stroke-width="3.6"/>
      <circle cx="60" cy="58" r="34" fill="none" stroke="${stitch}" stroke-width="2.4" stroke-dasharray="6 6"/>
      <ellipse cx="60" cy="76" rx="21" ry="15" fill="${plushLight}" stroke="${ink}" stroke-width="3"/>
      <path d="M53 68 Q60 63 67 68 Q63 73 60 73 Q57 73 53 68 Z" fill="${ink}"/>
      <path d="M60 73 L60 79 M60 79 Q54 84 49 79 M60 79 Q66 84 71 79" fill="none" stroke="${ink}" stroke-width="2.4" stroke-linecap="round"/>
      <circle cx="45" cy="47" r="6" fill="${ink}"/>
      <circle cx="75" cy="47" r="6" fill="${ink}"/>
      <circle cx="43" cy="45" r="1.9" fill="${C.white}"/>
      <circle cx="73" cy="45" r="1.9" fill="${C.white}"/>
      <circle cx="33" cy="61" r="4.4" fill="${plushPink}" opacity="0.6"/>
      <circle cx="87" cy="61" r="4.4" fill="${plushPink}" opacity="0.6"/>`,
  },
  ear: {
    w: 90,
    h: 96,
    art: `<path d="M18 24 Q46 6 72 20 Q80 52 62 80 Q40 96 26 70 Q12 46 18 24 Z" fill="${plush}" stroke="${ink}" stroke-width="3.6" stroke-linejoin="round"/>
      <path d="M32 34 Q46 24 60 32 Q66 54 54 68 Q38 76 30 56 Q24 42 32 34 Z" fill="${plushPink}" opacity="0.75" stroke="${stitch}" stroke-width="2.4" stroke-dasharray="5 5"/>`,
  },
  body: {
    w: 120,
    h: 140,
    art: `<path d="M30 22 Q60 8 90 22 Q104 60 96 106 Q60 128 24 106 Q16 60 30 22 Z" fill="${plush}" stroke="${ink}" stroke-width="3.6" stroke-linejoin="round"/>
      <ellipse cx="60" cy="84" rx="24" ry="28" fill="${plushLight}" stroke="${stitch}" stroke-width="2.4" stroke-dasharray="6 6"/>
      <path d="M46 40 Q60 34 74 40" fill="none" stroke="${stitch}" stroke-width="2.4" stroke-dasharray="5 5"/>`,
  },
  arm: {
    w: 120,
    h: 60,
    art: `<rect x="10" y="15" width="80" height="30" rx="15" fill="${plush}" stroke="${ink}" stroke-width="3.4"/>
      <path d="M20 30 L82 30" stroke="${stitch}" stroke-width="2.2" stroke-dasharray="5 5"/>
      <circle cx="92" cy="30" r="17" fill="${plush}" stroke="${ink}" stroke-width="3.4"/>
      <ellipse cx="94" cy="31" rx="8.5" ry="7" fill="${plushPink}"/>
      <circle cx="88" cy="21" r="3" fill="${plushPink}"/>
      <circle cx="97" cy="20" r="3" fill="${plushPink}"/>
      <circle cx="104" cy="26" r="3" fill="${plushPink}"/>`,
  },
  leg: {
    w: 80,
    h: 130,
    art: `<rect x="24" y="10" width="32" height="86" rx="16" fill="${plush}" stroke="${ink}" stroke-width="3.4"/>
      <path d="M40 22 L40 88" stroke="${stitch}" stroke-width="2.2" stroke-dasharray="5 5"/>
      <ellipse cx="40" cy="104" rx="26" ry="18" fill="${plush}" stroke="${ink}" stroke-width="3.4"/>
      <ellipse cx="40" cy="107" rx="12" ry="9" fill="${plushPink}"/>
      <circle cx="27" cy="95" r="3.4" fill="${plushPink}"/>
      <circle cx="40" cy="92" r="3.6" fill="${plushPink}"/>
      <circle cx="53" cy="95" r="3.4" fill="${plushPink}"/>`,
  },
  hand: {
    w: 110,
    h: 100,
    art: `<circle cx="33" cy="40" r="13" fill="${plush}" stroke="${ink}" stroke-width="3.2"/>
      <circle cx="55" cy="31" r="14" fill="${plush}" stroke="${ink}" stroke-width="3.2"/>
      <circle cx="77" cy="40" r="13" fill="${plush}" stroke="${ink}" stroke-width="3.2"/>
      <ellipse cx="55" cy="66" rx="30" ry="26" fill="${plush}" stroke="${ink}" stroke-width="3.4"/>
      <ellipse cx="55" cy="76" rx="15" ry="12" fill="${plushPink}"/>
      <circle cx="33" cy="42" r="4" fill="${plushPink}"/>
      <circle cx="55" cy="33" r="4.4" fill="${plushPink}"/>
      <circle cx="77" cy="42" r="4" fill="${plushPink}"/>`,
  },
  foot: {
    w: 110,
    h: 80,
    art: `<ellipse cx="55" cy="46" rx="24" ry="20" fill="${plush}" stroke="${ink}" stroke-width="3.4"/>
      <circle cx="28" cy="20" r="9" fill="${plush}" stroke="${ink}" stroke-width="3"/>
      <circle cx="45" cy="14" r="10" fill="${plush}" stroke="${ink}" stroke-width="3"/>
      <circle cx="64" cy="14" r="10" fill="${plush}" stroke="${ink}" stroke-width="3"/>
      <circle cx="81" cy="20" r="9" fill="${plush}" stroke="${ink}" stroke-width="3"/>
      <ellipse cx="55" cy="48" rx="14" ry="11" fill="${plushPink}" stroke="${ink}" stroke-width="2.4"/>
      <circle cx="29" cy="21" r="3.4" fill="${plushPink}"/>
      <circle cx="45" cy="15" r="3.6" fill="${plushPink}"/>
      <circle cx="64" cy="15" r="3.6" fill="${plushPink}"/>
      <circle cx="80" cy="21" r="3.4" fill="${plushPink}"/>`,
  },
  eye: {
    w: 120,
    h: 70,
    art: `<circle cx="36" cy="36" r="16" fill="#2f3a45" stroke="${ink}" stroke-width="3"/>
      <circle cx="31" cy="31" r="2.2" fill="${C.white}"/>
      <circle cx="84" cy="36" r="16" fill="#2f3a45" stroke="${ink}" stroke-width="3"/>
      <circle cx="79" cy="31" r="2.2" fill="${C.white}"/>
      <circle cx="36" cy="36" r="3.4" fill="none" stroke="${C.white}" stroke-width="1.4" opacity="0.7"/>
      <circle cx="84" cy="36" r="3.4" fill="none" stroke="${C.white}" stroke-width="1.4" opacity="0.7"/>
      <path d="M30 50 Q38 44 46 50 M78 50 Q86 44 94 50" fill="none" stroke="${stitch}" stroke-width="2" stroke-dasharray="3 4"/>`,
  },
  glasses: {
    w: 100,
    h: 44,
    art: `<circle cx="30" cy="22" r="18" fill="#dff1fa" fill-opacity="0.7" stroke="${ink}" stroke-width="4"/>
      <circle cx="70" cy="22" r="18" fill="#dff1fa" fill-opacity="0.7" stroke="${ink}" stroke-width="4"/>
      <path d="M48 22 L52 22" stroke="${ink}" stroke-width="4"/>`,
  },
};
