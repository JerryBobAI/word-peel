import { C } from './palette.mjs';

const ink = C.ink;

function roomBase({ wall = '#f3ead9', floor = '#d8b78f', base = '#c9a97e', y = 560, dots = null }) {
  const dotArt = dots
    ? `<g fill="${dots}" opacity="0.5">${Array.from({ length: 9 }, (_, row) =>
        Array.from({ length: 12 }, (_, col) =>
          `<circle cx="${80 + col * 95}" cy="${90 + row * 50}" r="3"/>`).join('')).join('')}</g>`
    : '';
  return `
    <rect width="1200" height="${y}" fill="${wall}"/>
    <rect y="${y}" width="1200" height="${900 - y}" fill="${floor}"/>
    <rect y="${y - 16}" width="1200" height="16" fill="${base}"/>
    ${dotArt}
    <path d="M0 ${y + 30} Q600 ${y - 10} 1200 ${y + 30}" fill="none" stroke="${base}" stroke-width="4" opacity="0.5"/>`;
}

function windowArt({ x, y, w, h, id, sun = true }) {
  return `
    <defs>
      <linearGradient id="glass-${id}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="${C.sky}"/>
        <stop offset="1" stop-color="${C.bluePale}"/>
      </linearGradient>
    </defs>
    <rect x="${x - 10}" y="${y - 10}" width="${w + 20}" height="${h + 20}" rx="10" fill="${C.white}" stroke="${ink}" stroke-width="4"/>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="url(#glass-${id})"/>
    ${sun ? `<circle cx="${x + w * 0.72}" cy="${y + h * 0.28}" r="${Math.min(w, h) * 0.12}" fill="${C.yellow}"/>` : ''}
    <path d="M${x + w / 2} ${y} L${x + w / 2} ${y + h} M${x} ${y + h / 2} L${x + w} ${y + h / 2}" stroke="${C.white}" stroke-width="6"/>
    <path d="M0 0" />`;
}

function outdoorBase({ skyTop = C.sky, skyBottom = C.bluePale, ground = C.green, horizon = 600, hill = true, sun = true }) {
  return {
    defs: `<defs>
      <linearGradient id="bgSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="${skyTop}"/><stop offset="1" stop-color="${skyBottom}"/>
      </linearGradient>
    </defs>`,
    body: `
      <rect width="1200" height="900" fill="url(#bgSky)"/>
      ${sun ? `<circle cx="1040" cy="120" r="54" fill="${C.yellow}" opacity="0.9"/><circle cx="1040" cy="120" r="76" fill="${C.yellow}" opacity="0.2"/>` : ''}
      ${hill ? `<path d="M0 610 Q180 500 360 570 Q520 630 700 560 Q900 480 1200 570 L1200 900 L0 900 Z" fill="${ground}" opacity="0.55"/>` : ''}
      <path d="M0 ${horizon} Q300 ${horizon - 30} 600 ${horizon} T1200 ${horizon} L1200 900 L0 900 Z" fill="${ground}"/>`,
  };
}

function fenceArt(y, color = C.brown) {
  const posts = Array.from({ length: 13 }, (_, i) => `<rect x="${i * 96 + 10}" y="${y - 54}" width="12" height="70" rx="3" fill="${color}" stroke="${ink}" stroke-width="2.6"/>`).join('');
  return `${posts}<path d="M0 ${y - 34} L1200 ${y - 34} M0 ${y - 10} L1200 ${y - 10}" stroke="${color}" stroke-width="8" stroke-linecap="round"/>
    <path d="M0 ${y - 34} L1200 ${y - 34} M0 ${y - 10} L1200 ${y - 10}" stroke="${ink}" stroke-width="2.6" opacity="0.35"/>`;
}

function treeArt(x, y, s = 1, leaf = C.green) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-9" y="-40" width="18" height="58" fill="${C.brownDark}" stroke="${ink}" stroke-width="3"/>
    <circle cx="0" cy="-70" r="46" fill="${leaf}" stroke="${ink}" stroke-width="3.4"/>
    <circle cx="-34" cy="-48" r="28" fill="${C.greenDark}" stroke="${ink}" stroke-width="3"/>
  </g>`;
}

function awning(x, y, w, colors = [C.red, C.white], scallop = true) {
  const stripes = Math.round(w / 40);
  let art = '<defs><clipPath id="awningClip"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="60"/></clipPath></defs>';
  art += `<rect x="${x}" y="${y}" width="${w}" height="60" fill="${colors[1]}"/>`;
  for (let i = 0; i < stripes; i += 1) {
    art += `<rect x="${x + i * 40}" y="${y}" width="22" height="60" fill="${colors[0]}"/>`;
  }
  if (scallop) {
    for (let i = 0; i < stripes * 2; i += 1) {
      art += `<circle cx="${x + i * 20 + 10}" cy="${y + 58}" r="10" fill="${i % 2 ? colors[1] : colors[0]}" stroke="${ink}" stroke-width="2"/>`;
    }
  }
  art += `<rect x="${x}" y="${y}" width="${w}" height="60" fill="none" stroke="${ink}" stroke-width="4"/>`;
  return art;
}

// —— 背景装饰（无描边、低对比，保证可撕贴纸仍是视觉主角）——
function cloudArt(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})" fill="#ffffff" opacity="0.92">
    <ellipse cx="-44" cy="6" rx="30" ry="20"/>
    <ellipse cx="0" cy="-8" rx="42" ry="28"/>
    <ellipse cx="44" cy="4" rx="32" ry="20"/>
    <rect x="-72" y="4" width="144" height="24" rx="12"/>
  </g>`;
}

function birdArt(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="${C.inkSoft}" stroke-width="3" stroke-linecap="round" opacity="0.5">
    <path d="M-18 0 Q-9 -10 0 0 Q9 -10 18 0"/>
  </g>`;
}

function bushArt(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="18" rx="60" ry="9" fill="${C.ink}" opacity="0.08"/>
    <ellipse cx="-28" cy="4" rx="28" ry="19" fill="${C.greenDark}"/>
    <ellipse cx="4" cy="-6" rx="32" ry="24" fill="${C.green}"/>
    <ellipse cx="36" cy="6" rx="24" ry="16" fill="${C.greenDark}"/>
    <circle cx="-10" cy="-16" r="3" fill="${C.redSoft}" opacity="0.8"/>
    <circle cx="22" cy="-14" r="3" fill="${C.yellow}" opacity="0.8"/>
  </g>`;
}

function grassTufts(points) {
  return `<g stroke="${C.greenDark}" stroke-width="2.4" stroke-linecap="round" opacity="0.4" fill="none">
    ${points.map(([x, y]) => `<path d="M${x} ${y} q-4 -10 -8 -14 M${x} ${y} q0 -12 2 -18 M${x} ${y} q5 -9 10 -12"/>`).join('')}
  </g>`;
}

function streetLamp(x, y) {
  return `<g fill="none" stroke="${C.greyDark}" stroke-linecap="round">
    <path d="M${x} ${y} L${x} ${y - 250}" stroke-width="7"/>
    <path d="M${x} ${y - 250} Q${x + 2} ${y - 282} ${x + 22} ${y - 282}" stroke-width="6"/>
    <circle cx="${x + 26}" cy="${y - 278}" r="14" fill="${C.yellow}" stroke="${ink}" stroke-width="2.6" opacity="0.9"/>
  </g>`;
}

function cardShelf(y, x1 = 60, x2 = 1140) {
  return `<g>
    <rect x="${x1}" y="${y}" width="${x2 - x1}" height="14" rx="5" fill="${C.wood}" stroke="${ink}" stroke-width="3"/>
    <path d="M${x1 + 30} ${y + 14} L${x1 + 12} ${y + 46} M${x2 - 30} ${y + 14} L${x2 - 12} ${y + 46}" stroke="${C.brownDark}" stroke-width="5"/>
  </g>`;
}

function floorLedge(y, x1 = 60, x2 = 1140) {
  return `<g>
    <rect x="${x1}" y="${y}" width="${x2 - x1}" height="16" rx="5" fill="${C.wood}" stroke="${ink}" stroke-width="3.2"/>
    <rect x="${x1 + 14}" y="${y + 16}" width="${x2 - x1 - 28}" height="72" fill="#e7c9a1" stroke="${ink}" stroke-width="3"/>
    <path d="M${x1 + 30} ${y + 88} L${x1 + 30} ${y + 108} M${x2 - 30} ${y + 88} L${x2 - 30} ${y + 108}" stroke="${C.brownDark}" stroke-width="5"/>
  </g>`;
}

