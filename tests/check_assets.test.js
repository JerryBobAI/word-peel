import test from 'node:test';
import assert from 'node:assert/strict';
import { validateSceneData } from '../tools/validate.mjs';

const valid = {
  id: 'airport',
  image: 'assets/scenes/airport.jpg',
  imageSize: [950, 780],
  words: [{
    id: 'airplane',
    en: 'airplane',
    zh: '飞机',
    sticker: 'assets/stickers/airplane.png',
    audio: 'assets/audio/airplane.mp3',
    instances: [{ x: 0.1, y: 0.1, w: 0.2, h: 0.1 }],
  }],
};

test('合法数据无错误', () => {
  assert.deepEqual(validateSceneData(valid), []);
});

test('缺贴纸字段', () => {
  const data = structuredClone(valid);
  delete data.words[0].sticker;
  assert.match(validateSceneData(data).join('\n'), /airplane 缺少 sticker/);
});

test('热点越界', () => {
  const data = structuredClone(valid);
  data.words[0].instances[0].x = 0.95;
  data.words[0].instances[0].w = 0.2;
  assert.match(validateSceneData(data).join('\n'), /坐标越界/);
});

test('重复 id', () => {
  const data = structuredClone(valid);
  data.words.push(structuredClone(data.words[0]));
  assert.match(validateSceneData(data).join('\n'), /重复 id: airplane/);
});
