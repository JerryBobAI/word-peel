// 批次 4 符号：交通工具 / 卧室 / 浴室 / 早餐 / 饮料
import { C } from './palette.mjs';

const ink = C.ink;
const S = (w = 3.4) => `stroke="${ink}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;

const TRANSPORT = {
  bike: {
    w: 212,
    h: 142,
    art: `
      <circle cx="52" cy="106" r="30" fill="none" ${S()}/>
      <circle cx="160" cy="106" r="30" fill="none" ${S()}/>
      <circle cx="52" cy="106" r="6" fill="${C.greyDark}" ${S(2.4)}/>
      <circle cx="160" cy="106" r="6" fill="${C.greyDark}" ${S(2.4)}/>
      <path d="M52 106 L84 52 L130 52 M84 52 L110 106 L52 106 M110 106 L130 52 M130 52 L160 106" fill="none" ${S(7)} stroke="${C.teal}"/>
      <path d="M72 44 L96 44" fill="none" ${S(8)} stroke="${C.ink}"/>
      <path d="M130 52 L124 36 L140 36" fill="none" ${S(5)}/>
      <circle cx="100" cy="106" r="8" fill="${C.sand}" ${S(2.6)}/>`,
  },

  boat: {
    w: 196,
    h: 128,
    art: `
      <path d="M100 92 L100 14" fill="none" ${S(6)}/>
      <path d="M104 18 L104 86 L162 86 Z" fill="${C.white}" ${S()}/>
      <path d="M96 30 L96 86 L58 86 Z" fill="${C.cream}" ${S()}/>
      <path d="M22 92 L176 92 L152 118 L46 118 Z" fill="${C.red}" ${S()}/>
      <path d="M44 100 L154 100" stroke="${C.cream}" stroke-width="4" opacity="0.8"/>`,
  },

  ship: {
    w: 222,
    h: 142,
    art: `
      <path d="M14 84 L206 84 L182 126 L38 126 Z" fill="${C.blue}" ${S()}/>
      <path d="M14 84 L206 84 L198 96 L22 96 Z" fill="${C.cream}"/>
      <rect x="56" y="42" width="88" height="42" rx="5" fill="${C.white}" ${S()}/>
      <circle cx="76" cy="63" r="6" fill="${C.bluePale}" ${S(2.2)}/>
      <circle cx="100" cy="63" r="6" fill="${C.bluePale}" ${S(2.2)}/>
      <circle cx="124" cy="63" r="6" fill="${C.bluePale}" ${S(2.2)}/>
      <rect x="146" y="18" width="26" height="24" rx="4" fill="${C.red}" ${S()}/>
      <rect x="146" y="18" width="26" height="7" fill="#3e4a54"/>
      <circle cx="160" cy="10" r="5" fill="${C.grey}" opacity="0.6"/>`,
  },

  motorcycle: {
    w: 206,
    h: 132,
    art: `
      <circle cx="46" cy="104" r="28" fill="none" ${S()}/>
      <circle cx="166" cy="104" r="28" fill="none" ${S()}/>
      <circle cx="46" cy="104" r="6" fill="${C.greyDark}" ${S(2.4)}/>
      <circle cx="166" cy="104" r="6" fill="${C.greyDark}" ${S(2.4)}/>
      <path d="M46 104 L86 68 L126 68 L166 104 M86 68 L118 104 L166 104" fill="none" ${S(10)} stroke="${C.ink}"/>
      <ellipse cx="106" cy="62" rx="30" ry="14" fill="${C.red}" ${S()}/>
      <circle cx="104" cy="90" r="13" fill="${C.greyDark}" ${S()}/>
      <path d="M120 50 L152 50 Q162 50 162 60" fill="none" ${S(10)} stroke="${C.ink}"/>
      <path d="M166 104 L144 64" fill="none" ${S(8)}/>
      <path d="M140 60 L152 42 L168 42" fill="none" ${S(5)}/>
      <path d="M62 98 L112 102" fill="none" ${S(6)} stroke="${C.greyDark}"/>`,
  },

  subway: {
    w: 218,
    h: 146,
    art: `
      <rect x="26" y="26" width="166" height="88" rx="18" fill="${C.blue}" ${S()}/>
      <rect x="42" y="40" width="58" height="34" rx="6" fill="${C.bluePale}" ${S(3)}/>
      <rect x="112" y="40" width="30" height="62" fill="${C.blueSoft}" ${S(3)}/>
      <rect x="152" y="40" width="26" height="34" rx="5" fill="${C.bluePale}" ${S(3)}/>
      <circle cx="38" cy="96" r="5" fill="${C.yellow}" ${S(2)}/>
      <circle cx="180" cy="96" r="5" fill="${C.yellow}" ${S(2)}/>
      <path d="M18 128 L200 128" stroke="${C.greyDark}" stroke-width="6" stroke-linecap="round"/>
      <path d="M26 114 L26 128 M192 114 L192 128" fill="none" ${S(4)}/>`,
  },

  van: {
    w: 208,
    h: 128,
    art: `
      <path d="M20 104 L20 62 Q20 44 40 44 L128 44 L128 104 Z" fill="${C.blueSoft}" ${S()}/>
      <path d="M128 44 L160 44 Q184 44 188 70 L188 104 L128 104 Z" fill="${C.blueSoft}" ${S()}/>
      <rect x="136" y="52" width="34" height="24" rx="4" fill="${C.bluePale}" ${S(3)}/>
      <path d="M36 60 L120 60" stroke="${C.white}" stroke-width="4" opacity="0.8"/>
      <circle cx="62" cy="104" r="16" fill="#3e4a54" ${S()}/>
      <circle cx="62" cy="104" r="6" fill="${C.grey}"/>
      <circle cx="156" cy="104" r="16" fill="#3e4a54" ${S()}/>
      <circle cx="156" cy="104" r="6" fill="${C.grey}"/>`,
  },

  jeep: {
    w: 206,
    h: 124,
    art: `
      <path d="M18 100 L18 66 Q18 52 34 52 L88 52 L98 38 L152 38 Q166 38 170 54 L186 58 Q194 62 194 76 L194 100 Z" fill="#6f8f5f" ${S()}/>
      <rect x="102" y="44" width="36" height="24" rx="3" fill="${C.bluePale}" ${S(3)}/>
      <path d="M52 52 L52 96 M88 52 L88 96" stroke="${C.ink}" stroke-width="4" opacity="0.5"/>
      <circle cx="56" cy="100" r="18" fill="#3e4a54" ${S()}/>
      <circle cx="56" cy="100" r="7" fill="${C.grey}"/>
      <circle cx="158" cy="100" r="18" fill="#3e4a54" ${S()}/>
      <circle cx="158" cy="100" r="7" fill="${C.grey}"/>
      <circle cx="26" cy="76" r="11" fill="#3e4a54" ${S(3.4)}/>
      <circle cx="26" cy="76" r="4.4" fill="${C.grey}"/>`,
  },

  ambulance: {
    w: 216,
    h: 136,
    art: `
      <path d="M18 106 L18 62 Q18 48 36 48 L134 48 L134 106 Z" fill="${C.white}" ${S()}/>
      <path d="M134 48 L162 48 Q186 48 190 74 L190 106 L134 106 Z" fill="${C.white}" ${S()}/>
      <rect x="140" y="56" width="34" height="24" rx="4" fill="${C.bluePale}" ${S(3)}/>
      <path d="M24 84 L188 84" stroke="${C.red}" stroke-width="8" opacity="0.9"/>
      <path d="M62 62 L62 80 M54 71 L70 71" stroke="${C.red}" stroke-width="7" stroke-linecap="round"/>
      <rect x="72" y="36" width="36" height="10" rx="4" fill="${C.red}" ${S(2.2)}/>
      <circle cx="60" cy="106" r="17" fill="#3e4a54" ${S()}/>
      <circle cx="60" cy="106" r="6" fill="${C.grey}"/>
      <circle cx="158" cy="106" r="17" fill="#3e4a54" ${S()}/>
      <circle cx="158" cy="106" r="6" fill="${C.grey}"/>`,
  },

  firetruck: {
    w: 228,
    h: 148,
    art: `
      <path d="M18 112 L18 56 Q18 44 32 44 L124 44 L124 112 Z" fill="${C.red}" ${S()}/>
      <path d="M124 56 L160 56 Q188 56 192 84 L192 112 L124 112 Z" fill="${C.red}" ${S()}/>
      <rect x="132" y="64" width="36" height="24" rx="4" fill="${C.bluePale}" ${S(3)}/>
      <path d="M30 92 L186 92" stroke="${C.cream}" stroke-width="5" opacity="0.85"/>
      <path d="M60 50 L156 22" stroke="${C.greyDark}" stroke-width="7" stroke-linecap="round"/>
      <path d="M60 50 L156 22" stroke="${C.grey}" stroke-width="3" stroke-dasharray="8 7"/>
      <rect x="74" y="32" width="34" height="9" rx="4" fill="${C.yellow}" ${S(2.2)}/>
      <circle cx="58" cy="112" r="18" fill="#3e4a54" ${S()}/>
      <circle cx="58" cy="112" r="7" fill="${C.grey}"/>
      <circle cx="160" cy="112" r="18" fill="#3e4a54" ${S()}/>
      <circle cx="160" cy="112" r="7" fill="${C.grey}"/>`,
  },

  scooter: {
    w: 162,
    h: 138,
    art: `
      <circle cx="40" cy="108" r="15" fill="${C.white}" ${S()}/>
      <circle cx="126" cy="108" r="15" fill="${C.white}" ${S()}/>
      <circle cx="40" cy="108" r="4.4" fill="${C.greyDark}"/>
      <circle cx="126" cy="108" r="4.4" fill="${C.greyDark}"/>
      <rect x="26" y="98" width="86" height="9" rx="4" fill="${C.teal}" ${S()}/>
      <path d="M118 108 L128 32" fill="none" stroke="${C.teal}" stroke-width="9" stroke-linecap="round"/>
      <path d="M112 32 L146 32" fill="none" stroke="${C.teal}" stroke-width="9" stroke-linecap="round"/>
      <circle cx="114" cy="32" r="5" fill="${C.ink}"/>
      <circle cx="144" cy="32" r="5" fill="${C.ink}"/>`,
  },

  tram: {
    w: 228,
    h: 152,
    art: `
      <path d="M100 44 L112 20 L138 20 L150 44" fill="none" ${S(5)}/>
      <rect x="24" y="44" width="180" height="78" rx="16" fill="${C.yellow}" ${S()}/>
      <rect x="40" y="56" width="40" height="28" rx="4" fill="${C.bluePale}" ${S(3)}/>
      <rect x="94" y="56" width="40" height="28" rx="4" fill="${C.bluePale}" ${S(3)}/>
      <rect x="148" y="56" width="40" height="28" rx="4" fill="${C.bluePale}" ${S(3)}/>
      <circle cx="40" cy="106" r="5" fill="${C.white}" opacity="0.9"/>
      <circle cx="188" cy="106" r="5" fill="${C.white}" opacity="0.9"/>
      <circle cx="62" cy="130" r="10" fill="#3e4a54" ${S()}/>
      <circle cx="166" cy="130" r="10" fill="#3e4a54" ${S()}/>
      <path d="M16 144 L212 144" stroke="${C.greyDark}" stroke-width="5" stroke-linecap="round"/>`,
  },

  sled: {
    w: 188,
    h: 112,
    art: `
      <path d="M18 92 L158 92 Q182 92 182 70" fill="none" stroke="${C.greyDark}" stroke-width="7" stroke-linecap="round"/>
      <path d="M18 108 L158 108 Q192 108 192 78" fill="none" stroke="${C.greyDark}" stroke-width="7" stroke-linecap="round"/>
      <rect x="42" y="62" width="116" height="14" rx="5" fill="${C.wood}" ${S()}/>
      <path d="M54 76 L48 92 M92 76 L92 92 M130 76 L136 92" fill="none" stroke="${C.brownDark}" stroke-width="5"/>
      <path d="M52 69 L148 69" stroke="${ink}" stroke-width="2.2" opacity="0.35"/>`,
  },
};

const BEDROOM = {
  blanket: {
    w: 192,
    h: 136,
    art: `
      <rect x="18" y="30" width="156" height="78" rx="16" fill="${C.blueSoft}" ${S()}/>
      <path d="M46 30 L46 108 M74 30 L74 108 M102 30 L102 108 M130 30 L130 108" stroke="${C.white}" stroke-width="8" opacity="0.7"/>
      <path d="M18 54 L174 54" stroke="${C.ink}" stroke-width="3" opacity="0.35"/>
      <path d="M30 120 L162 120" stroke="${C.blue}" stroke-width="4" opacity="0.5" stroke-dasharray="10 8"/>`,
  },

  curtain: {
    w: 186,
    h: 176,
    art: `
      <path d="M8 18 L178 18" stroke="${C.brownDark}" stroke-width="7" stroke-linecap="round"/>
      <circle cx="6" cy="18" r="8" fill="${C.sand}" ${S(2.6)}/>
      <circle cx="180" cy="18" r="8" fill="${C.sand}" ${S(2.6)}/>
      <path d="M22 18 L92 18 L86 170 L28 170 Z" fill="${C.redSoft}" ${S()}/>
      <path d="M100 18 L170 18 L164 170 L106 170 Z" fill="${C.redSoft}" ${S()}/>
      <path d="M40 30 L44 156 M58 30 L60 156 M76 30 L74 156 M118 30 L116 156 M136 30 L138 156 M152 30 L156 156" stroke="${C.red}" stroke-width="3.4" opacity="0.5"/>`,
  },

  rug: {
    w: 206,
    h: 126,
    art: `
      <ellipse cx="103" cy="62" rx="90" ry="44" fill="${C.teal}" ${S()}/>
      <ellipse cx="103" cy="62" rx="68" ry="31" fill="none" stroke="${C.cream}" stroke-width="6" opacity="0.85"/>
      <ellipse cx="103" cy="62" rx="44" ry="20" fill="${C.mint}" opacity="0.8"/>
      <path d="M13 62 L5 62 M193 62 L201 62 M103 18 L103 10 M103 114 L103 122" stroke="${C.redSoft}" stroke-width="5" stroke-linecap="round"/>`,
  },

  drawer: {
    w: 196,
    h: 146,
    art: `
      <rect x="20" y="16" width="156" height="118" rx="10" fill="${C.wood}" ${S()}/>
      <rect x="32" y="28" width="132" height="28" rx="6" fill="#d9a877" ${S(3)}/>
      <rect x="32" y="62" width="132" height="28" rx="6" fill="#d9a877" ${S(3)}/>
      <rect x="32" y="96" width="132" height="28" rx="6" fill="#d9a877" ${S(3)}/>
      <ellipse cx="98" cy="42" rx="14" ry="4" fill="${C.greyDark}" stroke="${ink}" stroke-width="1.8"/>
      <ellipse cx="98" cy="76" rx="14" ry="4" fill="${C.greyDark}" stroke="${ink}" stroke-width="1.8"/>
      <ellipse cx="98" cy="110" rx="14" ry="4" fill="${C.greyDark}" stroke="${ink}" stroke-width="1.8"/>`,
  },

  hanger: {
    w: 166,
    h: 108,
    art: `
      <path d="M83 20 Q83 6 95 10" fill="none" ${S(5)}/>
      <path d="M83 20 L28 80 L138 80 Z" fill="none" ${S(7)} stroke="${C.brown}"/>
      <path d="M28 80 L138 80" fill="none" ${S(7)} stroke="${C.brown}"/>
      <path d="M46 80 L46 96 M120 80 L120 96" fill="none" ${S(4)} stroke="${C.ink}" opacity="0.5"/>`,
  },

  alarm: {
    w: 156,
    h: 138,
    art: `
      <circle cx="34" cy="30" r="16" fill="${C.sand}" ${S()}/>
      <circle cx="122" cy="30" r="16" fill="${C.sand}" ${S()}/>
      <circle cx="78" cy="74" r="45" fill="${C.redSoft}" ${S()}/>
      <circle cx="78" cy="74" r="34" fill="${C.cream}" ${S(3)}/>
      <path d="M78 74 L78 52 M78 74 L92 82" fill="none" ${S(4)}/>
      <circle cx="78" cy="74" r="3" fill="${ink}"/>
      <path d="M52 118 L44 128 M104 118 L112 128" fill="none" ${S(4)}/>`,
  },

  shelf: {
    w: 206,
    h: 146,
    art: `
      <rect x="12" y="88" width="182" height="16" rx="6" fill="${C.wood}" ${S()}/>
      <path d="M40 104 L40 122 L60 104 M166 104 L166 122 L146 104" fill="${C.brownDark}" ${S(3)}/>
      <rect x="34" y="44" width="18" height="44" rx="2" fill="${C.red}" ${S(2.6)}/>
      <rect x="56" y="38" width="16" height="50" rx="2" fill="${C.blue}" ${S(2.6)}/>
      <rect x="76" y="48" width="20" height="40" rx="2" fill="${C.yellow}" ${S(2.6)}/>
      <path d="M120 88 L120 56 Q120 46 132 46 Q144 46 144 56 L144 88" fill="${C.teal}" ${S(3)}/>
      <rect x="158" y="60" width="26" height="28" rx="4" fill="${C.cream}" ${S(2.6)}/>`,
  },

  slippers: {
    w: 186,
    h: 108,
    art: `
      <path d="M18 68 Q18 44 44 44 Q66 44 68 66 L68 80 Q68 88 58 88 L28 88 Q18 88 18 80 Z" fill="${C.redSoft}" ${S()}/>
      <ellipse cx="42" cy="58" rx="18" ry="10" fill="${C.cream}" opacity="0.85"/>
      <path d="M96 74 Q96 50 122 50 Q144 50 146 72 L146 86 Q146 94 136 94 L106 94 Q96 94 96 86 Z" fill="${C.redSoft}" ${S()}/>
      <ellipse cx="120" cy="64" rx="18" ry="10" fill="${C.cream}" opacity="0.85"/>`,
  },

  pajamas: {
    w: 184,
    h: 168,
    art: `
      <path d="M58 20 L78 20 Q91 30 104 20 L124 20 L148 50 L128 64 L128 102 L54 102 L54 64 L34 50 Z" fill="${C.blueSoft}" ${S()}/>
      <path d="M91 24 L91 100" stroke="${C.ink}" stroke-width="3" opacity="0.4"/>
      <circle cx="91" cy="44" r="3" fill="${C.cream}"/>
      <circle cx="91" cy="62" r="3" fill="${C.cream}"/>
      <circle cx="91" cy="80" r="3" fill="${C.cream}"/>
      <path d="M62 96 L66 114 L86 100 L94 114 L102 100 L122 114 L126 96" fill="none" stroke="${C.blue}" stroke-width="4" opacity="0.6"/>
      <path d="M54 108 L126 108 L126 154 L101 154 L90 132 L79 154 L54 154 Z" fill="${C.blueSoft}" ${S()}/>
      <path d="M58 120 L122 120" stroke="${C.white}" stroke-width="6" opacity="0.7"/>`,
  },

  stool: {
    w: 156,
    h: 146,
    art: `
      <ellipse cx="78" cy="46" rx="54" ry="19" fill="${C.wood}" ${S()}/>
      <path d="M40 56 L30 128 M78 64 L78 136 M116 56 L126 128" fill="none" ${S(9)} stroke="${C.brownDark}"/>
      <path d="M34 96 L122 96 M44 118 L112 118" fill="none" ${S(5)} stroke="${C.brown}"/>`,
  },

  comb: {
    w: 156,
    h: 114,
    art: `
      <rect x="16" y="14" width="122" height="28" rx="12" fill="${C.teal}" ${S()}/>
      ${Array.from({ length: 12 }, (_, i) => `<path d="M24 42 L24 ${66 + (i % 3) * 8}" stroke="${ink}" stroke-width="4" stroke-linecap="round"/>`).join('')}
      <path d="M26 24 L128 24" stroke="${C.white}" stroke-width="4" opacity="0.6"/>`,
  },

  calendar: {
    w: 152,
    h: 168,
    art: `
      <rect x="16" y="34" width="120" height="120" rx="10" fill="${C.white}" ${S()}/>
      <path d="M16 58 L136 58" stroke="${ink}" stroke-width="3"/>
      <rect x="16" y="34" width="120" height="26" fill="${C.red}" ${S()}/>
      <circle cx="52" cy="26" r="7" fill="none" ${S(3.4)}/>
      <circle cx="100" cy="26" r="7" fill="none" ${S(3.4)}/>
      <path d="M40 74 L112 74 M40 92 L112 92 M40 110 L112 110 M40 128 L112 128 M64 66 L64 140 M88 66 L88 140" stroke="${C.grey}" stroke-width="2.4"/>
      <circle cx="76" cy="101" r="9" fill="${C.redSoft}" opacity="0.9"/>`,
  },
};

const BATHROOM = {
  bathtub: {
    w: 216,
    h: 138,
    art: `
      <path d="M20 56 Q20 44 34 44 L182 44 Q196 44 196 58 L196 84 Q196 110 168 110 L48 110 Q20 110 20 84 Z" fill="${C.white}" ${S()}/>
      <path d="M188 44 L188 24 Q188 16 198 16 L210 16" fill="none" ${S(6)} stroke="${C.greyDark}"/>
      <circle cx="56" cy="56" r="10" fill="${C.bluePale}" ${S(2.4)}/>
      <circle cx="74" cy="50" r="7" fill="${C.bluePale}" ${S(2.4)}/>
      <circle cx="90" cy="58" r="6" fill="${C.bluePale}" ${S(2.2)}/>
      <path d="M36 110 L34 126 M180 110 L182 126" fill="none" ${S(6)} stroke="${C.greyDark}"/>`,
  },

  shower: {
    w: 172,
    h: 188,
    art: `
      <path d="M30 26 L30 62" fill="none" ${S(8)} stroke="${C.greyDark}"/>
      <path d="M30 26 L92 26 Q108 26 108 42" fill="none" ${S(8)} stroke="${C.greyDark}"/>
      <path d="M84 42 L124 42 L142 70 L66 70 Z" fill="${C.grey}" ${S()}/>
      <circle cx="92" cy="54" r="2.2" fill="${C.white}"/>
      <circle cx="104" cy="54" r="2.2" fill="${C.white}"/>
      <circle cx="116" cy="54" r="2.2" fill="${C.white}"/>
      <g stroke="${C.blueSoft}" stroke-width="5" stroke-linecap="round" opacity="0.9">
        <path d="M78 84 L74 108 M96 84 L96 116 M114 84 L118 108 M132 84 L136 100"/>
        <path d="M86 126 L82 146 M104 132 L104 156 M122 122 L126 142"/>
      </g>`,
  },

  towel: {
    w: 178,
    h: 158,
    art: `
      <path d="M14 24 L164 24" stroke="${C.greyDark}" stroke-width="7" stroke-linecap="round"/>
      <path d="M34 24 L146 24 L146 140 L90 124 L34 140 Z" fill="${C.blueSoft}" ${S()}/>
      <path d="M42 44 L138 44 M42 116 L90 108 L138 116" stroke="${C.white}" stroke-width="5" opacity="0.7"/>`,
  },

  soap: {
    w: 166,
    h: 108,
    art: `
      <rect x="30" y="42" width="104" height="44" rx="21" fill="${C.mint}" ${S()}/>
      <path d="M52 54 Q64 48 80 52" fill="none" stroke="${C.white}" stroke-width="4" opacity="0.8"/>
      <circle cx="120" cy="28" r="9" fill="${C.bluePale}" ${S(2.4)}/>
      <circle cx="140" cy="18" r="6" fill="${C.bluePale}" ${S(2.2)}/>
      <circle cx="104" cy="16" r="5" fill="${C.bluePale}" ${S(2)}/>`,
  },

  toothbrush: {
    w: 162,
    h: 126,
    art: `
      <rect x="14" y="76" width="96" height="16" rx="8" fill="${C.teal}" ${S()}/>
      <path d="M26 84 L84 84" stroke="${C.white}" stroke-width="4" opacity="0.6"/>
      <rect x="104" y="66" width="44" height="24" rx="10" fill="${C.white}" ${S()}/>
      <g stroke="${C.blueSoft}" stroke-width="4" stroke-linecap="round">
        <path d="M113 66 L113 52 M126 66 L126 50 M139 66 L139 52"/>
      </g>`,
  },

  toothpaste: {
    w: 124,
    h: 168,
    art: `
      <rect x="44" y="16" width="36" height="18" rx="5" fill="${C.teal}" ${S(2.6)}/>
      <path d="M38 34 L86 34 L94 128 L30 128 Z" fill="${C.white}" ${S()}/>
      <path d="M36 52 L88 52 M34 96 L92 96" stroke="${C.red}" stroke-width="6" opacity="0.85"/>
      <path d="M36 62 L88 62 M34 106 L92 106" stroke="${C.blue}" stroke-width="6" opacity="0.85"/>
      <path d="M30 128 L94 128 L88 150 L36 150 Z" fill="${C.cream}" ${S(2.6)}/>`,
  },

  shampoo: {
    w: 122,
    h: 168,
    art: `
      <rect x="43" y="14" width="36" height="26" rx="6" fill="${C.lilac}" ${S()}/>
      <rect x="28" y="40" width="66" height="112" rx="16" fill="${C.purple}" ${S()}/>
      <rect x="36" y="78" width="50" height="40" rx="7" fill="${C.cream}" ${S(2.6)}/>
      <path d="M44 96 Q52 88 60 96 Q68 104 76 96" fill="none" stroke="${C.blue}" stroke-width="3"/>`,
  },

  sponge: {
    w: 166,
    h: 112,
    art: `
      <rect x="22" y="32" width="122" height="64" rx="18" fill="${C.yellow}" ${S()}/>
      <path d="M34 44 L132 44" stroke="${C.sand}" stroke-width="6" opacity="0.7"/>
      <circle cx="56" cy="64" r="4" fill="${C.sand}" opacity="0.8"/>
      <circle cx="80" cy="78" r="4" fill="${C.sand}" opacity="0.8"/>
      <circle cx="104" cy="60" r="4" fill="${C.sand}" opacity="0.8"/>
      <circle cx="124" cy="80" r="4" fill="${C.sand}" opacity="0.8"/>`,
  },

  faucet: {
    w: 176,
    h: 128,
    art: `
      <rect x="12" y="48" width="26" height="34" rx="6" fill="${C.greyDark}" ${S()}/>
      <path d="M36 64 L88 64" fill="none" ${S(14)} stroke="${C.greyDark}"/>
      <path d="M88 64 Q110 64 110 86 L110 98" fill="none" ${S(14)} stroke="${C.greyDark}"/>
      <circle cx="25" cy="96" r="11" fill="${C.grey}" ${S(3)}/>
      <path d="M25 88 L25 104 M17 96 L33 96" stroke="${C.greyDark}" stroke-width="4"/>
      <circle cx="110" cy="108" r="5" fill="${C.blueSoft}"/>
      <circle cx="110" cy="122" r="3.6" fill="${C.blueSoft}"/>`,
  },

  toilet: {
    w: 172,
    h: 168,
    art: `
      <rect x="44" y="18" width="86" height="46" rx="10" fill="${C.white}" ${S()}/>
      <rect x="86" y="28" width="24" height="9" rx="4" fill="${C.grey}" ${S(2.2)}/>
      <ellipse cx="87" cy="82" rx="56" ry="20" fill="${C.white}" ${S()}/>
      <path d="M34 82 Q34 136 56 148 L118 148 Q140 136 140 82" fill="${C.white}" ${S()}/>
      <ellipse cx="87" cy="84" rx="38" ry="11" fill="${C.bluePale}" opacity="0.8"/>
      <ellipse cx="87" cy="152" rx="44" ry="8" fill="${C.grey}" opacity="0.5"/>`,
  },

  sink: {
    w: 186,
    h: 148,
    art: `
      <rect x="14" y="50" width="158" height="18" rx="7" fill="${C.white}" ${S()}/>
      <path d="M42 68 L144 68 Q138 116 93 116 Q48 116 42 68 Z" fill="${C.white}" ${S()}/>
      <path d="M93 50 L93 28 Q93 20 104 20 L114 20" fill="none" ${S(7)} stroke="${C.greyDark}"/>
      <path d="M58 84 Q93 94 128 84" fill="none" stroke="${C.bluePale}" stroke-width="5" opacity="0.8"/>`,
  },

  tissue: {
    w: 146,
    h: 146,
    art: `
      <path d="M20 70 L126 70 L136 134 L10 134 Z" fill="${C.blueSoft}" ${S()}/>
      <path d="M46 70 Q58 30 76 22 Q96 30 96 70" fill="${C.white}" ${S()}/>
      <path d="M76 26 Q88 34 92 70" fill="none" stroke="${C.grey}" stroke-width="3" opacity="0.6"/>
      <ellipse cx="73" cy="70" rx="26" ry="7" fill="${C.blue}"/>
      <path d="M44 106 L108 106" stroke="${C.white}" stroke-width="4" opacity="0.7"/>`,
  },
};

const BREAKFAST = {
  jam: {
    w: 152,
    h: 138,
    art: `
      <rect x="30" y="46" width="92" height="78" rx="16" fill="${C.redSoft}" ${S()}/>
      <rect x="36" y="24" width="80" height="24" rx="8" fill="${C.red}" ${S()}/>
      <rect x="48" y="66" width="56" height="40" rx="7" fill="${C.cream}" ${S(2.6)}/>
      <circle cx="70" cy="82" r="8" fill="${C.red}" ${S(2.2)}/>
      <path d="M70 74 Q74 68 80 72" fill="none" stroke="${C.greenDark}" stroke-width="3"/>`,
  },

  cereal: {
    w: 170,
    h: 148,
    art: `
      <ellipse cx="85" cy="66" rx="64" ry="16" fill="${C.cream}" ${S()}/>
      <path d="M20 66 L150 66 Q142 116 85 116 Q28 116 20 66 Z" fill="${C.white}" ${S()}/>
      <g fill="${C.sand}" ${S(2.2)}>
        <ellipse cx="56" cy="52" rx="9" ry="6" transform="rotate(-16 56 52)"/>
        <ellipse cx="84" cy="44" rx="9" ry="6" transform="rotate(12 84 44)"/>
        <ellipse cx="112" cy="52" rx="9" ry="6" transform="rotate(-8 112 52)"/>
        <ellipse cx="70" cy="62" rx="9" ry="6" transform="rotate(6 70 62)"/>
        <ellipse cx="100" cy="62" rx="9" ry="6" transform="rotate(-14 100 62)"/>
      </g>`,
  },

  pancake: {
    w: 174,
    h: 128,
    art: `
      <ellipse cx="87" cy="100" rx="76" ry="18" fill="${C.white}" ${S()}/>
      <ellipse cx="87" cy="84" rx="48" ry="13" fill="${C.sand}" ${S()}/>
      <ellipse cx="87" cy="70" rx="46" ry="13" fill="${C.sand}" ${S()}/>
      <ellipse cx="87" cy="56" rx="44" ry="13" fill="${C.sand}" ${S()}/>
      <rect x="72" y="34" width="26" height="20" rx="4" fill="${C.yellow}" ${S(2.4)}/>
      <path d="M52 58 Q60 74 76 70 Q92 66 96 56" fill="none" stroke="${C.brown}" stroke-width="6" stroke-linecap="round"/>`,
  },

  toast: {
    w: 152,
    h: 138,
    art: `
      <path d="M26 48 Q26 24 48 24 Q60 14 76 24 Q98 14 110 30 Q124 34 124 54 L124 106 Q124 118 112 118 L38 118 Q26 118 26 106 Z" fill="${C.sand}" ${S()}/>
      <path d="M34 46 Q34 32 50 32 Q62 24 76 32 Q94 24 106 36 Q116 40 116 54 L116 104 Q116 110 110 110 L40 110 Q34 110 34 104 Z" fill="${C.cream}" opacity="0.55"/>
      <rect x="62" y="52" width="30" height="22" rx="4" fill="${C.yellow}" ${S(2.4)}/>`,
  },

  bacon: {
    w: 186,
    h: 108,
    art: `
      <path d="M16 64 Q44 38 68 60 Q92 82 116 58 Q140 34 166 56" fill="none" ${S(26)} stroke="${C.redSoft}"/>
      <path d="M20 84 Q48 58 72 80 Q96 102 120 78 Q144 54 170 76" fill="none" ${S(26)} stroke="${C.redSoft}"/>
      <path d="M16 64 Q44 38 68 60 Q92 82 116 58 Q140 34 166 56" fill="none" stroke="${C.red}" stroke-width="6" stroke-dasharray="18 16" opacity="0.55"/>
      <path d="M20 84 Q48 58 72 80 Q96 102 120 78 Q144 54 170 76" fill="none" stroke="${C.red}" stroke-width="6" stroke-dasharray="18 16" opacity="0.55"/>
      <path d="M16 64 Q44 38 68 60 Q92 82 116 58 Q140 34 166 56" fill="none" stroke="${C.cream}" stroke-width="4" opacity="0.75"/>
      <path d="M20 84 Q48 58 72 80 Q96 102 120 78 Q144 54 170 76" fill="none" stroke="${C.cream}" stroke-width="4" opacity="0.75"/>`,
  },

  sausage: {
    w: 178,
    h: 108,
    art: `
      <ellipse cx="66" cy="62" rx="48" ry="17" transform="rotate(-8 66 62)" fill="${C.brown}" ${S()}/>
      <ellipse cx="112" cy="78" rx="48" ry="17" transform="rotate(6 112 78)" fill="${C.brown}" ${S()}/>
      <path d="M28 54 L34 50 M100 76 L106 72" stroke="${C.brownDark}" stroke-width="4" opacity="0.7"/>`,
  },

  honey: {
    w: 142,
    h: 158,
    art: `
      <path d="M34 62 Q34 52 44 52 L96 52 Q106 52 106 62 L106 112 Q106 130 88 130 L52 130 Q34 130 34 112 Z" fill="${C.sand}" ${S()}/>
      <rect x="38" y="32" width="64" height="22" rx="7" fill="${C.orange}" ${S()}/>
      <path d="M106 44 Q126 26 130 48 L120 64" fill="none" ${S(5)} stroke="${C.brownDark}"/>
      <circle cx="70" cy="88" r="14" fill="none" stroke="${C.brownDark}" stroke-width="3"/>
      <path d="M70 76 L82 82 L82 94 L70 100 L58 94 L58 82 Z" fill="${C.yellow}" opacity="0.8"/>`,
  },

  yogurt: {
    w: 142,
    h: 158,
    art: `
      <rect x="32" y="40" width="78" height="14" rx="6" fill="${C.blueSoft}" ${S()}/>
      <path d="M36 54 L106 54 L98 132 L44 132 Z" fill="${C.white}" ${S()}/>
      <path d="M58 78 Q66 70 74 78 Q82 86 90 80" fill="none" stroke="${C.redSoft}" stroke-width="7" stroke-linecap="round"/>
      <circle cx="62" cy="100" r="5" fill="${C.redSoft}"/>
      <circle cx="84" cy="108" r="4" fill="${C.redSoft}"/>
      <path d="M110 30 Q126 40 118 62" fill="none" ${S(4)} stroke="${C.greyDark}"/>`,
  },

  waffle: {
    w: 174,
    h: 130,
    art: `
      <rect x="22" y="24" width="130" height="84" rx="18" fill="${C.sand}" ${S()}/>
      <rect x="34" y="36" width="106" height="60" rx="10" fill="none" stroke="${C.brownDark}" stroke-width="3" opacity="0.6"/>
      <path d="M60 36 L60 96 M86 36 L86 96 M112 36 L112 96 M34 56 L140 56 M34 76 L140 76" stroke="${C.brownDark}" stroke-width="3" opacity="0.6"/>
      <rect x="70" y="20" width="24" height="16" rx="3" fill="${C.yellow}" ${S(2.2)}/>
      <path d="M44 30 Q62 22 84 26 Q108 30 126 24" fill="none" stroke="${C.brown}" stroke-width="4" opacity="0.65"/>`,
  },

  muffin: {
    w: 154,
    h: 144,
    art: `
      <path d="M30 80 L124 80 L110 134 L44 134 Z" fill="${C.blueSoft}" ${S()}/>
      <path d="M44 82 L40 130 M60 82 L58 132 M78 82 L78 132 M96 82 L96 130 M112 82 L116 130" stroke="${C.blue}" stroke-width="2.6" opacity="0.6"/>
      <path d="M24 80 Q22 32 76 28 Q130 32 128 80 Z" fill="${C.brown}" ${S()}/>
      <circle cx="56" cy="54" r="4" fill="${C.brownDark}"/>
      <circle cx="82" cy="44" r="4" fill="${C.brownDark}"/>
      <circle cx="104" cy="58" r="4" fill="${C.brownDark}"/>`,
  },

  donut: {
    w: 166,
    h: 128,
    art: `
      <circle cx="83" cy="66" r="48" fill="${C.sand}" ${S()}/>
      <circle cx="83" cy="60" r="44" fill="${C.redSoft}" ${S(2.6)}/>
      <circle cx="83" cy="58" r="16" fill="${C.cream}" ${S(3)}/>
      <g stroke-linecap="round" stroke-width="4">
        <path d="M50 44 L58 38" stroke="${C.blue}"/>
        <path d="M108 40 L116 46" stroke="${C.greenDark}"/>
        <path d="M64 74 L72 70" stroke="${C.yellow}"/>
        <path d="M100 80 L108 74" stroke="${C.blue}"/>
        <path d="M42 66 L48 62" stroke="${C.greenDark}"/>
        <path d="M122 66 L128 60" stroke="${C.yellow}"/>
      </g>`,
  },

  porridge: {
    w: 174,
    h: 128,
    art: `
      <ellipse cx="84" cy="62" rx="64" ry="14" fill="${C.cream}" ${S()}/>
      <path d="M20 62 L148 62 Q140 110 84 110 Q28 110 20 62 Z" fill="${C.white}" ${S()}/>
      <path d="M46 58 Q62 50 78 56 Q94 62 108 54" fill="none" stroke="${C.sand}" stroke-width="4" stroke-linecap="round"/>
      <path d="M124 42 Q138 30 144 44 L132 62" fill="none" ${S(5)} stroke="${C.greyDark}"/>`,
  },
};

const DRINKS = {
  water: {
    w: 136,
    h: 166,
    art: `
      <path d="M34 38 L102 38 L94 140 Q92 152 80 152 L56 152 Q44 152 42 140 Z" fill="${C.bluePale}" ${S()}/>
      <path d="M38 72 L98 72 L92 140 Q90 148 80 148 L56 148 Q46 148 44 140 Z" fill="${C.blueSoft}"/>
      <path d="M44 78 L92 78" stroke="${C.white}" stroke-width="4" opacity="0.8"/>
      <circle cx="66" cy="104" r="4" fill="${C.white}" opacity="0.7"/>
      <circle cx="78" cy="122" r="3" fill="${C.white}" opacity="0.7"/>`,
  },

  lemonade: {
    w: 144,
    h: 172,
    art: `
      <path d="M36 40 L108 40 L100 142 Q98 154 86 154 L58 154 Q46 154 44 142 Z" fill="${C.yellow}" opacity="0.55" ${S()}/>
      <path d="M40 70 L104 70 L98 142 Q96 150 86 150 L58 150 Q48 150 46 142 Z" fill="${C.yellow}" opacity="0.8"/>
      <path d="M104 34 L118 10" stroke="${C.red}" stroke-width="7" stroke-linecap="round"/>
      <circle cx="100" cy="46" r="15" fill="${C.yellow}" ${S(2.6)}/>
      <path d="M100 31 L100 61 M85 46 L115 46" stroke="${C.white}" stroke-width="3" opacity="0.8"/>`,
  },

  soda: {
    w: 136,
    h: 168,
    art: `
      <rect x="36" y="30" width="64" height="120" rx="14" fill="${C.red}" ${S()}/>
      <ellipse cx="68" cy="30" rx="32" ry="8" fill="${C.grey}" ${S(3)}/>
      <path d="M36 70 Q68 84 100 70 L100 90 Q68 104 36 90 Z" fill="${C.white}" opacity="0.85"/>
      <circle cx="56" cy="112" r="4" fill="${C.white}" opacity="0.6"/>
      <circle cx="80" cy="124" r="3" fill="${C.white}" opacity="0.6"/>
      <circle cx="68" cy="140" r="3.4" fill="${C.white}" opacity="0.6"/>
      <circle cx="88" cy="16" r="5" fill="${C.white}" opacity="0.6"/>`,
  },

  milkshake: {
    w: 148,
    h: 184,
    art: `
      <path d="M38 56 L110 56 L100 158 Q98 170 86 170 L62 170 Q50 170 48 158 Z" fill="${C.redSoft}" opacity="0.85" ${S()}/>
      <path d="M34 56 Q38 34 60 30 Q74 26 88 32 Q108 36 112 56 Z" fill="${C.cream}" ${S()}/>
      <circle cx="74" cy="26" r="10" fill="${C.white}" ${S(2.6)}/>
      <circle cx="54" cy="32" r="8" fill="${C.white}" ${S(2.6)}/>
      <circle cx="94" cy="34" r="8" fill="${C.white}" ${S(2.6)}/>
      <circle cx="74" cy="14" r="7" fill="${C.red}" ${S(2.4)}/>
      <path d="M84 40 L104 4" stroke="${C.blue}" stroke-width="8" stroke-linecap="round"/>`,
  },

  hotchocolate: {
    w: 152,
    h: 162,
    art: `
      <path d="M28 56 L112 56 L106 138 Q104 150 92 150 L48 150 Q36 150 34 138 Z" fill="${C.white}" ${S()}/>
      <ellipse cx="70" cy="57" rx="39" ry="9" fill="${C.brown}" ${S(2.6)}/>
      <path d="M112 74 Q134 74 134 92 Q134 110 112 110" fill="none" ${S(7)} stroke="${C.ink}"/>
      <g fill="${C.cream}" ${S(2)}><rect x="52" y="46" width="12" height="10" rx="2"/><rect x="72" y="44" width="12" height="10" rx="2"/><rect x="62" y="34" width="12" height="10" rx="2"/></g>
      <g stroke="${C.grey}" stroke-width="3.4" fill="none" opacity="0.7"><path d="M52 26 Q46 18 52 10"/><path d="M72 22 Q66 14 72 6"/><path d="M92 26 Q86 18 92 10"/></g>`,
  },

  coconut: {
    w: 152,
    h: 152,
    art: `
      <circle cx="72" cy="88" r="46" fill="${C.brown}" ${S()}/>
      <path d="M40 56 Q56 44 72 48 Q88 44 104 56" fill="none" stroke="${C.brownDark}" stroke-width="4" opacity="0.7"/>
      <ellipse cx="72" cy="62" rx="16" ry="7" fill="${C.brownDark}" ${S(2.4)}/>
      <path d="M86 58 L112 22" stroke="${C.red}" stroke-width="7" stroke-linecap="round"/>
      <path d="M96 60 L124 34" stroke="${C.red}" stroke-width="4" stroke-linecap="round" opacity="0.7"/>
      <circle cx="58" cy="88" r="3" fill="${C.brownDark}"/>
      <circle cx="86" cy="88" r="3" fill="${C.brownDark}"/>
      <path d="M64 104 Q72 110 80 104" fill="none" stroke="${C.brownDark}" stroke-width="3"/>`,
  },

  bubbletea: {
    w: 148,
    h: 188,
    art: `
      <path d="M36 54 L112 54 L104 158 Q102 172 88 172 L60 172 Q46 172 44 158 Z" fill="${C.cream}" ${S()}/>
      <path d="M40 88 L108 88 L103 158 Q101 168 88 168 L60 168 Q47 168 45 158 Z" fill="${C.sand}" opacity="0.75"/>
      <g fill="${C.ink}"><circle cx="60" cy="150" r="5"/><circle cx="76" cy="156" r="5"/><circle cx="92" cy="150" r="5"/><circle cx="68" cy="138" r="4.4"/><circle cx="86" cy="140" r="4.4"/><circle cx="100" cy="160" r="4"/></g>
      <path d="M88 46 L108 8" stroke="${C.red}" stroke-width="9" stroke-linecap="round"/>
      <path d="M32 54 Q36 38 54 34 L94 34 Q110 38 114 54 Z" fill="${C.blueSoft}" ${S()}/>`,
  },

  cola: {
    w: 136,
    h: 168,
    art: `
      <path d="M50 30 L86 30 L86 46 Q98 54 98 70 L98 142 Q98 154 86 154 L50 154 Q38 154 38 142 L38 70 Q38 54 50 46 Z" fill="${C.brownDark}" ${S()}/>
      <rect x="46" y="18" width="44" height="14" rx="4" fill="${C.red}" ${S(2.6)}/>
      <rect x="38" y="82" width="60" height="30" fill="${C.red}" ${S(2.4)}/>
      <path d="M46 97 Q58 88 70 97 Q82 106 92 96" fill="none" stroke="${C.white}" stroke-width="3.4"/>`,
  },

  soymilk: {
    w: 142,
    h: 178,
    art: `
      <path d="M36 48 L106 48 L106 160 Q106 170 96 170 L46 170 Q36 170 36 160 Z" fill="${C.white}" ${S()}/>
      <path d="M36 48 L71 16 L106 48 Z" fill="${C.yellow}" ${S()}/>
      <path d="M71 16 L71 8" stroke="${C.greyDark}" stroke-width="4"/>
      <path d="M36 84 L106 84 L106 128 L36 128 Z" fill="${C.yellow}" opacity="0.8"/>
      <ellipse cx="58" cy="106" rx="8" ry="5" transform="rotate(-18 58 106)" fill="${C.brown}"/>
      <ellipse cx="82" cy="112" rx="8" ry="5" transform="rotate(12 82 112)" fill="${C.brown}"/>`,
  },

  cider: {
    w: 144,
    h: 172,
    art: `
      <path d="M36 40 L108 40 L100 142 Q98 154 86 154 L58 154 Q46 154 44 142 Z" fill="${C.sand}" opacity="0.55" ${S()}/>
      <path d="M40 70 L104 70 L98 142 Q96 150 86 150 L58 150 Q48 150 46 142 Z" fill="${C.sand}" opacity="0.9"/>
      <circle cx="104" cy="42" r="14" fill="${C.red}" ${S(2.6)}/>
      <path d="M104 28 Q104 18 112 14" fill="none" stroke="${C.greenDark}" stroke-width="4"/>
      <path d="M40 96 L102 96" stroke="${C.white}" stroke-width="4" opacity="0.6"/>`,
  },

  smoothie: {
    w: 146,
    h: 182,
    art: `
      <path d="M38 54 L110 54 L102 158 Q100 172 86 172 L60 172 Q46 172 44 158 Z" fill="${C.redSoft}" ${S()}/>
      <path d="M40 92 L108 92 L102 158 Q100 168 86 168 L60 168 Q46 168 44 158 Z" fill="${C.orange}" opacity="0.8"/>
      <path d="M86 44 L104 8" stroke="${C.greenDark}" stroke-width="8" stroke-linecap="round"/>
      <circle cx="112" cy="48" r="12" fill="${C.orange}" ${S(2.6)}/>
      <path d="M112 36 Q112 28 120 24" fill="none" stroke="${C.greenDark}" stroke-width="3.4"/>
      <path d="M48 110 L96 110" stroke="${C.white}" stroke-width="4" opacity="0.6"/>`,
  },

  straw: {
    w: 126,
    h: 146,
    art: `
      <path d="M30 126 L88 24" stroke="${C.white}" stroke-width="15" stroke-linecap="round"/>
      <path d="M30 126 L88 24" stroke="${C.red}" stroke-width="15" stroke-linecap="butt" stroke-dasharray="9 11" opacity="0.95"/>
      <path d="M30 126 L88 24" stroke="${ink}" stroke-width="1.6" opacity="0.25"/>`,
  },
};

export const BATCH4 = { ...TRANSPORT, ...BEDROOM, ...BATHROOM, ...BREAKFAST, ...DRINKS };
