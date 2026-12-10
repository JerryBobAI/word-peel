import assert from 'node:assert/strict';
import { withApp, drag } from './harness.mjs';

const scaleOf = value => {
  const match = value.match(/^matrix\(([^,]+),/);
  return match ? Number(match[1]) : Number.NaN;
};

await withApp(async page => {
  const total = await page.evaluate(() => window.__sceneWords.game.totalInstances);

  // 触屏吸附：手指点在小物件热点外侧 12px 也应就近吸附并开始拖动
  const smallBox = await page.evaluate(() => {
    let best = null;
    for (const node of document.querySelectorAll('.hotspot')) {
      const r = node.getBoundingClientRect();
      if (!best || r.width * r.height < best.width * best.height) {
        best = { x: r.left, y: r.top, width: r.width, height: r.height };
      }
    }
    return best;
  });
  await page.evaluate(({ x, y }) => {
    document.querySelector('.stage').dispatchEvent(new PointerEvent('pointerdown', {
      pointerId: 9,
      pointerType: 'touch',
      bubbles: true,
      cancelable: true,
      clientX: x,
      clientY: y,
    }));
  }, { x: Math.round(smallBox.x - 12), y: Math.round(smallBox.y + smallBox.height / 2) });
  assert.equal(await page.locator('.drag-sticker').count(), 1, '触屏点偏 12px 应吸附并开始拖动');
  await page.evaluate(() => {
    document.dispatchEvent(new PointerEvent('pointercancel', { pointerId: 9, bubbles: true }));
  });
  assert.equal(await page.locator('.drag-sticker').count(), 0, '取消后应清理吸附出的贴纸');

  // 跟手验证：按下后分两段移动，贴纸 transform 必须跟随第二段坐标
  const hotspot = page.locator('.hotspot[data-word="schoolbag"]').first();
  const box = await hotspot.boundingBox();
  const stage = await page.locator('.stage').boundingBox();
  assert.ok(box && stage, '热点与舞台应有布局盒子');

  const cx = Math.round(box.x + box.width / 2);
  const cy = Math.round(box.y + box.height / 2);
  await page.evaluate(() => {
    document.addEventListener('pointerdown', event => {
      window.__lastPointerId = event.pointerId;
    }, { capture: true, once: true });
  });
  await page.mouse.move(cx, cy);
  await page.mouse.down();
  assert.equal(await page.locator('.drag-sticker').count(), 1, '按下应生成跟手贴纸');

  const ax = cx + 40;
  const ay = cy + 30;
  await page.mouse.move(ax, ay, { steps: 4 });
  const first = await page.locator('.drag-sticker').evaluate(el => el.style.transform);

  const bx = ax + 60;
  const by = ay + 50;
  await page.mouse.move(bx, by, { steps: 4 });
  const second = await page.locator('.drag-sticker').evaluate(el => el.style.transform);

  assert.notEqual(second, first, '贴纸应跟手移动');
  // 按在热点中心时抓取偏移为 0，贴纸中心应落在指针坐标（允许亚像素误差）
  const moved = second.match(/translate\(([-\d.]+)px, ([-\d.]+)px\)/);
  assert.ok(
    moved && Math.abs(Number(moved[1]) - bx) < 1.5 && Math.abs(Number(moved[2]) - by) < 1.5,
    `贴纸中心应跟到 (${bx}, ${by})，实际 ${second}`,
  );

  // pointercancel 立即清理：取消后立即无贴纸/空洞（空白松手改走回弹，取消路径不回归）
  const pointerId = await page.evaluate(() => window.__lastPointerId);
  assert.ok(pointerId, '应记录到按下时的 pointerId');
  await page.evaluate(id => {
    document.dispatchEvent(new PointerEvent('pointercancel', { pointerId: id, bubbles: true }));
  }, pointerId);
  assert.equal(await page.locator('.drag-sticker').count(), 0, '取消后应移除贴纸');
  assert.equal(await page.locator('.hole').count(), 0, '取消后应移除空洞');
  assert.equal(await page.locator('.hotspot.picked').count(), 0, '取消后应清除 picked');
  await page.mouse.up();

  // near 高亮：拖到错误底框中心，底框应放大 1.05；移出后清除
  const slotBox = await page.locator('.slot[data-word="clock"]').boundingBox();
  assert.ok(slotBox, '错误底框应有布局盒子');
  await page.mouse.move(cx, cy);
  await page.mouse.down();
  await page.mouse.move(slotBox.x + slotBox.width / 2, slotBox.y + slotBox.height / 2, { steps: 8 });
  await page.waitForTimeout(250);
  assert.equal(await page.locator('.slot.near').count(), 1, '靠近错误底框应有一个 near');
  assert.equal(await page.locator('.slot.near').getAttribute('data-word'), 'clock', 'near 应落在指针下的底框');
  const nearTransform = await page.locator('.slot.near').evaluate(el => getComputedStyle(el).transform);
  assert.ok(Math.abs(scaleOf(nearTransform) - 1.05) <= 0.01, `near 底框 scale 应约为 1.05，实际 ${nearTransform}`);

  await page.mouse.move(stage.x + 4, stage.y + 4, { steps: 4 });
  assert.equal(await page.locator('.slot.near').count(), 0, '移出底框后应清除 near');
  await page.mouse.up();
  await page.waitForTimeout(300); // 空白处松手走回弹，等回弹结束

  // 回弹：放错后贴纸先保留，约 220ms 后与空洞一起移除
  await drag(page, 'schoolbag', 'clock');
  assert.equal(await page.locator('.drag-sticker').count(), 1, '放错后贴纸应处于回弹中');
  await page.waitForTimeout(350);
  assert.equal(await page.locator('.drag-sticker').count(), 0, '回弹结束应移除贴纸');
  assert.equal(await page.locator('.hole').count(), 0, '回弹结束应移除空洞');
  assert.equal(await page.locator('.slot.filled').count(), 0, '放错不应填充');

  await drag(page, 'schoolbag', 'schoolbag');
  assert.equal(await page.locator('.slot.has-stack[data-word="schoolbag"]').count(), 1, '放对应出现贴纸层');
  assert.equal(await page.locator('.slot.filled[data-word="schoolbag"]').count(), 0, '还有同词实例时底框不算收集完成');
  assert.equal(await page.locator('.slot-sticker').count(), 1, '放对后槽内应有一张贴纸');
  assert.equal(await page.locator('.slot[data-word="schoolbag"] .slot-badge').textContent(), '1', '角标应显示已抠次数 1');
  assert.equal(await page.locator('.hole').count(), 1, '放对应保留空洞');
  const schoolbagTotal = await page.locator('.hotspot[data-word="schoolbag"]').count();
  const remaining = await page.locator('.hotspot[data-word="schoolbag"]:not(:disabled)').count();
  assert.equal(remaining, schoolbagTotal - 1, '抠走的那一处禁用，同词其余实例保持可抠');
  assert.equal(await page.locator('.hotspot.spent').count(), 0, '不应再有已用罩');

  // 重复抠：放对已收集的词只重播读音，不再弹词卡，计数不变
  await page.locator('.word-card .done').click();
  await page.locator('.word-card').waitFor({ state: 'detached' });
  assert.equal((await page.locator('.counter').textContent()).trim(), `已撕下 1 / ${total} 个单词`, '进度按实例计');
  await drag(page, 'schoolbag', 'schoolbag');
  await page.waitForTimeout(350);
  assert.equal(await page.locator('.word-card').count(), 0, '重复抠词不应再弹词卡');
  assert.equal(await page.locator('.hole').count(), 2, '每抠一处各留一个空洞');
  assert.equal((await page.locator('.counter').textContent()).trim(), `已撕下 2 / ${total} 个单词`, '进度按实例累加');
  const remainingAfter = await page.locator('.hotspot[data-word="schoolbag"]:not(:disabled)').count();
  assert.equal(remainingAfter, schoolbagTotal - 2, '每次只禁用被抠的那一处');
  assert.equal(await page.locator('.slot-sticker').count(), 2, '重复抠应再叠一张贴纸');
  assert.equal(await page.locator('.slot[data-word="schoolbag"] .slot-badge').textContent(), '2', '角标应累加到 2');

  // 两个实例抠完：底框进入收集完成态，场景里不再有可抠实例
  assert.equal(await page.locator('.slot.filled[data-word="schoolbag"]').count(), 1, '实例抠完底框应标记完成');
  assert.equal(await page.locator('.hotspot[data-word="schoolbag"]:not(:disabled)').count(), 0, '不应再有可抠实例');
  const holeBox = await page.locator('.hole').first().boundingBox();
  assert.ok(holeBox && holeBox.width > 10 && holeBox.height > 10, `空洞应占据场景区域，实际 ${JSON.stringify(holeBox)}`);
  console.log('drag-smoke OK');
}, { scene: 'scene-classroom' });
