import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { validateSceneData } from './validate.mjs';

const dataPath = new URL('../data/scene-airport.json', import.meta.url);
const data = JSON.parse(readFileSync(dataPath, 'utf8'));
const errors = validateSceneData(data);

for (const word of data.words) {
  for (const relative of [word.sticker, word.audio]) {
    if (!existsSync(new URL(`../${relative}`, import.meta.url))) {
      errors.push(`缺文件: ${relative}`);
    }
  }
}
if (!existsSync(new URL(`../${data.image}`, import.meta.url))) {
  errors.push(`缺文件: ${data.image}`);
}

if (errors.length > 0) {
  console.error(errors.join('\n'));
  process.exit(1);
}
const instanceCount = data.words.reduce((sum, word) => sum + word.instances.length, 0);
console.log(`OK ${data.words.length} words / ${instanceCount} instances`);
