// 全场景统一的平涂配色：深色描边 + 暖色填充
export const C = {
  ink: '#3f4a52',
  inkSoft: '#5c6a72',
  white: '#ffffff',
  cream: '#fbf6ea',
  paper: '#f7efe0',
  red: '#e8574f',
  redSoft: '#f19a94',
  orange: '#f19a42',
  yellow: '#f7c948',
  sand: '#e2b02f',
  green: '#7cc47f',
  greenDark: '#4f8f5f',
  teal: '#4fb3a5',
  mint: '#cfe7dd',
  blue: '#5f9fd6',
  blueSoft: '#a9dcf2',
  bluePale: '#d9f1fb',
  lilac: '#a48bd0',
  purple: '#8b6bb8',
  brown: '#a9744f',
  brownDark: '#8a6b4f',
  wood: '#c47a4e',
  grey: '#b9c4cc',
  greyDark: '#8a9aa0',
  skin: '#f6c9a8',
  skinDark: '#e0a97f',
  hair: '#4a3b32',
  hairGrey: '#c9c2b8',
  board: '#2f5d50',
  sky: '#a9dcf2',
};

export const shadow = (cx, cy, rx, ry = rx * 0.28) =>
  `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${C.ink}" opacity="0.10"/>`;

export const stroke = (width = 3.5) =>
  `stroke="${C.ink}" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round"`;
