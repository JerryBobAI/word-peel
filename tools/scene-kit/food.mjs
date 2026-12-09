import { C } from './palette.mjs';

const ink = C.ink;
const S = (w = 3.4) => `stroke="${ink}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;

export const FOOD = {
  apple: {
    w: 78,
    h: 76,
    art: `
      <rect x="27" y="4" width="5" height="13" rx="2" fill="${C.brownDark}" transform="rotate(-10 30 10)"/>
      <path d="M30 12 Q44 2 53 12 Q58 20 50 25 Q42 30 33 23 Z" fill="${C.green}" ${S(3)}/>
      <path d="M30 17 C20 6 4 13 4 30 C4 48 17 61 30 61 C43 61 56 48 56 30 C56 13 40 6 30 17 Z" fill="${C.red}" ${S(4)}/>
      <path d="M14 26 Q20 17 30 19" fill="none" stroke="${C.redSoft}" stroke-width="4" stroke-linecap="round"/>`,
  },

  banana: {
    w: 74,
    h: 50,
    art: `
      <path d="M14 12 Q42 34 70 24" fill="none" stroke="${ink}" stroke-width="19" stroke-linecap="round"/>
      <path d="M14 12 Q42 34 70 24" fill="none" stroke="${C.yellow}" stroke-width="12" stroke-linecap="round"/>
      <path d="M18 16 Q40 30 60 26" fill="none" stroke="${C.sand}" stroke-width="2.5" stroke-linecap="round"/>
      <rect x="2" y="2" width="13" height="8" rx="3.5" transform="rotate(-38 8 6)" fill="${C.brownDark}" stroke="${ink}" stroke-width="2.5"/>`,
  },

  pear: {
    w: 96,
    h: 120,
    art: `
      <path d="M48 30 Q44 12 52 4" fill="none" ${S(4)} stroke="${C.brownDark}"/>
      <path d="M52 8 Q66 0 74 10 Q64 22 50 16 Z" fill="${C.green}" ${S(2.8)}/>
      <path d="M48 30 C38 40 30 48 28 64 C24 88 36 108 48 108 C60 108 72 88 68 64 C66 48 58 40 48 30 Z" fill="#d6e060" ${S()}/>
      <path d="M36 66 Q32 78 36 92" fill="none" stroke="${C.white}" stroke-width="4" opacity="0.6" stroke-linecap="round"/>`,
  },

  watermelon: {
    w: 130,
    h: 92,
    art: `
      <path d="M8 78 A56 56 0 0 1 120 78 Z" fill="${C.green}" stroke="${ink}" stroke-width="4" stroke-linejoin="round"/>
      <path d="M16 78 A48 48 0 0 1 112 78 Z" fill="${C.white}"/>
      <path d="M24 78 A40 40 0 0 1 104 78 Z" fill="${C.red}" stroke="${ink}" stroke-width="3"/>
      <g fill="${ink}">
        <ellipse cx="46" cy="62" rx="2.4" ry="3.6"/><ellipse cx="62" cy="54" rx="2.4" ry="3.6"/>
        <ellipse cx="78" cy="62" rx="2.4" ry="3.6"/><ellipse cx="56" cy="70" rx="2.4" ry="3.6"/>
        <ellipse cx="72" cy="70" rx="2.4" ry="3.6"/>
      </g>`,
  },

  strawberry: {
    w: 76,
    h: 96,
    art: `
      <path d="M38 20 C58 20 68 34 62 56 C56 78 44 92 38 92 C32 92 20 78 14 56 C8 34 18 20 38 20 Z" fill="${C.red}" ${S()}/>
      <path d="M24 18 L38 8 L52 18 L62 14 L48 26 L28 26 L14 14 Z" fill="${C.green}" ${S(2.6)}/>
      <path d="M38 8 L38 24" ${S(2.2)}/>
      <g fill="${C.yellow}">
        <ellipse cx="30" cy="36" rx="1.8" ry="2.6"/><ellipse cx="46" cy="36" rx="1.8" ry="2.6"/>
        <ellipse cx="38" cy="48" rx="1.8" ry="2.6"/><ellipse cx="26" cy="52" rx="1.8" ry="2.6"/>
        <ellipse cx="50" cy="52" rx="1.8" ry="2.6"/><ellipse cx="34" cy="64" rx="1.8" ry="2.6"/>
        <ellipse cx="44" cy="66" rx="1.8" ry="2.6"/><ellipse cx="38" cy="78" rx="1.8" ry="2.6"/>
      </g>`,
  },

  grape: {
    w: 96,
    h: 116,
    art: `
      <path d="M46 26 Q40 8 26 6" fill="none" ${S(4)} stroke="${C.brownDark}"/>
      <path d="M42 20 Q54 0 72 8 Q64 24 46 26 Z" fill="${C.green}" ${S(2.8)}/>
      <g fill="${C.purple}" ${S(2.6)}>
        <circle cx="32" cy="34" r="12"/><circle cx="56" cy="32" r="12"/><circle cx="44" cy="52" r="13"/>
        <circle cx="68" cy="50" r="12"/><circle cx="24" cy="56" r="11"/><circle cx="56" cy="70" r="13"/>
        <circle cx="32" cy="76" r="11"/><circle cx="44" cy="92" r="12"/>
      </g>
      <circle cx="28" cy="30" r="3" fill="${C.white}" opacity="0.5"/>
      <circle cx="52" cy="28" r="3" fill="${C.white}" opacity="0.5"/>`,
  },

  orange: {
    w: 90,
    h: 92,
    art: `
      <path d="M44 22 Q52 4 70 8 Q62 24 46 24 Z" fill="${C.green}" ${S(2.8)}/>
      <circle cx="44" cy="52" r="36" fill="${C.orange}" ${S()}/>
      <path d="M44 16 Q46 34 44 52 Q43 70 44 88" fill="none" stroke="${C.sand}" stroke-width="2.4" opacity="0.8"/>
      <path d="M10 46 Q44 40 78 46" fill="none" stroke="${C.sand}" stroke-width="2.2" opacity="0.5"/>
      <circle cx="30" cy="34" r="4" fill="${C.white}" opacity="0.45"/>`,
  },

  beef: {
    w: 140,
    h: 104,
    art: `
      <ellipse cx="70" cy="88" rx="58" ry="14" fill="${C.ink}" opacity="0.08"/>
      <path d="M18 50 Q16 26 40 22 Q66 16 84 24 Q112 20 124 40 Q134 62 116 76 Q94 92 60 88 Q26 84 20 68 Q14 60 18 50 Z" fill="#c0654e" ${S()}/>
      <path d="M40 36 Q60 30 78 36 M50 50 Q70 44 90 50 M38 64 Q58 58 78 64" fill="none" stroke="#9c4b39" stroke-width="4" stroke-linecap="round"/>
      <path d="M104 34 Q120 40 120 54" fill="none" stroke="#f4e4d2" stroke-width="8" stroke-linecap="round"/>`,
  },

  chicken: {
    w: 130,
    h: 86,
    art: `
      <ellipse cx="66" cy="44" rx="46" ry="34" transform="rotate(-14 66 44)" fill="#c98a4b" ${S()}/>
      <ellipse cx="62" cy="40" rx="30" ry="20" transform="rotate(-14 62 40)" fill="#e0a96a"/>
      <path d="M104 60 Q120 68 122 76" fill="none" stroke="${C.white}" stroke-width="10" stroke-linecap="round"/>
      <path d="M104 60 Q120 68 122 76" fill="none" stroke="${ink}" stroke-width="12" stroke-linecap="round" opacity="0.25"/>
      <circle cx="120" cy="78" r="9" fill="${C.white}" stroke="${ink}" stroke-width="2.8"/>
      <circle cx="126" cy="82" r="5.5" fill="${C.white}" stroke="${ink}" stroke-width="2.4"/>`,
  },

  noodles: {
    w: 150,
    h: 116,
    art: `
      <path d="M20 44 L130 44 Q126 104 75 104 Q24 104 20 44 Z" fill="${C.white}" ${S()}/>
      <path d="M28 52 Q40 66 30 78 M52 52 Q64 66 54 80 M76 52 Q88 66 78 80 M100 52 Q112 66 102 78" fill="none" stroke="${C.sand}" stroke-width="4" stroke-linecap="round"/>
      <path d="M118 10 L92 42 M130 16 L104 48" ${S(4)} stroke="${C.brownDark}"/>
      <ellipse cx="75" cy="44" rx="55" ry="10" fill="#f6dfa8" stroke="${ink}" stroke-width="2.8"/>
      <path d="M44 36 Q50 30 56 36 M70 32 Q76 26 82 32 M96 36 Q102 30 108 36" fill="none" stroke="${C.green}" stroke-width="3"/>`,
  },

  soup: {
    w: 140,
    h: 110,
    art: `
      <path d="M16 42 L124 42 Q118 102 70 102 Q22 102 16 42 Z" fill="${C.white}" ${S()}/>
      <ellipse cx="70" cy="42" rx="54" ry="11" fill="#f0b45e" stroke="${ink}" stroke-width="3"/>
      <path d="M40 36 Q46 30 52 36 M66 32 Q72 26 78 32" fill="none" stroke="${C.green}" stroke-width="3"/>
      <path d="M52 18 Q44 6 54 0 M70 16 Q62 2 72 -4 M88 18 Q80 6 90 0" fill="none" stroke="${C.greyDark}" stroke-width="3" opacity="0.6" stroke-linecap="round"/>`,
  },

  tomato: {
    w: 96,
    h: 96,
    art: `
      <circle cx="48" cy="52" r="38" fill="${C.red}" ${S()}/>
      <path d="M48 16 L58 6 L54 20 L70 16 L58 28 L48 24 L38 34 L36 20 L26 22 L36 12 Z" fill="${C.green}" ${S(2.4)}/>
      <path d="M26 40 Q22 52 26 66" fill="none" stroke="${C.redSoft}" stroke-width="4" opacity="0.7" stroke-linecap="round"/>
      <path d="M48 16 L48 30" ${S(2.2)}/>`,
  },

  potato: {
    w: 116,
    h: 84,
    art: `
      <path d="M18 44 Q14 22 40 14 Q70 4 98 18 Q114 30 102 54 Q90 74 58 72 Q28 70 18 44 Z" fill="#c9a06c" ${S()}/>
      <g fill="#9c7848"><ellipse cx="42" cy="34" rx="3" ry="2.4"/><ellipse cx="70" cy="28" rx="2.6" ry="2"/><ellipse cx="84" cy="48" rx="3" ry="2.4"/><ellipse cx="56" cy="54" rx="2.6" ry="2"/></g>
      <path d="M28 30 Q36 20 48 22" fill="none" stroke="#e5c79a" stroke-width="4" opacity="0.7" stroke-linecap="round"/>`,
  },

  carrot: {
    w: 108,
    h: 128,
    art: `
      <path d="M40 34 Q30 10 40 0 Q54 10 50 36 M50 34 Q58 8 70 4 Q76 20 58 40 M34 36 Q18 16 22 4 Q38 12 42 32" fill="${C.green}" ${S(3)}/>
      <path d="M54 28 L34 100 Q32 112 46 112 Q60 112 58 100 L66 30 Z" fill="${C.orange}" ${S()}/>
      <path d="M48 48 L52 58 M42 68 L48 76 M40 86 L46 92" ${S(2.4)} stroke="${C.sand}"/>`,
  },

  onion: {
    w: 100,
    h: 104,
    art: `
      <path d="M50 22 Q40 8 46 0 M50 22 Q56 6 66 2" fill="none" ${S(3.4)} stroke="${C.green}"/>
      <path d="M50 24 C72 24 86 42 84 64 C82 88 66 100 50 100 C34 100 18 88 16 64 C14 42 28 24 50 24 Z" fill="#d7abd4" ${S()}/>
      <path d="M50 24 Q44 52 46 98 M50 24 Q58 52 56 98 M50 24 Q34 48 30 86 M50 24 Q68 48 72 86" fill="none" stroke="#a97aa6" stroke-width="2.6" opacity="0.8"/>
      <path d="M50 24 L50 8" ${S(2.6)} stroke="${C.green}"/>`,
  },

  vegetable: {
    w: 120,
    h: 128,
    art: `
      <path d="M60 50 Q50 20 30 8 Q20 30 34 48 Q30 20 46 10 Q60 22 60 46" fill="${C.green}" ${S(3)}/>
      <path d="M60 46 Q70 16 92 8 Q104 30 88 50 Q88 22 70 12 Q60 24 60 46" fill="${C.greenDark}" ${S(3)}/>
      <path d="M46 44 Q38 74 44 112 Q52 120 60 112 Q66 78 62 46 Z" fill="#eef3e6" ${S()}/>
      <path d="M52 54 L52 104 M56 60 L56 98" fill="none" stroke="#cdd8c2" stroke-width="3"/>
      <path d="M72 44 Q78 74 72 110 Q66 118 60 112 Q66 78 66 48 Z" fill="#f6f8ee" ${S()}/>`,
  },

  sandwich: {
    w: 130,
    h: 104,
    art: `
      <path d="M10 60 L118 60 L70 18 Q64 10 56 18 Z" fill="#e8b96a" ${S()}/>
      <path d="M18 58 L110 58 L106 70 L22 70 Z" fill="${C.green}" ${S(2.4)}/>
      <path d="M14 70 L112 70 L108 80 L18 80 Z" fill="#f4d9a0" ${S(2.4)}/>
      <path d="M20 80 L106 80 L100 90 L26 90 Z" fill="${C.redSoft}" ${S(2.4)}/>
      <path d="M24 90 L102 90 L96 98 L30 98 Z" fill="#e8b96a" ${S()}/>
      <circle cx="64" cy="36" r="3" fill="${C.sand}"/><circle cx="80" cy="46" r="3" fill="${C.sand}"/><circle cx="52" cy="48" r="3" fill="${C.sand}"/>`,
  },

  salad: {
    w: 130,
    h: 104,
    art: `
      <path d="M14 44 L116 44 Q112 96 65 96 Q18 96 14 44 Z" fill="#d7e8d4" ${S()}/>
      <path d="M26 42 Q34 22 48 34 Q56 16 70 34 Q84 18 92 36 Q104 28 106 44 Z" fill="${C.green}" ${S(2.8)}/>
      <circle cx="42" cy="42" r="7" fill="${C.red}"/><circle cx="66" cy="38" r="6" fill="${C.red}"/>
      <circle cx="88" cy="43" r="6" fill="${C.yellow}"/><circle cx="54" cy="47" r="5" fill="${C.yellow}"/>
      <path d="M30 60 Q60 70 100 60" fill="none" stroke="${C.white}" stroke-width="3" opacity="0.6"/>`,
  },

  tea: {
    w: 110,
    h: 106,
    art: `
      <path d="M14 34 L82 34 L78 76 Q76 90 60 90 L36 90 Q20 90 18 76 Z" fill="${C.white}" ${S()}/>
      <path d="M82 42 Q100 40 100 56 Q100 70 82 68" fill="none" ${S(4.4)} stroke="${ink}"/>
      <path d="M20 42 L76 42 L73 60 L23 60 Z" fill="#c98a4b" opacity="0.85"/>
      <ellipse cx="48" cy="96" rx="44" ry="7" fill="${C.white}" ${S(2.8)}/>
      <path d="M34 18 Q26 6 36 0 M52 16 Q44 4 54 -2 M70 18 Q62 6 72 0" fill="none" stroke="${C.greyDark}" stroke-width="3" opacity="0.6" stroke-linecap="round"/>`,
  },

  chocolate: {
    w: 120,
    h: 96,
    art: `
      <rect x="10" y="16" width="100" height="66" rx="6" fill="#6b4a35" ${S()}/>
      <g fill="#8a5f43">
        <rect x="16" y="22" width="20" height="24" rx="3"/><rect x="40" y="22" width="20" height="24" rx="3"/>
        <rect x="64" y="22" width="20" height="24" rx="3"/><rect x="88" y="22" width="16" height="24" rx="3"/>
        <rect x="16" y="50" width="20" height="26" rx="3"/><rect x="40" y="50" width="20" height="26" rx="3"/>
        <rect x="64" y="50" width="20" height="26" rx="3"/><rect x="88" y="50" width="16" height="26" rx="3"/>
      </g>
      <rect x="6" y="26" width="14" height="46" fill="${C.red}" ${S(2.6)}/>
      <path d="M13 36 L13 62" stroke="${C.white}" stroke-width="3"/>`,
  },

  sushi: {
    w: 140,
    h: 96,
    art: `
      <ellipse cx="42" cy="62" rx="30" ry="18" fill="${C.white}" ${S()}/>
      <path d="M14 54 Q42 28 70 54 Q70 64 42 66 Q14 64 14 54 Z" fill="${C.orange}" ${S(2.8)}/>
      <ellipse cx="100" cy="62" rx="30" ry="18" fill="${C.white}" ${S()}/>
      <path d="M72 54 Q100 28 128 54 Q128 64 100 66 Q72 64 72 54 Z" fill="#e88a7a" ${S(2.8)}/>
      <path d="M20 84 L124 84" stroke="${C.board}" stroke-width="6" stroke-linecap="round"/>`,
  },

  juice: {
    w: 92,
    h: 124,
    art: `
      <path d="M16 30 L76 30 L70 112 Q69 118 62 118 L30 118 Q23 118 22 112 Z" fill="#dfeff5" ${S()}/>
      <path d="M20 46 L72 46 L67 108 Q66 114 60 114 L32 114 Q26 114 25 108 Z" fill="${C.orange}"/>
      <path d="M58 8 L48 44" ${S(5)} stroke="${C.red}"/>
      <path d="M58 8 L66 6 L54 46" ${S(5)} stroke="${C.redSoft}"/>
      <ellipse cx="46" cy="30" rx="27" ry="5" fill="${C.white}" opacity="0.6"/>`,
  },

  bottle: {
    w: 74,
    h: 136,
    art: `
      <rect x="28" y="4" width="18" height="16" rx="4" fill="${C.blue}" ${S(2.8)}/>
      <path d="M32 20 L26 40 L26 124 Q26 132 34 132 L40 132 Q48 132 48 124 L48 40 L42 20 Z" fill="#cfe9f6" ${S()}/>
      <rect x="30" y="60" width="14" height="34" rx="4" fill="${C.blue}"/>
      <path d="M34 26 L34 44 M40 26 L40 44" stroke="${C.blueSoft}" stroke-width="3"/>`,
  },

  dollar: {
    w: 140,
    h: 86,
    art: `
      <rect x="6" y="14" width="128" height="58" rx="6" fill="#9fce9a" ${S()}/>
      <rect x="14" y="22" width="112" height="42" rx="4" fill="none" stroke="${C.greenDark}" stroke-width="2.6"/>
      <circle cx="70" cy="43" r="15" fill="none" stroke="${C.greenDark}" stroke-width="3"/>
      <path d="M70 28 L70 58 M63 36 Q63 31 70 31 Q77 31 77 37 Q77 43 70 43 Q63 43 63 49 Q63 55 70 55 Q77 55 77 50" fill="none" stroke="${C.greenDark}" stroke-width="3" stroke-linecap="round"/>
      <circle cx="24" cy="43" r="5" fill="${C.greenDark}" opacity="0.5"/>
      <circle cx="116" cy="43" r="5" fill="${C.greenDark}" opacity="0.5"/>`,
  },

  fruit: {
    w: 160,
    h: 130,
    art: `
      <circle cx="48" cy="42" r="24" fill="${C.red}" ${S(3)}/>
      <circle cx="96" cy="36" r="22" fill="${C.orange}" ${S(3)}/>
      <circle cx="124" cy="52" r="20" fill="${C.green}" ${S(3)}/>
      <circle cx="72" cy="58" r="20" fill="${C.yellow}" ${S(3)}/>
      <path d="M48 20 Q52 8 66 8 Q60 20 48 20 Z" fill="${C.greenDark}" ${S(2.2)}/>
      <path d="M14 76 L146 76 L132 124 Q130 130 122 130 L38 130 Q30 130 28 124 Z" fill="${C.wood}" ${S(4)}/>
      <path d="M30 86 L130 86 M40 104 L120 104" stroke="${C.brownDark}" stroke-width="3"/>
      <path d="M14 76 Q80 56 146 76" fill="none" ${S(3.6)} stroke="${C.brownDark}"/>`,
  },

  sale: {
    w: 100,
    h: 112,
    art: `
      <path d="M20 8 L60 8 L92 40 L48 96 L12 60 Z" fill="${C.yellow}" ${S()}/>
      <circle cx="30" cy="28" r="7" fill="${C.white}" ${S(2.6)}/>
      <path d="M46 56 L62 56 M46 66 L58 66 M46 76 L54 76" stroke="${C.red}" stroke-width="5" stroke-linecap="round"/>
      <path d="M56 8 Q60 0 70 4" fill="none" ${S(2.6)} stroke="${C.brownDark}"/>`,
  },
};
