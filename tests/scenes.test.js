import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { validateSceneData } from '../tools/validate.mjs';

const read = path => JSON.parse(readFileSync(new URL(`../${path}`, import.meta.url), 'utf8'));
const registry = read('data/scenes.json');
const scenes = registry.scenes.map(item => ({ item, data: read(`data/scene-${item.id}.json`) }));

test('注册表场景不少于 37 个且默认场景在列', () => {
  assert.ok(registry.scenes.length  >= 37, `场景应不少于 37 个，实际 ${registry.scenes.length}`);
  const ids = registry.scenes.map(item => item.id);
  assert.equal(new Set(ids).size, ids.length, '场景 id 不应重复');
  assert.ok(ids.includes(registry.default), '默认场景必须存在于注册表');
});

test('每个场景数据通过校验且与注册表一致', () => {
  for (const { item, data } of scenes) {
    assert.deepEqual(validateSceneData(data), [], `${item.id} 数据非法`);
    assert.equal(data.id, item.id, `${item.id} 的 data.id 与注册表不一致`);
    assert.equal(data.title, item.title, `${item.id} 的标题与注册表不一致`);
    const ens = data.words.map(word => word.en);
    assert.equal(new Set(ens).size, ens.length, `${item.id} 单词重复`);
    for (const word of data.words) {
      assert.equal(word.id, word.en, `${item.id}/${word.en} 的 id 应等于英文`);
    }
  }
});

test('SVG 场景的实例选择器与贴纸路径符合约定', () => {
  for (const { item, data } of scenes) {
    if (!data.svgScene) continue;
    assert.deepEqual(data.imageSize, [1200, 900], `${item.id} 画布尺寸应为 1200×900`);
    assert.match(data.image, /^\.\/assets\/scenes\/.+\.svg$/, `${item.id} 场景应为 SVG`);
    for (const word of data.words) {
      assert.equal(word.sticker, `assets/stickers-l1/${word.en}.svg`, `${item.id}/${word.en} 贴纸路径不符`);
      word.instances.forEach((instance, index) => {
        assert.equal(
          instance.selector,
          `#w-${word.en} > use:nth-of-type(${index + 1})`,
          `${item.id}/${word.en}[${index}] 选择器不符`,
        );
      });
    }
  }
});

test('场景图与贴纸文件均存在', () => {
  for (const { item, data } of scenes) {
    assert.ok(existsSync(new URL(`../${data.image}`, import.meta.url)), `${item.id} 缺场景图 ${data.image}`);
    for (const word of data.words) {
      assert.ok(
        existsSync(new URL(`../${word.sticker}`, import.meta.url)),
        `${item.id} 缺贴纸 ${word.sticker}`,
      );
    }
  }
});
