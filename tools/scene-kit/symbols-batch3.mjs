// 批次 3 符号：森林动物 / 海洋生物 / 飞鸟 / 农庄
import { C } from './palette.mjs';

const ink = C.ink;
const S = (w = 3.4) => `stroke="${ink}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;

const WILD = {
  bear: {
    w: 160,
    h: 150,
    art: `
      <circle cx="54" cy="20" r="13" fill="${C.brown}" ${S()}/>
      <circle cx="106" cy="20" r="13" fill="${C.brown}" ${S()}/>
      <circle cx="54" cy="20" r="6" fill="${C.cream}"/>
      <circle cx="106" cy="20" r="6" fill="${C.cream}"/>
      <ellipse cx="80" cy="106" rx="52" ry="38" fill="${C.brown}" ${S()}/>
      <circle cx="80" cy="52" r="31" fill="${C.brown}" ${S()}/>
      <ellipse cx="80" cy="62" rx="17" ry="13" fill="${C.cream}"/>
      <ellipse cx="80" cy="57" rx="6" ry="4.6" fill="${ink}"/>
      <circle cx="68" cy="46" r="2.8" fill="${ink}"/>
      <circle cx="92" cy="46" r="2.8" fill="${ink}"/>
      <path d="M62 68 Q64 72 68 73 M98 68 Q96 72 92 73" fill="none" ${S(2.2)}/>
      <ellipse cx="80" cy="110" rx="26" ry="20" fill="${C.cream}" opacity="0.9"/>
      <ellipse cx="34" cy="98" rx="13" ry="19" fill="${C.brown}" ${S()}/>
      <ellipse cx="126" cy="98" rx="13" ry="19" fill="${C.brown}" ${S()}/>
      <ellipse cx="58" cy="142" rx="14" ry="9" fill="${C.brownDark}" ${S()}/>
      <ellipse cx="102" cy="142" rx="14" ry="9" fill="${C.brownDark}" ${S()}/>`,
  },

  fox: {
    w: 185,
    h: 132,
    art: `
      <path d="M36 108 Q4 92 10 56 Q14 40 30 46 Q44 52 46 74 Q48 92 36 108 Z" fill="${C.orange}" ${S()}/>
      <path d="M16 62 Q12 50 24 48 Q34 52 34 66 Q28 70 16 62 Z" fill="${C.cream}"/>
      <ellipse cx="96" cy="88" rx="46" ry="26" fill="${C.orange}" ${S()}/>
      <path d="M60 108 L58 126 M74 110 L74 126 M118 110 L120 126 M132 106 L136 126" fill="none" ${S(7)} stroke="${C.brownDark}"/>
      <circle cx="142" cy="58" r="25" fill="${C.orange}" ${S()}/>
      <path d="M150 46 L178 60 L152 74 Z" fill="${C.orange}" ${S()}/>
      <path d="M156 62 L176 61 Q170 68 156 68 Z" fill="${C.cream}"/>
      <circle cx="174" cy="60" r="4" fill="${ink}"/>
      <path d="M128 36 L132 10 L150 32 Z" fill="${C.orange}" ${S()}/>
      <path d="M150 30 L166 10 L170 34 Z" fill="${C.orange}" ${S()}/>
      <circle cx="146" cy="50" r="2.8" fill="${ink}"/>
      <path d="M88 70 Q78 86 90 102" fill="none" stroke="${C.cream}" stroke-width="8" opacity="0.6"/>`,
  },

  wolf: {
    w: 182,
    h: 136,
    art: `
      <path d="M34 110 Q6 96 12 62 Q16 46 32 52 Q44 58 46 78 Q48 96 34 110 Z" fill="#9fb2bd" ${S()}/>
      <ellipse cx="96" cy="92" rx="46" ry="26" fill="#9fb2bd" ${S()}/>
      <path d="M60 112 L58 130 M74 114 L74 130 M118 114 L120 130 M132 110 L136 130" fill="none" ${S(7)} stroke="${C.greyDark}"/>
      <circle cx="142" cy="58" r="24" fill="#9fb2bd" ${S()}/>
      <path d="M150 46 L182 62 L152 76 Z" fill="#9fb2bd" ${S()}/>
      <path d="M158 64 L178 63 Q170 70 158 70 Z" fill="${C.cream}"/>
      <circle cx="176" cy="61" r="4" fill="${ink}"/>
      <path d="M128 34 L130 8 L148 30 Z" fill="#9fb2bd" ${S()}/>
      <path d="M146 28 L162 6 L168 32 Z" fill="#9fb2bd" ${S()}/>
      <circle cx="146" cy="50" r="2.8" fill="${ink}"/>
      <path d="M88 74 Q76 90 90 106" fill="none" stroke="${C.cream}" stroke-width="7" opacity="0.5"/>`,
  },

  deer: {
    w: 180,
    h: 168,
    art: `
      <g ${S(14)} fill="none"><path d="M54 122 L50 158"/><path d="M76 126 L76 158"/><path d="M118 126 L120 158"/><path d="M136 120 L142 158"/></g>
      <g ${S(7)} fill="none" stroke="${C.brown}"><path d="M54 122 L50 156"/><path d="M76 126 L76 156"/><path d="M118 126 L120 156"/><path d="M136 120 L142 156"/></g>
      <ellipse cx="92" cy="106" rx="48" ry="28" fill="${C.brown}" ${S()}/>
      <path d="M58 92 Q48 62 62 40 L88 46 Q82 68 92 88 Z" fill="${C.brown}" ${S()}/>
      <ellipse cx="70" cy="38" rx="22" ry="15" transform="rotate(-14 70 38)" fill="${C.brown}" ${S()}/>
      <ellipse cx="50" cy="42" rx="10" ry="7" transform="rotate(-18 50 42)" fill="${C.brownDark}" ${S(2.6)}/>
      <circle cx="66" cy="34" r="2.6" fill="${ink}"/>
      <path d="M58 34 Q54 32 52 34" fill="none" ${S(2)} stroke="${ink}"/>
      <path d="M76 26 Q82 12 92 14 M82 22 Q90 20 94 24 M70 24 Q64 12 58 12 M66 20 Q60 16 54 18" fill="none" ${S(4)} stroke="${C.brownDark}"/>
      <circle cx="80" cy="100" r="4" fill="${C.cream}" opacity="0.8"/>
      <circle cx="98" cy="94" r="3.4" fill="${C.cream}" opacity="0.8"/>
      <circle cx="112" cy="106" r="3.8" fill="${C.cream}" opacity="0.8"/>
      <circle cx="70" cy="112" r="3" fill="${C.cream}" opacity="0.8"/>
      <path d="M142 96 Q156 92 158 104" fill="none" ${S(5)} stroke="${C.brownDark}"/>`,
  },

  snake: {
    w: 175,
    h: 145,
    art: `
      <path d="M28 118 Q34 86 66 92 Q100 98 104 66 Q108 36 140 44" fill="none" ${S(28)} stroke="${ink}"/>
      <path d="M28 118 Q34 86 66 92 Q100 98 104 66 Q108 36 140 44" fill="none" ${S(20)} stroke="${C.green}"/>
      <circle cx="148" cy="44" r="14" fill="${C.green}" ${S()}/>
      <circle cx="150" cy="40" r="2.6" fill="${ink}"/>
      <path d="M160 46 L174 50 M168 46 L172 42 M168 50 L172 54" fill="none" ${S(2.6)} stroke="${C.red}"/>
      <circle cx="88" cy="88" r="3.4" fill="${C.greenDark}"/>
      <circle cx="110" cy="74" r="3" fill="${C.greenDark}"/>
      <circle cx="52" cy="108" r="3.4" fill="${C.greenDark}"/>`,
  },

  lizard: {
    w: 188,
    h: 118,
    art: `
      <path d="M36 74 Q14 82 6 102" fill="none" ${S(18)} stroke="${ink}"/>
      <path d="M36 74 Q14 82 6 102" fill="none" ${S(11)} stroke="${C.green}"/>
      <ellipse cx="94" cy="66" rx="50" ry="20" fill="${C.green}" ${S()}/>
      <circle cx="148" cy="62" r="14" fill="${C.green}" ${S()}/>
      <circle cx="152" cy="58" r="2.6" fill="${ink}"/>
      <path d="M58 84 L48 104 M78 86 L76 106 M112 84 L116 104 M130 80 L138 100" fill="none" ${S(7)} stroke="${C.greenDark}"/>
      <circle cx="82" cy="62" r="4" fill="${C.greenDark}"/>
      <circle cx="102" cy="70" r="3.4" fill="${C.greenDark}"/>
      <circle cx="116" cy="60" r="3" fill="${C.greenDark}"/>
      <path d="M156 66 Q160 68 160 70" fill="none" ${S(2.4)}/>`,
  },

  tortoise: {
    w: 196,
    h: 138,
    art: `
      <path d="M44 98 L40 124 M74 98 L72 124 M120 98 L122 124 M148 98 L152 124" fill="none" ${S(9)} stroke="${C.greenDark}"/>
      <path d="M30 98 Q28 34 92 28 Q156 34 154 98 Z" fill="${C.greenDark}" ${S()}/>
      <path d="M30 98 L154 98" fill="none" ${S()}/>
      <path d="M60 98 L70 42 M100 98 L100 32 M132 98 L124 46" fill="none" ${S(3)} stroke="${C.green}" opacity="0.7"/>
      <path d="M154 86 Q180 78 186 92 Q178 108 156 104" fill="${C.green}" ${S()}/>
      <circle cx="174" cy="88" r="2.6" fill="${ink}"/>
      <path d="M30 118 Q24 124 20 122" fill="none" ${S(5)} stroke="${C.greenDark}"/>`,
  },

  zebra: {
    w: 196,
    h: 158,
    art: `
      <g ${S(13)} fill="none"><path d="M58 118 L54 152"/><path d="M84 122 L84 152"/><path d="M124 122 L126 152"/><path d="M148 114 L154 152"/></g>
      <g ${S(7)} fill="none" stroke="${C.greyDark}"><path d="M58 118 L54 150"/><path d="M84 122 L84 150"/><path d="M124 122 L126 150"/><path d="M148 114 L154 150"/></g>
      <ellipse cx="102" cy="98" rx="52" ry="32" fill="${C.white}" ${S()}/>
      <path d="M60 80 Q44 52 58 28 L84 34 Q78 56 88 76 Z" fill="${C.white}" ${S()}/>
      <ellipse cx="58" cy="30" rx="24" ry="15" transform="rotate(-16 58 30)" fill="${C.white}" ${S()}/>
      <ellipse cx="36" cy="36" rx="11" ry="8" transform="rotate(-14 36 36)" fill="${C.grey}" ${S(2.6)}/>
      <circle cx="52" cy="28" r="2.6" fill="${ink}"/>
      <path d="M50 14 Q48 4 58 8 M62 10 Q66 0 74 8" fill="none" ${S(3.4)} stroke="${C.ink}"/>
      <path d="M52 16 Q56 8 62 12 Q58 20 52 16 Z" fill="${C.ink}"/>
      <path d="M66 34 L84 48 L76 54 Z" fill="${C.ink}" opacity="0.85"/>
      <path d="M64 70 Q60 96 64 122 M80 74 Q76 100 80 128 M98 76 Q94 102 98 130 M116 76 Q112 102 116 130 M134 74 Q132 98 136 126 M150 72 Q150 92 152 116" fill="none" ${S(7)} stroke="${C.ink}"/>
      <path d="M146 100 Q162 96 164 110" fill="none" ${S(5)} stroke="${C.ink}"/>`,
  },

  camel: {
    w: 198,
    h: 168,
    art: `
      <g ${S(12)} fill="none"><path d="M50 118 L48 156"/><path d="M74 122 L76 156"/><path d="M128 122 L128 156"/><path d="M152 116 L158 156"/></g>
      <path d="M26 116 Q30 76 62 84 Q78 58 100 82 Q112 58 128 84 Q160 76 168 116 Z" fill="${C.sand}" ${S()}/>
      <path d="M160 92 Q180 64 178 38" fill="none" ${S(16)} stroke="${C.sand}"/>
      <path d="M160 92 Q180 64 178 38" fill="none" ${S(10)} stroke="${C.sand}"/>
      <ellipse cx="180" cy="34" rx="18" ry="12" transform="rotate(10 180 34)" fill="${C.sand}" ${S()}/>
      <circle cx="188" cy="31" r="2.6" fill="${ink}"/>
      <path d="M18 106 Q6 100 4 88" fill="none" ${S(5)} stroke="${C.brown}"/>
      <ellipse cx="34" cy="118" rx="14" ry="4" fill="${C.brownDark}" opacity="0.4"/>
      <path d="M86 78 Q90 68 96 78" fill="none" ${S(2.6)} stroke="${C.brownDark}"/>
      <path d="M120 78 Q124 68 130 78" fill="none" ${S(2.6)} stroke="${C.brownDark}"/>`,
  },

  panda: {
    w: 162,
    h: 152,
    art: `
      <circle cx="52" cy="20" r="14" fill="${ink}" ${S()}/>
      <circle cx="108" cy="20" r="14" fill="${ink}" ${S()}/>
      <ellipse cx="80" cy="108" rx="52" ry="38" fill="${C.white}" ${S()}/>
      <ellipse cx="34" cy="100" rx="14" ry="20" fill="${ink}" ${S()}/>
      <ellipse cx="126" cy="100" rx="14" ry="20" fill="${ink}" ${S()}/>
      <ellipse cx="58" cy="142" rx="15" ry="10" fill="${ink}" ${S()}/>
      <ellipse cx="102" cy="142" rx="15" ry="10" fill="${ink}" ${S()}/>
      <circle cx="80" cy="54" r="32" fill="${C.white}" ${S()}/>
      <ellipse cx="66" cy="50" rx="9" ry="11" transform="rotate(-18 66 50)" fill="${ink}"/>
      <ellipse cx="94" cy="50" rx="9" ry="11" transform="rotate(18 94 50)" fill="${ink}"/>
      <circle cx="66" cy="50" r="3" fill="${C.white}"/>
      <circle cx="94" cy="50" r="3" fill="${C.white}"/>
      <ellipse cx="80" cy="66" rx="7" ry="5" fill="${ink}"/>
      <path d="M74 76 Q80 82 86 76" fill="none" ${S(2.4)}/>`,
  },

  koala: {
    w: 172,
    h: 158,
    art: `
      <circle cx="30" cy="42" r="24" fill="${C.greyDark}" ${S()}/>
      <circle cx="126" cy="42" r="24" fill="${C.greyDark}" ${S()}/>
      <circle cx="30" cy="42" r="14" fill="${C.cream}"/>
      <circle cx="126" cy="42" r="14" fill="${C.cream}"/>
      <ellipse cx="78" cy="114" rx="48" ry="42" fill="${C.greyDark}" ${S()}/>
      <circle cx="78" cy="62" r="34" fill="${C.greyDark}" ${S()}/>
      <circle cx="66" cy="54" r="2.8" fill="${ink}"/>
      <circle cx="90" cy="54" r="2.8" fill="${ink}"/>
      <ellipse cx="78" cy="70" rx="12" ry="9" fill="${ink}"/>
      <ellipse cx="78" cy="118" rx="24" ry="18" fill="${C.cream}" opacity="0.85"/>`,
  },

  squirrel: {
    w: 176,
    h: 168,
    art: `
      <path d="M44 132 Q2 112 8 68 Q12 32 46 24 Q68 20 72 40 Q50 48 46 72 Q42 100 64 118 Z" fill="${C.orange}" ${S()}/>
      <path d="M32 58 Q28 42 42 34" fill="none" stroke="${C.cream}" stroke-width="6" opacity="0.7"/>
      <ellipse cx="94" cy="114" rx="42" ry="34" fill="${C.orange}" ${S()}/>
      <circle cx="88" cy="66" r="26" fill="${C.orange}" ${S()}/>
      <circle cx="70" cy="42" r="9" fill="${C.orange}" ${S()}/>
      <circle cx="106" cy="42" r="9" fill="${C.orange}" ${S()}/>
      <circle cx="79" cy="62" r="2.6" fill="${ink}"/>
      <circle cx="97" cy="62" r="2.6" fill="${ink}"/>
      <ellipse cx="88" cy="74" rx="5" ry="4" fill="${ink}"/>
      <ellipse cx="94" cy="122" rx="22" ry="16" fill="${C.cream}" opacity="0.9"/>
      <ellipse cx="124" cy="128" rx="16" ry="12" fill="${C.brown}" ${S()}/>
      <path d="M110 122 Q124 112 138 122" fill="${C.brownDark}" ${S(2.6)}/>`,
  },
};

const SEA = {
  fish: {
    w: 176,
    h: 118,
    art: `
      <path d="M116 58 L166 30 L156 58 L166 86 Z" fill="${C.orange}" ${S()}/>
      <ellipse cx="72" cy="58" rx="52" ry="32" fill="${C.orange}" ${S()}/>
      <path d="M56 28 Q66 10 84 24" fill="${C.sand}" ${S()}/>
      <path d="M66 86 Q78 100 92 88" fill="${C.sand}" ${S()}/>
      <circle cx="46" cy="50" r="4" fill="${ink}"/>
      <circle cx="47" cy="49" r="1.4" fill="${C.white}"/>
      <path d="M26 58 Q20 62 18 66" fill="none" ${S(2.6)}/>
      <path d="M62 40 Q60 58 62 76" fill="none" ${S(2.4)}/>
      <path d="M84 44 Q90 58 84 72 M100 46 Q106 58 100 70" fill="none" stroke="${C.cream}" stroke-width="2.4" opacity="0.7"/>`,
  },

  whale: {
    w: 218,
    h: 134,
    art: `
      <path d="M20 80 Q28 34 92 32 Q150 32 172 62 L196 34 Q204 70 186 88 Q120 114 62 100 Q28 96 20 80 Z" fill="${C.blue}" ${S()}/>
      <path d="M36 88 Q92 110 168 94" fill="none" stroke="${C.bluePale}" stroke-width="10" opacity="0.8"/>
      <circle cx="52" cy="58" r="3.4" fill="${ink}"/>
      <path d="M30 76 Q22 80 20 86" fill="none" ${S(2.6)}/>
      <path d="M60 54 Q66 62 78 60" fill="none" stroke="${C.white}" stroke-width="3" opacity="0.7"/>
      <path d="M96 34 Q98 16 90 8" fill="none" stroke="${C.blueSoft}" stroke-width="5" opacity="0.9"/>
      <path d="M104 32 Q108 14 116 12" fill="none" stroke="${C.blueSoft}" stroke-width="4" opacity="0.7"/>`,
  },

  dolphin: {
    w: 206,
    h: 126,
    art: `
      <path d="M16 86 Q26 44 96 40 Q154 38 184 66 Q170 96 116 102 Q56 104 16 86 Z" fill="${C.blue}" ${S()}/>
      <path d="M96 42 Q104 14 124 34 Z" fill="${C.blueSoft}" ${S()}/>
      <path d="M184 66 L204 40 Q202 76 188 88 Z" fill="${C.blueSoft}" ${S()}/>
      <path d="M52 98 Q58 110 76 104" fill="${C.blueSoft}" ${S()}/>
      <path d="M34 92 Q96 108 168 90" fill="none" stroke="${C.bluePale}" stroke-width="9" opacity="0.7"/>
      <circle cx="50" cy="62" r="3.2" fill="${ink}"/>
      <path d="M18 80 Q26 86 38 82" fill="none" ${S(2.6)}/>
      <path d="M74 52 Q84 64 76 78" fill="none" stroke="${C.white}" stroke-width="3" opacity="0.5"/>`,
  },

  shark: {
    w: 206,
    h: 118,
    art: `
      <path d="M18 64 Q60 30 128 36 Q166 40 184 62 Q166 86 128 92 Q60 98 18 64 Z" fill="${C.greyDark}" ${S()}/>
      <path d="M96 38 L106 10 L124 36 Z" fill="${C.greyDark}" ${S()}/>
      <path d="M184 62 L204 40 Q202 70 192 78 Z" fill="${C.greyDark}" ${S()}/>
      <path d="M70 90 L82 106 L94 92 Z" fill="${C.greyDark}" ${S()}/>
      <path d="M18 64 L40 58 L36 68 L54 64 L48 74 L66 68" fill="${C.white}" ${S(2.2)}/>
      <circle cx="44" cy="52" r="3" fill="${ink}"/>
      <path d="M86 50 L86 70 M96 50 L96 70 M106 50 L106 70" fill="none" ${S(2.2)} opacity="0.5"/>`,
  },

  octopus: {
    w: 172,
    h: 158,
    art: `
      <path d="M26 66 Q26 18 85 18 Q144 18 144 66 Q144 82 132 88 L38 88 Q26 82 26 66 Z" fill="${C.purple}" ${S()}/>
      <circle cx="62" cy="56" r="12" fill="${C.white}" ${S(2.6)}/>
      <circle cx="108" cy="56" r="12" fill="${C.white}" ${S(2.6)}/>
      <circle cx="64" cy="58" r="5" fill="${ink}"/>
      <circle cx="106" cy="58" r="5" fill="${ink}"/>
      <path d="M78 74 Q85 82 92 74" fill="none" ${S(2.6)}/>
      <g ${S(16)} fill="none" stroke-linecap="round"><path d="M42 88 Q30 110 40 130 Q46 144 34 152"/><path d="M60 90 Q52 114 62 132 Q68 144 58 154"/><path d="M86 90 Q84 116 90 134 Q94 148 84 156"/><path d="M106 90 Q112 112 104 132 Q100 146 110 156"/><path d="M126 88 Q138 108 130 128 Q126 142 138 150"/></g>
      <g fill="none" stroke="${C.purple}" stroke-width="10" stroke-linecap="round"><path d="M42 88 Q30 110 40 130 Q46 144 34 152"/><path d="M60 90 Q52 114 62 132 Q68 144 58 154"/><path d="M86 90 Q84 116 90 134 Q94 148 84 156"/><path d="M106 90 Q112 112 104 132 Q100 146 110 156"/><path d="M126 88 Q138 108 130 128 Q126 142 138 150"/></g>`,
  },

  crab: {
    w: 182,
    h: 132,
    art: `
      <g fill="none" ${S(10)}><path d="M58 92 Q40 108 24 104"/><path d="M64 102 Q52 122 36 124"/><path d="M74 106 Q68 124 58 132"/><path d="M120 92 Q138 108 154 104"/><path d="M114 102 Q126 122 142 124"/><path d="M104 106 Q110 124 120 132"/></g>
      <ellipse cx="92" cy="72" rx="46" ry="30" fill="${C.red}" ${S()}/>
      <path d="M74 46 L68 28 M110 46 L116 28" fill="none" ${S(4)}/>
      <circle cx="68" cy="26" r="8" fill="${C.white}" ${S(2.6)}/>
      <circle cx="116" cy="26" r="8" fill="${C.white}" ${S(2.6)}/>
      <circle cx="68" cy="26" r="3" fill="${ink}"/>
      <circle cx="116" cy="26" r="3" fill="${ink}"/>
      <path d="M28 58 Q8 46 10 24 Q32 28 40 50 Q34 58 28 58 Z" fill="${C.red}" ${S()}/>
      <path d="M156 58 Q176 46 174 24 Q152 28 144 50 Q150 58 156 58 Z" fill="${C.red}" ${S()}/>
      <path d="M76 78 Q92 88 108 78" fill="none" ${S(2.6)}/>`,
  },

  starfish: {
    w: 162,
    h: 158,
    art: `
      <path d="M81 12 L101 56 L149 58 L113 88 L127 137 L81 108 L35 137 L49 88 L13 58 L61 56 Z" fill="${C.orange}" ${S(6)}/>
      <circle cx="81" cy="62" r="4" fill="${C.cream}" opacity="0.85"/>
      <circle cx="66" cy="96" r="3.4" fill="${C.cream}" opacity="0.85"/>
      <circle cx="96" cy="96" r="3.4" fill="${C.cream}" opacity="0.85"/>
      <circle cx="81" cy="120" r="3" fill="${C.cream}" opacity="0.85"/>`,
  },

  seahorse: {
    w: 132,
    h: 188,
    art: `
      <path d="M70 40 Q104 46 100 78 Q96 106 76 118 Q58 128 66 146 Q72 160 54 164" fill="none" ${S(26)} stroke="${ink}"/>
      <path d="M70 40 Q104 46 100 78 Q96 106 76 118 Q58 128 66 146 Q72 160 54 164" fill="none" ${S(18)} stroke="${C.orange}"/>
      <circle cx="70" cy="32" r="18" fill="${C.orange}" ${S()}/>
      <path d="M54 28 L28 32 L54 40 Z" fill="${C.orange}" ${S()}/>
      <path d="M58 16 L60 4 L66 13 L73 2 L77 13 L84 6 L86 18" fill="${C.orange}" ${S(2.6)}/>
      <circle cx="70" cy="28" r="2.8" fill="${ink}"/>
      <path d="M98 66 Q114 74 100 86" fill="${C.blueSoft}" ${S()}/>
      <path d="M84 84 Q90 90 86 96 M78 100 Q84 106 80 112" fill="none" stroke="${C.cream}" stroke-width="3" opacity="0.8"/>`,
  },

  shell: {
    w: 162,
    h: 128,
    art: `
      <path d="M81 114 L14 60 Q26 22 81 20 Q136 22 148 60 Z" fill="${C.redSoft}" ${S()}/>
      <path d="M81 114 L34 44 M81 114 L56 28 M81 114 L81 22 M81 114 L106 28 M81 114 L128 44" fill="none" ${S(2.6)} opacity="0.5"/>
      <circle cx="81" cy="118" r="6" fill="${C.sand}" ${S(2.6)}/>`,
  },

  coral: {
    w: 162,
    h: 158,
    art: `
      <g fill="none" ${S(17)} stroke-linecap="round"><path d="M30 152 Q34 112 58 98 Q54 70 74 56"/><path d="M58 98 Q82 104 92 84"/><path d="M92 84 Q100 60 124 54"/><path d="M92 84 Q116 96 122 122"/><path d="M74 56 Q80 38 100 34"/><path d="M74 56 Q62 40 46 38"/></g>
      <g fill="none" stroke="${C.redSoft}" stroke-width="11" stroke-linecap="round"><path d="M30 152 Q34 112 58 98 Q54 70 74 56"/><path d="M58 98 Q82 104 92 84"/><path d="M92 84 Q100 60 124 54"/><path d="M92 84 Q116 96 122 122"/><path d="M74 56 Q80 38 100 34"/><path d="M74 56 Q62 40 46 38"/></g>
      <circle cx="74" cy="56" r="4" fill="${C.cream}" opacity="0.8"/>
      <circle cx="100" cy="34" r="3.4" fill="${C.cream}" opacity="0.8"/>
      <circle cx="46" cy="38" r="3.4" fill="${C.cream}" opacity="0.8"/>`,
  },

  wave: {
    w: 188,
    h: 108,
    art: `
      <path d="M6 88 Q18 38 66 30 Q112 22 132 52 Q144 80 118 88 Q96 94 92 70 Q90 56 110 52" fill="none" ${S(26)} stroke="${ink}"/>
      <path d="M6 88 Q18 38 66 30 Q112 22 132 52 Q144 80 118 88 Q96 94 92 70 Q90 56 110 52" fill="none" ${S(17)} stroke="${C.blue}"/>
      <path d="M6 88 Q46 78 92 86 Q136 92 172 82" fill="none" stroke="${C.blueSoft}" stroke-width="7" opacity="0.85"/>
      <circle cx="120" cy="48" r="6" fill="${C.white}"/>
      <circle cx="132" cy="42" r="4.4" fill="${C.white}"/>
      <circle cx="110" cy="44" r="4" fill="${C.white}"/>
      <circle cx="146" cy="52" r="3" fill="${C.white}"/>`,
  },

  jellyfish: {
    w: 152,
    h: 168,
    art: `
      <path d="M16 70 Q16 14 76 14 Q136 14 136 70 Q136 80 124 82 L28 82 Q16 80 16 70 Z" fill="${C.lilac}" ${S()}/>
      <path d="M30 82 Q42 94 54 82 Q66 94 78 82 Q90 94 102 82 Q114 94 126 82" fill="${C.lilac}" opacity="0.8"/>
      <g fill="none" stroke="${C.lilac}" stroke-width="6" stroke-linecap="round"><path d="M40 86 Q32 112 42 132 Q50 148 40 160"/><path d="M62 86 Q58 114 68 134 Q74 150 66 162"/><path d="M88 86 Q92 114 82 134 Q76 150 86 162"/><path d="M110 86 Q118 112 108 132 Q102 148 112 160"/></g>
      <circle cx="58" cy="54" r="3.4" fill="${ink}"/>
      <circle cx="94" cy="54" r="3.4" fill="${ink}"/>
      <path d="M70 66 Q76 72 82 66" fill="none" ${S(2.6)}/>`,
  },
};

const BIRDS = {
  owl: {
    w: 156,
    h: 158,
    art: `
      <path d="M44 26 L38 6 L62 20 Z" fill="${C.brown}" ${S()}/>
      <path d="M112 26 L118 6 L94 20 Z" fill="${C.brown}" ${S()}/>
      <ellipse cx="78" cy="94" rx="46" ry="52" fill="${C.brown}" ${S()}/>
      <ellipse cx="78" cy="108" rx="28" ry="34" fill="${C.cream}" opacity="0.9"/>
      <circle cx="58" cy="66" r="20" fill="${C.cream}" ${S(2.8)}/>
      <circle cx="98" cy="66" r="20" fill="${C.cream}" ${S(2.8)}/>
      <circle cx="58" cy="66" r="6" fill="${ink}"/>
      <circle cx="98" cy="66" r="6" fill="${ink}"/>
      <path d="M78 76 L68 90 L88 90 Z" fill="${C.sand}" ${S(2.6)}/>
      <ellipse cx="38" cy="98" rx="10" ry="20" fill="${C.brownDark}" opacity="0.7"/>
      <ellipse cx="118" cy="98" rx="10" ry="20" fill="${C.brownDark}" opacity="0.7"/>
      <path d="M66 144 L60 152 M74 146 L74 154 M82 146 L82 154 M90 144 L96 152" fill="none" ${S(3.4)} stroke="${C.sand}"/>`,
  },

  eagle: {
    w: 196,
    h: 158,
    art: `
      <ellipse cx="104" cy="96" rx="46" ry="32" fill="${C.brown}" ${S()}/>
      <circle cx="136" cy="52" r="21" fill="${C.cream}" ${S()}/>
      <path d="M152 46 L180 54 L154 62 Z" fill="${C.sand}" ${S()}/>
      <path d="M180 54 Q182 64 170 64" fill="none" ${S(2.6)} stroke="${C.brownDark}"/>
      <circle cx="146" cy="46" r="2.8" fill="${ink}"/>
      <path d="M64 82 Q78 62 112 70 Q96 94 70 100 Z" fill="${C.brownDark}" ${S()}/>
      <path d="M62 118 L56 144 M76 122 L74 144" fill="none" ${S(6)} stroke="${C.sand}"/>
      <path d="M58 96 Q30 110 34 130 Q54 120 62 104 Z" fill="${C.brownDark}" ${S()}/>`,
  },

  parrot: {
    w: 162,
    h: 178,
    art: `
      <ellipse cx="82" cy="92" rx="30" ry="42" fill="${C.green}" ${S()}/>
      <circle cx="88" cy="44" r="24" fill="${C.red}" ${S()}/>
      <path d="M104 34 Q128 38 122 58 Q114 68 104 56 Q112 52 106 44 Z" fill="${C.yellow}" ${S()}/>
      <circle cx="82" cy="40" r="3" fill="${ink}"/>
      <ellipse cx="98" cy="96" rx="15" ry="26" fill="${C.blue}" ${S()}/>
      <path d="M76 126 L70 170 M84 128 L84 172 M92 128 L98 170" fill="none" ${S(10)} stroke-linecap="round"/>
      <path d="M76 128 L70 168" fill="none" stroke="${C.red}" stroke-width="6" stroke-linecap="round"/>
      <path d="M84 130 L84 170" fill="none" stroke="${C.yellow}" stroke-width="6" stroke-linecap="round"/>
      <path d="M92 130 L97 168" fill="none" stroke="${C.blue}" stroke-width="6" stroke-linecap="round"/>
      <path d="M74 132 L70 144 M92 132 L96 144" fill="none" ${S(3.4)} stroke="${C.sand}"/>`,
  },

  penguin: {
    w: 148,
    h: 178,
    art: `
      <ellipse cx="74" cy="102" rx="46" ry="66" fill="#3e4a54" ${S()}/>
      <ellipse cx="74" cy="112" rx="30" ry="50" fill="${C.white}"/>
      <circle cx="60" cy="58" r="11" fill="${C.white}"/>
      <circle cx="88" cy="58" r="11" fill="${C.white}"/>
      <circle cx="60" cy="58" r="3" fill="${ink}"/>
      <circle cx="88" cy="58" r="3" fill="${ink}"/>
      <path d="M66 70 L74 84 L82 70 Z" fill="${C.orange}" ${S(2.6)}/>
      <ellipse cx="28" cy="102" rx="10" ry="28" fill="#3e4a54" ${S()}/>
      <ellipse cx="120" cy="102" rx="10" ry="28" fill="#3e4a54" ${S()}/>
      <ellipse cx="54" cy="166" rx="14" ry="7" fill="${C.orange}" ${S(2.6)}/>
      <ellipse cx="94" cy="166" rx="14" ry="7" fill="${C.orange}" ${S(2.6)}/>`,
  },

  swan: {
    w: 196,
    h: 156,
    art: `
      <ellipse cx="84" cy="112" rx="54" ry="26" fill="${C.white}" ${S()}/>
      <path d="M118 104 Q150 84 140 54 Q134 34 152 28" fill="none" ${S(22)} stroke="${ink}"/>
      <path d="M118 104 Q150 84 140 54 Q134 34 152 28" fill="none" ${S(15)} stroke="${C.white}"/>
      <ellipse cx="158" cy="26" rx="15" ry="12" fill="${C.white}" ${S()}/>
      <path d="M170 22 L188 30 L170 36 Z" fill="${C.orange}" ${S(2.6)}/>
      <circle cx="152" cy="22" r="2.4" fill="${ink}"/>
      <path d="M46 96 Q66 80 96 92 Q80 108 56 110 Z" fill="${C.cream}" ${S()}/>`,
  },

  crow: {
    w: 178,
    h: 138,
    art: `
      <path d="M40 82 Q16 92 12 112 Q36 106 48 94 Z" fill="#3e4a54" ${S()}/>
      <ellipse cx="84" cy="86" rx="46" ry="28" fill="#3e4a54" ${S()}/>
      <circle cx="132" cy="52" r="21" fill="#3e4a54" ${S()}/>
      <path d="M148 46 L176 54 L148 62 Z" fill="${C.greyDark}" ${S()}/>
      <circle cx="140" cy="46" r="2.6" fill="${C.white}"/>
      <path d="M66 74 Q80 64 96 72 Q84 86 68 86 Z" fill="${C.greyDark}" opacity="0.5"/>
      <path d="M78 112 L74 130 M92 112 L94 130" fill="none" ${S(4)} stroke="${C.sand}"/>`,
  },

  sparrow: {
    w: 142,
    h: 118,
    art: `
      <path d="M28 74 Q10 82 8 94 Q24 90 34 82 Z" fill="${C.brownDark}" ${S()}/>
      <ellipse cx="66" cy="70" rx="38" ry="26" fill="${C.brown}" ${S()}/>
      <circle cx="98" cy="46" r="18" fill="${C.brown}" ${S()}/>
      <path d="M112 42 L132 48 L112 54 Z" fill="${C.sand}" ${S(2.6)}/>
      <circle cx="104" cy="42" r="2.4" fill="${ink}"/>
      <ellipse cx="60" cy="68" rx="20" ry="12" fill="${C.brownDark}" opacity="0.7"/>
      <circle cx="98" cy="54" r="11" fill="${C.cream}" opacity="0.8"/>
      <path d="M64 92 L62 106 M78 92 L80 106" fill="none" ${S(3.4)}/>`,
  },

  peacock: {
    w: 202,
    h: 186,
    art: `
      ${Array.from({ length: 7 }, (_, i) => {
        const a = -170 + i * 30;
        const rad = (a * Math.PI) / 180;
        const x = (100 + Math.cos(rad) * 72).toFixed(1);
        const y = (150 + Math.sin(rad) * 72).toFixed(1);
        return `<ellipse cx="${x}" cy="${y}" rx="20" ry="30" transform="rotate(${a + 90} ${x} ${y})" fill="${C.teal}" ${S(2.6)}/><circle cx="${x}" cy="${y}" r="7" fill="${C.blue}"/><circle cx="${x}" cy="${y}" r="3" fill="${C.yellow}"/>`;
      }).join('')}
      <ellipse cx="100" cy="146" rx="24" ry="30" fill="${C.blue}" ${S()}/>
      <path d="M100 118 L100 100" fill="none" ${S(12)} stroke="${C.blue}"/>
      <circle cx="100" cy="92" r="14" fill="${C.blue}" ${S()}/>
      <path d="M112 90 L126 94 L112 98 Z" fill="${C.sand}" ${S(2.4)}/>
      <circle cx="106" cy="88" r="2.2" fill="${ink}"/>
      <path d="M96 78 L94 66 M100 76 L100 62 M104 78 L106 66" fill="none" ${S(2.4)} stroke="${C.blue}"/>
      <circle cx="94" cy="64" r="2.4" fill="${C.teal}"/><circle cx="100" cy="60" r="2.4" fill="${C.teal}"/><circle cx="106" cy="64" r="2.4" fill="${C.teal}"/>
      <path d="M88 174 L86 184 M112 174 L114 184" fill="none" ${S(3.4)} stroke="${C.sand}"/>`,
  },

  flamingo: {
    w: 164,
    h: 188,
    art: `
      <path d="M64 124 L60 186 M84 126 L88 186" fill="none" ${S(5)} stroke="${C.redSoft}"/>
      <ellipse cx="72" cy="110" rx="42" ry="24" fill="${C.redSoft}" ${S()}/>
      <path d="M104 104 Q124 80 112 52 Q106 34 124 32" fill="none" ${S(18)} stroke="${ink}"/>
      <path d="M104 104 Q124 80 112 52 Q106 34 124 32" fill="none" ${S(12)} stroke="${C.redSoft}"/>
      <ellipse cx="130" cy="30" rx="13" ry="11" fill="${C.redSoft}" ${S()}/>
      <path d="M140 26 Q154 28 150 36 Q142 38 138 32 Z" fill="${ink}" ${S(2.4)}/>
      <circle cx="126" cy="26" r="2.2" fill="${ink}"/>
      <path d="M44 100 Q60 88 84 96 Q70 108 52 108 Z" fill="${C.redSoft}" ${S()}/>
      <path d="M120 60 Q132 66 122 76" fill="none" stroke="${C.red}" stroke-width="4" opacity="0.6"/>`,
  },

  pigeon: {
    w: 168,
    h: 138,
    art: `
      <path d="M30 80 Q10 88 8 102 Q26 96 38 88 Z" fill="${C.greyDark}" ${S()}/>
      <ellipse cx="84" cy="86" rx="46" ry="26" fill="#9aa7b2" ${S()}/>
      <circle cx="130" cy="52" r="19" fill="#9aa7b2" ${S()}/>
      <path d="M120 66 Q130 78 142 70" fill="none" stroke="${C.teal}" stroke-width="6" opacity="0.6"/>
      <path d="M146 48 L164 54 L146 60 Z" fill="${C.cream}" ${S(2.4)}/>
      <circle cx="136" cy="48" r="2.4" fill="${ink}"/>
      <ellipse cx="74" cy="84" rx="22" ry="12" fill="${C.greyDark}" opacity="0.6"/>
      <path d="M80 112 L78 128 M94 112 L96 128" fill="none" ${S(3.4)} stroke="${C.redSoft}"/>`,
  },

  seagull: {
    w: 186,
    h: 132,
    art: `
      <ellipse cx="84" cy="90" rx="48" ry="26" fill="${C.white}" ${S()}/>
      <ellipse cx="94" cy="78" rx="32" ry="16" fill="${C.grey}" ${S(2.8)}/>
      <circle cx="138" cy="58" r="20" fill="${C.white}" ${S()}/>
      <path d="M154 52 L176 60 L154 68 Z" fill="${C.yellow}" ${S(2.6)}/>
      <circle cx="144" cy="54" r="2.4" fill="${ink}"/>
      <path d="M32 96 Q10 100 8 114 Q28 110 42 102 Z" fill="${C.grey}" ${S()}/>
      <path d="M72 114 L70 130 M92 114 L94 130" fill="none" ${S(3.4)} stroke="${C.orange}"/>`,
  },

  woodpecker: {
    w: 132,
    h: 178,
    art: `
      <ellipse cx="66" cy="104" rx="30" ry="46" fill="#3e4a54" ${S()}/>
      <ellipse cx="78" cy="116" rx="16" ry="30" fill="${C.cream}"/>
      <circle cx="72" cy="54" r="22" fill="#3e4a54" ${S()}/>
      <path d="M50 50 Q52 26 74 26 Q94 28 96 54 Q86 40 70 40 Q58 42 50 50 Z" fill="${C.red}" ${S(2.6)}/>
      <path d="M90 52 L124 58 L90 64 Z" fill="${C.greyDark}" ${S()}/>
      <circle cx="80" cy="50" r="2.6" fill="${C.white}"/>
      <ellipse cx="44" cy="104" rx="8" ry="22" fill="${C.greyDark}" opacity="0.6"/>
      <path d="M56 148 L50 172 L68 166 Z" fill="#3e4a54" ${S()}/>
      <path d="M60 168 L56 176 M76 166 L80 174" fill="none" ${S(3)} stroke="${C.sand}"/>`,
  },
};

const FARM_MORE = {
  barn: {
    w: 236,
    h: 196,
    art: `
      <path d="M20 84 L118 14 L216 84 Z" fill="#b8483f" ${S()}/>
      <rect x="36" y="82" width="164" height="102" fill="${C.red}" ${S()}/>
      <path d="M20 84 L118 14 L216 84" fill="none" stroke="${C.cream}" stroke-width="5" opacity="0.8"/>
      <rect x="92" y="118" width="52" height="66" fill="#b8483f" ${S()}/>
      <path d="M92 118 L144 184 M144 118 L92 184" fill="none" stroke="${C.cream}" stroke-width="5" stroke-linecap="round"/>
      <rect x="102" y="90" width="32" height="20" rx="3" fill="${C.cream}" ${S(2.6)}/>`,
  },

  tractor: {
    w: 218,
    h: 158,
    art: `
      <rect x="118" y="40" width="8" height="28" fill="${C.greyDark}" ${S(2.6)}/>
      <rect x="104" y="66" width="88" height="30" rx="10" fill="${C.green}" ${S()}/>
      <path d="M108 66 Q150 46 190 66" fill="${C.green}" ${S()}/>
      <rect x="42" y="52" width="58" height="48" rx="10" fill="${C.red}" ${S()}/>
      <rect x="52" y="60" width="38" height="26" rx="5" fill="${C.bluePale}" ${S(3)}/>
      <circle cx="154" cy="56" r="10" fill="${C.sand}" ${S(2.6)}/>
      <path d="M96 96 L96 118 M160 96 L160 112" fill="none" ${S(4)}/>
      <circle cx="66" cy="114" r="36" fill="#3e4a54" ${S()}/>
      <circle cx="66" cy="114" r="18" fill="${C.grey}" ${S(3)}/>
      <circle cx="66" cy="114" r="5" fill="${ink}"/>
      <circle cx="166" cy="126" r="22" fill="#3e4a54" ${S()}/>
      <circle cx="166" cy="126" r="10" fill="${C.grey}" ${S(3)}/>`,
  },

  hay: {
    w: 176,
    h: 132,
    art: `
      <rect x="18" y="32" width="140" height="82" rx="28" fill="${C.sand}" ${S()}/>
      <path d="M34 52 Q60 44 88 52 Q116 60 142 52 M34 76 Q60 68 88 76 Q116 84 142 76 M40 100 Q66 92 94 100" fill="none" stroke="${C.brownDark}" stroke-width="3" opacity="0.7"/>
      <path d="M64 36 L64 110 M116 36 L116 110" stroke="${C.brownDark}" stroke-width="3" opacity="0.8"/>`,
  },

  rooster: {
    w: 172,
    h: 172,
    art: `
      <path d="M64 82 Q30 58 22 24 Q52 38 66 62 Z" fill="${C.teal}" ${S()}/>
      <path d="M70 84 Q40 76 30 52 Q58 54 74 74 Z" fill="${C.green}" ${S()}/>
      <ellipse cx="94" cy="104" rx="40" ry="32" fill="${C.orange}" ${S()}/>
      <circle cx="118" cy="60" r="20" fill="${C.orange}" ${S()}/>
      <path d="M108 42 Q108 28 116 34 Q118 24 126 32 Q132 26 132 40" fill="${C.red}" ${S(2.6)}/>
      <ellipse cx="126" cy="78" rx="7" ry="9" fill="${C.red}" ${S(2.6)}/>
      <path d="M136 56 L152 60 L136 66 Z" fill="${C.sand}" ${S(2.4)}/>
      <circle cx="122" cy="52" r="2.4" fill="${ink}"/>
      <ellipse cx="84" cy="104" rx="20" ry="14" fill="${C.brownDark}" opacity="0.6"/>
      <path d="M84 134 L82 156 M104 134 L106 156" fill="none" ${S(4)} stroke="${C.sand}"/>
      <path d="M82 156 L74 160 M82 156 L88 160 M106 156 L98 160 M106 156 L112 160" fill="none" ${S(3)} stroke="${C.sand}"/>`,
  },

  chick: {
    w: 126,
    h: 106,
    art: `
      <ellipse cx="62" cy="64" rx="42" ry="34" fill="${C.yellow}" ${S()}/>
      <ellipse cx="30" cy="58" rx="12" ry="17" transform="rotate(-20 30 58)" fill="${C.yellow}" ${S()}/>
      <path d="M102 58 L122 64 L102 70 Z" fill="${C.orange}" ${S(2.4)}/>
      <circle cx="88" cy="52" r="2.6" fill="${ink}"/>
      <path d="M74 30 Q78 20 86 24" fill="none" ${S(3)}/>
      <path d="M54 96 L52 104 M72 96 L74 104" fill="none" ${S(4)} stroke="${C.orange}"/>`,
  },

  goose: {
    w: 176,
    h: 168,
    art: `
      <ellipse cx="80" cy="120" rx="50" ry="30" fill="${C.white}" ${S()}/>
      <path d="M108 106 Q128 84 120 52 Q116 38 130 34" fill="none" ${S(18)} stroke="${ink}"/>
      <path d="M108 106 Q128 84 120 52 Q116 38 130 34" fill="none" ${S(12)} stroke="${C.white}"/>
      <ellipse cx="136" cy="32" rx="15" ry="12" fill="${C.white}" ${S()}/>
      <path d="M148 28 L166 34 L148 40 Z" fill="${C.orange}" ${S(2.6)}/>
      <circle cx="130" cy="28" r="2.4" fill="${ink}"/>
      <path d="M44 108 Q60 96 84 104 Q70 116 52 116 Z" fill="${C.grey}" opacity="0.6"/>
      <path d="M64 148 L62 162 M88 148 L90 162" fill="none" ${S(3.4)} stroke="${C.orange}"/>
      <path d="M62 162 L54 166 M62 162 L70 166 M90 162 L82 166 M90 162 L98 166" fill="none" ${S(2.6)} stroke="${C.orange}"/>`,
  },

  turkey: {
    w: 188,
    h: 168,
    art: `
      ${Array.from({ length: 5 }, (_, i) => {
        const a = -160 + i * 35;
        const rad = (a * Math.PI) / 180;
        const x = (92 + Math.cos(rad) * 64).toFixed(1);
        const y = (118 + Math.sin(rad) * 64).toFixed(1);
        return `<ellipse cx="${x}" cy="${y}" rx="18" ry="32" transform="rotate(${a + 90} ${x} ${y})" fill="${C.brown}" ${S(2.8)}/><ellipse cx="${x}" cy="${y}" rx="9" ry="20" transform="rotate(${a + 90} ${x} ${y})" fill="${C.sand}"/>`;
      }).join('')}
      <ellipse cx="90" cy="118" rx="34" ry="30" fill="${C.brownDark}" ${S()}/>
      <circle cx="102" cy="72" r="17" fill="${C.brown}" ${S()}/>
      <path d="M112 70 L126 74 L112 78 Z" fill="${C.sand}" ${S(2.2)}/>
      <path d="M104 88 Q112 92 108 100 Q102 102 100 94 Z" fill="${C.red}" ${S(2.4)}/>
      <circle cx="96" cy="68" r="2.2" fill="${ink}"/>
      <path d="M78 146 L76 160 M104 146 L106 160" fill="none" ${S(3.4)} stroke="${C.sand}"/>`,
  },

  donkey: {
    w: 188,
    h: 164,
    art: `
      <g ${S(13)} fill="none"><path d="M58 120 L56 156"/><path d="M84 124 L84 156"/><path d="M124 124 L126 156"/><path d="M146 116 L152 156"/></g>
      <g ${S(7)} fill="none" stroke="${C.greyDark}"><path d="M58 120 L56 154"/><path d="M84 124 L84 154"/><path d="M124 124 L126 154"/><path d="M146 116 L152 154"/></g>
      <ellipse cx="102" cy="98" rx="52" ry="30" fill="#a8b0b8" ${S()}/>
      <path d="M60 80 Q44 54 58 32 L84 38 Q78 58 88 76 Z" fill="#a8b0b8" ${S()}/>
      <ellipse cx="60" cy="32" rx="23" ry="14" transform="rotate(-12 60 32)" fill="#a8b0b8" ${S()}/>
      <ellipse cx="42" cy="14" rx="7" ry="17" transform="rotate(-10 42 14)" fill="#a8b0b8" ${S()}/>
      <ellipse cx="62" cy="8" rx="7" ry="15" transform="rotate(4 62 8)" fill="#a8b0b8" ${S()}/>
      <ellipse cx="38" cy="40" rx="10" ry="7" transform="rotate(-12 38 40)" fill="${C.cream}" ${S(2.6)}/>
      <circle cx="54" cy="30" r="2.6" fill="${ink}"/>
      <path d="M62 16 Q72 22 66 34" fill="none" stroke="${C.ink}" stroke-width="5"/>
      <path d="M144 100 Q158 96 162 110" fill="none" ${S(5)} stroke="${C.ink}"/>`,
  },

  rabbit: {
    w: 156,
    h: 162,
    art: `
      <ellipse cx="78" cy="122" rx="40" ry="32" fill="${C.cream}" ${S()}/>
      <circle cx="78" cy="70" r="28" fill="${C.cream}" ${S()}/>
      <ellipse cx="62" cy="28" rx="9" ry="24" transform="rotate(-10 62 28)" fill="${C.cream}" ${S()}/>
      <ellipse cx="94" cy="24" rx="9" ry="24" transform="rotate(8 94 24)" fill="${C.cream}" ${S()}/>
      <ellipse cx="62" cy="28" rx="4.5" ry="15" transform="rotate(-10 62 28)" fill="${C.redSoft}"/>
      <ellipse cx="94" cy="24" rx="4.5" ry="15" transform="rotate(8 94 24)" fill="${C.redSoft}"/>
      <circle cx="68" cy="66" r="2.8" fill="${ink}"/>
      <circle cx="88" cy="66" r="2.8" fill="${ink}"/>
      <ellipse cx="78" cy="80" rx="4.5" ry="3.2" fill="${C.redSoft}"/>
      <path d="M74 74 L78 78 L82 74" fill="none" ${S(2.2)}/>
      <circle cx="116" cy="130" r="12" fill="${C.cream}" ${S()}/>
      <ellipse cx="60" cy="152" rx="14" ry="8" fill="${C.cream}" ${S()}/>
      <ellipse cx="96" cy="152" rx="14" ry="8" fill="${C.cream}" ${S()}/>`,
  },

  fence: {
    w: 246,
    h: 122,
    art: `
      <g fill="${C.white}" ${S()}>
        <rect x="14" y="32" width="22" height="82" rx="3"/>
        <rect x="62" y="32" width="22" height="82" rx="3"/>
        <rect x="110" y="32" width="22" height="82" rx="3"/>
        <rect x="158" y="32" width="22" height="82" rx="3"/>
        <rect x="206" y="32" width="22" height="82" rx="3"/>
      </g>
      <path d="M14 32 L25 16 L36 32 M62 32 L73 16 L84 32 M110 32 L121 16 L132 32 M158 32 L169 16 L180 32 M206 32 L217 16 L228 32" fill="${C.white}" ${S()}/>
      <rect x="0" y="54" width="246" height="12" rx="4" fill="${C.white}" ${S()}/>
      <rect x="0" y="86" width="246" height="12" rx="4" fill="${C.white}" ${S()}/>`,
  },

  wheat: {
    w: 150,
    h: 178,
    art: `
      <path d="M75 176 L56 100 M75 176 L75 88 M75 176 L94 98 M75 176 L112 122 M75 176 L40 120" fill="none" ${S(6)} stroke="${C.sand}"/>
      <g fill="${C.sand}" ${S(2.6)}>
        <ellipse cx="52" cy="94" rx="6" ry="12" transform="rotate(-24 52 94)"/>
        <ellipse cx="60" cy="84" rx="6" ry="12" transform="rotate(-14 60 84)"/>
        <ellipse cx="54" cy="76" rx="6" ry="12" transform="rotate(-20 54 76)"/>
        <ellipse cx="76" cy="80" rx="6" ry="12" transform="rotate(0 76 80)"/>
        <ellipse cx="70" cy="70" rx="6" ry="12" transform="rotate(-6 70 70)"/>
        <ellipse cx="80" cy="62" rx="6" ry="12" transform="rotate(4 80 62)"/>
        <ellipse cx="96" cy="92" rx="6" ry="12" transform="rotate(16 96 92)"/>
        <ellipse cx="92" cy="82" rx="6" ry="12" transform="rotate(10 92 82)"/>
        <ellipse cx="114" cy="116" rx="6" ry="12" transform="rotate(22 114 116)"/>
        <ellipse cx="40" cy="114" rx="6" ry="12" transform="rotate(-22 40 114)"/>
      </g>
      <path d="M52 96 L38 84 M76 82 L64 68 M96 94 L108 82 M112 118 L124 106" fill="none" stroke="${C.brown}" stroke-width="3"/>`,
  },

  scarecrow: {
    w: 166,
    h: 196,
    art: `
      <path d="M82 60 L82 192" fill="none" ${S(8)} stroke="${C.brownDark}"/>
      <path d="M24 96 L140 96" fill="none" ${S(7)} stroke="${C.brownDark}"/>
      <path d="M18 96 L10 88 M18 96 L10 104 M146 96 L154 88 M146 96 L154 104" fill="none" ${S(4)} stroke="${C.sand}"/>
      <circle cx="82" cy="78" r="22" fill="${C.sand}" ${S()}/>
      <circle cx="74" cy="74" r="2.6" fill="${ink}"/>
      <circle cx="90" cy="74" r="2.6" fill="${ink}"/>
      <path d="M74 86 L90 86" fill="none" stroke="${ink}" stroke-width="2" stroke-dasharray="3 3"/>
      <path d="M52 60 L112 60 L104 42 L60 42 Z" fill="${C.orange}" ${S()}/>
      <rect x="44" y="58" width="76" height="8" rx="4" fill="${C.orange}" ${S(2.6)}/>
      <path d="M58 100 L58 150 L106 150 L106 100 Q82 92 58 100 Z" fill="${C.blueSoft}" ${S()}/>
      <rect x="64" y="112" width="14" height="14" fill="${C.redSoft}" ${S(2.2)}/>
      <rect x="88" y="130" width="12" height="12" fill="${C.yellow}" ${S(2.2)}/>
      <path d="M58 150 L82 158 L106 150" fill="none" ${S(2.6)} stroke="${C.sand}"/>`,
  },
};

export const BATCH3 = { ...WILD, ...SEA, ...BIRDS, ...FARM_MORE };
