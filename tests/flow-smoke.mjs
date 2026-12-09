import assert from 'node:assert/strict';
import { mkdirSync } from 'node:fs';
import { withApp, drag } from './harness.mjs';

mkdirSync('artifacts', { recursive: true });

const words = ['airplane', 'helicopter', 'suitcase', 'truck', 'bus', 'tower'];

await withApp(async page => {
  for (const word of words) {
    await drag(page, word, word);
    await page.locator('.word-card .done').click();
    await page.locator('.word-card').waitFor({ state: 'detached' });
  }

  await page.locator('.review').waitFor();
  for (let i = 0; i < 3; i += 1) {
    const target = await page.evaluate(() => window.__sceneWords.game.review.current.target);
    await page.locator(`.choice[data-word="${target}"]`).click();
    await page.waitForTimeout(420);
  }

  await page.locator('.album').waitFor();
  assert.equal(await page.locator('.album-card').count(), 6);
  const saved = await page.evaluate(() => JSON.parse(localStorage.getItem('scene_words_v1')));
  assert.equal(saved.collected.length, 6);
  assert.ok(saved.completedAt);
  await page.screenshot({ path: 'artifacts/album.png', fullPage: true });

  await page.locator('.again').click();
  assert.equal(await page.locator('.counter').textContent(), '0 / 6');
  console.log('flow-smoke OK');
});
