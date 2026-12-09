import assert from 'node:assert/strict';
import { mkdirSync } from 'node:fs';
import { withApp, drag } from './harness.mjs';

mkdirSync('artifacts', { recursive: true });

await withApp(async page => {
  const total = await page.evaluate(() => window.__sceneWords.game.totalInstances);
  let peeled = 0;
  while (await page.locator('.hotspot:not(:disabled)').count()) {
    if ((peeled += 1) > 40) throw new Error('实例未收敛，剥离循环失控');
    const word = await page.locator('.hotspot:not(:disabled)').first().evaluate(el => el.dataset.word);
    await drag(page, word, word);
    await page.waitForTimeout(300);
    const done = page.locator('.word-card .done');
    if (await done.count()) {
      await done.click();
      await page.locator('.word-card').waitFor({ state: 'detached' });
    }
  }
  assert.equal(peeled, total, '场景里的实例应全部剥完');

  await page.locator('.review').waitFor();
  for (let i = 0; i < 3; i += 1) {
    const target = await page.evaluate(() => window.__sceneWords.game.review.current.target);
    await page.locator(`.choice[data-word="${target}"]`).click();
    await page.waitForTimeout(420);
  }

  await page.locator('.album').waitFor();
  const wordCount = await page.evaluate(() => window.__sceneWords.data.words.length);
  assert.equal(await page.locator('.album-card').count(), wordCount);
  const saved = await page.evaluate(() => JSON.parse(localStorage.getItem(`word_peel_v1:${window.__sceneWords.data.id}`)));
  assert.equal(saved.collected.length, wordCount);
  assert.equal(saved.sceneId, 'classroom');
  assert.ok(saved.completedAt);
  await page.screenshot({ path: 'artifacts/album.png', fullPage: true });

  await page.locator('.again').click();
  assert.equal((await page.locator('.counter').textContent()).trim(), `已撕下 0 / ${total} 个单词`);
  console.log('flow-smoke OK');
});
