import { C } from './palette.mjs';

const ink = C.ink;
const S = (w = 3.4) => `stroke="${ink}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;

export const ANIMALS = {
  giraffe: {
    w: 180,
    h: 180,
    art: `
      <g ${S(13)} fill="none"><path d="M120 122 L120 168"/><path d="M96 126 L94 168"/><path d="M150 128 L152 168"/><path d="M74 132 L72 168"/></g>
      <g ${S(7)} fill="none"><path d="M120 122 L120 166"/><path d="M96 126 L94 166"/><path d="M150 128 L152 166"/><path d="M74 132 L72 166"/></g>
      <path d="M96 96 Q84 44 112 26" fill="none" ${S(20)} stroke="${C.sand}"/>
      <path d="M96 96 Q84 44 112 26" fill="none" ${S(14)} stroke="${C.sand}"/>
      <ellipse cx="94" cy="110" rx="46" ry="30" fill="${C.sand}" ${S()}/>
      <ellipse cx="122" cy="24" rx="18" ry="13" fill="${C.sand}" ${S()}/>
      <path d="M116 12 L114 4 M130 12 L132 4" ${S(3.4)}/>
      <circle cx="114" cy="4" r="3" fill="${C.brownDark}"/><circle cx="134" cy="4" r="3" fill="${C.brownDark}"/>
      <ellipse cx="116" cy="22" rx="2.2" ry="2.6" fill="${ink}"/><ellipse cx="128" cy="22" rx="2.2" ry="2.6" fill="${ink}"/>
      <ellipse cx="140" cy="30" rx="4" ry="2.6" fill="${C.brown}"/>
      <ellipse cx="70" cy="104" rx="7" ry="6" fill="${C.brown}" opacity="0.75"/>
      <ellipse cx="100" cy="98" rx="6" ry="5" fill="${C.brown}" opacity="0.75"/>
      <ellipse cx="118" cy="112" rx="7" ry="5" fill="${C.brown}" opacity="0.75"/>
      <ellipse cx="86" cy="120" rx="5" ry="4" fill="${C.brown}" opacity="0.75"/>
      <path d="M50 102 Q38 112 40 126" fill="none" ${S(4)} stroke="${C.brown}"/>`,
  },

  horse: {
    w: 170,
    h: 150,
    art: `
      <g ${S(12)} fill="none"><path d="M52 104 L50 142"/><path d="M76 108 L76 142"/><path d="M118 108 L120 142"/><path d="M138 100 L142 142"/></g>
      <g ${S(6.5)} fill="none"><path d="M52 104 L50 140"/><path d="M76 108 L76 140"/><path d="M118 108 L120 140"/><path d="M138 100 L142 140"/></g>
      <ellipse cx="96" cy="88" rx="52" ry="34" fill="${C.brown}" ${S()}/>
      <path d="M58 74 Q44 46 56 24 L82 28 Q76 52 86 70 Z" fill="${C.brown}" ${S()}/>
      <ellipse cx="58" cy="28" rx="24" ry="15" transform="rotate(-16 58 28)" fill="${C.brown}" ${S()}/>
      <ellipse cx="36" cy="34" rx="12" ry="9" transform="rotate(-14 36 34)" fill="${C.brownDark}" ${S(2.8)}/>
      <path d="M48 16 Q46 4 56 8 M60 10 Q62 0 70 8" fill="none" ${S(3.4)} stroke="${C.brownDark}"/>
      <circle cx="52" cy="26" r="2.6" fill="${ink}"/>
      <path d="M38 30 Q34 31 32 34" fill="none" ${S(2)} stroke="${ink}"/>
      <path d="M66 34 Q78 36 84 48 Q76 58 68 50 Q72 42 66 34 Z" fill="${C.brownDark}" opacity="0.55"/>
      <path d="M144 74 Q160 70 162 88 Q158 104 146 100" fill="none" ${S(6)} stroke="${C.brownDark}"/>`,
  },

  goat: {
    w: 160,
    h: 140,
    art: `
      <g ${S(11)} fill="none"><path d="M54 96 L52 130"/><path d="M78 100 L78 130"/><path d="M116 100 L118 130"/><path d="M136 94 L140 130"/></g>
      <g ${S(6)} fill="none"><path d="M54 96 L52 128"/><path d="M78 100 L78 128"/><path d="M116 100 L118 128"/><path d="M136 94 L140 128"/></g>
      <ellipse cx="96" cy="80" rx="48" ry="30" fill="#f4ead8" ${S()}/>
      <path d="M60 68 Q48 44 58 28 L84 32 Q78 50 86 64 Z" fill="#f4ead8" ${S()}/>
      <ellipse cx="62" cy="30" rx="23" ry="15" transform="rotate(-14 62 30)" fill="#f4ead8" ${S()}/>
      <path d="M54 14 Q56 2 66 6 M68 12 Q72 0 80 8" fill="none" ${S(4)} stroke="${C.brownDark}"/>
      <ellipse cx="42" cy="36" rx="11" ry="8" transform="rotate(-12 42 36)" fill="#f4ead8" ${S(2.8)}/>
      <circle cx="56" cy="27" r="2.6" fill="${ink}"/>
      <path d="M50 30 Q46 30 44 32" fill="none" ${S(2)} stroke="${ink}"/>
      <path d="M48 52 Q50 62 58 66 Q64 58 60 50 Z" fill="#f4ead8" ${S(2.6)}/>
      <path d="M144 76 Q152 84 150 96" fill="none" ${S(4.5)} stroke="${C.brownDark}"/>`,
  },

  hen: {
    w: 130,
    h: 120,
    art: `
      <path d="M30 92 L28 112 M52 92 L52 112" ${S(3.4)}/>
      <path d="M28 112 L20 116 M28 112 L36 116 M52 112 L44 116 M52 112 L60 116" ${S(3.2)}/>
      <ellipse cx="52" cy="66" rx="34" ry="28" fill="${C.white}" ${S()}/>
      <circle cx="88" cy="40" r="16" fill="${C.white}" ${S()}/>
      <path d="M86 24 Q88 14 94 22 Q98 14 102 24 Q104 18 106 26" fill="${C.red}" ${S(2.4)}/>
      <path d="M102 42 L114 46 L102 50 Z" fill="${C.yellow}" ${S(2.4)}/>
      <path d="M100 46 Q112 46 112 54" fill="none" stroke="${C.red}" ${S(2.6)}/>
      <circle cx="92" cy="38" r="2.4" fill="${ink}"/>
      <path d="M20 58 Q4 44 10 26 Q26 32 34 50" fill="${C.white}" ${S(3)}/>
      <path d="M24 54 Q10 44 14 32 Q24 38 30 48" fill="${C.grey}" opacity="0.55"/>`,
  },

  mouse: {
    w: 130,
    h: 90,
    art: `
      <path d="M104 58 Q124 54 126 36" fill="none" ${S(4)} stroke="${C.skinDark}"/>
      <ellipse cx="66" cy="56" rx="34" ry="22" fill="${C.grey}" ${S()}/>
      <circle cx="32" cy="46" r="21" fill="${C.grey}" ${S()}/>
      <circle cx="24" cy="26" r="13" fill="${C.grey}" ${S()}/>
      <circle cx="24" cy="26" r="7" fill="${C.redSoft}"/>
      <circle cx="44" cy="22" r="13" fill="${C.grey}" ${S()}/>
      <circle cx="44" cy="22" r="7" fill="${C.redSoft}"/>
      <circle cx="26" cy="44" r="2.6" fill="${ink}"/>
      <circle cx="16" cy="54" r="3.4" fill="${C.redSoft}" ${S(2)}/>
      <path d="M34 56 Q26 58 22 54 M34 58 Q30 62 26 62" fill="none" ${S(1.8)}/>`,
  },

  bunny: {
    w: 100,
    h: 130,
    art: `
      <ellipse cx="52" cy="96" rx="30" ry="30" fill="${C.white}" ${S()}/>
      <circle cx="52" cy="48" r="26" fill="${C.white}" ${S()}/>
      <path d="M38 28 Q34 -2 44 -4 Q56 0 50 28" fill="${C.white}" ${S(3)}/>
      <path d="M42 24 Q40 4 46 4 Q52 6 48 26" fill="${C.redSoft}" opacity="0.7"/>
      <path d="M58 28 Q62 -2 72 -4 Q82 0 68 30" fill="${C.white}" ${S(3)}/>
      <path d="M64 24 Q70 4 74 4 Q78 8 68 26" fill="${C.redSoft}" opacity="0.7"/>
      <circle cx="42" cy="46" r="2.6" fill="${ink}"/><circle cx="62" cy="46" r="2.6" fill="${ink}"/>
      <path d="M47 56 Q52 60 57 56" fill="none" ${S(2.2)}/>
      <circle cx="28" cy="98" r="10" fill="${C.white}" ${S(2.8)}/>
      <circle cx="76" cy="98" r="10" fill="${C.white}" ${S(2.8)}/>`,
  },

  kitten: {
    w: 130,
    h: 110,
    art: `
      <path d="M104 76 Q126 70 122 46" fill="none" ${S(10)} stroke="${ink}"/>
      <path d="M104 76 Q126 70 122 46" fill="none" ${S(6)} stroke="${C.orange}"/>
      <ellipse cx="66" cy="78" rx="40" ry="24" fill="${C.orange}" ${S()}/>
      <circle cx="40" cy="48" r="24" fill="${C.orange}" ${S()}/>
      <path d="M22 34 L18 12 L36 26 Z" fill="${C.orange}" ${S(2.8)}/>
      <path d="M56 32 L64 10 L74 28 Z" fill="${C.orange}" ${S(2.8)}/>
      <path d="M22 30 L20 18 L30 26 Z" fill="${C.redSoft}" opacity="0.8"/>
      <path d="M60 30 L64 18 L70 28 Z" fill="${C.redSoft}" opacity="0.8"/>
      <circle cx="32" cy="46" r="2.6" fill="${ink}"/><circle cx="48" cy="46" r="2.6" fill="${ink}"/>
      <path d="M36 54 Q40 58 44 54" fill="none" ${S(2.2)}/>
      <path d="M48 82 L48 70 M64 82 L64 70 M80 82 L80 70" ${S(4)} stroke="${C.brownDark}" opacity="0.6"/>`,
  },

  puppy: {
    w: 140,
    h: 110,
    art: `
      <path d="M114 54 Q136 54 132 30" fill="none" ${S(9)} stroke="${ink}"/>
      <path d="M114 54 Q136 54 132 30" fill="none" ${S(5)} stroke="${C.brown}"/>
      <ellipse cx="74" cy="76" rx="44" ry="26" fill="${C.brown}" ${S()}/>
      <circle cx="42" cy="48" r="26" fill="${C.brown}" ${S()}/>
      <ellipse cx="24" cy="44" rx="11" ry="20" transform="rotate(18 24 44)" fill="${C.brownDark}" ${S(2.8)}/>
      <ellipse cx="60" cy="44" rx="11" ry="20" transform="rotate(-18 60 44)" fill="${C.brownDark}" ${S(2.8)}/>
      <circle cx="34" cy="44" r="2.8" fill="${ink}"/><circle cx="50" cy="44" r="2.8" fill="${ink}"/>
      <ellipse cx="42" cy="58" rx="5" ry="3.6" fill="${ink}"/>
      <path d="M38 64 Q42 68 46 64" fill="none" ${S(2)}/>
      <path d="M34 22 Q42 14 50 20" fill="none" ${S(2.4)}/>`,
  },
};
