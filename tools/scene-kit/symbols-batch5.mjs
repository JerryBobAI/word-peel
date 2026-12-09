// 批次 5 符号：学校 / 音乐 / 运动 / 太空
import { C } from './palette.mjs';

const ink = C.ink;
const S = (w = 3.4) => `stroke="${ink}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;

const SCHOOL = {
  school: {
    w: 240,
    h: 170,
    art: `
      <path d="M120 20 L120 2" stroke="${C.greyDark}" stroke-width="3.4"/>
      <path d="M121 4 L144 10 L121 17 Z" fill="${C.red}" ${S(2.2)}/>
      <rect x="26" y="66" width="188" height="96" rx="6" fill="#f4d9c2" ${S()}/>
      <path d="M20 68 L120 20 L220 68 Z" fill="${C.red}" ${S()}/>
      <circle cx="120" cy="48" r="14" fill="${C.white}" ${S(2.8)}/>
      <path d="M120 48 L120 39 M120 48 L126 52" stroke="${ink}" stroke-width="2.4" stroke-linecap="round"/>
      <rect x="100" y="86" width="40" height="14" rx="4" fill="${C.cream}" ${S(2.2)}/>
      <rect x="104" y="112" width="32" height="50" rx="3" fill="${C.brown}" ${S(3)}/>
      <g fill="${C.bluePale}" ${S(2.6)}>
        <rect x="44" y="96" width="26" height="28" rx="3"/>
        <rect x="78" y="96" width="14" height="28" rx="3"/>
        <rect x="136" y="96" width="14" height="28" rx="3"/>
        <rect x="158" y="96" width="26" height="28" rx="3"/>
      </g>
      <rect x="14" y="158" width="212" height="10" rx="4" fill="${C.grey}"/>`,
  },

  chalk: {
    w: 150,
    h: 98,
    art: `
      <g transform="rotate(-14 75 48)">
        <rect x="24" y="28" width="102" height="32" rx="16" fill="${C.cream}" ${S(4.4)}/>
        <rect x="46" y="28" width="36" height="32" fill="${C.blueSoft}"/>
        <path d="M54 40 L74 40" stroke="${C.white}" stroke-width="3"/>
        <path d="M36 34 L42 34" stroke="${C.white}" stroke-width="3" opacity="0.9"/>
      </g>
      <g fill="${C.grey}" opacity="0.55">
        <circle cx="30" cy="82" r="3.4"/>
        <circle cx="40" cy="90" r="2.6"/>
        <circle cx="22" cy="88" r="2.2"/>
      </g>`,
  },

  uniform: {
    w: 182,
    h: 170,
    art: `
      <path d="M62 22 L82 22 Q91 32 100 22 L120 22 L140 50 L122 62 L122 96 L60 96 L60 62 L42 50 Z" fill="${C.white}" ${S()}/>
      <path d="M82 22 L91 40 L100 22" fill="none" ${S(3)} stroke="${C.blueSoft}"/>
      <circle cx="91" cy="50" r="2.6" fill="${C.blueSoft}"/>
      <circle cx="91" cy="66" r="2.6" fill="${C.blueSoft}"/>
      <circle cx="91" cy="82" r="2.6" fill="${C.blueSoft}"/>
      <path d="M60 106 L122 106 L134 154 L48 154 Z" fill="${C.blue}" ${S()}/>
      <path d="M74 110 L71 150 M91 110 L91 150 M108 110 L111 150" stroke="${C.bluePale}" stroke-width="3" opacity="0.6"/>`,
  },

  notebook: {
    w: 162,
    h: 186,
    art: `
      <rect x="30" y="12" width="112" height="160" rx="8" fill="${C.white}" ${S()}/>
      <rect x="20" y="12" width="22" height="160" rx="7" fill="${C.blueSoft}" ${S(3)}/>
      <g fill="none" ${S(2.6)}>
        ${Array.from({ length: 8 }, (_, i) => `<circle cx="40" cy="${26 + i * 18}" r="5"/>`).join('')}
      </g>
      <g stroke="${C.bluePale}" stroke-width="3">
        ${Array.from({ length: 6 }, (_, i) => `<path d="M62 ${40 + i * 20} L128 ${40 + i * 20}"/>`).join('')}
      </g>
      <path d="M56 26 L56 158" stroke="${C.redSoft}" stroke-width="2.4" opacity="0.8"/>`,
  },

  marker: {
    w: 152,
    h: 100,
    art: `
      <rect x="16" y="34" width="86" height="32" rx="9" fill="${C.red}" ${S()}/>
      <rect x="18" y="44" width="30" height="12" fill="${C.white}" opacity="0.55"/>
      <rect x="98" y="32" width="26" height="36" rx="5" fill="${C.greyDark}" ${S()}/>
      <path d="M124 42 L144 50 L124 58 Z" fill="${C.grey}" ${S(3)}/>`,
  },

  scissors: {
    w: 172,
    h: 124,
    art: `
      <g fill="none" ${S()}>
        <circle cx="34" cy="34" r="15"/>
        <circle cx="34" cy="90" r="15"/>
      </g>
      <path d="M46 42 L120 74 L142 88 L126 94 L120 74" fill="${C.grey}" ${S(3)}/>
      <path d="M46 82 L120 50 L142 36 L126 30 L120 50" fill="${C.grey}" ${S(3)}/>
      <circle cx="86" cy="62" r="5" fill="${C.greyDark}" ${S(2.2)}/>`,
  },

  glue: {
    w: 142,
    h: 168,
    art: `
      <rect x="38" y="38" width="64" height="112" rx="14" fill="${C.white}" ${S()}/>
      <rect x="48" y="18" width="44" height="24" rx="5" fill="${C.orange}" ${S()}/>
      <path d="M62 18 L62 6 L78 6 L78 18" fill="none" ${S(3)} stroke="${C.orange}"/>
      <rect x="46" y="76" width="48" height="42" rx="6" fill="${C.cream}" ${S(2.6)}/>
      <path d="M70 88 Q78 96 70 104 Q62 96 70 88 Z" fill="${C.blue}"/>`,
  },

  bell: {
    w: 154,
    h: 150,
    art: `
      <circle cx="77" cy="16" r="7" fill="${C.greyDark}" ${S(2.4)}/>
      <path d="M28 96 Q28 40 77 36 Q126 40 126 96 Z" fill="${C.yellow}" ${S()}/>
      <rect x="18" y="94" width="118" height="15" rx="7" fill="${C.yellow}" ${S()}/>
      <circle cx="77" cy="120" r="9" fill="${C.greyDark}" ${S(2.6)}/>
      <path d="M46 78 Q50 56 70 48" fill="none" stroke="${C.white}" stroke-width="5" opacity="0.7"/>`,
  },

  locker: {
    w: 154,
    h: 186,
    art: `
      <rect x="20" y="10" width="114" height="164" rx="8" fill="#8fb4c9" ${S()}/>
      <rect x="20" y="10" width="114" height="22" fill="#7aa3ba" ${S()}/>
      <g stroke="${ink}" stroke-width="2.6" opacity="0.55">
        <path d="M34 46 L120 46 M34 56 L120 56 M34 66 L120 66 M34 76 L120 76"/>
      </g>
      <rect x="110" y="92" width="10" height="30" rx="4" fill="${C.greyDark}" ${S(2.2)}/>
      <circle cx="115" cy="136" r="5" fill="${C.greyDark}" ${S(2)}/>
      <rect x="38" y="94" width="30" height="20" rx="3" fill="${C.cream}" ${S(2.2)}/>`,
  },

  globe: {
    w: 166,
    h: 168,
    art: `
      <circle cx="78" cy="64" r="46" fill="${C.blueSoft}" ${S()}/>
      <path d="M52 42 Q66 34 76 46 Q62 56 52 42 Z" fill="${C.green}"/>
      <path d="M86 62 Q102 54 108 70 Q96 82 86 62 Z" fill="${C.green}"/>
      <path d="M62 84 Q74 78 80 90 Q68 96 62 84 Z" fill="${C.green}"/>
      <path d="M78 18 Q98 64 78 110 Q58 64 78 18" fill="none" stroke="${C.white}" stroke-width="3" opacity="0.6"/>
      <path d="M40 118 Q78 148 116 118" fill="none" ${S(5)} stroke="${C.brownDark}"/>
      <path d="M78 110 L78 144" fill="none" ${S(5)} stroke="${C.brownDark}"/>
      <ellipse cx="78" cy="150" rx="26" ry="7" fill="${C.wood}" ${S(2.6)}/>`,
  },

  map: {
    w: 178,
    h: 138,
    art: `
      <path d="M18 34 L62 20 L112 36 L160 22 L160 104 L112 118 L62 102 L18 116 Z" fill="${C.cream}" ${S()}/>
      <path d="M62 20 L62 102 M112 36 L112 118" stroke="${ink}" stroke-width="2.2" opacity="0.4"/>
      <path d="M36 88 Q62 60 90 76 Q120 92 142 52" fill="none" stroke="${C.red}" stroke-width="3.4" stroke-dasharray="9 7"/>
      <circle cx="36" cy="88" r="5" fill="${C.red}"/>
      <circle cx="142" cy="52" r="5" fill="${C.red}"/>`,
  },

  homework: {
    w: 162,
    h: 182,
    art: `
      <rect x="30" y="14" width="102" height="152" rx="6" fill="${C.white}" ${S()}/>
      <g stroke="${C.grey}" stroke-width="3">
        <path d="M46 42 L118 42 M46 60 L118 60 M46 78 L118 78 M46 96 L100 96"/>
      </g>
      <path d="M48 118 L62 134 L94 94" fill="none" stroke="${C.greenDark}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
      <g transform="rotate(38 122 128)">
        <rect x="116" y="100" width="13" height="52" fill="${C.yellow}" ${S(2.6)}/>
        <path d="M116 152 L122.5 168 L129 152 Z" fill="${C.sand}" ${S(2.6)}/>
        <rect x="116" y="100" width="13" height="8" fill="${C.redSoft}"/>
      </g>`,
  },
};

const MUSIC = {
  piano: {
    w: 222,
    h: 154,
    art: `
      <rect x="20" y="28" width="182" height="88" rx="8" fill="${C.brownDark}" ${S()}/>
      <path d="M20 58 L202 58" stroke="${C.brown}" stroke-width="3" opacity="0.7"/>
      <rect x="30" y="84" width="162" height="32" fill="${C.white}" ${S(3)}/>
      <g fill="${C.ink}">
        ${Array.from({ length: 8 }, (_, i) => `<rect x="${40 + i * 19}" y="84" width="8" height="19"/>`).join('')}
      </g>
      <rect x="40" y="116" width="14" height="30" fill="${C.brownDark}" ${S(2.6)}/>
      <rect x="168" y="116" width="14" height="30" fill="${C.brownDark}" ${S(2.6)}/>`,
  },

  guitar: {
    w: 174,
    h: 194,
    art: `
      <g transform="rotate(-18 87 97)">
        <path d="M87 120 Q58 120 54 152 Q50 186 87 186 Q124 186 120 152 Q116 120 87 120 Z" fill="${C.orange}" ${S()}/>
        <rect x="79" y="30" width="16" height="94" fill="${C.brown}" ${S(3)}/>
        <rect x="71" y="8" width="32" height="26" rx="5" fill="${C.brownDark}" ${S(3)}/>
        <circle cx="87" cy="150" r="16" fill="${C.brownDark}" ${S(2.6)}/>
        <g stroke="${C.cream}" stroke-width="1.8" opacity="0.85">
          <path d="M82 32 L82 178 M87 32 L87 178 M92 32 L92 178"/>
        </g>
        <path d="M104 132 Q114 140 112 154" fill="none" stroke="${C.brownDark}" stroke-width="3"/>
      </g>`,
  },

  violin: {
    w: 162,
    h: 186,
    art: `
      <g transform="rotate(-12 81 96)">
        <path d="M81 52 Q54 70 56 100 Q58 118 74 122 Q58 136 60 152 Q62 172 81 174 Q100 172 102 152 Q104 136 88 122 Q104 118 106 100 Q108 70 81 52 Z" fill="${C.wood}" ${S()}/>
        <rect x="73" y="10" width="16" height="46" fill="${C.brownDark}" ${S(2.6)}/>
        <circle cx="81" cy="10" r="9" fill="${C.brownDark}" ${S(2.4)}/>
        <g stroke="${C.brownDark}" stroke-width="2.8" fill="none">
          <path d="M66 92 q-7 12 0 24 M96 92 q7 12 0 24"/>
          <path d="M68 128 L94 128"/>
        </g>
        <g stroke="${C.cream}" stroke-width="1.8" opacity="0.85">
          <path d="M77 16 L77 168 M81 16 L81 168 M85 16 L85 168"/>
        </g>
      </g>`,
  },

  flute: {
    w: 198,
    h: 86,
    art: `
      <rect x="14" y="34" width="152" height="16" rx="8" fill="${C.grey}" ${S()}/>
      <path d="M22 42 L160 42" stroke="${C.white}" stroke-width="3" opacity="0.7"/>
      <g fill="${C.white}" ${S(2)}>
        ${Array.from({ length: 5 }, (_, i) => `<circle cx="${58 + i * 20}" cy="34" r="5"/>`).join('')}
      </g>
      <rect x="166" y="36" width="18" height="12" rx="5" fill="${C.greyDark}" ${S(2.4)}/>`,
  },

  trumpet: {
    w: 194,
    h: 114,
    art: `
      <path d="M20 54 L128 54" stroke="${C.sand}" stroke-width="16" stroke-linecap="round"/>
      <path d="M128 40 Q168 36 178 60 Q168 84 128 80 Z" fill="${C.sand}" ${S()}/>
      <rect x="14" y="50" width="18" height="10" rx="5" fill="${C.greyDark}" ${S(2.2)}/>
      <g fill="${C.sand}" ${S(2.6)}>
        <rect x="58" y="28" width="12" height="28" rx="3"/>
        <rect x="80" y="24" width="12" height="32" rx="3"/>
        <rect x="102" y="28" width="12" height="28" rx="3"/>
      </g>
      <path d="M48 68 Q40 96 68 96 L118 96 Q138 96 138 74" fill="none" ${S(7)} stroke="${C.sand}"/>`,
  },

  harp: {
    w: 154,
    h: 188,
    art: `
      <path d="M34 168 L34 32 Q34 16 50 22 L130 168" fill="none" ${S(8)} stroke="${C.sand}"/>
      <rect x="26" y="164" width="112" height="13" rx="6" fill="${C.wood}" ${S()}/>
      <g stroke="${C.cream}" stroke-width="2" opacity="0.9">
        ${Array.from({ length: 9 }, (_, i) => {
          const y = 44 + i * 14;
          const xr = 50 + ((y - 22) / 146) * 80;
          return `<path d="M34 ${y} L${xr.toFixed(1)} ${y}"/>`;
        }).join('')}
      </g>`,
  },

  microphone: {
    w: 124,
    h: 174,
    art: `
      <g transform="rotate(10 62 86)">
        <rect x="44" y="16" width="38" height="58" rx="19" fill="${C.grey}" ${S()}/>
        <g fill="${C.greyDark}" opacity="0.55">
          ${Array.from({ length: 6 }, (_, i) => `<circle cx="${54 + (i % 2) * 14}" cy="${30 + Math.floor(i / 2) * 12}" r="3"/>`).join('')}
        </g>
        <rect x="44" y="72" width="38" height="8" fill="${C.cream}"/>
        <path d="M50 80 L76 80 L84 158 L42 158 Z" fill="${C.ink}" ${S()}/>
        <path d="M46 104 L80 104" stroke="${C.grey}" stroke-width="4" opacity="0.6"/>
      </g>`,
  },

  headphones: {
    w: 174,
    h: 166,
    art: `
      <path d="M28 98 Q28 28 87 28 Q146 28 146 98" fill="none" ${S(11)}/>
      <rect x="12" y="86" width="34" height="58" rx="15" fill="${C.redSoft}" ${S()}/>
      <rect x="128" y="86" width="34" height="58" rx="15" fill="${C.redSoft}" ${S()}/>
      <rect x="20" y="94" width="18" height="42" rx="9" fill="${C.cream}"/>
      <rect x="136" y="94" width="18" height="42" rx="9" fill="${C.cream}"/>`,
  },

  speaker: {
    w: 144,
    h: 172,
    art: `
      <rect x="22" y="16" width="100" height="138" rx="12" fill="${C.greyDark}" ${S()}/>
      <circle cx="72" cy="60" r="21" fill="${C.grey}" ${S(3)}/>
      <circle cx="72" cy="60" r="8" fill="${C.greyDark}"/>
      <circle cx="72" cy="112" r="27" fill="${C.grey}" ${S(3)}/>
      <circle cx="72" cy="112" r="11" fill="${C.greyDark}"/>
      <g stroke="${C.cream}" stroke-width="3.4" fill="none" stroke-linecap="round">
        <path d="M132 44 L132 30 M138 40 L148 30 M128 36 L120 26"/>
      </g>`,
  },

  xylophone: {
    w: 198,
    h: 126,
    art: `
      <path d="M12 44 L186 44 M12 102 L186 102" stroke="${C.brown}" stroke-width="7" stroke-linecap="round"/>
      <g ${S(2.6)}>
        <rect x="22" y="36" width="24" height="70" rx="4" fill="${C.red}"/>
        <rect x="50" y="36" width="24" height="70" rx="4" fill="${C.orange}"/>
        <rect x="78" y="36" width="24" height="70" rx="4" fill="${C.yellow}"/>
        <rect x="106" y="36" width="24" height="70" rx="4" fill="${C.green}"/>
        <rect x="134" y="36" width="24" height="70" rx="4" fill="${C.blue}"/>
        <rect x="162" y="36" width="22" height="70" rx="4" fill="${C.purple}"/>
      </g>`,
  },

  keyboard: {
    w: 206,
    h: 126,
    art: `
      <rect x="12" y="30" width="182" height="56" rx="8" fill="${C.greyDark}" ${S()}/>
      <rect x="20" y="42" width="166" height="36" fill="${C.white}" ${S(2.6)}/>
      <g fill="${C.ink}">
        ${Array.from({ length: 11 }, (_, i) => `<rect x="${27 + i * 15}" y="42" width="7" height="21"/>`).join('')}
      </g>
      <circle cx="30" cy="102" r="4" fill="${C.yellow}"/>
      <circle cx="44" cy="102" r="4" fill="${C.redSoft}"/>
      <rect x="120" y="96" width="64" height="12" rx="6" fill="${C.grey}"/>`,
  },

  tambourine: {
    w: 154,
    h: 154,
    art: `
      <circle cx="77" cy="77" r="58" fill="${C.sand}" ${S()}/>
      <circle cx="77" cy="77" r="44" fill="${C.cream}" ${S(3)}/>
      <g fill="${C.yellow}" ${S(2)}>
        ${Array.from({ length: 6 }, (_, i) => {
          const a = (i / 6) * Math.PI * 2 - Math.PI / 2;
          return `<circle cx="${(77 + Math.cos(a) * 51).toFixed(1)}" cy="${(77 + Math.sin(a) * 51).toFixed(1)}" r="5.5"/>`;
        }).join('')}
      </g>`,
  },
};

const SPORTS = {
  soccer: {
    w: 174,
    h: 174,
    art: `
      <circle cx="87" cy="87" r="62" fill="${C.white}" ${S()}/>
      <path d="M87 62 L105 75 L98 96 L76 96 L69 75 Z" fill="${ink}"/>
      <g fill="none" ${S(3)}>
        <path d="M87 62 L87 30 M105 75 L134 68 M98 96 L116 120 M76 96 L58 120 M69 75 L40 68"/>
      </g>
      <g fill="${ink}">
        <path d="M30 44 L42 52 L38 62 L26 58 Z"/>
        <path d="M144 44 L132 52 L136 62 L148 58 Z"/>
        <path d="M87 148 L78 138 L96 138 Z"/>
      </g>`,
  },

  tennis: {
    w: 174,
    h: 170,
    art: `
      <ellipse cx="70" cy="62" rx="44" ry="50" fill="${C.white}" ${S()}/>
      <g stroke="${C.grey}" stroke-width="2" opacity="0.8">
        <path d="M46 30 L94 94 M70 14 L70 110 M94 30 L46 94"/>
      </g>
      <rect x="60" y="110" width="20" height="50" rx="8" fill="${C.blue}" ${S()}/>
      <circle cx="140" cy="120" r="17" fill="${C.yellow}" ${S(3)}/>
      <path d="M130 108 Q140 120 152 112" fill="none" stroke="${C.white}" stroke-width="2.6"/>`,
  },

  baseball: {
    w: 162,
    h: 162,
    art: `
      <circle cx="74" cy="74" r="54" fill="${C.white}" ${S()}/>
      <path d="M44 34 Q20 64 40 108" fill="none" stroke="${C.red}" stroke-width="3.4" stroke-dasharray="7 6"/>
      <path d="M104 34 Q128 64 108 108" fill="none" stroke="${C.red}" stroke-width="3.4" stroke-dasharray="7 6"/>
      <path d="M52 44 L60 52 M58 62 L66 70 M56 82 L64 90 M92 44 L84 52 M86 62 L78 70 M88 82 L80 90" stroke="${C.red}" stroke-width="2.4" opacity="0.7"/>`,
  },

  volleyball: {
    w: 166,
    h: 166,
    art: `
      <circle cx="83" cy="83" r="60" fill="${C.white}" ${S()}/>
      <g fill="none" ${S(3)} stroke="${C.blue}">
        <path d="M28 56 Q83 34 138 56"/>
        <path d="M24 98 Q83 126 142 98"/>
        <path d="M60 44 Q52 82 58 118"/>
        <path d="M108 46 Q116 82 110 116"/>
      </g>
      <path d="M83 23 Q70 82 83 143" fill="none" ${S(3)} stroke="${C.yellow}"/>`,
  },

  badminton: {
    w: 178,
    h: 178,
    art: `
      <ellipse cx="62" cy="60" rx="40" ry="46" fill="${C.white}" ${S()}/>
      <g stroke="${C.grey}" stroke-width="2" opacity="0.8">
        <path d="M40 30 L84 90 M62 14 L62 106 M84 30 L40 90"/>
      </g>
      <rect x="52" y="104" width="18" height="48" rx="8" fill="${C.green}" ${S()}/>
      <g transform="rotate(28 132 120)">
        <path d="M126 146 L138 146 L146 116 Q132 108 118 116 Z" fill="${C.white}" ${S(3)}/>
        <path d="M120 118 L116 100 M132 114 L132 96 M144 118 L148 100" stroke="${C.greyDark}" stroke-width="3" stroke-linecap="round"/>
      </g>`,
  },

  helmet: {
    w: 186,
    h: 154,
    art: `
      <path d="M28 106 Q28 34 93 30 Q158 34 158 106 Z" fill="${C.red}" ${S()}/>
      <path d="M120 62 Q142 66 146 88 Q126 98 106 90 Z" fill="${C.bluePale}" ${S(3)}/>
      <path d="M60 34 Q76 26 93 26 Q110 26 124 34 L118 46 L93 40 L66 46 Z" fill="${C.cream}"/>
      <path d="M52 102 Q62 132 94 134" fill="none" ${S(4)}/>
      <rect x="18" y="102" width="146" height="10" rx="5" fill="${C.greyDark}" ${S(2.6)}/>`,
  },

  trophy: {
    w: 166,
    h: 186,
    art: `
      <path d="M52 30 L114 30 L108 88 Q104 110 83 110 Q62 110 58 88 Z" fill="${C.yellow}" ${S()}/>
      <path d="M52 40 Q24 44 32 70 Q36 88 58 86" fill="none" ${S(6)} stroke="${C.yellow}"/>
      <path d="M114 40 Q142 44 134 70 Q130 88 108 86" fill="none" ${S(6)} stroke="${C.yellow}"/>
      <path d="M75 110 L75 136 L91 136 L91 110" fill="${C.yellow}" ${S(3)}/>
      <rect x="46" y="136" width="74" height="20" rx="5" fill="${C.brown}" ${S()}/>
      <path d="M83 54 L88 66 L101 66 L90 74 L95 87 L83 78 L71 87 L76 74 L65 66 L78 66 Z" fill="${C.cream}"/>`,
  },

  medal: {
    w: 142,
    h: 186,
    art: `
      <path d="M46 10 L68 10 L86 72 L66 76 Z" fill="${C.red}" ${S(2.6)}/>
      <path d="M96 10 L74 10 L56 72 L76 76 Z" fill="${C.blue}" ${S(2.6)}/>
      <circle cx="71" cy="118" r="36" fill="${C.yellow}" ${S()}/>
      <circle cx="71" cy="118" r="26" fill="none" stroke="${C.sand}" stroke-width="3"/>
      <path d="M71 100 L77 112 L90 112 L79 120 L84 133 L71 125 L58 133 L63 120 L52 112 L65 112 Z" fill="${C.cream}"/>`,
  },

  whistle: {
    w: 164,
    h: 114,
    art: `
      <rect x="18" y="50" width="20" height="16" rx="6" fill="${C.greyDark}" ${S(2.6)}/>
      <rect x="34" y="44" width="82" height="30" rx="13" fill="${C.grey}" ${S()}/>
      <circle cx="126" cy="60" r="21" fill="${C.grey}" ${S()}/>
      <circle cx="126" cy="60" r="7" fill="${C.greyDark}" ${S(2.4)}/>
      <g stroke="${C.blueSoft}" stroke-width="4" stroke-linecap="round" fill="none">
        <path d="M148 34 L158 24 M152 46 L166 42"/>
      </g>`,
  },

  skateboard: {
    w: 204,
    h: 114,
    art: `
      <path d="M20 42 Q20 28 38 28 L166 28 Q184 28 184 42 Q184 54 168 54 L36 54 Q20 54 20 42 Z" fill="${C.redSoft}" ${S()}/>
      <path d="M40 40 L40 80 M164 40 L164 80" stroke="${C.greyDark}" stroke-width="7" stroke-linecap="round"/>
      <circle cx="46" cy="86" r="13" fill="${C.greyDark}" ${S()}/>
      <circle cx="158" cy="86" r="13" fill="${C.greyDark}" ${S()}/>
      <circle cx="46" cy="86" r="4" fill="${C.grey}"/>
      <circle cx="158" cy="86" r="4" fill="${C.grey}"/>`,
  },

  goal: {
    w: 186,
    h: 162,
    art: `
      <path d="M24 134 L24 30 L162 30 L162 134" fill="none" ${S(9)} stroke="${C.white}"/>
      <path d="M24 134 L24 30 L162 30 L162 134" fill="none" ${S(4)} stroke="${C.greyDark}"/>
      <g stroke="${C.greyDark}" stroke-width="2" opacity="0.6">
        <path d="M52 30 L52 134 M80 30 L80 134 M108 30 L108 134 M136 30 L136 134 M24 58 L162 58 M24 86 L162 86 M24 110 L162 110"/>
      </g>`,
  },

  bowling: {
    w: 174,
    h: 154,
    art: `
      <path d="M58 40 Q50 64 58 86 Q46 106 56 132 Q70 148 84 132 Q94 106 82 86 Q90 64 82 40 Q70 24 58 40 Z" fill="${C.white}" ${S()}/>
      <path d="M52 62 L88 62 M53 74 L87 74" stroke="${C.red}" stroke-width="5"/>
      <circle cx="132" cy="106" r="32" fill="${C.purple}" ${S()}/>
      <g fill="${C.inkSoft}">
        <circle cx="122" cy="96" r="4.4"/>
        <circle cx="136" cy="92" r="4.4"/>
        <circle cx="130" cy="106" r="4.4"/>
      </g>`,
  },
};

const SPACE = {
  astronaut: {
    w: 172,
    h: 196,
    art: `
      <rect x="38" y="16" width="96" height="64" rx="32" fill="${C.white}" ${S()}/>
      <ellipse cx="86" cy="48" rx="30" ry="23" fill="${C.bluePale}" ${S(3)}/>
      <path d="M66 42 Q76 34 88 38" fill="none" stroke="${C.white}" stroke-width="4" opacity="0.8"/>
      <path d="M58 82 L114 82 L120 150 L52 150 Z" fill="${C.white}" ${S()}/>
      <rect x="24" y="86" width="18" height="50" rx="9" fill="${C.white}" ${S()}/>
      <rect x="130" y="86" width="18" height="50" rx="9" fill="${C.white}" ${S()}/>
      <circle cx="33" cy="138" r="10" fill="${C.redSoft}" ${S(2.6)}/>
      <circle cx="139" cy="138" r="10" fill="${C.redSoft}" ${S(2.6)}/>
      <rect x="70" y="98" width="32" height="24" rx="5" fill="${C.blueSoft}" ${S(2.4)}/>
      <circle cx="78" cy="110" r="3" fill="${C.yellow}"/>
      <circle cx="86" cy="110" r="3" fill="${C.redSoft}"/>
      <circle cx="94" cy="110" r="3" fill="${C.green}"/>
      <rect x="60" y="152" width="20" height="30" rx="9" fill="${C.white}" ${S()}/>
      <rect x="92" y="152" width="20" height="30" rx="9" fill="${C.white}" ${S()}/>
      <rect x="56" y="180" width="28" height="12" rx="6" fill="${C.sand}" ${S(2.6)}/>
      <rect x="88" y="180" width="28" height="12" rx="6" fill="${C.sand}" ${S(2.6)}/>`,
  },

  alien: {
    w: 166,
    h: 180,
    art: `
      <path d="M44 34 Q38 14 26 8" fill="none" stroke="${C.green}" stroke-width="5" stroke-linecap="round"/>
      <circle cx="24" cy="8" r="6" fill="${C.yellow}" ${S(2.2)}/>
      <path d="M122 34 Q128 14 140 8" fill="none" stroke="${C.green}" stroke-width="5" stroke-linecap="round"/>
      <circle cx="142" cy="8" r="6" fill="${C.yellow}" ${S(2.2)}/>
      <path d="M83 22 Q30 34 32 88 Q34 134 83 152 Q132 134 130 88 Q132 34 83 22 Z" fill="${C.green}" ${S()}/>
      <ellipse cx="62" cy="84" rx="14" ry="21" fill="${C.ink}"/>
      <ellipse cx="104" cy="84" rx="14" ry="21" fill="${C.ink}"/>
      <circle cx="58" cy="78" r="4" fill="${C.white}" opacity="0.85"/>
      <circle cx="100" cy="78" r="4" fill="${C.white}" opacity="0.85"/>
      <path d="M72 122 Q83 130 94 122" fill="none" ${S(3.4)} stroke="${C.greenDark}"/>
      <path d="M60 152 L106 152" stroke="${C.greenDark}" stroke-width="4" opacity="0.6"/>`,
  },

  moon: {
    w: 164,
    h: 164,
    art: `
      <circle cx="82" cy="82" r="60" fill="${C.yellow}" ${S()}/>
      <circle cx="58" cy="58" r="11" fill="${C.sand}" opacity="0.75"/>
      <circle cx="96" cy="48" r="7" fill="${C.sand}" opacity="0.7"/>
      <circle cx="104" cy="94" r="10" fill="${C.sand}" opacity="0.7"/>
      <circle cx="64" cy="106" r="7" fill="${C.sand}" opacity="0.7"/>`,
  },

  earth: {
    w: 168,
    h: 168,
    art: `
      <circle cx="84" cy="84" r="62" fill="#79b8e8" ${S()}/>
      <path d="M52 42 Q76 30 92 46 Q84 62 62 62 Q50 56 52 42 Z" fill="${C.green}"/>
      <path d="M104 60 Q128 54 136 76 Q124 92 108 84 Q100 72 104 60 Z" fill="${C.green}"/>
      <path d="M60 96 Q80 90 90 108 Q82 128 64 122 Q54 110 60 96 Z" fill="${C.green}"/>
      <path d="M30 66 Q48 54 62 60" fill="none" stroke="${C.white}" stroke-width="4" opacity="0.6"/>`,
  },

  mars: {
    w: 166,
    h: 166,
    art: `
      <circle cx="83" cy="83" r="61" fill="#d9764a" ${S()}/>
      <ellipse cx="66" cy="62" rx="14" ry="9" fill="#b85c38" opacity="0.8"/>
      <ellipse cx="104" cy="94" rx="18" ry="11" fill="#b85c38" opacity="0.8"/>
      <ellipse cx="70" cy="112" rx="10" ry="7" fill="#b85c38" opacity="0.8"/>
      <path d="M66 24 Q83 34 100 24" fill="none" stroke="${C.cream}" stroke-width="9" opacity="0.8"/>`,
  },

  planet: {
    w: 178,
    h: 152,
    art: `
      <ellipse cx="88" cy="76" rx="78" ry="22" transform="rotate(-16 88 76)" fill="none" stroke="${C.sand}" stroke-width="10"/>
      <circle cx="88" cy="76" r="46" fill="${C.purple}" ${S()}/>
      <path d="M46 64 Q88 54 130 64 M44 84 Q88 96 132 84" fill="none" stroke="${C.lilac}" stroke-width="6" opacity="0.7"/>
      <path d="M18 90 Q88 118 158 74" fill="none" stroke="${C.sand}" stroke-width="10" stroke-linecap="round"/>`,
  },

  spaceship: {
    w: 216,
    h: 142,
    art: `
      <path d="M20 80 L86 44 Q124 36 158 48 L196 72 L158 90 Q124 100 86 96 Z" fill="${C.grey}" ${S()}/>
      <path d="M104 54 Q138 46 168 58 L150 68 Q126 62 112 64 Z" fill="${C.bluePale}" ${S(3)}/>
      <path d="M70 94 L54 124 L104 106 Z" fill="${C.greyDark}" ${S(2.6)}/>
      <path d="M128 98 L150 126 L172 100 Z" fill="${C.greyDark}" ${S(2.6)}/>
      <path d="M20 80 L4 74 M20 86 L2 88 M20 92 L6 100" stroke="${C.yellow}" stroke-width="6" stroke-linecap="round"/>
      <path d="M92 80 L136 80" stroke="${C.white}" stroke-width="3" opacity="0.6"/>`,
  },

  telescope: {
    w: 206,
    h: 154,
    art: `
      <g transform="rotate(-24 96 68)">
        <rect x="34" y="52" width="140" height="28" rx="14" fill="${C.blue}" ${S()}/>
        <rect x="160" y="44" width="28" height="44" rx="8" fill="${C.greyDark}" ${S(3)}/>
        <rect x="30" y="48" width="16" height="36" rx="6" fill="${C.greyDark}" ${S(2.6)}/>
      </g>
      <g stroke="${C.brownDark}" stroke-width="6" stroke-linecap="round">
        <path d="M92 92 L52 148 M92 92 L118 148 M92 92 L88 148"/>
      </g>`,
  },

  comet: {
    w: 198,
    h: 138,
    art: `
      <g stroke-linecap="round" fill="none">
        <path d="M136 62 Q88 92 22 116" stroke="${C.orange}" stroke-width="12" opacity="0.85"/>
        <path d="M142 76 Q104 102 44 122" stroke="${C.yellow}" stroke-width="7" opacity="0.8"/>
        <path d="M128 52 Q92 78 38 104" stroke="${C.cream}" stroke-width="4" opacity="0.9"/>
      </g>
      <circle cx="150" cy="52" r="24" fill="${C.cream}" ${S()}/>
      <circle cx="144" cy="46" r="7" fill="${C.white}" opacity="0.8"/>`,
  },

  satellite: {
    w: 208,
    h: 142,
    art: `
      <rect x="86" y="48" width="40" height="46" rx="6" fill="${C.grey}" ${S()}/>
      <rect x="14" y="54" width="64" height="34" rx="4" fill="${C.blue}" ${S(3)}/>
      <rect x="134" y="54" width="64" height="34" rx="4" fill="${C.blue}" ${S(3)}/>
      <g stroke="${C.bluePale}" stroke-width="2">
        <path d="M14 71 L78 71 M46 54 L46 88 M134 71 L198 71 M166 54 L166 88"/>
      </g>
      <path d="M106 48 L106 24" stroke="${C.greyDark}" stroke-width="4"/>
      <path d="M88 22 Q106 6 124 22" fill="none" ${S(3)}/>`,
  },

  ufo: {
    w: 206,
    h: 124,
    art: `
      <path d="M62 62 Q104 20 146 62 Z" fill="${C.mint}" ${S()}/>
      <ellipse cx="104" cy="66" rx="88" ry="22" fill="${C.grey}" ${S()}/>
      <g fill="${C.yellow}">
        ${Array.from({ length: 5 }, (_, i) => `<circle cx="${48 + i * 28}" cy="74" r="4.4"/>`).join('')}
      </g>
      <path d="M74 88 L138 88 L162 118 L50 118 Z" fill="${C.yellow}" opacity="0.22"/>`,
  },

  galaxy: {
    w: 174,
    h: 174,
    art: `
      <path d="M86 86 Q118 42 140 72 Q164 106 120 122 Q80 136 56 108 Q34 80 62 56 Q86 38 106 52" fill="none" stroke="${C.lilac}" stroke-width="10" stroke-linecap="round" opacity="0.9"/>
      <circle cx="86" cy="86" r="14" fill="${C.yellow}" opacity="0.8"/>
      <g fill="${C.cream}">
        <circle cx="36" cy="42" r="2.6"/>
        <circle cx="142" cy="42" r="2.2"/>
        <circle cx="150" cy="130" r="2.8"/>
        <circle cx="30" cy="122" r="2.2"/>
        <circle cx="120" cy="24" r="1.8"/>
        <circle cx="24" cy="82" r="1.8"/>
      </g>`,
  },
};

export const BATCH5 = { ...SCHOOL, ...MUSIC, ...SPORTS, ...SPACE };
