// 场景编译器：symbols + backgrounds + scenes → assets/scenes/*.svg + data/scene-*.json
import { mkdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { PEOPLE, BODY } from './people.mjs';
import { ANIMALS } from './animals.mjs';
import { FOOD } from './food.mjs';
import { OBJECTS } from './objects.mjs';
import { EXTRA } from './symbols-extra.mjs';
import { BATCH2 } from './symbols-batch2.mjs';
import { BATCH3 } from './symbols-batch3.mjs';
import { BATCH4 } from './symbols-batch4.mjs';
import { BATCH5 } from './symbols-batch5.mjs';
import { BATCH6 } from './symbols-batch6.mjs';
import { BACKGROUNDS } from './backgrounds.mjs';
import { SCENES } from './scenes.mjs';

const ROOT = fileURLToPath(new URL('../..', import.meta.url));
const W = 1200;
const H = 900;

const SYMBOLS = { ...PEOPLE, ...BODY, ...ANIMALS, ...FOOD, ...OBJECTS, ...EXTRA, ...BATCH2, ...BATCH3, ...BATCH4, ...BATCH5, ...BATCH6 };

mkdirSync(join(ROOT, 'assets/scenes'), { recursive: true });
mkdirSync(join(ROOT, 'assets/stickers-l1'), { recursive: true });
mkdirSync(join(ROOT, 'data'), { recursive: true });

const writtenStickers = new Set();
const registry = [];

// 手绘时 S() 已带 stroke，若后面又显式写了颜色会重复属性——重复属性会让 <img> 里的 SVG 解析失败。
// 统一保留后写的那个值（后写的才是作者意图）。
function clean(art) {
  return art.replace(/<[a-zA-Z][^>]*>/g, raw => {
    let tag = raw;
    for (const attr of ['stroke', 'fill']) {
      const re = new RegExp(`${attr}="[^"]*"`, 'g');
      const all = tag.match(re);
      if (!all || all.length < 2) continue;
      let seen = 0;
      tag = tag.replace(re, match => (++seen < all.length ? '' : match));
    }
    return tag;
  });
}

function instanceBox(sym, at) {
  const rad = ((at.r ?? 0) * Math.PI) / 180;
  const bw = Math.abs(Math.cos(rad)) * sym.w * at.s + Math.abs(Math.sin(rad)) * sym.h * at.s;
  const bh = Math.abs(Math.sin(rad)) * sym.w * at.s + Math.abs(Math.cos(rad)) * sym.h * at.s;
  return { x: at.x - bw / 2, y: at.y - bh / 2, w: bw, h: bh };
}

for (const scene of SCENES) {
  const bg = BACKGROUNDS[scene.bg]?.(scene.id);
  if (!bg) throw new Error(`缺少背景 ${scene.bg}`);

  const used = new Set();
  const words = [];
  const groups = [];

  for (const word of scene.words) {
    const sym = SYMBOLS[word.symbol];
    if (!sym) throw new Error(`${scene.id}/${word.en}: 缺少符号 ${word.symbol}`);
    used.add(word.symbol);

    const uses = word.at.map((at, index) => `
      <use href="#sym-${word.symbol}" transform="translate(${at.x} ${at.y}) rotate(${at.r ?? 0}) scale(${at.s}) translate(${-sym.w / 2} ${-sym.h / 2})"/>`).join('');
    groups.push(`<g id="w-${word.en}">${uses.trim()}</g>`);

    const instances = word.at.map((at, index) => {
      const box = instanceBox(sym, at);
      return {
        x: +(box.x / W).toFixed(5),
        y: +(box.y / H).toFixed(5),
        w: +(box.w / W).toFixed(5),
        h: +(box.h / H).toFixed(5),
        selector: `#w-${word.en} > use:nth-of-type(${index + 1})`,
      };
    });

    const sticker = `assets/stickers-l1/${word.en}.svg`;
    if (!writtenStickers.has(word.en)) {
      writeFileSync(join(ROOT, sticker), `<svg xmlns="http://www.w3.org/2000/svg" width="${sym.w}" height="${sym.h}" viewBox="0 0 ${sym.w} ${sym.h}">${clean(sym.art)}</svg>`);
      writtenStickers.add(word.en);
    }

    words.push({
      en: word.en,
      zh: word.zh,
      id: word.en,
      sticker,
      audio: `assets/audio-l1/${word.en}.mp3`,
      audioZh: `assets/audio-l1/${word.en}-zh.mp3`,
      instances,
    });
  }

  const defs = [...used].map(name => `<g id="sym-${name}">${clean(SYMBOLS[name].art)}</g>`).join('\n    ');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <title>${scene.title} · 单词贴贴</title>
  <defs>
    <clipPath id="frame"><rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="32"/></clipPath>
    ${defs}
  </defs>
  <g clip-path="url(#frame)">
    ${bg.body}
    ${bg.defs.replace(/^<defs>|<\/defs>$/g, '')}
    ${groups.join('\n    ')}
  </g>
</svg>`;
  writeFileSync(join(ROOT, `assets/scenes/${scene.id}.svg`), svg);

  const data = {
    id: scene.id,
    title: scene.title,
    image: `./assets/scenes/${scene.id}.svg`,
    imageSize: [W, H],
    svgScene: true,
    words,
  };
  writeFileSync(join(ROOT, `data/scene-${scene.id}.json`), JSON.stringify(data, null, 2) + '\n');

  registry.push({ id: scene.id, title: scene.title, emoji: scene.emoji });
  console.log(`${scene.id.padEnd(11)} ${String(words.length).padStart(2)} words, ${words.reduce((n, w) => n + w.instances.length, 0)} instances`);
}

writeFileSync(join(ROOT, 'data/scenes.json'), JSON.stringify({ default: SCENES[0].id, scenes: registry }, null, 2) + '\n');
console.log(`\n${SCENES.length} scenes · ${writtenStickers.size} stickers`);
