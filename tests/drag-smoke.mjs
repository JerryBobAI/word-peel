import assert from 'node:assert/strict';
import { withApp, drag } from './harness.mjs';

const scaleOf = value => {
  const match = value.match(/^matrix\(([^,]+),/);
  return match ? Number(match[1]) : Number.NaN;
};

await withApp(async page => {
  const total = await page.evaluate(() => window.__sceneWords.game.totalInstances);
  // 跟手验证：按下后分两段移动，贴纸 transform 必须跟随第二段坐标
  const hotspot = page.locator('.hotspot[data-word="airplane"]').first();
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
  const slotBox = await page.locator('.slot[data-word="helicopter"]').boundingBox();
  assert.ok(slotBox, '错误底框应有布局盒子');
  await page.mouse.move(cx, cy);
  await page.mouse.down();
  await page.mouse.move(slotBox.x + slotBox.width / 2, slotBox.y + slotBox.height / 2, { steps: 8 });
  await page.waitForTimeout(250);
  assert.equal(await page.locator('.slot.near').count(), 1, '靠近错误底框应有一个 near');
  assert.equal(await page.locator('.slot.near').getAttribute('data-word'), 'helicopter', 'near 应落在指针下的底框');
  const nearTransform = await page.locator('.slot.near').evaluate(el => getComputedStyle(el).transform);
  assert.ok(Math.abs(scaleOf(nearTransform) - 1.05) <= 0.01, `near 底框 scale 应约为 1.05，实际 ${nearTransform}`);

  await page.mouse.move(stage.x + 4, stage.y + 4, { steps: 4 });
  assert.equal(await page.locator('.slot.near').count(), 0, '移出底框后应清除 near');
  await page.mouse.up();
  await page.waitForTimeout(300); // 空白处松手走回弹，等回弹结束

  // 回弹：放错后贴纸先保留，约 220ms 后与空洞一起移除
  await drag(page, 'airplane', 'helicopter');
  assert.equal(await page.locator('.drag-sticker').count(), 1, '放错后贴纸应处于回弹中');
  await page.waitForTimeout(350);
  assert.equal(await page.locator('.drag-sticker').count(), 0, '回弹结束应移除贴纸');
  assert.equal(await page.locator('.hole').count(), 0, '回弹结束应移除空洞');
  assert.equal(await page.locator('.slot.filled').count(), 0, '放错不应填充');

  await drag(page, 'airplane', 'airplane');
  assert.equal(await page.locator('.slot.has-stack[data-word="airplane"]').count(), 1, '放对应出现贴纸层');
  assert.equal(await page.locator('.slot.filled[data-word="airplane"]').count(), 0, '还有同词实例时底框不算收集完成');
  assert.equal(await page.locator('.slot-sticker').count(), 1, '放对后槽内应有一张贴纸');
  assert.equal(await page.locator('.slot-badge').first().textContent(), '1', '角标应显示已抠次数 1');
  assert.equal(await page.locator('.hole').count(), 1, '放对应保留空洞');
  const airplaneTotal = await page.locator('.hotspot[data-word="airplane"]').count();
  const remaining = await page.locator('.hotspot[data-word="airplane"]:not(:disabled)').count();
  assert.equal(remaining, airplaneTotal - 1, '抠走的那一处禁用，同词其余实例保持可抠');
  assert.equal(await page.locator('.hotspot.spent').count(), 0, '不应再有已用罩');

  // 重复抠：放对已收集的词只重播读音，不再弹词卡，计数不变
  await page.locator('.word-card .done').click();
  await page.locator('.word-card').waitFor({ state: 'detached' });
  assert.equal((await page.locator('.counter').textContent()).trim(), `已撕下 1 / ${total} 个单词`, '进度按实例计');
  await drag(page, 'airplane', 'airplane');
  await page.waitForTimeout(350);
  assert.equal(await page.locator('.word-card').count(), 0, '重复抠词不应再弹词卡');
  assert.equal(await page.locator('.hole').count(), 2, '每抠一处各留一个空洞');
  assert.equal((await page.locator('.counter').textContent()).trim(), `已撕下 2 / ${total} 个单词`, '进度按实例累加');
  const remainingAfter = await page.locator('.hotspot[data-word="airplane"]:not(:disabled)').count();
  assert.equal(remainingAfter, airplaneTotal - 2, '每次只禁用被抠的那一处');
  assert.equal(await page.locator('.slot-sticker').count(), 2, '重复抠应再叠一张贴纸');
  assert.equal(await page.locator('.slot-badge').first().textContent(), '2', '角标应累加到 2');

  // 第三个同类实例同样可抠：贴纸累加到 3，每个实例原地留一张场景裁片
  const thirdHotspot = page.locator('.hotspot[data-word="airplane"]:not(:disabled)').first();
  const thirdBox = await thirdHotspot.boundingBox();
  const airplaneSlot = await page.locator('.slot[data-word="airplane"]').first().boundingBox();
  assert.ok(thirdBox && airplaneSlot, '实例与底框应有布局盒子');
  await page.mouse.move(thirdBox.x + thirdBox.width / 2, thirdBox.y + thirdBox.height / 2);
  await page.mouse.down();
  await page.mouse.move(airplaneSlot.x + airplaneSlot.width / 2, airplaneSlot.y + airplaneSlot.height / 2, { steps: 8 });
  await page.mouse.up();
  await page.waitForTimeout(350);
  assert.equal(await page.locator('.slot-badge').first().textContent(), '3', '第三个实例也应计入角标');
  assert.equal(await page.locator('.slot-sticker').count(), 3, '槽内应叠三张贴纸');
  assert.equal(await page.locator('.hole').count(), 3, '每个实例原地留下一张场景裁片');
  const drawn = await page.locator('.hole canvas').first().evaluate(canvas => [canvas.width, canvas.height]);
  assert.ok(drawn[0] > 10 && drawn[1] > 10, `裁片应绘制场景像素，实际 ${drawn}`);
  console.log('drag-smoke OK');
}, { scene: 'scene-airport' });
