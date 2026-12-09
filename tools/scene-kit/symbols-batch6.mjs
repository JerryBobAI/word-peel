// 批次 6 符号：邮局 / 医院 / 机场 / 餐厅
import { C } from './palette.mjs';

const ink = C.ink;
const S = (w = 3.4) => `stroke="${ink}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const skin = '#f2c9a0';

const POST = {
  envelope: {
    w: 192,
    h: 132,
    art: `
      <rect x="14" y="30" width="162" height="74" rx="8" fill="${C.white}" ${S()}/>
      <path d="M14 36 L95 84 L176 36" fill="none" ${S(5)}/>
      <path d="M15 98 L62 68 M175 98 L128 68" fill="none" stroke="${ink}" stroke-width="3" opacity="0.4"/>
      <rect x="120" y="40" width="42" height="30" rx="4" fill="${C.blueSoft}" ${S(2.6)}/>
      <circle cx="141" cy="55" r="7" fill="${C.yellow}"/>`,
  },

  stamp: {
    w: 152,
    h: 152,
    art: `
      <rect x="24" y="24" width="104" height="104" fill="${C.cream}" stroke="${ink}" stroke-width="4" stroke-dasharray="7 5"/>
      <rect x="36" y="36" width="80" height="80" fill="${C.blueSoft}" ${S(2.8)}/>
      <circle cx="76" cy="66" r="14" fill="${C.yellow}"/>
      <path d="M36 100 Q56 78 76 92 Q96 106 116 88 L116 116 L36 116 Z" fill="${C.green}"/>
      <path d="M96 54 Q104 48 112 54" fill="none" stroke="${C.white}" stroke-width="3"/>`,
  },

  package: {
    w: 184,
    h: 152,
    art: `
      <path d="M30 54 L90 28 L150 54 L150 124 L90 148 L30 124 Z" fill="${C.sand}" ${S()}/>
      <path d="M30 54 L90 78 L150 54 M90 78 L90 148" fill="none" ${S(3.4)}/>
      <path d="M90 78 L90 148" stroke="${C.cream}" stroke-width="8" opacity="0.9"/>
      <path d="M60 41 L120 65 M120 41 L60 65" stroke="${C.brown}" stroke-width="3" opacity="0.5"/>`,
  },

  postcard: {
    w: 202,
    h: 132,
    art: `
      <rect x="10" y="28" width="180" height="76" rx="6" fill="${C.cream}" ${S()}/>
      <path d="M112 28 L112 104" stroke="${ink}" stroke-width="2.6" opacity="0.5"/>
      <rect x="150" y="36" width="30" height="24" rx="3" fill="${C.blueSoft}" ${S(2.2)}/>
      <g stroke="${C.grey}" stroke-width="2.6">
        <path d="M122 48 L144 48 M122 58 L144 58 M122 68 L144 68 M122 78 L136 78"/>
      </g>
      <circle cx="46" cy="52" r="9" fill="${C.yellow}"/>
      <path d="M22 92 Q40 70 58 86 Q76 100 94 80 L94 96 L22 96 Z" fill="${C.green}"/>`,
  },

  mailbox: {
    w: 152,
    h: 172,
    art: `
      <path d="M36 82 Q36 46 74 46 Q112 46 112 82 L112 116 L36 116 Z" fill="${C.blue}" ${S()}/>
      <path d="M36 82 L112 82" stroke="${C.bluePale}" stroke-width="4" opacity="0.7"/>
      <rect x="50" y="62" width="48" height="10" rx="5" fill="${C.ink}"/>
      <rect x="112" y="52" width="10" height="34" rx="4" fill="${C.red}" ${S(2.4)}/>
      <path d="M56 116 L56 154 M92 116 L92 154" fill="none" ${S(6)} stroke="${C.greyDark}"/>
      <rect x="48" y="150" width="52" height="9" rx="4" fill="${C.greyDark}" ${S(2.4)}/>`,
  },

  postmark: {
    w: 186,
    h: 136,
    art: `
      <circle cx="54" cy="68" r="40" fill="none" stroke="${C.redSoft}" stroke-width="4.4"/>
      <circle cx="54" cy="68" r="27" fill="none" stroke="${C.redSoft}" stroke-width="2.8"/>
      <path d="M40 56 L68 56 M40 68 L76 68 M40 80 L62 80" stroke="${C.redSoft}" stroke-width="3" stroke-linecap="round"/>
      <g fill="none" stroke="${C.greyDark}" stroke-width="4" stroke-linecap="round">
        <path d="M104 50 Q120 40 136 50 T168 50"/>
        <path d="M104 68 Q120 58 136 68 T168 68"/>
        <path d="M104 86 Q120 76 136 86 T168 86"/>
      </g>`,
  },

  letter: {
    w: 172,
    h: 142,
    art: `
      <rect x="22" y="18" width="128" height="108" rx="4" fill="${C.white}" ${S()}/>
      <path d="M126 18 L150 42 L126 42 Z" fill="${C.cream}" ${S(2.6)}/>
      <g stroke="${C.grey}" stroke-width="3">
        <path d="M38 46 L118 46 M38 64 L118 64 M38 82 L118 82 M38 100 L94 100"/>
      </g>
      <path d="M38 108 Q48 100 58 108" fill="none" stroke="${C.red}" stroke-width="3" opacity="0.7"/>`,
  },

  postman: {
    w: 162,
    h: 184,
    art: `
      <circle cx="86" cy="52" r="28" fill="${skin}" ${S()}/>
      <path d="M58 44 Q58 22 86 22 Q114 22 114 44 Z" fill="${C.blue}" ${S()}/>
      <path d="M52 46 L120 46" stroke="${C.blue}" stroke-width="7" stroke-linecap="round"/>
      <circle cx="76" cy="54" r="3" fill="${ink}"/>
      <circle cx="96" cy="54" r="3" fill="${ink}"/>
      <path d="M80 66 Q86 70 92 66" fill="none" ${S(2.4)}/>
      <path d="M56 86 L116 86 L124 156 L48 156 Z" fill="${C.blueSoft}" ${S()}/>
      <path d="M62 96 L110 96" stroke="${C.white}" stroke-width="4" opacity="0.7"/>
      <rect x="96" y="104" width="34" height="44" rx="6" fill="${C.brown}" ${S(2.6)}/>
      <rect x="106" y="112" width="16" height="11" rx="2" fill="${C.cream}"/>`,
  },

  address: {
    w: 178,
    h: 130,
    art: `
      <path d="M89 14 Q56 14 56 48 Q56 78 89 112 Q122 78 122 48 Q122 14 89 14 Z" fill="${C.redSoft}" ${S()}/>
      <circle cx="89" cy="48" r="15" fill="${C.cream}"/>
      <rect x="30" y="118" width="118" height="10" rx="5" fill="${C.white}" stroke="${ink}" stroke-width="2.6"/>`,
  },

  scale: {
    w: 184,
    h: 146,
    art: `
      <rect x="26" y="104" width="132" height="24" rx="8" fill="${C.greyDark}" ${S()}/>
      <path d="M64 104 L64 92 L120 92 L120 104" fill="${C.grey}" ${S(2.6)}/>
      <rect x="52" y="72" width="80" height="20" rx="6" fill="${C.grey}" ${S(2.6)}/>
      <rect x="36" y="52" width="34" height="20" rx="3" fill="${C.sand}" ${S(2.4)}/>
      <rect x="74" y="40" width="30" height="32" rx="3" fill="${C.cream}" ${S(2.4)}/>
      <circle cx="140" cy="84" r="13" fill="${C.cream}" ${S(2.6)}/>
      <path d="M140 84 L140 76 M140 84 L146 86" stroke="${ink}" stroke-width="2" stroke-linecap="round"/>`,
  },

  tape: {
    w: 172,
    h: 122,
    art: `
      <circle cx="56" cy="62" r="32" fill="${C.sand}" ${S()}/>
      <circle cx="56" cy="62" r="12" fill="${C.cream}" ${S(3)}/>
      <path d="M86 76 L148 76 L148 94 L86 94" fill="${C.blueSoft}" ${S()}/>
      <path d="M148 76 L154 85 L148 94" fill="${C.blueSoft}" ${S()}/>
      <path d="M44 48 Q56 40 68 48" fill="none" stroke="${C.white}" stroke-width="3" opacity="0.7"/>`,
  },

  postoffice: {
    w: 232,
    h: 164,
    art: `
      <rect x="20" y="52" width="192" height="98" rx="5" fill="${C.cream}" ${S()}/>
      <rect x="12" y="38" width="208" height="18" rx="4" fill="${C.red}" ${S()}/>
      <rect x="96" y="70" width="46" height="26" rx="4" fill="${C.blueSoft}" ${S(2.6)}/>
      <path d="M104 76 L119 86 L134 76" fill="none" ${S(2.6)}/>
      <rect x="46" y="86" width="34" height="42" rx="3" fill="${C.bluePale}" ${S(2.6)}/>
      <rect x="152" y="86" width="34" height="42" rx="3" fill="${C.bluePale}" ${S(2.6)}/>
      <rect x="90" y="108" width="58" height="42" rx="3" fill="${C.brown}" ${S(2.6)}/>
      <circle cx="140" cy="130" r="3" fill="${C.sand}"/>`,
  },
};

const HOSPITAL = {
  medicine: {
    w: 156,
    h: 168,
    art: `
      <rect x="42" y="40" width="62" height="98" rx="12" fill="${C.white}" ${S()}/>
      <rect x="52" y="20" width="42" height="24" rx="5" fill="${C.red}" ${S()}/>
      <rect x="52" y="76" width="42" height="38" rx="5" fill="${C.cream}" ${S(2.4)}/>
      <path d="M66 88 L80 88 M73 81 L73 95" stroke="${C.red}" stroke-width="4.4" stroke-linecap="round"/>
      <circle cx="118" cy="128" r="9" fill="${C.yellow}" ${S(2.4)}/>
      <circle cx="132" cy="112" r="7" fill="${C.redSoft}" ${S(2.2)}/>`,
  },

  pill: {
    w: 164,
    h: 116,
    art: `
      <rect x="26" y="42" width="86" height="34" rx="17" fill="${C.white}" ${S()}/>
      <path d="M69 42 L69 76" stroke="${ink}" stroke-width="3"/>
      <path d="M69 42 L95 42 Q112 42 112 59 Q112 76 95 76 L69 76 Z" fill="${C.redSoft}" ${S()}/>
      <circle cx="132" cy="74" r="10" fill="${C.blueSoft}" ${S(2.6)}/>
      <circle cx="146" cy="54" r="7" fill="${C.yellow}" ${S(2.2)}/>`,
  },

  syringe: {
    w: 186,
    h: 112,
    art: `
      <rect x="44" y="44" width="88" height="24" rx="5" fill="${C.bluePale}" ${S()}/>
      <g stroke="${ink}" stroke-width="2.2"><path d="M58 44 L58 54 M72 44 L72 54 M86 44 L86 54 M100 44 L100 54 M114 44 L114 54"/></g>
      <rect x="132" y="50" width="14" height="12" rx="3" fill="${C.greyDark}" ${S(2.2)}/>
      <path d="M146 56 L172 56" stroke="${C.greyDark}" stroke-width="3.4" stroke-linecap="round"/>
      <rect x="20" y="46" width="24" height="20" rx="4" fill="${C.grey}" ${S(2.4)}/>
      <path d="M20 56 L8 56" stroke="${C.greyDark}" stroke-width="6" stroke-linecap="round"/>
      <circle cx="170" cy="70" r="4" fill="${C.blueSoft}"/>`,
  },

  bandage: {
    w: 182,
    h: 104,
    art: `
      <rect x="24" y="32" width="134" height="46" rx="16" fill="${C.cream}" ${S()}/>
      <rect x="74" y="38" width="34" height="34" rx="6" fill="${C.redSoft}" opacity="0.85"/>
      <g fill="${C.sand}">
        ${Array.from({ length: 8 }, (_, i) => `<circle cx="${38 + i * 14}" cy="${45 + (i % 2) * 18}" r="2.4"/>`).join('')}
      </g>`,
  },

  stethoscope: {
    w: 172,
    h: 172,
    art: `
      <path d="M50 26 Q40 84 72 106 Q100 126 124 106" fill="none" ${S(7)} stroke="${C.greyDark}"/>
      <circle cx="50" cy="22" r="8" fill="${C.greyDark}" ${S(2.6)}/>
      <circle cx="50" cy="22" r="3" fill="${C.cream}"/>
      <path d="M124 106 L124 124" stroke="${C.greyDark}" stroke-width="7"/>
      <circle cx="124" cy="140" r="18" fill="${C.grey}" ${S()}/>
      <circle cx="124" cy="140" r="9" fill="${C.greyDark}"/>`,
  },

  thermometer: {
    w: 148,
    h: 164,
    art: `
      <rect x="60" y="26" width="24" height="94" rx="12" fill="${C.white}" ${S()}/>
      <circle cx="72" cy="134" r="17" fill="${C.white}" ${S()}/>
      <circle cx="72" cy="134" r="11" fill="${C.red}"/>
      <path d="M72 128 L72 62" stroke="${C.red}" stroke-width="6" stroke-linecap="round"/>
      <g stroke="${ink}" stroke-width="2.2" opacity="0.6"><path d="M84 46 L92 46 M84 60 L92 60 M84 74 L92 74 M84 88 L92 88"/></g>`,
  },

  mask: {
    w: 172,
    h: 112,
    art: `
      <path d="M36 40 Q86 22 136 40 L132 82 Q86 100 40 82 Z" fill="${C.blueSoft}" ${S()}/>
      <g fill="none" ${S(2.6)} opacity="0.7">
        <path d="M50 54 L122 54 M48 64 L124 64 M50 74 L122 74"/>
      </g>
      <path d="M36 46 Q18 58 26 74 M136 46 Q154 58 146 74" fill="none" ${S(3)} stroke="${C.greyDark}"/>`,
  },

  wheelchair: {
    w: 184,
    h: 182,
    art: `
      <circle cx="112" cy="124" r="38" fill="none" ${S(5)}/>
      <circle cx="112" cy="124" r="45" fill="none" ${S(3)} stroke="${C.greyDark}"/>
      <g stroke="${ink}" stroke-width="2.4" opacity="0.55">
        <path d="M112 86 L112 162 M74 124 L150 124 M85 97 L139 151 M139 97 L85 151"/>
      </g>
      <path d="M56 40 L56 114 L106 114" fill="none" ${S(10)} stroke="${C.blueSoft}"/>
      <path d="M56 40 L44 28" fill="none" ${S(8)} stroke="${C.greyDark}"/>
      <path d="M56 74 L92 74" fill="none" ${S(6)} stroke="${C.blueSoft}"/>
      <path d="M106 114 L112 142 L130 142" fill="none" ${S(6)} stroke="${C.greyDark}"/>
      <path d="M56 114 L34 152" fill="none" ${S(4.6)} stroke="${C.greyDark}"/>
      <circle cx="32" cy="160" r="9" fill="${C.greyDark}" ${S(2.4)}/>`,
  },

  crutch: {
    w: 152,
    h: 186,
    art: `
      <path d="M48 42 L62 148 M104 42 L90 148" fill="none" ${S(8)} stroke="${C.sand}"/>
      <path d="M76 148 L76 166" fill="none" ${S(8)} stroke="${C.greyDark}"/>
      <path d="M66 168 L86 168" stroke="${C.greyDark}" stroke-width="9" stroke-linecap="round"/>
      <rect x="34" y="14" width="84" height="22" rx="11" fill="${C.brownDark}" ${S()}/>
      <path d="M46 84 L106 84" stroke="${C.greyDark}" stroke-width="9" stroke-linecap="round"/>
      <g fill="${C.cream}" stroke="${ink}" stroke-width="1.8">
        <circle cx="55" cy="118" r="4"/><circle cx="60" cy="132" r="4"/>
        <circle cx="97" cy="118" r="4"/><circle cx="92" cy="132" r="4"/>
      </g>`,
  },

  xray: {
    w: 164,
    h: 184,
    art: `
      <rect x="22" y="12" width="120" height="160" rx="8" fill="#243247" ${S()}/>
      <g fill="#dfeaf2">
        <rect x="63" y="120" width="38" height="18" rx="6"/>
        <rect x="66" y="104" width="32" height="22" rx="7"/>
        <rect x="34" y="70" width="14" height="34" rx="6" transform="rotate(-24 41 87)"/>
        <rect x="56" y="58" width="13" height="48" rx="6"/>
        <rect x="74" y="52" width="13" height="54" rx="6"/>
        <rect x="92" y="56" width="13" height="50" rx="6"/>
        <rect x="108" y="64" width="13" height="42" rx="6"/>
        <rect x="54" y="64" width="12" height="10" rx="5"/>
        <rect x="72" y="58" width="12" height="10" rx="5"/>
        <rect x="90" y="62" width="12" height="10" rx="5"/>
      </g>
      <g stroke="#dfeaf2" stroke-width="2.4" opacity="0.5">
        <path d="M120 26 L120 158 M34 158 L120 158"/>
      </g>`,
  },

  cast: {
    w: 168,
    h: 156,
    art: `
      <path d="M60 26 L108 26 L108 70 L140 70 Q154 70 154 84 L154 116 Q154 130 140 130 L74 130 Q60 130 60 116 L60 84 Z" fill="${C.white}" ${S()}/>
      <g stroke="${C.grey}" stroke-width="3" opacity="0.65">
        <path d="M66 40 L102 40 M66 54 L102 54 M66 68 L102 68 M112 88 L146 88 M112 104 L146 104 M112 120 L146 120"/>
      </g>
      <path d="M72 130 L74 142 M100 130 L100 142 M126 130 L126 142" stroke="${C.white}" stroke-width="6" stroke-linecap="round"/>
      <path d="M112 76 L120 96 L90 96 Z" fill="${C.blueSoft}" opacity="0.7"/>`,
  },

  firstaid: {
    w: 182,
    h: 152,
    art: `
      <rect x="24" y="46" width="134" height="88" rx="10" fill="${C.white}" ${S()}/>
      <path d="M54 46 L54 34 Q54 24 66 24 L94 24 Q106 24 106 34 L106 46" fill="none" ${S(5)} stroke="${C.greyDark}"/>
      <path d="M91 62 L91 118 M63 90 L119 90" stroke="${C.red}" stroke-width="16" stroke-linecap="round"/>
      <rect x="24" y="46" width="134" height="10" fill="${C.redSoft}" opacity="0.6"/>`,
  },
};

const AIRPORT = {
  airport: {
    w: 234,
    h: 156,
    art: `
      <rect x="16" y="70" width="202" height="80" rx="6" fill="${C.white}" ${S()}/>
      <path d="M10 72 L117 34 L224 72 Z" fill="${C.grey}" ${S()}/>
      <rect x="146" y="30" width="34" height="44" fill="${C.white}" ${S(2.8)}/>
      <rect x="152" y="36" width="22" height="12" rx="2" fill="${C.bluePale}" ${S(2.2)}/>
      <g fill="${C.bluePale}" ${S(2.4)}>
        <rect x="34" y="96" width="26" height="20" rx="2"/>
        <rect x="72" y="96" width="26" height="20" rx="2"/>
        <rect x="110" y="96" width="26" height="20" rx="2"/>
        <rect x="148" y="96" width="26" height="20" rx="2"/>
      </g>
      <rect x="88" y="118" width="36" height="32" rx="3" fill="${C.blue}" ${S(2.6)}/>
      <path d="M16 150 L218 150" stroke="${C.grey}" stroke-width="6"/>`,
  },

  plane: {
    w: 234,
    h: 146,
    art: `
      <path d="M88 60 L52 20 L86 26 L112 54 Z" fill="${C.blueSoft}" ${S(2.8)}/>
      <path d="M88 96 L58 130 L94 112 L114 100 Z" fill="${C.blue}" ${S(2.8)}/>
      <path d="M190 90 L182 124 L214 96 Z" fill="${C.blueSoft}" ${S(2.6)}/>
      <path d="M24 76 Q26 58 58 56 L188 58 Q218 60 226 76 Q218 92 188 94 L58 96 Q26 94 24 76 Z" fill="${C.white}" ${S()}/>
      <path d="M24 76 L226 76" stroke="${C.blueSoft}" stroke-width="7" opacity="0.8"/>
      <path d="M186 62 L212 68 Q218 74 212 82 L186 90" fill="${C.bluePale}" ${S(2.6)}/>
      <g fill="${C.bluePale}" ${S(2.2)}>
        ${Array.from({ length: 6 }, (_, i) => `<circle cx="${70 + i * 18}" cy="69" r="4"/>`).join('')}
      </g>
      <ellipse cx="120" cy="106" rx="18" ry="9" fill="${C.bluePale}" ${S(2.6)}/>`,
  },

  passport: {
    w: 150,
    h: 172,
    art: `
      <rect x="26" y="20" width="98" height="136" rx="8" fill="${C.red}" ${S()}/>
      <rect x="34" y="28" width="82" height="120" rx="4" fill="none" stroke="${C.redSoft}" stroke-width="3"/>
      <circle cx="75" cy="82" r="26" fill="none" stroke="${C.cream}" stroke-width="3.4"/>
      <path d="M75 56 Q92 82 75 108 Q58 82 75 56" fill="none" stroke="${C.cream}" stroke-width="2.6"/>
      <path d="M49 82 L101 82" stroke="${C.cream}" stroke-width="2.6"/>
      <path d="M58 128 L92 128" stroke="${C.cream}" stroke-width="4" stroke-linecap="round"/>`,
  },

  ticket: {
    w: 192,
    h: 122,
    art: `
      <rect x="12" y="28" width="168" height="66" rx="8" fill="${C.white}" ${S()}/>
      <path d="M120 28 L120 94" stroke="${ink}" stroke-width="2.6" stroke-dasharray="7 6" opacity="0.6"/>
      <g stroke="${C.grey}" stroke-width="2.6">
        <path d="M24 46 L86 46 M24 58 L86 58"/>
      </g>
      <path d="M30 74 L54 66 L42 76 L52 78 Z" fill="${C.blueSoft}"/>
      <g fill="${ink}">
        ${Array.from({ length: 9 }, (_, i) => `<rect x="${130 + i * 5}" y="46" width="3" height="${i % 2 ? 22 : 30}"/>`).join('')}
      </g>
      <circle cx="120" cy="28" r="6" fill="${C.cream}" ${S(2)}/>
      <circle cx="120" cy="94" r="6" fill="${C.cream}" ${S(2)}/>`,
  },

  luggage: {
    w: 172,
    h: 176,
    art: `
      <path d="M72 44 L72 26 Q72 16 82 16 L90 16 Q100 16 100 26 L100 44" fill="none" ${S(5)} stroke="${C.greyDark}"/>
      <rect x="36" y="44" width="100" height="106" rx="10" fill="${C.teal}" ${S()}/>
      <path d="M36 74 L136 74" stroke="${ink}" stroke-width="3" opacity="0.5"/>
      <rect x="46" y="88" width="34" height="24" rx="3" fill="${C.cream}" ${S(2.2)}/>
      <circle cx="122" cy="120" r="10" fill="${C.sand}" ${S(2.4)}/>
      <circle cx="54" cy="158" r="9" fill="${C.greyDark}" ${S(2.4)}/>
      <circle cx="118" cy="158" r="9" fill="${C.greyDark}" ${S(2.4)}/>`,
  },

  suitcase: {
    w: 194,
    h: 142,
    art: `
      <rect x="20" y="40" width="154" height="84" rx="10" fill="${C.brown}" ${S()}/>
      <path d="M20 62 L174 62" stroke="${C.brownDark}" stroke-width="4" opacity="0.6"/>
      <path d="M66 42 Q66 20 97 20 Q128 20 128 42" fill="none" stroke="${C.greyDark}" stroke-width="6" stroke-linecap="round"/>
      <g fill="${C.sand}" ${S(2.6)}>
        <rect x="58" y="76" width="16" height="14" rx="3"/>
        <rect x="120" y="76" width="16" height="14" rx="3"/>
      </g>
      <path d="M68 76 L120 76" stroke="${C.sand}" stroke-width="4" stroke-linecap="round"/>`,
  },

  pilot: {
    w: 162,
    h: 186,
    art: `
      <circle cx="86" cy="58" r="27" fill="${skin}" ${S()}/>
      <path d="M56 48 Q56 22 86 22 Q116 22 116 48 Z" fill="${C.blue}" ${S()}/>
      <path d="M50 50 L122 50" stroke="${C.blue}" stroke-width="7" stroke-linecap="round"/>
      <path d="M56 50 L56 60 Q56 66 62 62" fill="${C.blue}" ${S(2.4)}/>
      <path d="M116 50 L116 60 Q116 66 110 62" fill="${C.blue}" ${S(2.4)}/>
      <circle cx="76" cy="60" r="3" fill="${ink}"/>
      <circle cx="96" cy="60" r="3" fill="${ink}"/>
      <path d="M80 72 Q86 76 92 72" fill="none" ${S(2.4)}/>
      <path d="M56 88 L116 88 L126 158 L46 158 Z" fill="${C.blueSoft}" ${S()}/>
      <path d="M86 88 L80 104 L92 104 Z" fill="${C.red}" ${S(2.2)}/>
      <path d="M86 92 L86 152" stroke="${C.blue}" stroke-width="3" opacity="0.5"/>`,
  },

  helicopter: {
    w: 216,
    h: 134,
    art: `
      <path d="M112 46 L112 28" stroke="${C.greyDark}" stroke-width="7"/>
      <path d="M28 26 L196 26" stroke="${C.inkSoft}" stroke-width="7" stroke-linecap="round"/>
      <path d="M150 66 L196 62 L196 78 L150 82 Z" fill="${C.blueSoft}" ${S(2.6)}/>
      <path d="M188 44 L204 62 L190 62 Z" fill="${C.blue}" ${S(2.4)}/>
      <circle cx="200" cy="84" r="10" fill="none" ${S(3)} stroke="${C.greyDark}"/>
      <path d="M40 88 Q40 58 72 56 L138 58 Q164 60 168 84 Q164 104 138 106 L72 106 Q40 104 40 88 Z" fill="${C.blueSoft}" ${S()}/>
      <path d="M118 60 Q146 62 156 78 Q148 102 120 104 Z" fill="${C.bluePale}" ${S(2.8)}/>
      <path d="M132 62 Q152 68 156 78" fill="none" stroke="${C.white}" stroke-width="4" opacity="0.8"/>
      <path d="M52 106 L44 122 M146 106 L154 122" stroke="${C.greyDark}" stroke-width="6"/>
      <path d="M34 124 L164 124" stroke="${C.greyDark}" stroke-width="6" stroke-linecap="round"/>
      <circle cx="66" cy="80" r="9" fill="${C.white}" ${S(2.4)}/>`,
  },

  tower: {
    w: 152,
    h: 192,
    art: `
      <path d="M56 184 L66 78 M96 184 L86 78" fill="none" ${S(7)} stroke="${C.white}"/>
      <path d="M62 120 L90 120 M59 150 L93 150" stroke="${C.white}" stroke-width="5"/>
      <rect x="46" y="46" width="60" height="36" rx="5" fill="${C.bluePale}" ${S()}/>
      <g stroke="${C.greyDark}" stroke-width="2.4" opacity="0.7">
        <path d="M58 46 L58 82 M76 46 L76 82 M94 46 L94 82"/>
      </g>
      <rect x="52" y="36" width="48" height="12" rx="3" fill="${C.grey}" ${S(2.4)}/>
      <path d="M76 36 L76 16" stroke="${C.greyDark}" stroke-width="4"/>
      <circle cx="76" cy="14" r="5" fill="${C.red}" ${S(2)}/>`,
  },

  runway: {
    w: 224,
    h: 124,
    art: `
      <rect x="14" y="42" width="196" height="48" fill="${C.greyDark}" ${S()}/>
      <g fill="${C.white}">
        <rect x="26" y="52" width="6" height="28"/><rect x="38" y="52" width="6" height="28"/>
        <rect x="50" y="52" width="6" height="28"/><rect x="62" y="52" width="6" height="28"/>
      </g>
      <path d="M84 66 L196 66" stroke="${C.white}" stroke-width="6" stroke-dasharray="18 14"/>
      <g fill="${C.yellow}">
        ${Array.from({ length: 7 }, (_, i) => `<circle cx="${80 + i * 22}" cy="46" r="3.4"/>`).join('')}
        ${Array.from({ length: 7 }, (_, i) => `<circle cx="${80 + i * 22}" cy="86" r="3.4"/>`).join('')}
      </g>`,
  },

  wing: {
    w: 224,
    h: 128,
    art: `
      <path d="M16 100 L106 30 L200 44 L190 70 L64 106 Z" fill="${C.grey}" ${S()}/>
      <path d="M24 96 L108 40 L196 52" fill="none" stroke="${C.white}" stroke-width="4" opacity="0.75"/>
      <path d="M64 96 L130 66 M100 98 L158 68" fill="none" stroke="${C.greyDark}" stroke-width="2.6" opacity="0.5"/>
      <path d="M200 44 L210 24 L218 26 L212 48" fill="${C.blueSoft}" ${S(2.4)}/>
      <path d="M78 74 Q62 74 62 86 Q62 98 78 98 L106 98 Q124 98 124 86 Q124 74 106 74 Z" fill="${C.bluePale}" ${S(2.8)}/>
      <circle cx="96" cy="86" r="6" fill="${C.greyDark}"/>`,
  },

  seatbelt: {
    w: 194,
    h: 126,
    art: `
      <path d="M10 92 L82 82 L82 110 L10 118 Z" fill="${C.greyDark}" ${S(2.6)}/>
      <path d="M20 100 L72 92" stroke="${C.white}" stroke-width="2.4" stroke-dasharray="5 5" opacity="0.7"/>
      <path d="M112 88 L184 58 L184 86 L112 110 Z" fill="${C.greyDark}" ${S(2.6)}/>
      <path d="M120 98 L174 74" stroke="${C.white}" stroke-width="2.4" stroke-dasharray="5 5" opacity="0.7"/>
      <rect x="76" y="70" width="46" height="46" rx="9" fill="${C.grey}" ${S()}/>
      <rect x="86" y="80" width="26" height="26" rx="5" fill="${C.greyDark}"/>
      <circle cx="99" cy="93" r="6" fill="${C.red}" ${S(1.8)}/>
      <path d="M80 76 L118 76" stroke="${C.white}" stroke-width="2.6" opacity="0.7"/>`,
  },
};

const RESTAURANT = {
  menu: {
    w: 162,
    h: 192,
    art: `
      <rect x="26" y="18" width="110" height="156" rx="6" fill="${C.cream}" ${S()}/>
      <path d="M48 18 L48 174" stroke="${ink}" stroke-width="2.6" opacity="0.5"/>
      <g stroke="${C.grey}" stroke-width="3">
        <path d="M62 48 L120 48 M62 66 L120 66 M62 84 L112 84 M62 102 L120 102 M62 120 L104 120"/>
      </g>
      <path d="M38 44 L42 56 L46 44 M44 44 L44 60" stroke="${ink}" stroke-width="2.4" fill="none"/>
      <path d="M62 150 L120 150" stroke="${C.red}" stroke-width="4" stroke-linecap="round"/>`,
  },

  waiter: {
    w: 168,
    h: 192,
    art: `
      <circle cx="86" cy="56" r="26" fill="${skin}" ${S()}/>
      <path d="M62 48 Q62 28 86 28 Q110 28 110 48 Q98 40 86 42 Q74 40 62 48 Z" fill="${C.brownDark}" ${S()}/>
      <circle cx="77" cy="58" r="3" fill="${ink}"/>
      <circle cx="95" cy="58" r="3" fill="${ink}"/>
      <path d="M80 70 Q86 74 92 70" fill="none" ${S(2.4)}/>
      <path d="M60 78 L60 90 L58 158 L114 158 L112 90 L112 78 Q86 88 60 78 Z" fill="${C.white}" ${S()}/>
      <path d="M86 80 L86 156" stroke="${C.grey}" stroke-width="3" opacity="0.6"/>
      <path d="M78 82 L74 92 L98 92 L94 82 Z" fill="${C.ink}"/>
      <path d="M112 96 Q136 92 140 112" fill="none" ${S(6)} stroke="${skin}"/>
      <ellipse cx="146" cy="104" rx="30" ry="7" fill="${C.grey}" ${S(2.6)}/>
      <rect x="134" y="86" width="20" height="16" rx="3" fill="${C.white}" ${S(2.4)}/>`,
  },

  napkin: {
    w: 168,
    h: 154,
    art: `
      <ellipse cx="84" cy="130" rx="64" ry="14" fill="${C.white}" ${S()}/>
      <path d="M22 116 L36 36 L52 110 L68 36 L84 110 L100 36 L116 110 L132 36 L146 116 Q84 128 22 116 Z" fill="${C.cream}" ${S()}/>
      <g stroke="${C.grey}" stroke-width="2.2" opacity="0.5">
        <path d="M36 36 L52 110 M68 36 L84 110 M100 36 L116 110 M132 36 L146 116"/>
      </g>
      <path d="M22 116 Q84 128 146 116" fill="none" stroke="${C.blueSoft}" stroke-width="4" opacity="0.7"/>`,
  },

  tray: {
    w: 192,
    h: 116,
    art: `
      <ellipse cx="96" cy="70" rx="82" ry="28" fill="${C.grey}" ${S()}/>
      <ellipse cx="96" cy="64" rx="66" ry="21" fill="${C.white}" ${S(2.6)}/>
      <ellipse cx="74" cy="62" rx="22" ry="12" fill="${C.cream}" ${S(2.4)}/>
      <rect x="106" y="44" width="26" height="26" rx="4" fill="${C.white}" ${S(2.4)}/>
      <path d="M132 50 Q142 50 142 58 Q142 66 132 66" fill="none" ${S(3)}/>
      <path d="M16 92 L176 92" stroke="${C.greyDark}" stroke-width="3" opacity="0.4"/>`,
  },

  bill: {
    w: 152,
    h: 158,
    art: `
      <path d="M38 16 L114 16 L114 126 L38 126 Z" fill="${C.white}" ${S()}/>
      <path d="M38 126 L114 126 L106 138 L46 138 Z" fill="${C.white}" ${S(2.6)}/>
      <g stroke="${C.grey}" stroke-width="2.8">
        <path d="M50 40 L102 40 M50 56 L102 56 M50 72 L102 72"/>
      </g>
      <path d="M50 92 L102 92" stroke="${ink}" stroke-width="3"/>
      <path d="M50 108 L88 108" stroke="${ink}" stroke-width="3"/>
      <circle cx="128" cy="104" r="12" fill="${C.yellow}" ${S(2.6)}/>`,
  },

  chef: {
    w: 172,
    h: 196,
    art: `
      <circle cx="86" cy="66" r="26" fill="${skin}" ${S()}/>
      <path d="M56 48 Q48 20 70 16 Q76 4 90 10 Q104 2 112 16 Q134 20 118 48 Z" fill="${C.white}" ${S()}/>
      <path d="M56 48 L120 48" stroke="${C.white}" stroke-width="6" stroke-linecap="round"/>
      <circle cx="77" cy="68" r="3" fill="${ink}"/>
      <circle cx="95" cy="68" r="3" fill="${ink}"/>
      <path d="M80 78 Q86 82 92 78" fill="none" ${S(2.4)}/>
      <path d="M60 92 L116 92 L124 158 L52 158 Z" fill="${C.white}" ${S()}/>
      <path d="M66 100 L108 100 M62 112 L112 112" stroke="${C.grey}" stroke-width="3" opacity="0.5"/>
      <circle cx="86" cy="134" r="9" fill="${C.redSoft}" opacity="0.8"/>`,
  },

  pepper: {
    w: 150,
    h: 172,
    art: `
      <path d="M52 66 L100 66 L106 120 Q106 144 76 144 Q46 144 46 120 Z" fill="${C.cream}" ${S()}/>
      <path d="M52 66 L44 40 L108 40 L100 66 Z" fill="${C.inkSoft}" ${S()}/>
      <g fill="${C.cream}">
        ${Array.from({ length: 6 }, (_, i) => `<circle cx="${62 + (i % 3) * 12}" cy="${46 + Math.floor(i / 3) * 10}" r="2.6"/>`).join('')}
      </g>
      <g fill="${C.inkSoft}" opacity="0.75">
        ${Array.from({ length: 5 }, (_, i) => `<circle cx="${58 + (i % 3) * 14}" cy="${92 + Math.floor(i / 3) * 14}" r="3"/>`).join('')}
      </g>`,
  },

  sauce: {
    w: 150,
    h: 166,
    art: `
      <path d="M54 52 L96 52 L102 138 Q102 152 90 152 L60 152 Q48 152 48 138 Z" fill="${C.brownDark}" ${S()}/>
      <rect x="60" y="26" width="30" height="28" rx="4" fill="${C.red}" ${S()}/>
      <path d="M66 26 L66 14 L84 14" fill="none" ${S(3)} stroke="${C.greyDark}"/>
      <rect x="56" y="82" width="38" height="40" rx="4" fill="${C.cream}" ${S(2.4)}/>
      <path d="M64 102 Q70 94 76 102 Q82 110 88 102" fill="none" stroke="${C.red}" stroke-width="3"/>`,
  },

  ketchup: {
    w: 144,
    h: 172,
    art: `
      <path d="M52 54 L94 54 L100 142 Q100 156 88 156 L58 156 Q46 156 46 142 Z" fill="${C.red}" ${S()}/>
      <rect x="58" y="30" width="30" height="26" rx="4" fill="${C.white}" ${S(2.6)}/>
      <path d="M66 30 L66 16 L80 16" fill="none" ${S(3)} stroke="${C.greyDark}"/>
      <ellipse cx="73" cy="102" rx="20" ry="26" fill="${C.cream}" ${S(2.4)}/>
      <path d="M64 108 Q73 96 82 108 L78 120 L68 120 Z" fill="${C.red}"/>`,
  },

  mustard: {
    w: 144,
    h: 172,
    art: `
      <path d="M52 54 L94 54 L100 142 Q100 156 88 156 L58 156 Q46 156 46 142 Z" fill="${C.yellow}" ${S()}/>
      <rect x="58" y="30" width="30" height="26" rx="4" fill="${C.grey}" ${S(2.6)}/>
      <path d="M66 30 L66 16 L80 16" fill="none" ${S(3)} stroke="${C.greyDark}"/>
      <rect x="56" y="84" width="38" height="38" rx="5" fill="${C.cream}" ${S(2.4)}/>
      <path d="M64 104 Q70 96 76 104 Q82 112 88 104" fill="none" stroke="${C.sand}" stroke-width="4"/>`,
  },

  tablecloth: {
    w: 208,
    h: 146,
    art: `
      <path d="M14 28 L194 28 L194 104 Q178 118 162 104 Q146 118 130 104 Q114 118 98 104 Q82 118 66 104 Q50 118 34 104 Q24 112 14 104 Z" fill="${C.white}" ${S()}/>
      <g fill="${C.redSoft}" opacity="0.7">
        ${Array.from({ length: 32 }, (_, i) => {
          const col = i % 8, row = Math.floor(i / 8);
          return `<rect x="${[18, 40, 62, 84, 106, 128, 150, 172][col]}" y="${34 + row * 20}" width="15" height="12"/>`;
        }).join('')}
      </g>
      <path d="M62 28 L58 100 M104 28 L104 104 M146 28 L150 100" stroke="${C.grey}" stroke-width="2.4" opacity="0.35"/>`,
  },

  dessert: {
    w: 174,
    h: 152,
    art: `
      <ellipse cx="87" cy="116" rx="72" ry="18" fill="${C.white}" ${S()}/>
      <path d="M46 108 L66 44 L128 44 L136 108 Z" fill="${C.cream}" ${S()}/>
      <path d="M66 44 L86 62 L128 44" fill="${C.redSoft}" ${S(2.6)}/>
      <path d="M58 68 L124 68" stroke="${C.cream}" stroke-width="6"/>
      <path d="M60 74 L74 108 M96 70 L104 108" stroke="${C.brown}" stroke-width="3" opacity="0.5"/>
      <circle cx="118" cy="34" r="9" fill="${C.red}" ${S(2.4)}/>
      <path d="M118 24 Q118 16 126 14" fill="none" stroke="${C.greenDark}" stroke-width="3"/>`,
  },
};

export const BATCH6 = { ...POST, ...HOSPITAL, ...AIRPORT, ...RESTAURANT };
