import assert from 'node:assert/strict';
import { withApp, drag } from './harness.mjs';

// 用假播放器记录播放时序：每次 play 记时间戳，400ms 后派发 ended
const FAKE_AUDIO = () => {
  window.__plays = [];
  HTMLMediaElement.prototype.play = function () {
    window.__plays.push({ src: this.src, at: performance.now() });
    // 同一元素被反复 play 时先取消上一轮的计时，否则旧 ended 会提前截断新读音
    clearTimeout(this.__fakeEnd);
    this.__fakeEnd = setTimeout(() => this.dispatchEvent(new Event('ended')), 400);
    return Promise.resolve();
  };
  HTMLMediaElement.prototype.pause = function () {
    clearTimeout(this.__fakeEnd);
  };
};

await withApp(async page => {
  let peeled = 0;
  while (await page.locator('.hotspot:not(:disabled)').count()) {
    if ((peeled += 1) > 40) throw new Error('实例未收敛，剥离循环失控');
    const word = await page.locator('.hotspot:not(:disabled)').first().evaluate(el => el.dataset.word);
    await drag(page, word, word);
    // 词卡在落槽后 160ms 才弹，等它出来再判断，否则下一轮拖动会被遮罩挡住
    await page.waitForTimeout(240);
    if (await page.locator('.review').count()) continue;
    const done = page.locator('.word-card .done');
    if (await done.count()) {
      await done.click();
      await page.locator('.word-card').waitFor({ state: 'detached' });
    }
  }

  await page.locator('.review').waitFor();
  const target = await page.evaluate(() => window.__sceneWords.game.review.current.target);
  await page.waitForTimeout(600);

  const plays = await page.evaluate(() => window.__plays);
  const prev = plays[plays.length - 2];
  const last = plays[plays.length - 1];
  assert.ok(prev && last, '应记录到前一个词与考察词的两次播放');
  assert.ok(last.src.includes(`${target}.mp3`), `最后一次播放应是考察目标 ${target}，实际 ${last.src}`);
  assert.ok(
    last.at - prev.at >= 350,
    `考察读音应等前一个词读完（实测只隔 ${Math.round(last.at - prev.at)}ms，会叠音）`,
  );
  console.log('audio-smoke OK');
}, { init: FAKE_AUDIO, scene: 'scene-airport' });