export const BACKGROUNDS = {
  classroom: id => ({
    defs: '',
    body: roomBase({ wall: '#f3ead9', floor: '#d8b78f', base: '#c9a97e', y: 600 })
      + windowArt({ x: 70, y: 80, w: 240, h: 210, id })
      // 左侧矮书架：顶面放文具，格子里放收纳筐
      + `<g>
           <rect x="36" y="418" width="288" height="186" rx="8" fill="#e7c9a1" stroke="${ink}" stroke-width="3.6"/>
           <path d="M36 496 L324 496" stroke="${C.brownDark}" stroke-width="3.4"/>
           <rect x="56" y="520" width="70" height="58" rx="6" fill="${C.blueSoft}" stroke="${ink}" stroke-width="2.6"/>
           <rect x="146" y="520" width="70" height="58" rx="6" fill="${C.redSoft}" stroke="${ink}" stroke-width="2.6"/>
           <rect x="236" y="520" width="70" height="58" rx="6" fill="${C.yellow}" stroke="${ink}" stroke-width="2.6"/>
           <rect x="60" y="438" width="232" height="42" rx="6" fill="#f6eedd" stroke="${ink}" stroke-width="2.4"/>
           <path d="M72 450 L280 450 M72 464 L248 464" stroke="${C.greyDark}" stroke-width="3" opacity="0.35" stroke-linecap="round"/>
         </g>`
      // 右墙门
      + `<rect x="1082" y="330" width="104" height="270" rx="6" fill="#e7c9a1" stroke="${ink}" stroke-width="4"/>
         <rect x="1098" y="350" width="72" height="96" rx="5" fill="#f3e3c9" stroke="${ink}" stroke-width="2.6"/>
         <circle cx="1070" cy="470" r="6" fill="${C.brownDark}" stroke="${ink}" stroke-width="2"/>`
      // 墙面公告栏
      + `<rect x="896" y="120" width="96" height="130" rx="5" fill="#f6eedd" stroke="${ink}" stroke-width="3"/>
         <path d="M914 148 L974 148 M914 166 L962 166 M914 184 L974 184 M914 202 L950 202" stroke="${C.greyDark}" stroke-width="4" stroke-linecap="round" opacity="0.5"/>`
      // 老师讲台
      + `<g>
           <rect x="700" y="520" width="300" height="18" rx="6" fill="${C.wood}" stroke="${ink}" stroke-width="3.4"/>
           <rect x="716" y="538" width="268" height="62" fill="#e7c9a1" stroke="${ink}" stroke-width="3.2"/>
           <path d="M740 552 L740 588 M960 552 L960 588" stroke="${C.brownDark}" stroke-width="2.6" opacity="0.5"/>
         </g>`
      // 地毯
      + `<ellipse cx="600" cy="770" rx="430" ry="92" fill="#efdbc0" opacity="0.85"/>`,
  }),

  campus: () => {
    const base = outdoorBase({ horizon: 640, ground: '#b7d9a8' });
    return {
      defs: base.defs,
      body: base.body + `
        <!-- 教学楼 -->
        <rect x="780" y="320" width="340" height="320" fill="#f1e2c8" stroke="${ink}" stroke-width="4"/>
        <path d="M760 320 L1140 320 L1100 276 L800 276 Z" fill="${C.redSoft}" stroke="${ink}" stroke-width="4"/>
        <g stroke="#d98a84" stroke-width="2" opacity="0.55">
          <path d="M805 282 L800 318 M865 282 L860 318 M925 282 L920 318 M985 282 L980 318 M1045 282 L1040 318 M1100 282 L1095 318"/>
          <path d="M770 302 L1128 302"/>
        </g>
        <g fill="${C.bluePale}" stroke="${ink}" stroke-width="2.6">
          <rect x="808" y="350" width="54" height="44"/><rect x="882" y="350" width="54" height="44"/>
          <rect x="956" y="350" width="54" height="44"/><rect x="1030" y="350" width="54" height="44"/>
          <rect x="808" y="426" width="54" height="44"/><rect x="1030" y="426" width="54" height="44"/>
        </g>
        <rect x="912" y="470" width="76" height="170" fill="${C.brownDark}" stroke="${ink}" stroke-width="3"/>
        <circle cx="970" cy="540" r="4.6" fill="${C.yellow}" stroke="${ink}" stroke-width="1.8"/>
        <rect x="896" y="466" width="108" height="12" rx="4" fill="${C.grey}" stroke="${ink}" stroke-width="2.4"/>
        <!-- 门前小路 -->
        <path d="M912 640 L988 640 L1060 900 L820 900 Z" fill="#e8dcc6" opacity="0.9"/>
        <path d="M940 664 L1022 664 M928 712 L1036 712 M916 772 L1052 772 M902 838 L1068 838" stroke="${C.greyDark}" stroke-width="3" opacity="0.25"/>
        <!-- 远处栅栏 -->
        <g>
          ${Array.from({ length: 8 }, (_, i) => `<rect x="${i * 96 + 10}" y="566" width="12" height="70" rx="3" fill="#c9a97e" stroke="${ink}" stroke-width="2.6"/>`).join('')}
          <path d="M0 586 L700 586 M0 610 L700 610" stroke="#c9a97e" stroke-width="8" stroke-linecap="round"/>
          <path d="M0 586 L700 586 M0 610 L700 610" stroke="${ink}" stroke-width="2.6" opacity="0.35"/>
        </g>
        ${cloudArt(220, 120, 1.1)}${cloudArt(470, 90, 0.8)}${cloudArt(620, 200, 0.7)}
        ${birdArt(520, 300)}${birdArt(570, 270, 0.8)}
        ${bushArt(120, 650, 0.9)}${bushArt(520, 655, 0.8)}${bushArt(760, 650, 0.75)}
        ${grassTufts([[60, 700], [540, 705], [760, 720], [300, 760], [1040, 830]])}`,
    };
  },

  family: id => ({
    defs: '',
    body: roomBase({ wall: '#f6e7d8', floor: '#dbb893', base: '#cfa57b', y: 610, dots: '#e8cbb0' })
      + `<ellipse cx="600" cy="826" rx="520" ry="70" fill="#eed7bd" opacity="0.9"/>
         <ellipse cx="600" cy="826" rx="480" ry="56" fill="none" stroke="${C.white}" stroke-width="6" stroke-dasharray="30 22" opacity="0.8"/>`
      + windowArt({ x: 830, y: 96, w: 200, h: 160, id })
      + `<rect x="800" y="78" width="270" height="10" rx="5" fill="${C.brownDark}" stroke="${ink}" stroke-width="2.6"/>
         <path d="M806 84 Q792 190 806 300 L836 300 Q824 190 836 84 Z" fill="${C.lilac}" opacity="0.5"/>
         <path d="M1064 84 Q1078 190 1064 300 L1034 300 Q1046 190 1034 84 Z" fill="${C.lilac}" opacity="0.5"/>
         <!-- 电视柜 -->
         <g>
           <rect x="160" y="492" width="300" height="10" rx="4" fill="${C.wood}" stroke="${ink}" stroke-width="2.6"/>
           <rect x="160" y="502" width="300" height="108" rx="8" fill="#e7c9a1" stroke="${ink}" stroke-width="3.6"/>
           <path d="M310 510 L310 602" stroke="${C.brownDark}" stroke-width="3"/>
           <circle cx="292" cy="558" r="4" fill="${C.brownDark}"/><circle cx="328" cy="558" r="4" fill="${C.brownDark}"/>
         </g>
         <!-- 边柜 -->
         <rect x="18" y="498" width="124" height="112" rx="7" fill="${C.wood}" stroke="${ink}" stroke-width="3.2"/>
         <path d="M80 504 L80 604" stroke="${C.brownDark}" stroke-width="3"/>
         <circle cx="68" cy="556" r="4" fill="${C.brownDark}"/><circle cx="92" cy="556" r="4" fill="${C.brownDark}"/>
         <!-- 墙面置物架 -->
         <rect x="120" y="360" width="250" height="16" rx="6" fill="${C.wood}" stroke="${ink}" stroke-width="3"/>
         <rect x="140" y="332" width="20" height="28" fill="${C.blue}"/>
         <rect x="168" y="328" width="18" height="32" fill="${C.green}"/>
         <rect x="194" y="334" width="22" height="26" fill="${C.yellow}"/>
         <ellipse cx="300" cy="342" rx="22" ry="18" fill="${C.green}" stroke="${ink}" stroke-width="3"/>
         <rect x="288" y="340" width="24" height="20" rx="4" fill="${C.wood}" stroke="${ink}" stroke-width="2.6"/>`,
  }),

  body: id => {
    const paw = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})" fill="#c3d8cd">
        <ellipse cx="0" cy="8" rx="15" ry="12"/>
        <circle cx="-16" cy="-7" r="6"/><circle cx="-5" cy="-14" r="6.5"/>
        <circle cx="7" cy="-14" r="6.5"/><circle cx="17" cy="-6" r="6"/>
      </g>`;
    return {
      defs: '',
      body: roomBase({ wall: '#f6edda', floor: '#e3c9a4', base: '#cfae82', y: 620 })
        // 墙面工作板：毛绒玩偶的拼装图板
        + `<g>
             <rect x="300" y="100" width="600" height="460" rx="10" fill="#e2c9a2" stroke="${ink}" stroke-width="4"/>
             <rect x="316" y="116" width="568" height="428" rx="6" fill="#faf3e1"/>
             <rect x="330" y="130" width="540" height="400" rx="5" fill="none" stroke="${C.greyDark}" stroke-width="2.4" stroke-dasharray="10 8" opacity="0.28"/>
           </g>`
        // 拼装引导虚线：耳朵→头、胳膊→身体、腿→身体
        + `<g stroke="${C.greyDark}" stroke-width="2.6" stroke-dasharray="7 7" opacity="0.4" fill="none">
             <path d="M536 208 L558 216"/>
             <path d="M664 208 L642 216"/>
             <path d="M544 336 L558 336"/>
             <path d="M656 336 L642 336"/>
             <path d="M540 424 L572 398"/>
             <path d="M660 424 L628 398"/>
           </g>`
        // 零件托盘（左下：爪垫；右下：纽扣眼睛）
        + `<g fill="none" stroke="${C.greyDark}" stroke-width="2.6" stroke-dasharray="8 7" opacity="0.35">
             <rect x="332" y="428" width="160" height="112" rx="14"/>
             <rect x="712" y="466" width="92" height="58" rx="12"/>
           </g>`
        // 针线小物
        + `<g>
             <rect x="508" y="518" width="34" height="20" rx="5" fill="${C.redSoft}" stroke="${ink}" stroke-width="2.6"/>
             <path d="M508 524 L542 524 M508 532 L542 532" stroke="${C.white}" stroke-width="2.6" opacity="0.7"/>
             <path d="M552 536 Q600 510 646 534" fill="none" stroke="${C.greyDark}" stroke-width="2.2" stroke-dasharray="4 4"/>
           </g>`
        // 右侧穿衣镜（试戴帽子眼镜用）
        + `<g>
             <rect x="962" y="140" width="176" height="292" rx="24" fill="#eef7f3" stroke="${C.greyDark}" stroke-width="6"/>
             <path d="M992 176 L1042 366" stroke="${C.white}" stroke-width="14" opacity="0.55" stroke-linecap="round"/>
             <path d="M1024 178 L1062 322" stroke="${C.white}" stroke-width="7" opacity="0.45" stroke-linecap="round"/>
             <path d="M1050 432 L1050 466" stroke="${C.greyDark}" stroke-width="9" opacity="0.4"/>
           </g>`
        // 右侧长凳
        + `<g>
             <rect x="930" y="520" width="232" height="14" rx="6" fill="${C.wood}" stroke="${ink}" stroke-width="3.2"/>
             <rect x="946" y="534" width="14" height="74" fill="${C.brownDark}"/>
             <rect x="1132" y="534" width="14" height="74" fill="${C.brownDark}"/>
             <rect x="946" y="568" width="200" height="10" rx="4" fill="${C.wood}" opacity="0.9"/>
           </g>`
        // 左侧矮柜
        + `<g>
             <rect x="60" y="520" width="210" height="14" rx="6" fill="${C.wood}" stroke="${ink}" stroke-width="3.2"/>
             <rect x="72" y="534" width="186" height="74" rx="6" fill="#e7c9a1" stroke="${ink}" stroke-width="3.2"/>
             <path d="M165 538 L165 604" stroke="${C.brownDark}" stroke-width="2.6"/>
             <rect x="84" y="556" width="64" height="34" rx="5" fill="${C.blueSoft}" opacity="0.8"/>
             <rect x="180" y="556" width="64" height="34" rx="5" fill="${C.redSoft}" opacity="0.8"/>
           </g>`
        // 爪印地垫
        + `<ellipse cx="600" cy="790" rx="460" ry="100" fill="#e2ede6" opacity="0.9"/>
           ${paw(420, 782, 0.9)}${paw(600, 768, 1.05)}${paw(770, 792, 0.85)}${paw(520, 832, 0.7)}${paw(688, 836, 0.75)}`,
    };
  },

  jobs: () => {
    const base = outdoorBase({ horizon: 620, ground: '#cfd8a8' });
    return {
      defs: base.defs,
      body: base.body + `
        <g fill="#e7d9c4" stroke="${ink}" stroke-width="3" opacity="0.9">
          <rect x="40" y="360" width="150" height="260"/><rect x="210" y="300" width="130" height="320"/>
          <rect x="860" y="320" width="140" height="300"/><rect x="1020" y="380" width="150" height="240"/>
        </g>
        <g fill="${C.bluePale}" stroke="${ink}" stroke-width="2" opacity="0.8">
          <rect x="64" y="390" width="34" height="30"/><rect x="120" y="390" width="34" height="30"/>
          <rect x="234" y="330" width="30" height="26"/><rect x="286" y="330" width="30" height="26"/>
          <rect x="884" y="350" width="30" height="26"/><rect x="940" y="350" width="30" height="26"/>
          <rect x="1044" y="410" width="34" height="30"/><rect x="1104" y="410" width="34" height="30"/>
        </g>
        <g fill="${C.brownDark}" stroke="${ink}" stroke-width="2.6" opacity="0.85">
          <rect x="88" y="540" width="54" height="80" rx="3"/>
          <rect x="248" y="530" width="54" height="90" rx="3"/>
          <rect x="892" y="536" width="76" height="84" rx="3"/>
          <rect x="1074" y="540" width="54" height="80" rx="3"/>
        </g>
        <!-- 公交候车亭 -->
        <g>
          <rect x="770" y="492" width="170" height="12" rx="4" fill="${C.teal}" stroke="${ink}" stroke-width="3"/>
          <rect x="778" y="504" width="8" height="116" fill="${C.greyDark}"/>
          <rect x="924" y="504" width="8" height="116" fill="${C.greyDark}"/>
          <rect x="790" y="524" width="130" height="72" rx="4" fill="${C.bluePale}" opacity="0.55" stroke="${ink}" stroke-width="2.4"/>
          <rect x="798" y="580" width="114" height="24" rx="4" fill="${C.wood}" stroke="${ink}" stroke-width="2.6"/>
          <rect x="768" y="470" width="174" height="14" rx="5" fill="${C.redSoft}" stroke="${ink}" stroke-width="2.8"/>
        </g>
        <!-- 小舞台 -->
        <g>
          <rect x="884" y="804" width="146" height="42" rx="6" fill="#d9c2a0" stroke="${ink}" stroke-width="3.2"/>
          <path d="M884 818 L1030 818" stroke="${C.redSoft}" stroke-width="7" opacity="0.7"/>
        </g>
        <!-- 菜园 -->
        <g>
          <rect x="26" y="796" width="220" height="60" rx="10" fill="#b98a62" stroke="${ink}" stroke-width="3.4"/>
          <ellipse cx="136" cy="826" rx="92" ry="18" fill="#8d6544"/>
          <path d="M66 812 Q62 794 68 786 M100 810 Q96 792 102 784 M136 808 Q132 790 138 782 M172 810 Q168 792 174 784 M206 814 Q202 796 208 788" stroke="${C.greenDark}" stroke-width="5" fill="none" stroke-linecap="round"/>
        </g>
        <path d="M0 620 L1200 620" stroke="${C.greyDark}" stroke-width="4" opacity="0.4"/>
        <g stroke="${C.greenDark}" stroke-width="2.6" opacity="0.16">
          <path d="M0 702 L1200 702 M0 784 L1200 784 M0 866 L1200 866"/>
          <path d="M140 620 L140 702 M420 620 L420 702 M700 620 L700 702 M980 620 L980 702"/>
          <path d="M280 702 L280 784 M560 702 L560 784 M840 702 L840 784 M1120 702 L1120 784"/>
          <path d="M140 784 L140 866 M420 784 L420 866 M700 784 L700 866 M980 784 L980 866"/>
        </g>
        ${treeArt(400, 620, 0.9)}
        ${bushArt(280, 628, 0.8)}${bushArt(750, 628, 0.8)}${bushArt(1180, 628, 0.7)}
        ${streetLamp(345, 620)}${streetLamp(1105, 620)}
        ${cloudArt(180, 140, 1.0)}${cloudArt(660, 90, 0.75)}${cloudArt(830, 220, 0.7)}
        ${birdArt(560, 180)}${birdArt(600, 158, 0.8)}
        ${grassTufts([[60, 690], [500, 700], [760, 690], [1160, 700]])}`,
    };
  },

  zoo: () => {
    const base = outdoorBase({ horizon: 600, ground: '#a8d59c' });
    return {
      defs: base.defs,
      body: base.body + fenceArt(640)
        + treeArt(70, 610, 0.85) + treeArt(1150, 600, 0.75, C.greenDark)
        + `<g>
             <ellipse cx="1000" cy="788" rx="118" ry="26" fill="${C.blueSoft}" opacity="0.85"/>
             <ellipse cx="1000" cy="788" rx="86" ry="14" fill="none" stroke="${C.white}" stroke-width="3" opacity="0.6"/>
             <path d="M896 770 Q900 744 908 736 M1104 770 Q1100 744 1092 736 M916 778 Q920 758 926 752 M1086 778 Q1082 758 1076 752" stroke="${C.greenDark}" stroke-width="4" fill="none" stroke-linecap="round"/>
           </g>
           <g>
             <ellipse cx="500" cy="778" rx="58" ry="34" fill="#e9c46a" stroke="#b98a4f" stroke-width="2.6"/>
             <path d="M448 766 L552 766 M452 784 L548 784" stroke="#b98a4f" stroke-width="2.2" opacity="0.7"/>
           </g>
           <g fill="${C.greyDark}" opacity="0.25">
             <ellipse cx="180" cy="612" rx="38" ry="12"/><ellipse cx="700" cy="608" rx="30" ry="10"/>
             <ellipse cx="1050" cy="616" rx="34" ry="11"/>
           </g>
           ${cloudArt(200, 120, 1.0)}${cloudArt(620, 90, 0.8)}${cloudArt(980, 170, 0.7)}
           ${grassTufts([[100, 700], [380, 700], [880, 700], [1140, 700], [60, 860]])}`,
    };
  },

  fruit: id => ({
    defs: '',
    body: roomBase({ wall: '#f8efdc', floor: '#e3c9a4', base: '#cfae82', y: 600 })
      + awning(40, 60, 1120, [C.red, C.white])
      // 三张水果摊桌
      + `<g>
           <rect x="80" y="512" width="280" height="18" rx="6" fill="${C.wood}" stroke="${ink}" stroke-width="3.2"/>
           <rect x="440" y="512" width="280" height="18" rx="6" fill="${C.wood}" stroke="${ink}" stroke-width="3.2"/>
           <rect x="800" y="512" width="280" height="18" rx="6" fill="${C.wood}" stroke="${ink}" stroke-width="3.2"/>
           <rect x="96" y="530" width="248" height="70" fill="#e7c9a1" stroke="${ink}" stroke-width="3"/>
           <rect x="456" y="530" width="248" height="70" fill="#e7c9a1" stroke="${ink}" stroke-width="3"/>
           <rect x="816" y="530" width="248" height="70" fill="#e7c9a1" stroke="${ink}" stroke-width="3"/>
           <g stroke="${C.brownDark}" stroke-width="2.4" opacity="0.4">
             <path d="M120 548 L120 600 M220 548 L220 600 M320 548 L320 600"/>
             <path d="M480 548 L480 600 M580 548 L580 600 M680 548 L680 600"/>
             <path d="M840 548 L840 600 M940 548 L940 600 M1040 548 L1040 600"/>
           </g>
         </g>`
      // 地面木箱
      + `<g>
           <rect x="1000" y="760" width="160" height="90" rx="6" fill="#d9b789" stroke="${ink}" stroke-width="3.2"/>
           <path d="M1010 790 L1150 790 M1010 820 L1150 820" stroke="${C.brownDark}" stroke-width="2.6" opacity="0.6"/>
           <rect x="60" y="806" width="130" height="70" rx="6" fill="#d9b789" stroke="${ink}" stroke-width="3.2"/>
           <path d="M70 830 L180 830 M70 856 L180 856" stroke="${C.brownDark}" stroke-width="2.6" opacity="0.6"/>
         </g>
         <path d="M40 120 L1160 120" stroke="${C.greyDark}" stroke-width="3" opacity="0.25"/>`,
  }),

  kitchen: id => ({
    defs: '',
    body: roomBase({ wall: '#f4eee0', floor: '#d9c2a0', base: '#c8ab84', y: 620 })
      // 墙面瓷砖
      + `<g stroke="#ecdec6" stroke-width="2">
           ${Array.from({ length: 4 }, (_, i) => `<line x1="0" y1="${120 + i * 64}" x2="1200" y2="${120 + i * 64}"/>`).join('')}
           ${Array.from({ length: 16 }, (_, i) => `<line x1="${i * 80}" y1="120" x2="${i * 80}" y2="376"/>`).join('')}
         </g>`
      + windowArt({ x: 80, y: 110, w: 180, h: 140, id })
      // 吊柜
      + `<g>
           <rect x="320" y="100" width="230" height="150" rx="6" fill="#e7c9a1" stroke="${ink}" stroke-width="3.4"/>
           <path d="M435 104 L435 246" stroke="${C.brownDark}" stroke-width="2.6"/>
           <rect x="344" y="222" width="24" height="8" rx="4" fill="${C.greyDark}"/>
           <rect x="502" y="222" width="24" height="8" rx="4" fill="${C.greyDark}"/>
           <rect x="580" y="100" width="180" height="150" rx="6" fill="#e7c9a1" stroke="${ink}" stroke-width="3.4"/>
           <path d="M670 104 L670 246" stroke="${C.brownDark}" stroke-width="2.6"/>
           <rect x="604" y="222" width="24" height="8" rx="4" fill="${C.greyDark}"/>
         </g>`
      // 抽油烟机
      + `<g>
           <path d="M880 200 L1120 200 L1104 280 L896 280 Z" fill="#d8d2c6" stroke="${ink}" stroke-width="3.2"/>
           <path d="M896 280 L1104 280 L1092 300 L908 300 Z" fill="#c4beb2" stroke="${ink}" stroke-width="2.6"/>
         </g>`
      // 长台面与灶台
      + `<g>
           <rect x="60" y="546" width="1080" height="16" rx="5" fill="${C.wood}" stroke="${ink}" stroke-width="3.6"/>
           <rect x="76" y="562" width="1048" height="60" fill="#e7c9a1" stroke="${ink}" stroke-width="3"/>
           <path d="M100 570 L100 618 M400 570 L400 618 M760 570 L760 618" stroke="${C.brownDark}" stroke-width="2.4" opacity="0.4"/>
           <circle cx="940" cy="566" r="30" fill="${C.greyDark}" stroke="${ink}" stroke-width="3"/>
           <circle cx="1050" cy="566" r="30" fill="${C.greyDark}" stroke="${ink}" stroke-width="3"/>
           <circle cx="940" cy="566" r="18" fill="none" stroke="${C.white}" stroke-width="3" opacity="0.4"/>
           <circle cx="1050" cy="566" r="18" fill="none" stroke="${C.white}" stroke-width="3" opacity="0.4"/>
         </g>`
      // 砧板
      + `<g>
           <rect x="520" y="536" width="140" height="12" rx="5" fill="#e0b98c" stroke="${ink}" stroke-width="2.6"/>
           <circle cx="650" cy="542" r="4" fill="none" stroke="${C.brownDark}" stroke-width="2"/>
         </g>`
      // 中岛
      + `<g>
           <rect x="150" y="700" width="900" height="16" rx="6" fill="${C.wood}" stroke="${ink}" stroke-width="3.6"/>
           <rect x="172" y="716" width="856" height="104" rx="6" fill="#e7c9a1" stroke="${ink}" stroke-width="3.2"/>
           <path d="M600 720 L600 816" stroke="${C.brownDark}" stroke-width="3"/>
           <circle cx="580" cy="768" r="4" fill="${C.brownDark}"/><circle cx="620" cy="768" r="4" fill="${C.brownDark}"/>
           <path d="M238 720 L238 816 M906 720 L906 816" stroke="${C.brownDark}" stroke-width="2.4" opacity="0.3"/>
         </g>`,
  }),

  chinese: id => ({
    defs: '',
    body: roomBase({ wall: '#f4e2cb', floor: '#a9784f', base: '#96683f', y: 640 })
      + `<g>
           <rect x="60" y="100" width="240" height="200" rx="6" fill="#fdf3e0" stroke="${C.brownDark}" stroke-width="5"/>
           <g stroke="${C.brownDark}" stroke-width="3" opacity="0.75" fill="none">
             <path d="M120 100 L120 300 M180 100 L180 300 M240 100 L240 300"/>
             <path d="M60 150 L300 150 M60 200 L300 200 M60 250 L300 250"/>
           </g>
         </g>
         <g stroke="${ink}" stroke-width="3" fill="none">
           <path d="M480 60 L480 106 M640 60 L640 86 M800 60 L800 106"/>
         </g>
         <g fill="${C.red}" stroke="${ink}" stroke-width="3">
           <ellipse cx="480" cy="150" rx="34" ry="42"/><rect x="472" y="102" width="16" height="18"/>
           <ellipse cx="640" cy="130" rx="34" ry="42"/><rect x="632" y="82" width="16" height="18"/>
           <ellipse cx="800" cy="150" rx="34" ry="42"/><rect x="792" y="102" width="16" height="18"/>
         </g>
         <g stroke="${C.sand}" stroke-width="3" opacity="0.7" fill="none">
           <path d="M446 128 L514 128 M454 150 L506 150 M446 172 L514 172"/>
           <path d="M606 108 L674 108 M614 130 L666 130 M606 152 L674 152"/>
           <path d="M766 128 L834 128 M774 150 L826 150 M766 172 L834 172"/>
         </g>
         <!-- 备餐柜 + 蒸笼 -->
         <g>
           <rect x="40" y="470" width="390" height="18" rx="6" fill="${C.wood}" stroke="${ink}" stroke-width="3.4"/>
           <rect x="56" y="488" width="358" height="140" fill="#e7c9a1" stroke="${ink}" stroke-width="3.2"/>
           <path d="M56 522 L414 522 M235 488 L235 628" stroke="${C.brownDark}" stroke-width="2.6" opacity="0.45"/>
           <g fill="#e3c79b" stroke="${ink}" stroke-width="2.6">
             <rect x="66" y="396" width="86" height="24" rx="6"/>
             <rect x="66" y="421" width="86" height="24" rx="6"/>
             <rect x="66" y="446" width="86" height="24" rx="6"/>
           </g>
           <rect x="228" y="452" width="104" height="18" rx="5" fill="#e8d6b8" stroke="${ink}" stroke-width="2.6"/>
         </g>
         <!-- 地面菜筐 -->
         <g>
           <rect x="40" y="760" width="240" height="84" rx="8" fill="#b98a62" stroke="${ink}" stroke-width="3.4"/>
           <path d="M52 782 L268 782 M52 806 L268 806" stroke="${C.brownDark}" stroke-width="2.4" opacity="0.5"/>
           <rect x="300" y="760" width="210" height="84" rx="8" fill="#c99a6e" stroke="${ink}" stroke-width="3.4"/>
           <path d="M312 782 L498 782 M312 806 L498 806" stroke="${C.brownDark}" stroke-width="2.4" opacity="0.5"/>
         </g>
         <!-- 椅子与圆桌 -->
         <g>
           <rect x="552" y="508" width="78" height="16" rx="8" fill="${C.wood}" stroke="${ink}" stroke-width="3.2"/>
           <rect x="980" y="508" width="78" height="16" rx="8" fill="${C.wood}" stroke="${ink}" stroke-width="3.2"/>
           <rect x="560" y="518" width="62" height="100" rx="8" fill="${C.wood}" stroke="${ink}" stroke-width="3.4"/>
           <rect x="988" y="518" width="62" height="100" rx="8" fill="${C.wood}" stroke="${ink}" stroke-width="3.4"/>
           <g stroke="${C.brownDark}" stroke-width="3" opacity="0.5">
             <path d="M578 534 L578 606 M604 534 L604 606 M1006 534 L1006 606 M1032 534 L1032 606"/>
           </g>
         </g>
         <ellipse cx="600" cy="830" rx="290" ry="54" fill="${C.redSoft}" opacity="0.3"/>
         <path d="M770 792 L830 792 L810 872 L790 872 Z" fill="${C.brownDark}" stroke="${ink}" stroke-width="3"/>
         <ellipse cx="800" cy="680" rx="290" ry="115" fill="${C.wood}" stroke="${ink}" stroke-width="4"/>
         <ellipse cx="800" cy="665" rx="150" ry="52" fill="#e9cda8" stroke="${ink}" stroke-width="3"/>`,
  }),

  western: id => ({
    defs: '',
    body: roomBase({ wall: '#eef1ea', floor: '#c9b49a', base: '#b59f85', y: 640 })
      + `<g>
           <rect x="60" y="140" width="300" height="140" rx="6" fill="${C.board}" stroke="${C.brownDark}" stroke-width="6"/>
           <g stroke="#e8f2ec" stroke-width="3" opacity="0.8" stroke-linecap="round" fill="none">
             <path d="M84 172 L190 172 M84 194 L220 194 M84 216 L160 216 M84 238 L204 238"/>
             <path d="M240 168 L332 168 M240 190 L306 190"/>
           </g>
         </g>
         <g>
           <rect x="60" y="330" width="280" height="14" rx="4" fill="${C.wood}" stroke="${ink}" stroke-width="3"/>
           <path d="M96 344 L96 372 M304 344 L304 372" stroke="${C.brownDark}" stroke-width="4"/>
         </g>
         <g stroke="${ink}" stroke-width="3" fill="none"><path d="M430 60 L430 132 M660 60 L660 118 M890 60 L890 132"/></g>
         <g>
           <path d="M404 132 L456 132 L466 172 L394 172 Z" fill="${C.teal}" stroke="${ink}" stroke-width="3.4"/>
           <path d="M634 118 L686 118 L696 158 L624 158 Z" fill="${C.orange}" stroke="${ink}" stroke-width="3.4"/>
           <path d="M864 132 L916 132 L926 172 L854 172 Z" fill="${C.redSoft}" stroke="${ink}" stroke-width="3.4"/>
           <circle cx="430" cy="180" r="8" fill="${C.yellow}" stroke="${ink}" stroke-width="2.4"/>
           <circle cx="660" cy="166" r="8" fill="${C.yellow}" stroke="${ink}" stroke-width="2.4"/>
           <circle cx="890" cy="180" r="8" fill="${C.yellow}" stroke="${ink}" stroke-width="2.4"/>
         </g>
         <!-- 柜台：展示柜 + 咖啡机 -->
         <g>
           <rect x="560" y="470" width="580" height="18" rx="6" fill="${C.wood}" stroke="${ink}" stroke-width="3.4"/>
           <rect x="576" y="488" width="548" height="132" fill="#e7c9a1" stroke="${ink}" stroke-width="3.2"/>
           <path d="M576 520 L1124 520 M760 488 L760 620 M940 488 L940 620" stroke="${C.brownDark}" stroke-width="2.6" opacity="0.4"/>
           <rect x="688" y="356" width="272" height="114" rx="6" fill="${C.bluePale}" opacity="0.35" stroke="${ink}" stroke-width="3"/>
           <path d="M688 414 L960 414" stroke="${ink}" stroke-width="2.6" opacity="0.5"/>
           <g fill="${C.greyDark}" stroke="${ink}" stroke-width="2.8">
             <rect x="996" y="392" width="108" height="78" rx="6"/>
             <rect x="1010" y="376" width="80" height="18" rx="4"/>
             <rect x="1014" y="440" width="72" height="10" rx="3"/>
           </g>
           <circle cx="1022" cy="422" r="6" fill="${C.redSoft}"/>
           <circle cx="1078" cy="422" r="6" fill="${C.white}"/>
         </g>
         <!-- 两张小圆桌 -->
         <g>
           <rect x="184" y="586" width="72" height="14" rx="7" fill="${C.teal}" stroke="${ink}" stroke-width="3.2"/>
           <rect x="324" y="586" width="72" height="14" rx="7" fill="${C.teal}" stroke="${ink}" stroke-width="3.2"/>
           <rect x="192" y="596" width="56" height="72" rx="8" fill="${C.teal}" stroke="${ink}" stroke-width="3.4"/>
           <rect x="332" y="596" width="56" height="72" rx="8" fill="${C.teal}" stroke="${ink}" stroke-width="3.4"/>
           <g stroke="${C.board}" stroke-width="3" opacity="0.5">
             <path d="M208 612 L208 660 M232 612 L232 660 M348 612 L348 660 M372 612 L372 660"/>
           </g>
         </g>
         <ellipse cx="280" cy="730" rx="180" ry="65" fill="${C.wood}" stroke="${ink}" stroke-width="3.6"/>
         <path d="M262 782 L298 782 L290 852 L270 852 Z" fill="${C.brownDark}" stroke="${ink}" stroke-width="3"/>
         <ellipse cx="620" cy="815" rx="175" ry="60" fill="${C.wood}" stroke="${ink}" stroke-width="3.6"/>
         <path d="M602 865 L638 865 L630 890 L610 890 Z" fill="${C.brownDark}" stroke="${ink}" stroke-width="3"/>`,
  }),

  home: id => ({
    defs: '',
    body: roomBase({ wall: '#f6ecdc', floor: '#d9b992', base: '#c8a275', y: 620 })
      + `<g>
           <rect x="90" y="320" width="290" height="76" rx="6" fill="#e7c9a1" stroke="${ink}" stroke-width="3.2"/>
           <rect x="90" y="320" width="290" height="16" rx="6" fill="#f2d9b0" stroke="${ink}" stroke-width="3"/>
           <path d="M110 396 L110 430 M360 396 L360 430" stroke="${C.brownDark}" stroke-width="5"/>
         </g>
         <rect x="325" y="440" width="130" height="180" rx="6" fill="none" stroke="${C.brownDark}" stroke-width="7"/>
         <g>
           <rect x="470" y="430" width="150" height="16" rx="5" fill="${C.wood}" stroke="${ink}" stroke-width="3.2"/>
           <rect x="482" y="446" width="126" height="114" fill="#e7c9a1" stroke="${ink}" stroke-width="3"/>
           <path d="M545 452 L545 554" stroke="${C.brownDark}" stroke-width="2.6" opacity="0.45"/>
           <path d="M490 560 L490 596 M610 560 L610 596" stroke="${C.brownDark}" stroke-width="5"/>
         </g>
         <g>
           <rect x="630" y="480" width="180" height="16" rx="5" fill="${C.wood}" stroke="${ink}" stroke-width="3.2"/>
           <rect x="642" y="496" width="156" height="118" fill="#e7c9a1" stroke="${ink}" stroke-width="3"/>
           <path d="M702 502 L702 608 M762 502 L762 608" stroke="${C.brownDark}" stroke-width="2.6" opacity="0.4"/>
           <path d="M650 614 L650 640 M790 614 L790 640" stroke="${C.brownDark}" stroke-width="5"/>
         </g>
         <ellipse cx="300" cy="790" rx="250" ry="58" fill="${C.redSoft}" opacity="0.28"/>`,
  }),

  clothes: () => ({
    defs: '',
    body: roomBase({ wall: '#f8f1e2', floor: '#ddc6a4', base: '#c9ae86', y: 620 })
      + awning(30, 50, 1140, [C.teal, C.white])
      + `<g>
           <rect x="60" y="300" width="200" height="14" rx="4" fill="${C.wood}" stroke="${ink}" stroke-width="3"/>
           <path d="M86 314 L86 344 M234 314 L234 344" stroke="${C.brownDark}" stroke-width="4"/>
           <rect x="940" y="300" width="200" height="14" rx="4" fill="${C.wood}" stroke="${ink}" stroke-width="3"/>
           <path d="M966 314 L966 344 M1114 314 L1114 344" stroke="${C.brownDark}" stroke-width="4"/>
         </g>
         <g>
           <path d="M340 330 L900 330" stroke="${C.greyDark}" stroke-width="7" stroke-linecap="round"/>
           <g stroke="${ink}" stroke-width="2.4" opacity="0.55"><path d="M340 330 L900 330"/></g>
         </g>
         <!-- 挂手套的墙钩 -->
         <g>
           <rect x="248" y="196" width="110" height="12" rx="4" fill="${C.wood}" stroke="${ink}" stroke-width="3"/>
           <g stroke="${C.brownDark}" stroke-width="3"><path d="M270 208 L270 218 M300 208 L300 218 M330 208 L330 218"/></g>
         </g>
         <!-- 折叠桌 -->
         <g>
           <rect x="60" y="650" width="320" height="16" rx="5" fill="${C.wood}" stroke="${ink}" stroke-width="3.2"/>
           <rect x="74" y="666" width="292" height="94" fill="#e7c9a1" stroke="${ink}" stroke-width="3"/>
           <path d="M170 672 L170 758 M270 672 L270 758" stroke="${C.brownDark}" stroke-width="2.6" opacity="0.4"/>
           <path d="M84 760 L84 790 M356 760 L356 790" stroke="${C.brownDark}" stroke-width="5"/>
         </g>
         <!-- 换鞋凳 -->
         <g>
           <rect x="850" y="700" width="310" height="16" rx="5" fill="${C.wood}" stroke="${ink}" stroke-width="3.2"/>
           <rect x="864" y="716" width="282" height="62" fill="#e7c9a1" stroke="${ink}" stroke-width="3"/>
           <path d="M876 778 L876 806 M1134 778 L1134 806" stroke="${C.brownDark}" stroke-width="5"/>
         </g>
         <ellipse cx="600" cy="850" rx="300" ry="40" fill="${C.teal}" opacity="0.15"/>`,
  }),

  shop: () => ({
    defs: '',
    body: roomBase({ wall: '#f5efdf', floor: '#e0c9a6', base: '#c9ab82', y: 620 })
      + awning(40, 56, 1120, [C.green, C.white])
      + `<g>
           <!-- 左货架：落地两层木板 -->
           <rect x="60" y="330" width="370" height="14" rx="4" fill="${C.wood}" stroke="${ink}" stroke-width="3"/>
           <rect x="60" y="460" width="370" height="14" rx="4" fill="${C.wood}" stroke="${ink}" stroke-width="3"/>
           <path d="M74 330 L74 620 M416 330 L416 620" stroke="${C.brownDark}" stroke-width="6"/>
           <path d="M74 396 L416 396" stroke="${C.brownDark}" stroke-width="3" opacity="0.25"/>
         </g>
         <!-- 右货架 -->
         <g>
           <rect x="770" y="330" width="370" height="14" rx="4" fill="${C.wood}" stroke="${ink}" stroke-width="3"/>
           <rect x="770" y="460" width="370" height="14" rx="4" fill="${C.wood}" stroke="${ink}" stroke-width="3"/>
           <path d="M784 330 L784 620 M1126 330 L1126 620" stroke="${C.brownDark}" stroke-width="6"/>
         </g>
         <!-- 中央立式冷柜 -->
         <g>
           <rect x="470" y="236" width="260" height="384" rx="12" fill="${C.bluePale}" stroke="${ink}" stroke-width="4"/>
           <rect x="486" y="252" width="108" height="352" rx="6" fill="#eaf7fc" stroke="${ink}" stroke-width="2.6"/>
           <rect x="606" y="252" width="108" height="352" rx="6" fill="#eaf7fc" stroke="${ink}" stroke-width="2.6"/>
           <path d="M486 330 L594 330 M486 430 L594 430 M606 330 L714 330 M606 430 L714 430" stroke="${C.greyDark}" stroke-width="4"/>
           <rect x="540" y="236" width="12" height="384" fill="${C.greyDark}" opacity="0.45"/>
           <rect x="548" y="352" width="8" height="44" rx="4" fill="${C.greyDark}"/>
           <rect x="640" y="352" width="8" height="44" rx="4" fill="${C.greyDark}"/>
         </g>
         <!-- 收银台 -->
         <g>
           <rect x="830" y="660" width="330" height="18" rx="6" fill="${C.wood}" stroke="${ink}" stroke-width="3.4"/>
           <rect x="846" y="678" width="298" height="100" fill="#e7c9a1" stroke="${ink}" stroke-width="3.2"/>
           <path d="M996 684 L996 772" stroke="${C.brownDark}" stroke-width="2.6" opacity="0.35"/>
           <g fill="${C.greyDark}" stroke="${ink}" stroke-width="3">
             <rect x="856" y="596" width="96" height="64" rx="6"/>
             <rect x="868" y="578" width="72" height="20" rx="4"/>
           </g>
           <circle cx="880" cy="626" r="6" fill="${C.green}"/><circle cx="904" cy="626" r="6" fill="${C.white}"/><circle cx="928" cy="626" r="6" fill="${C.redSoft}"/>
         </g>
         <!-- 悬挂特价牌 -->
         <path d="M620 116 L620 152" stroke="${ink}" stroke-width="2.4" opacity="0.55"/>`,
  }),

  park: () => {
    const base = outdoorBase({ horizon: 600, ground: '#a9d79a' });
    return {
      defs: base.defs,
      body: base.body + `
        <rect y="600" width="1200" height="86" fill="#e8dcc2"/>
        <path d="M0 643 L1200 643" stroke="#d8c9a8" stroke-width="5" stroke-dasharray="18 22"/>
        <path d="M0 600 L1200 600" stroke="${C.greenDark}" stroke-width="4" opacity="0.25"/>
        <!-- 篮球半场 -->
        <rect x="40" y="742" width="390" height="158" rx="10" fill="#cbb894" opacity="0.85"/>
        <path d="M40 806 L430 806" stroke="${C.white}" stroke-width="5" opacity="0.85"/>
        <path d="M390 742 L390 580" stroke="${C.greyDark}" stroke-width="9"/>
        <rect x="342" y="540" width="96" height="58" rx="6" fill="${C.white}" stroke="${ink}" stroke-width="3.4"/>
        <rect x="372" y="566" width="36" height="24" fill="none" stroke="${C.red}" stroke-width="3.4"/>
        <path d="M364 622 L416 622" stroke="${C.orange}" stroke-width="6" stroke-linecap="round"/>
        <path d="M378 622 L386 646 M402 622 L394 646" stroke="${C.white}" stroke-width="2.4" opacity="0.8"/>
        <!-- 游乐区沙地 -->
        <ellipse cx="860" cy="812" rx="130" ry="40" fill="#e7d3a8" opacity="0.85"/>
        ${grassTufts([[520, 720], [1000, 700], [300, 880], [640, 880], [1150, 860]])}`,
    };
  },

  nature: () => {
    const base = outdoorBase({ skyTop: C.blueSoft, horizon: 620, ground: C.green });
    return {
      defs: base.defs,
      body: base.body + `
        <path d="M0 520 Q160 380 340 470 Q500 550 640 470 Q800 380 1000 470 Q1110 520 1200 500 L1200 620 L0 620 Z" fill="#9cc6a8" opacity="0.85"/>
        <path d="M0 560 Q220 460 440 540 Q660 610 900 520 Q1060 460 1200 540 L1200 620 L0 620 Z" fill="#86b896" opacity="0.8"/>
        <g fill="${C.white}" opacity="0.7"><ellipse cx="260" cy="150" rx="70" ry="24"/><ellipse cx="320" cy="136" rx="50" ry="20"/></g>
        <g fill="${C.white}" opacity="0.6"><ellipse cx="900" cy="200" rx="60" ry="20"/><ellipse cx="950" cy="188" rx="44" ry="17"/></g>
        <g>
          <path d="M118 866 Q150 738 245 730 Q340 738 372 866 Z" fill="#6fb872"/>
          <path d="M152 858 Q182 788 245 780 Q308 788 338 858" fill="none" stroke="#5aa663" stroke-width="4" opacity="0.6"/>
        </g>
        ${grassTufts([[60, 760], [300, 720], [520, 780], [760, 720], [1040, 760], [1150, 800], [240, 870], [700, 870]])}`,
    };
  },

  town: () => {
    const base = outdoorBase({ horizon: 640, ground: '#cfd8c4', hill: false });
    return {
      defs: base.defs,
      body: base.body + `
        <g>${cloudArt(250, 150, 0.9)}${cloudArt(700, 118, 0.7)}${cloudArt(940, 250, 0.55)}</g>
        <rect y="640" width="1200" height="90" fill="#ded6c6"/>
        <g stroke="#c9c0ae" stroke-width="3" opacity="0.8">
          <path d="M0 664 L1200 664 M0 688 L1200 688 M0 712 L1200 712"/>
          <path d="M120 640 L120 730 M300 640 L300 730 M480 640 L480 730 M660 640 L660 730 M840 640 L840 730 M1020 640 L1020 730"/>
        </g>
        <path d="M0 640 L1200 640" stroke="${ink}" stroke-width="3" opacity="0.2"/>
        <rect y="730" width="1200" height="170" fill="#8f9aa0"/>
        <path d="M0 730 L1200 730" stroke="${ink}" stroke-width="3" opacity="0.3"/>
        <path d="M20 806 L1180 806" stroke="${C.white}" stroke-width="7" stroke-dasharray="50 42" opacity="0.55"/>`,
    };
  },

  farm: () => {
    const base = outdoorBase({ horizon: 600, ground: '#cfe0a0' });
    return {
      defs: base.defs,
      body: base.body + `
        <g>${cloudArt(300, 130, 0.8)}${cloudArt(760, 180, 0.6)}</g>
        ${fenceArt(656)}
        <!-- 菜畦 -->
        <g stroke="${C.brownDark}" stroke-width="3">
          <rect x="552" y="788" width="292" height="112" rx="12" fill="#b78a5c"/>
          <rect x="848" y="840" width="320" height="60" rx="12" fill="#b78a5c"/>
        </g>
        <g stroke="#9c7146" stroke-width="3" opacity="0.7">
          <path d="M568 812 L828 812 M568 842 L828 842 M568 872 L828 872"/>
          <path d="M864 858 L1154 858 M864 882 L1154 882"/>
        </g>
        ${grassTufts([[120, 720], [400, 700], [540, 760], [1050, 720], [1130, 760], [700, 760]])}`,
    };
  },

  weather: () => {
    const base = outdoorBase({ horizon: 620, ground: '#b9dfae', sun: false });
    return {
      defs: base.defs,
      body: base.body + `
        <ellipse cx="940" cy="782" rx="126" ry="24" fill="#9fd3ea" opacity="0.85"/>
        <ellipse cx="1080" cy="848" rx="86" ry="22" fill="#ffffff" opacity="0.9"/>
        ${grassTufts([[90, 700], [330, 760], [520, 780], [760, 700], [1000, 640], [620, 860]])}`,
    };
  },

  seasons: () => ({
    defs: '',
    body: `
      <rect width="600" height="450" fill="#d7efc9"/>
      <rect x="600" width="600" height="450" fill="#cde9f6"/>
      <rect x="600" y="330" width="600" height="120" fill="#f6e3b8"/>
      <path d="M600 332 Q750 318 900 334 T1200 326" fill="none" stroke="#bfe0ef" stroke-width="5"/>
      <rect y="450" width="600" height="450" fill="#fbe3c4"/>
      <rect x="600" y="450" width="600" height="450" fill="#eef6fa"/>
      <ellipse cx="920" cy="882" rx="270" ry="42" fill="#ffffff" opacity="0.9"/>
      <g fill="${C.green}" opacity="0.5"><circle cx="90" cy="90" r="46"/><circle cx="500" cy="380" r="30"/></g>
      <circle cx="1080" cy="100" r="44" fill="${C.yellow}" opacity="0.8"/>
      <g fill="${C.orange}" opacity="0.5"><ellipse cx="120" cy="610" rx="34" ry="22" transform="rotate(-20 120 610)"/><ellipse cx="420" cy="800" rx="26" ry="16" transform="rotate(30 420 800)"/></g>
      <g fill="${C.blueSoft}" opacity="0.8"><circle cx="760" cy="540" r="5"/><circle cx="980" cy="700" r="6"/><circle cx="1120" cy="820" r="4"/><circle cx="880" cy="840" r="5"/></g>
      <path d="M600 0 L600 900 M0 450 L1200 450" stroke="${C.white}" stroke-width="10"/>
      <path d="M600 0 L600 900 M0 450 L1200 450" stroke="${ink}" stroke-width="2" opacity="0.2"/>`,
  }),
  numbers: () => ({
    defs: '',
    body: roomBase({ wall: '#eaf3ea', floor: '#e0c49c', base: '#c9a97e', y: 600 })
      + `<path d="M0 40 Q600 92 1200 40" fill="none" stroke="${C.inkSoft}" stroke-width="3" opacity="0.45"/>
      ${Array.from({ length: 11 }, (_, i) => `<path d="M${i * 110 + 30} 46 L${i * 110 + 70} 46 L${i * 110 + 50} 96 Z" fill="${i % 2 ? C.red : C.yellow}" opacity="0.8"/>`).join('')}
      <ellipse cx="600" cy="770" rx="450" ry="94" fill="${C.mint}" stroke="${ink}" stroke-width="3" opacity="0.9"/>
      ${cardShelf(409)}
      ${floorLedge(749)}`,
  }),

  colors: () => ({
    defs: '',
    body: roomBase({ wall: '#f7efe4', floor: '#e6cba4', base: '#c9a97e', y: 600 })
      + cardShelf(409)
      + floorLedge(749)
      + `<g opacity="0.28">
        <path d="M150 140 Q170 128 178 146 Q196 152 188 172 Q196 190 176 192 Q162 206 148 194 Q128 196 126 176 Q112 164 122 150 Q124 134 142 138 Q144 132 150 140 Z" fill="${C.red}"/>
        <path d="M1040 120 Q1060 108 1068 126 Q1086 132 1078 152 Q1086 170 1066 172 Q1052 186 1038 174 Q1018 176 1016 156 Q1002 144 1012 130 Q1014 114 1032 118 Q1034 112 1040 120 Z" fill="${C.blue}"/>
      </g>`,
  }),

  shapes: () => ({
    defs: '',
    body: roomBase({ wall: '#e8f1fa', floor: '#dfc49e', base: '#c9a97e', y: 600 })
      + cardShelf(409)
      + `<rect x="90" y="644" width="1020" height="208" rx="26" fill="${C.bluePale}" stroke="${ink}" stroke-width="3"/>
      <g stroke="${C.white}" stroke-width="4" opacity="0.9">
        <path d="M90 716 L1110 716 M90 788 L1110 788 M264 644 L264 852 M438 644 L438 852 M612 644 L612 852 M786 644 L786 852 M960 644 L960 852"/>
      </g>
      <path d="M180 130 L236 130 L236 70 Z" fill="${C.yellow}" opacity="0.45"/>
      <rect x="960" y="70" width="70" height="70" rx="10" fill="${C.redSoft}" opacity="0.45" transform="rotate(12 995 105)"/>`,
  }),

  feelings: () => ({
    defs: '',
    body: roomBase({ wall: '#f8f1e6', floor: '#e2c7a0', base: '#c9a97e', y: 600 })
      + cardShelf(409)
      + floorLedge(749)
      + `<rect x="930" y="110" width="190" height="270" rx="95" fill="${C.bluePale}" stroke="${ink}" stroke-width="4"/>
      <path d="M962 150 Q1000 132 1038 148" fill="none" stroke="${C.white}" stroke-width="8" stroke-linecap="round" opacity="0.9"/>
      <ellipse cx="600" cy="780" rx="430" ry="86" fill="${C.redSoft}" opacity="0.35"/>
      <ellipse cx="600" cy="780" rx="360" ry="62" fill="${C.cream}" opacity="0.7"/>`,
  }),

  toys: () => ({
    defs: '',
    body: roomBase({ wall: '#f2edf8', floor: '#e3c9a2', base: '#c9a97e', y: 600 })
      + `<rect x="60" y="415" width="1080" height="22" rx="9" fill="${C.wood}" stroke="${ink}" stroke-width="3"/>
      <path d="M110 437 L140 437 L140 486 L110 486 Z" fill="${C.wood}" stroke="${ink}" stroke-width="3"/>
      <path d="M1060 437 L1090 437 L1090 486 L1060 486 Z" fill="${C.wood}" stroke="${ink}" stroke-width="3"/>
      <ellipse cx="600" cy="780" rx="440" ry="88" fill="${C.mint}" opacity="0.7"/>`,
  }),

  wild: () => {
    const base = outdoorBase({ skyTop: '#d6ecbf', skyBottom: '#f0f8e6', horizon: 620, ground: '#9ccc7f' });
    return {
      defs: base.defs,
      body: base.body + `
        ${treeArt(150, 640, 1.25, '#6aa86a')}
        ${treeArt(1050, 650, 1.15, '#74b472')}
        ${treeArt(500, 604, 0.85, '#7fb97d')}
        ${treeArt(880, 608, 0.75, '#7fb97d')}
        <g fill="${C.white}" opacity="0.7"><ellipse cx="300" cy="120" rx="72" ry="24"/><ellipse cx="360" cy="106" rx="52" ry="20"/></g>
        <g fill="${C.white}" opacity="0.55"><ellipse cx="880" cy="180" rx="64" ry="22"/><ellipse cx="934" cy="168" rx="46" ry="17"/></g>
        <g stroke="${C.greenDark}" stroke-width="4" stroke-linecap="round" opacity="0.5">
          ${Array.from({ length: 12 }, (_, i) => {
            const x = i * 100 + 20;
            return `<path d="M${x} 890 Q${x + 6} 852 ${x + 2} 812 M${x + 16} 890 Q${x + 24} 842 ${x + 28} 800"/>`;
          }).join('')}
        </g>`,
    };
  },

  sea: () => ({
    defs: `<defs><linearGradient id="seaGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#e2f5fb"/><stop offset="0.55" stop-color="#a6dcec"/><stop offset="1" stop-color="#74bcd8"/>
      </linearGradient></defs>`,
    body: `
      <rect width="1200" height="900" fill="url(#seaGrad)"/>
      <path d="M120 0 L300 0 L180 900 L0 900 Z" fill="${C.white}" opacity="0.10"/>
      <path d="M520 0 L620 0 L560 900 L430 900 Z" fill="${C.white}" opacity="0.08"/>
      <path d="M900 0 L1000 0 L980 900 L820 900 Z" fill="${C.white}" opacity="0.09"/>
      <g fill="${C.white}" opacity="0.5">
        <circle cx="140" cy="200" r="8"/><circle cx="170" cy="168" r="5"/><circle cx="120" cy="160" r="4"/>
        <circle cx="980" cy="260" r="7"/><circle cx="1010" cy="230" r="4"/>
        <circle cx="620" cy="470" r="6"/><circle cx="650" cy="440" r="3.6"/>
        <circle cx="340" cy="520" r="5"/><circle cx="820" cy="120" r="5"/>
      </g>
      <path d="M0 764 Q300 726 600 756 Q900 786 1200 748 L1200 900 L0 900 Z" fill="#ecdcae"/>
      <path d="M0 764 Q300 726 600 756 Q900 786 1200 748" fill="none" stroke="${C.sand}" stroke-width="5" opacity="0.6"/>
      <g fill="${C.sand}" opacity="0.5">
        <circle cx="180" cy="820" r="4"/><circle cx="420" cy="850" r="5"/><circle cx="700" cy="820" r="4"/><circle cx="980" cy="856" r="5"/>
      </g>
      <g fill="none" stroke="${C.greenDark}" stroke-width="10" stroke-linecap="round" opacity="0.55">
        <path d="M60 900 Q40 840 60 800 Q80 760 60 724"/>
        <path d="M1140 900 Q1160 844 1140 806 Q1120 768 1140 732"/>
      </g>`,
  }),

  birds: () => {
    const base = outdoorBase({ skyTop: '#c2e2f6', skyBottom: '#eef7fb', horizon: 780, ground: '#cfe0a0' });
    return {
      defs: base.defs,
      body: base.body + `
        <g fill="${C.white}" opacity="0.85">
          <ellipse cx="240" cy="150" rx="80" ry="26"/><ellipse cx="300" cy="134" rx="58" ry="22"/>
          <ellipse cx="860" cy="220" rx="72" ry="24"/><ellipse cx="916" cy="206" rx="52" ry="20"/>
          <ellipse cx="620" cy="480" rx="64" ry="20" opacity="0.6"/>
        </g>
        <g stroke="${ink}" stroke-width="3" fill="none" opacity="0.35">
          <path d="M420 320 Q432 306 444 320 Q456 306 468 320"/>
          <path d="M1000 420 Q1010 408 1020 420 Q1030 408 1040 420"/>
        </g>
        <g stroke="${C.greenDark}" stroke-width="5" stroke-linecap="round" opacity="0.5">
          ${Array.from({ length: 10 }, (_, i) => {
            const x = i * 120 + 40;
            return `<path d="M${x} 890 Q${x + 6} 856 ${x + 2} 824 M${x + 16} 890 Q${x + 24} 848 ${x + 28} 812"/>`;
          }).join('')}
        </g>`,
    };
  },

  farmmore: () => {
    const base = outdoorBase({ horizon: 600, ground: '#d8e6a8' });
    return {
      defs: base.defs,
      body: base.body + `
        <g fill="none" stroke="${C.greenDark}" stroke-width="4" opacity="0.3">
          ${Array.from({ length: 7 }, (_, i) => {
            const y = 660 + i * 40;
            return `<path d="M0 ${y} Q300 ${y - 24} 600 ${y} T1200 ${y}"/>`;
          }).join('')}
        </g>
        <path d="M0 600 L1200 600" stroke="${C.brownDark}" stroke-width="4" opacity="0.3" stroke-dasharray="16 20"/>
        <path d="M118 668 Q200 790 168 900" fill="none" stroke="#d9c79a" stroke-width="56" opacity="0.55"/>
        <g fill="${C.white}" opacity="0.7"><ellipse cx="260" cy="130" rx="70" ry="22"/><ellipse cx="318" cy="118" rx="50" ry="18"/></g>
        <g fill="${C.white}" opacity="0.55"><ellipse cx="940" cy="190" rx="60" ry="20"/><ellipse cx="992" cy="180" rx="44" ry="16"/></g>`,
    };
  },

  transport: () => {
    const base = outdoorBase({ skyTop: '#d3e8f6', skyBottom: '#eef6fb', horizon: 560, ground: '#cdd6c9', hill: false, sun: false });
    return {
      defs: base.defs,
      body: base.body + `
        <g stroke="${ink}" stroke-width="2.6">
          <rect x="30" y="352" width="130" height="208" fill="#cdd9e2"/>
          <rect x="176" y="292" width="104" height="268" fill="#bacbd8"/>
          <rect x="296" y="392" width="120" height="168" fill="#d6e0e6"/>
          <rect x="432" y="326" width="112" height="234" fill="#c2d1db"/>
          <rect x="560" y="282" width="96" height="278" fill="#b4c7d4"/>
          <rect x="672" y="368" width="128" height="192" fill="#cedae2"/>
          <rect x="816" y="300" width="106" height="260" fill="#bccdd9"/>
          <rect x="938" y="356" width="118" height="204" fill="#d2dce3"/>
          <rect x="1072" y="316" width="98" height="244" fill="#c0d0da"/>
        </g>
        <g fill="${C.bluePale}" opacity="0.75">
          ${Array.from({ length: 9 }, (_, i) => {
            const x = 30 + i * 128 + 18;
            return `<rect x="${x}" y="${330 + (i % 3) * 44}" width="26" height="34" rx="3"/>`;
          }).join('')}
        </g>
        <rect y="552" width="1200" height="34" fill="#e3ddce"/>
        <rect y="586" width="1200" height="184" fill="#8f9aa0"/>
        <path d="M0 586 L1200 586" stroke="${C.white}" stroke-width="5" opacity="0.55"/>
        <g stroke="${C.white}" stroke-width="9" stroke-linecap="round" opacity="0.7">
          ${Array.from({ length: 6 }, (_, i) => `<path d="M${40 + i * 200} 688 L${140 + i * 200} 688"/>`).join('')}
        </g>
        <rect y="770" width="1200" height="130" fill="#8fc6de"/>
        <path d="M0 770 L1200 770" stroke="#6ea9c4" stroke-width="6"/>
        <g stroke="${C.white}" stroke-width="4" opacity="0.6">
          <path d="M90 822 Q140 810 190 822 T290 822"/>
          <path d="M420 862 Q470 850 520 862 T620 862"/>
          <path d="M760 812 Q810 800 860 812 T960 812"/>
          <path d="M1000 866 Q1050 854 1100 866 T1200 866"/>
        </g>`,
    };
  },

  bedroom: id => ({
    defs: '',
    body: roomBase({ wall: '#f6eef7', floor: '#dcbf9c', base: '#c8a67d', y: 600 }) + windowArt({ x: 60, y: 90, w: 270, h: 190, id }) + `
      <!-- 床 -->
      <rect x="640" y="318" width="500" height="120" rx="16" fill="${C.wood}" stroke="${ink}" stroke-width="3.4"/>
      <rect x="654" y="410" width="472" height="112" rx="20" fill="${C.white}" stroke="${ink}" stroke-width="3.4"/>
      <rect x="680" y="380" width="120" height="52" rx="16" fill="${C.bluePale}" stroke="${ink}" stroke-width="3"/>
      <path d="M654 508 L1126 508" stroke="${C.grey}" stroke-width="3" opacity="0.5"/>
      <rect x="640" y="514" width="500" height="58" rx="8" fill="${C.wood}" stroke="${ink}" stroke-width="3.4"/>
      <path d="M676 572 L676 606 M1104 572 L1104 606" stroke="${C.brownDark}" stroke-width="9" stroke-linecap="round"/>

      <!-- 床头柜 -->
      <rect x="540" y="480" width="110" height="120" rx="6" fill="${C.cream}" stroke="${ink}" stroke-width="3.2"/>
      <path d="M540 514 L650 514" stroke="${ink}" stroke-width="2.6" opacity="0.6"/>
      <circle cx="595" cy="497" r="4" fill="${C.greyDark}"/>
      <path d="M560 600 L560 614 M630 600 L630 614" stroke="${C.greyDark}" stroke-width="5" stroke-linecap="round"/>

      <!-- 衣架挂钩 -->
      <path d="M610 246 L610 264" stroke="${C.greyDark}" stroke-width="5" stroke-linecap="round"/>
      <circle cx="610" cy="244" r="5" fill="${C.greyDark}"/>`,
  }),

  bathroom: () => ({
    defs: '',
    body: roomBase({ wall: '#e8f4f3', floor: '#dbe7e6', base: '#c4d5d4', y: 640 }) + `
      <g stroke="${ink}" stroke-width="2.2" opacity="0.12">
        ${Array.from({ length: 9 }, (_, i) => `<path d="M${i * 150} 0 L${i * 150} 632"/>`).join('')}
        ${Array.from({ length: 5 }, (_, i) => `<path d="M0 ${110 + i * 120} L1200 ${110 + i * 120}"/>`).join('')}
      </g>

      <!-- 淋浴隔断 -->
      <rect x="34" y="140" width="192" height="492" rx="8" fill="${C.bluePale}" opacity="0.28" stroke="${ink}" stroke-width="3.4"/>
      <path d="M226 140 L226 632" stroke="${C.greyDark}" stroke-width="4" opacity="0.4"/>
      <ellipse cx="130" cy="636" rx="86" ry="18" fill="${C.grey}" opacity="0.28"/>
      <path d="M60 610 L200 610" stroke="${C.greyDark}" stroke-width="3" opacity="0.35"/>

      <!-- 毛巾杆 -->
      <path d="M466 252 L700 252" stroke="${C.greyDark}" stroke-width="7" stroke-linecap="round"/>
      <path d="M480 252 L480 236 M686 252 L686 236" stroke="${C.greyDark}" stroke-width="5" stroke-linecap="round"/>

      <!-- 浴品墙架 -->
      <rect x="240" y="400" width="230" height="14" rx="6" fill="${C.wood}" stroke="${ink}" stroke-width="3"/>
      <path d="M262 414 L262 432 L284 414 M446 414 L446 432 L424 414" fill="${C.brownDark}" stroke="${ink}" stroke-width="2.6"/>

      <!-- 洗手台 -->
      <rect x="680" y="480" width="360" height="18" rx="4" fill="${C.white}" stroke="${ink}" stroke-width="3.4"/>
      <rect x="690" y="498" width="340" height="142" fill="${C.cream}" stroke="${ink}" stroke-width="3.2"/>
      <path d="M860 498 L860 640" stroke="${ink}" stroke-width="2.6" opacity="0.4"/>
      <circle cx="770" cy="530" r="4" fill="${C.greyDark}"/><circle cx="950" cy="530" r="4" fill="${C.greyDark}"/>
      <rect x="680" y="392" width="360" height="10" rx="3" fill="${C.bluePale}" opacity="0.8"/>
      <path d="M560 632 L560 680 M1100 632 L1100 680" stroke="${C.greyDark}" stroke-width="5" stroke-linecap="round" opacity="0.35"/>

      <!-- 浴凳 -->
      <ellipse cx="470" cy="690" rx="48" ry="12" fill="${C.wood}" stroke="${ink}" stroke-width="3"/>
      <path d="M438 698 L430 726 M502 698 L510 726" stroke="${C.brownDark}" stroke-width="6" stroke-linecap="round"/>`,
  }),

  breakfast: id => ({
    defs: '',
    body: roomBase({ wall: '#fdf2dd', floor: '#e9cfa9', base: '#d6b587', y: 300 }) + windowArt({ x: 60, y: 64, w: 250, h: 176, id }) + `
      <!-- 墙面置物架 -->
      <rect x="900" y="188" width="240" height="14" rx="6" fill="${C.wood}" stroke="${ink}" stroke-width="3"/>
      <path d="M922 202 L922 220 L944 202 M1118 202 L1118 220 L1096 202" fill="${C.brownDark}" stroke="${ink}" stroke-width="2.6"/>
      <rect x="946" y="132" width="34" height="56" rx="5" fill="${C.orange}" stroke="${ink}" stroke-width="2.8"/>
      <rect x="994" y="142" width="30" height="46" rx="5" fill="${C.redSoft}" stroke="${ink}" stroke-width="2.8"/>
      <path d="M1046 188 L1046 160 Q1046 146 1062 146 Q1078 146 1078 160 L1078 188" fill="${C.teal}" stroke="${ink}" stroke-width="3"/>
      <circle cx="1122" cy="160" r="26" fill="${C.green}" opacity="0.65"/>
      <path d="M1098 188 L1146 188" stroke="${C.brownDark}" stroke-width="8" stroke-linecap="round"/>

      <!-- 早餐桌面 -->
      <rect y="300" width="1200" height="600" fill="#e6c291"/>
      <path d="M0 300 L1200 300" stroke="${C.brownDark}" stroke-width="5" opacity="0.5"/>
      <g stroke="${C.brownDark}" stroke-width="3" opacity="0.2">
        ${Array.from({ length: 7 }, (_, i) => `<path d="M0 ${392 + i * 78} L1200 ${392 + i * 78}"/>`).join('')}
      </g>

      <!-- 桌旗与餐垫 -->
      <rect x="70" y="470" width="1060" height="146" rx="10" fill="${C.cream}" opacity="0.6"/>
      <g stroke="${C.redSoft}" stroke-width="4" opacity="0.35">
        <path d="M84 500 L1116 500 M84 586 L1116 586"/>
      </g>
      <g fill="${C.white}" stroke="${C.grey}" stroke-width="2.4" opacity="0.55">
        <ellipse cx="150" cy="696" rx="58" ry="17"/><ellipse cx="330" cy="696" rx="62" ry="18"/>
        <ellipse cx="500" cy="696" rx="56" ry="17"/><ellipse cx="670" cy="696" rx="60" ry="18"/>
        <ellipse cx="840" cy="696" rx="58" ry="17"/><ellipse cx="1000" cy="696" rx="56" ry="17"/>
      </g>

      <!-- 杯子 -->
      <g><rect x="1040" y="424" width="54" height="44" rx="8" fill="${C.white}" stroke="${ink}" stroke-width="2.8"/>
        <path d="M1094 436 Q1112 436 1112 446 Q1112 456 1094 456" fill="none" stroke="${ink}" stroke-width="2.8"/></g>`,
  }),

  drinks: id => ({
    defs: '',
    body: roomBase({ wall: '#e3f0e7', floor: '#d9c8a4', base: '#c8b38a', y: 680 }) + windowArt({ x: 60, y: 64, w: 220, h: 160, id }) + `
      <!-- 吊灯 -->
      <path d="M760 0 L760 70" stroke="${C.greyDark}" stroke-width="4"/>
      <path d="M722 70 Q760 108 798 70 Z" fill="${C.cream}" stroke="${ink}" stroke-width="3.2"/>
      <circle cx="760" cy="78" r="8" fill="${C.yellow}" opacity="0.8"/>

      <!-- 后吧台置物架 -->
      <rect x="40" y="368" width="1080" height="16" rx="6" fill="${C.wood}" stroke="${ink}" stroke-width="3.2"/>
      <path d="M70 384 L70 402 L94 384 M1050 384 L1050 402 L1026 384" fill="${C.brownDark}" stroke="${ink}" stroke-width="2.6"/>
      <path d="M40 350 L1120 350" stroke="${C.brownDark}" stroke-width="3" opacity="0.25"/>

      <!-- 前吧台 -->
      <rect y="680" width="1200" height="220" fill="#d8b07c"/>
      <rect y="680" width="1200" height="18" fill="${C.wood}" stroke="${ink}" stroke-width="3.4"/>
      <g stroke="${C.brownDark}" stroke-width="2.6" opacity="0.26">
        ${Array.from({ length: 7 }, (_, i) => `<path d="M${170 + i * 170} 710 L${170 + i * 170} 900"/>`).join('')}
      </g>

      <!-- 吸管杯 -->
      <path d="M1064 640 L1116 640 L1112 684 Q1110 692 1102 692 L1078 692 Q1070 692 1068 684 Z" fill="${C.white}" opacity="0.35" stroke="${C.greyDark}" stroke-width="3"/>`,
  }),

  school: () => {
    const base = outdoorBase({ skyTop: '#cfe9fa', skyBottom: '#eff9fd', horizon: 520, ground: '#bfe0a8', hill: false });
    return {
      defs: base.defs,
      body: base.body + `
        ${fenceArt(520, C.white)}
        <g fill="none" stroke="${C.white}" stroke-width="5" opacity="0.85">
          <path d="M720 690 L800 690 L800 750 L720 750 Z"/>
          <path d="M750 750 L830 750 L830 810 L750 810 Z"/>
          <path d="M720 810 L800 810 L800 870 L720 870 Z"/>
          <path d="M800 690 L880 690 L880 750 L800 750 Z"/>
        </g>
        <g stroke="${C.inkSoft}" stroke-width="3">
          <rect x="420" y="628" width="600" height="16" rx="4" fill="${C.wood}"/>
          <path d="M448 644 L448 690 M992 644 L992 690" stroke="${C.brownDark}" stroke-width="7"/>
          <rect x="60" y="784" width="620" height="16" rx="4" fill="${C.wood}"/>
          <path d="M88 800 L88 876 M652 800 L652 876" stroke="${C.brownDark}" stroke-width="7"/>
          <path d="M60 846 L680 846" stroke="${C.wood}" stroke-width="10"/>
        </g>
        ${cloudArt(300, 140, 1.1)}${cloudArt(880, 100, 0.9)}
        ${grassTufts([[120, 870], [300, 890], [900, 880], [1080, 860]])}`,
    };
  },

  music: () => ({
    defs: '',
    body: `
      <rect width="1200" height="900" fill="#4e3d63"/>
      <g fill="#ffe9a8" opacity="0.15">
        <path d="M330 0 L200 620 L450 620 Z"/>
        <path d="M870 0 L750 620 L1000 620 Z"/>
      </g>
      <rect y="620" width="1200" height="280" fill="#3a2c4a"/>
      <rect y="612" width="1200" height="12" fill="#2b2038"/>
      <path d="M0 0 L130 0 Q96 310 140 620 L0 620 Z" fill="#6b2f47"/>
      <path d="M1200 0 L1070 0 Q1104 310 1060 620 L1200 620 Z" fill="#6b2f47"/>`,
  }),

  sports: () => {
    const base = outdoorBase({ skyTop: '#cfe8f7', skyBottom: '#eff9fd', horizon: 520, ground: '#8fce77', hill: false });
    return {
      defs: base.defs,
      body: base.body + `
        <g fill="none" stroke="${C.white}" stroke-width="5" opacity="0.75">
          <circle cx="600" cy="760" r="180"/>
          <path d="M0 760 L1200 760"/>
          <path d="M0 560 L0 900 M1200 560 L1200 900"/>
        </g>
        ${cloudArt(270, 130, 1)}${cloudArt(930, 110, 0.8)}
        ${grassTufts([[150, 880], [420, 890], [760, 884], [1040, 872]])}`,
    };
  },

  space: () => ({
    defs: `<defs><radialGradient id="spaceBg" cx="50%" cy="30%" r="80%">
      <stop offset="0" stop-color="#1d2b52"/><stop offset="1" stop-color="#0c1330"/>
    </radialGradient></defs>`,
    body: `
      <rect width="1200" height="900" fill="url(#spaceBg)"/>
      <g fill="#ffffff">
        ${Array.from({ length: 90 }, (_, i) => {
          const x = (i * 173 + 37) % 1200;
          const y = (i * 97 + 61) % 900;
          const r = 0.9 + (i % 3) * 0.7;
          const o = 0.25 + ((i % 5) / 5) * 0.6;
          return `<circle cx="${x}" cy="${y}" r="${r}" opacity="${o.toFixed(2)}"/>`;
        }).join('')}
      </g>
      <ellipse cx="180" cy="740" rx="240" ry="120" fill="${C.purple}" opacity="0.12"/>
      <ellipse cx="1040" cy="280" rx="220" ry="110" fill="${C.lilac}" opacity="0.1"/>
      <circle cx="1010" cy="180" r="90" fill="${C.grey}" opacity="0.16"/>
      <ellipse cx="1010" cy="180" rx="150" ry="34" fill="none" stroke="${C.sand}" stroke-width="7" opacity="0.22" transform="rotate(-14 1010 180)"/>`,
  }),

  postoffice: () => {
    const base = roomBase({ wall: '#fdf1e2', floor: '#ddc3a1', base: '#c9a97e', y: 640 });
    const slots = Array.from({ length: 4 }, (_, row) =>
      Array.from({ length: 6 }, (_, col) => {
        const x = 46 + col * 90;
        const y = 84 + row * 80;
        return `<rect x="${x}" y="${y}" width="82" height="72" rx="4" fill="#f9e9d5" stroke="${C.inkSoft}" stroke-width="2.4" opacity="0.9"/>`;
      }).join('')).join('');
    return {
      defs: '',
      body: base + `
        <!-- 信箱格 -->
        <rect x="34" y="72" width="572" height="344" rx="10" fill="${C.cream}" stroke="${C.inkSoft}" stroke-width="3.4"/>
        <g>${slots}</g>
        <g fill="${C.cream}" stroke="${C.inkSoft}" stroke-width="2" opacity="0.65">
          <rect x="66" y="130" width="22" height="12" rx="2"/>
          <rect x="246" y="290" width="22" height="12" rx="2"/>
          <rect x="426" y="210" width="22" height="12" rx="2"/>
        </g>
        <text x="320" y="56" text-anchor="middle" font-family="system-ui, sans-serif" font-size="26" font-weight="700" fill="${C.brown}" opacity="0.55">MAIL</text>

        <!-- 墙上海报框（邮局照片/标志） -->
        <rect x="636" y="84" width="288" height="292" rx="8" fill="${C.cream}" stroke="${C.brown}" stroke-width="5"/>
        <rect x="654" y="102" width="252" height="256" rx="4" fill="#fbf4e8" stroke="${C.inkSoft}" stroke-width="2.2" opacity="0.9"/>

        <!-- 柜台 -->
        <rect x="0" y="520" width="960" height="22" fill="${C.wood}" stroke="${C.inkSoft}" stroke-width="3"/>
        <rect x="0" y="542" width="960" height="98" fill="#d9b283" stroke="${C.inkSoft}" stroke-width="3"/>
        <g stroke="${C.brown}" stroke-width="2.4" opacity="0.35">
          <path d="M120 560 L120 630 M320 560 L320 630 M520 560 L520 630 M720 560 L720 630 M900 560 L900 630"/>
        </g>
        <!-- 门 -->
        <g fill="#f6efe1" stroke="${C.inkSoft}" stroke-width="3">
          <rect x="982" y="300" width="188" height="340" rx="6"/>
          <rect x="1004" y="330" width="144" height="112" rx="4" fill="${C.bluePale}" opacity="0.8"/>
        </g>
        <circle cx="1148" cy="502" r="6" fill="${C.sand}"/>
        <path d="M982 640 L1170 640" stroke="${C.inkSoft}" stroke-width="3"/>`,
    };
  },

  hospital: () => {
    const base = roomBase({ wall: '#eef7f8', floor: '#dce9eb', base: '#c3d6d9', y: 620 });
    return {
      defs: '',
      body: base + `
        <!-- 门 -->
        <g fill="#f7f1e6" stroke="${C.inkSoft}" stroke-width="3" opacity="0.85">
          <rect x="1000" y="300" width="180" height="320" rx="6"/>
          <rect x="1024" y="330" width="132" height="104" rx="4" fill="${C.bluePale}"/>
        </g>
        <circle cx="1158" cy="500" r="6" fill="${C.sand}"/>
        <path d="M380 126 L380 150" stroke="${C.greyDark}" stroke-width="5" stroke-linecap="round"/>
        <path d="M930 208 L950 208" stroke="${C.greyDark}" stroke-width="7" stroke-linecap="round"/>
        <path d="M930 328 L950 328" stroke="${C.greyDark}" stroke-width="7" stroke-linecap="round"/>
        <path d="M495 150 L495 170" stroke="${C.greyDark}" stroke-width="5" stroke-linecap="round"/>

        <!-- X 光阅片灯 -->
        <rect x="548" y="76" width="324" height="268" rx="10" fill="#fbfefe" stroke="${C.greyDark}" stroke-width="4"/>
        <rect x="566" y="94" width="288" height="232" rx="4" fill="${C.white}"/>
        <g fill="${C.greyDark}" opacity="0.55">
          <rect x="672" y="62" width="34" height="14" rx="3"/>
          <rect x="714" y="62" width="34" height="14" rx="3"/>
        </g>
        <path d="M580 108 L640 108" stroke="${C.bluePale}" stroke-width="4" opacity="0.6"/>

        <!-- 药柜（玻璃门） -->
        <rect x="40" y="70" width="300" height="270" rx="8" fill="${C.white}" stroke="${C.inkSoft}" stroke-width="3"/>
        <rect x="56" y="86" width="128" height="238" fill="${C.bluePale}" opacity="0.32" stroke="${C.inkSoft}" stroke-width="2.4"/>
        <rect x="196" y="86" width="128" height="238" fill="${C.bluePale}" opacity="0.32" stroke="${C.inkSoft}" stroke-width="2.4"/>
        <g stroke="${C.inkSoft}" stroke-width="2.6" opacity="0.55">
          <path d="M56 160 L312 160 M56 238 L312 238"/>
          <path d="M186 86 L186 324"/>
          <path d="M66 96 L106 140" opacity="0.35"/>
          <path d="M206 96 L246 140" opacity="0.35"/>
          <path d="M172 188 L180 188 M180 266 L188 266"/>
        </g>

        <!-- 洗手池 -->
        <rect x="30" y="470" width="250" height="150" rx="8" fill="${C.white}" stroke="${C.inkSoft}" stroke-width="3"/>
        <rect x="30" y="470" width="250" height="14" fill="${C.grey}" stroke="${C.inkSoft}" stroke-width="2.4"/>
        <ellipse cx="105" cy="502" rx="58" ry="15" fill="${C.bluePale}" stroke="${C.inkSoft}" stroke-width="2.6"/>
        <path d="M105 470 L105 432 Q105 418 119 418 L145 418" fill="none" stroke="${C.greyDark}" stroke-width="6" stroke-linecap="round"/>
        <path d="M155 590 L155 606 M70 590 L70 606 M240 590 L240 606" stroke="${C.inkSoft}" stroke-width="2.4" opacity="0.4"/>
        <path d="M150 392 L150 376" stroke="${C.greyDark}" stroke-width="5" stroke-linecap="round"/>

        <!-- 病床 -->
        <rect x="398" y="376" width="32" height="156" rx="9" fill="${C.grey}" stroke="${C.inkSoft}" stroke-width="2.8"/>
        <rect x="404" y="388" width="20" height="124" rx="7" fill="#e4edf1"/>
        <rect x="428" y="562" width="468" height="58" rx="7" fill="${C.grey}" stroke="${C.inkSoft}" stroke-width="2.8"/>
        <rect x="438" y="508" width="448" height="62" rx="13" fill="${C.white}" stroke="${C.inkSoft}" stroke-width="2.8"/>
        <rect x="458" y="480" width="92" height="36" rx="14" fill="${C.bluePale}" stroke="${C.inkSoft}" stroke-width="2.6"/>
        <path d="M610 508 L886 508 L886 570 L610 570 Z" fill="${C.teal}" opacity="0.32"/>
        <path d="M610 508 L610 570" stroke="${C.teal}" stroke-width="2.6" opacity="0.5"/>
        <rect x="868" y="470" width="28" height="112" rx="8" fill="${C.grey}" stroke="${C.inkSoft}" stroke-width="2.8"/>
        <circle cx="474" cy="626" r="10" fill="${C.greyDark}"/>
        <circle cx="850" cy="626" r="10" fill="${C.greyDark}"/>

        <!-- 床头柜 + 托盘 -->
        <rect x="918" y="520" width="112" height="100" rx="6" fill="${C.white}" stroke="${C.inkSoft}" stroke-width="3"/>
        <path d="M918 558 L1030 558" stroke="${C.inkSoft}" stroke-width="2.4" opacity="0.6"/>
        <path d="M962 540 L986 540" stroke="${C.greyDark}" stroke-width="4" stroke-linecap="round"/>
        <ellipse cx="974" cy="516" rx="44" ry="10" fill="${C.grey}" stroke="${C.inkSoft}" stroke-width="2.6"/>
        <ellipse cx="974" cy="514" rx="34" ry="7" fill="${C.white}"/>

        <!-- 输液架 -->
        <path d="M894 620 L894 302" stroke="${C.greyDark}" stroke-width="5" stroke-linecap="round"/>
        <path d="M872 620 L916 620" stroke="${C.greyDark}" stroke-width="5" stroke-linecap="round"/>
        <path d="M894 318 L870 330 Q860 358 874 374 L894 380 Z" fill="${C.bluePale}" stroke="${C.inkSoft}" stroke-width="2.6"/>
        <path d="M894 380 L894 396" stroke="${C.bluePale}" stroke-width="4"/>
        <circle cx="894" cy="302" r="5" fill="${C.greyDark}"/>`,
    };
  },

  airport: () => {
    const base = roomBase({ wall: '#edf2f5', floor: '#c8cdd2', base: '#aeb5bb', y: 700 });
    const seats = [536, 686, 836].map(x => `
      <g>
        <rect x="${x}" y="614" width="132" height="78" rx="16" fill="${C.blueSoft}" stroke="${C.inkSoft}" stroke-width="3"/>
        <rect x="${x + 6}" y="622" width="120" height="44" rx="11" fill="${C.bluePale}" opacity="0.75"/>
        <rect x="${x - 4}" y="678" width="140" height="34" rx="10" fill="${C.blue}" stroke="${C.inkSoft}" stroke-width="3"/>
        <path d="M${x + 6} 712 L${x + 6} 740 M${x + 122} 712 L${x + 122} 740" stroke="${C.greyDark}" stroke-width="5" stroke-linecap="round"/>
        <rect x="${x - 10}" y="664" width="14" height="22" rx="5" fill="${C.greyDark}"/>
        <rect x="${x + 128}" y="664" width="14" height="22" rx="5" fill="${C.greyDark}"/>
      </g>`).join('');
    return {
      defs: '',
      body: base + `
        <!-- 落地窗：外面是停机坪 -->
        <rect x="506" y="64" width="674" height="592" rx="10" fill="#dce8ef" stroke="${C.greyDark}" stroke-width="8"/>
        <rect x="522" y="80" width="642" height="560" fill="#cfe9f8"/>
        <rect x="522" y="452" width="642" height="188" fill="#b9c2c8"/>
        <path d="M522 452 L1164 452" stroke="${C.greyDark}" stroke-width="4" opacity="0.45"/>
        <path d="M540 470 L620 470 M700 470 L760 470 M840 470 L910 470 M990 470 L1060 470" stroke="${C.white}" stroke-width="4" opacity="0.55"/>
        ${cloudArt(700, 150, 0.7)}${cloudArt(1010, 120, 0.55)}

        <!-- 值机柜台 -->
        <rect x="20" y="462" width="470" height="24" rx="4" fill="${C.wood}" stroke="${C.inkSoft}" stroke-width="3"/>
        <rect x="20" y="486" width="470" height="214" fill="#dfe5e8" stroke="${C.inkSoft}" stroke-width="3"/>
        <g stroke="${C.greyDark}" stroke-width="2.2" opacity="0.28">
          <path d="M130 502 L130 684 M250 502 L250 684 M370 502 L370 684"/>
        </g>
        <rect x="52" y="516" width="160" height="72" rx="5" fill="${C.white}" stroke="${C.inkSoft}" stroke-width="2.4" opacity="0.7"/>
        <path d="M66 540 L198 540 M66 558 L170 558 M66 576 L186 576" stroke="${C.greyDark}" stroke-width="3" stroke-linecap="round" opacity="0.4"/>

        <!-- 机场标志框 -->
        <rect x="176" y="112" width="208" height="172" rx="8" fill="${C.cream}" stroke="${C.brown}" stroke-width="5"/>
        <rect x="192" y="128" width="176" height="140" rx="4" fill="#fbf6ec" stroke="${C.inkSoft}" stroke-width="2.2" opacity="0.9"/>

        <!-- 候机座椅 -->
        ${seats}`,
    };
  },

  restaurant: () => {
    const base = roomBase({ wall: '#f7e6d2', floor: '#c7a171', base: '#b58b5f', y: 680 });
    return {
      defs: '',
      body: base + `
        <!-- 厨房出餐口 -->
        <rect x="34" y="116" width="300" height="250" rx="8" fill="#5f4a3d" stroke="${C.brownDark}" stroke-width="7"/>
        <rect x="50" y="132" width="268" height="218" fill="#4a3930"/>
        <g stroke="${C.brown}" stroke-width="4" opacity="0.7">
          <path d="M50 200 L318 200 M50 268 L318 268"/>
        </g>
        <g fill="${C.grey}" opacity="0.55">
          <ellipse cx="92" cy="186" rx="26" ry="7"/><ellipse cx="148" cy="186" rx="18" ry="6"/>
          <rect x="236" y="174" width="42" height="26" rx="4"/><path d="M278 180 Q292 180 292 190 Q292 200 278 200"/>
        </g>
        <rect x="34" y="348" width="300" height="22" rx="4" fill="${C.wood}" stroke="${C.inkSoft}" stroke-width="3"/>
        <rect x="34" y="370" width="300" height="10" fill="${C.brown}" opacity="0.35"/>

        <!-- 墙面菜单托板 -->
        <rect x="414" y="282" width="118" height="12" rx="4" fill="${C.wood}" stroke="${C.inkSoft}" stroke-width="2.6"/>

        <!-- 壁灯 -->
        <g>
          <path d="M650 120 L650 196" stroke="${C.brownDark}" stroke-width="4" opacity="0.45"/>
          <path d="M624 120 Q650 88 676 120 Z" fill="${C.cream}" stroke="${C.inkSoft}" stroke-width="3" opacity="0.8"/>
          <circle cx="650" cy="120" r="9" fill="${C.yellow}" opacity="0.75"/>
          <path d="M960 120 L960 196" stroke="${C.brownDark}" stroke-width="4" opacity="0.45"/>
          <path d="M934 120 Q960 88 986 120 Z" fill="${C.cream}" stroke="${C.inkSoft}" stroke-width="3" opacity="0.8"/>
          <circle cx="960" cy="120" r="9" fill="${C.yellow}" opacity="0.75"/>
        </g>

        <!-- 边桌 -->
        <rect x="18" y="470" width="252" height="18" rx="4" fill="${C.wood}" stroke="${C.inkSoft}" stroke-width="3"/>
        <rect x="18" y="488" width="252" height="132" fill="#d9b58c" stroke="${C.inkSoft}" stroke-width="3"/>
        <path d="M42 620 L42 680 M246 620 L246 680" stroke="${C.wood}" stroke-width="9" stroke-linecap="round"/>

        <!-- 主餐桌 -->
        <rect x="280" y="530" width="860" height="20" rx="4" fill="${C.wood}" stroke="${C.inkSoft}" stroke-width="3"/>
        <rect x="280" y="550" width="860" height="130" fill="#d9b58c" stroke="${C.inkSoft}" stroke-width="3"/>
        <path d="M310 680 L310 706 M1110 680 L1110 706" stroke="${C.wood}" stroke-width="10" stroke-linecap="round"/>
        <g stroke="${C.brown}" stroke-width="2.4" opacity="0.3">
          <path d="M420 566 L420 664 M560 566 L560 664 M700 566 L700 664 M840 566 L840 664 M980 566 L980 664 M1090 566 L1090 664"/>
        </g>`,
    };
  },
};
