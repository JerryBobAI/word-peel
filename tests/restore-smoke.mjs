import assert from 'node:assert/strict';
import { withApp, drag } from './harness.mjs';

await withApp(async page => {
  const total = await page.evaluate(() => window.__sceneWords.game.totalInstances);
  await drag(page, 'pencil', 'pencil');
  await page.locator('.word-card .done').click();
  await page.locator('.word-card').waitFor({ state: 'detached' });
  assert.equal((await page.locator('.counter').textContent()).trim(), `已撕下 1 / ${total} 个单词`);

  await page.reload();
  await page.waitForSelector('.stage');
  assert.equal(await page.locator('.slot.has-stack[data-word="pencil"]').count(), 1, '刷新后贴纸层应恢复');
  assert.equal(await page.locator('.slot.has-stack[data-word="pencil"] .slot-sticker').count(), 1, '刷新后槽内贴纸应恢复');
  assert.equal(await page.locator('.slot.has-stack[data-word="pencil"] .slot-badge').textContent(), '1', '刷新后角标应恢复');
  assert.equal(await page.locator('.hole').count(), 1, '刷新后原地贴纸应恢复');
  assert.ok(await page.locator('.hotspot[data-word="pencil"]:disabled').count() === 1, '刷新后被抠实例应保持禁用');
  assert.ok(await page.locator('.hotspot[data-word="pencil"]:not(:disabled)').count() > 0, '刷新后同词实例仍可抠');
  assert.equal((await page.locator('.counter').textContent()).trim(), `已撕下 1 / ${total} 个单词`);
  console.log('restore-smoke OK');
});
