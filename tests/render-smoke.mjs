import assert from 'node:assert/strict';
import { mkdirSync, readFileSync } from 'node:fs';
import { withApp } from './harness.mjs';

mkdirSync('artifacts', { recursive: true });
const registry = JSON.parse(readFileSync('data/scenes.json', 'utf8'));

await withApp(async page => {
  const info = await page.evaluate(() => ({
    id: window.__sceneWords.data.id,
    words: window.__sceneWords.data.words.length,
    total: window.__sceneWords.game.totalInstances,
  }));
  assert.equal(info.id, 'classroom', '默认应加载教室场景');
  assert.equal(await page.locator('.slot').count(), info.words, '每个单词一个底框');
  assert.equal(await page.locator('.hotspot').count(), info.total, '每个实例一个热点');

  await page.locator('.scene-svg svg').waitFor();
  const uses = await page.evaluate(() => document.querySelectorAll('.scene-svg svg use').length);
  assert.ok(uses > 0, 'SVG 场景应包含贴纸 use 元素');

  const chips = await page.locator('.scene-chip').count();
  assert.equal(chips, registry.scenes.length, `场景栏应列出 ${registry.scenes.length} 个场景`);
  const active = page.locator('.scene-chip.active');
  assert.equal(await active.count(), 1, '当前场景应有唯一 active 标记');
  assert.match(await active.getAttribute('href'), /scene=classroom/);
  assert.match(await active.textContent(), /教室/);

  assert.equal((await page.locator('.counter').textContent()).trim(), `已撕下 0 / ${info.total} 个单词`);
  await page.screenshot({ path: 'artifacts/render.png', fullPage: true });

  // 场景栏切换：点击校园 chip 整页重载到 ?scene=campus
  await page.locator('.scene-chip[href*="scene=campus"]').click();
  await page.waitForFunction(() => window.__sceneWords?.data.id === 'campus');
  const campusWords = await page.evaluate(() => window.__sceneWords.data.words.length);
  assert.equal(await page.locator('.slot').count(), campusWords, '校园场景每个单词一个底框');
  assert.match(await page.title(), /校园/);
  assert.match(await page.locator('.scene-chip.active').textContent(), /校园/);
  console.log(`render-smoke OK ${info.total} hotspots / ${registry.scenes.length} scenes / switch OK`);
});
