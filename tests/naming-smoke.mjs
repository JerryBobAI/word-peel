import assert from 'node:assert/strict';
import { withApp, drag } from './harness.mjs';

await withApp(async page => {
  const total = await page.evaluate(() => window.__sceneWords.game.totalInstances);
  await drag(page, 'pencil', 'pencil');
  const card = page.locator('.word-card');
  await card.waitFor();
  assert.match(await card.locator('.word-en').textContent(), /pencil/);
  assert.match(await card.locator('.word-zh').textContent(), /铅笔/);

  await card.locator('.replay').click();
  await card.locator('.done').click();
  assert.equal(await page.locator('.word-card').count(), 0, '词卡应关闭');
  assert.equal((await page.locator('.counter').textContent()).trim(), `已撕下 1 / ${total} 个单词`);
  console.log('naming-smoke OK');
});
