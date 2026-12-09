import assert from 'node:assert/strict';
import { withApp, drag } from './harness.mjs';

await withApp(async page => {
  await drag(page, 'airplane', 'airplane');
  const card = page.locator('.word-card');
  await card.waitFor();
  assert.match(await card.locator('.word-en').textContent(), /airplane/);
  assert.match(await card.locator('.word-zh').textContent(), /飞机/);

  await card.locator('.replay').click();
  await card.locator('.done').click();
  assert.equal(await page.locator('.word-card').count(), 0, '词卡应关闭');
  assert.match(await page.locator('.counter').textContent(), /1\s*\/\s*6/);
  console.log('naming-smoke OK');
});
