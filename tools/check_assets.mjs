import { existsSync, readFileSync } from 'node:fs';
import { validateSceneData } from './validate.mjs';

const registry = JSON.parse(readFileSync(new URL('../data/scenes.json', import.meta.url), 'utf8'));
const errors = [];
let words = 0;
let files = 0;

for (const scene of registry.scenes) {
  const data = JSON.parse(readFileSync(new URL(`../data/scene-${scene.id}.json`, import.meta.url), 'utf8'));
  errors.push(...validateSceneData(data).map(error => `[${scene.id}] ${error}`));

  if (!existsSync(new URL(`../${data.image}`, import.meta.url))) {
    errors.push(`[${scene.id}] 缺场景文件: ${data.image}`);
  }

  for (const word of data.words) {
    words += 1;
    for (const key of ['sticker', 'audio', 'audioZh']) {
      if (!word[key]) {
        errors.push(`[${scene.id}] ${word.id} 缺少 ${key}`);
        continue;
      }
      if (!existsSync(new URL(`../${word[key]}`, import.meta.url))) {
        errors.push(`[${scene.id}] 缺文件: ${word[key]}`);
      } else {
        files += 1;
      }
    }
  }
}

if (errors.length > 0) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log(`OK ${registry.scenes.length} scenes · ${words} words · ${files} files`);
