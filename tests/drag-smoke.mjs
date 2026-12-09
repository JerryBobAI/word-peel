import assert from 'node:assert/strict';
import { withApp, drag } from './harness.mjs';

await withApp(async page => {
  // 跟手验证：按下后分两段移动，贴纸 transform 必须跟随第二段坐标
  const hotspot = page.locator('.hotspot[data-word="airplane"]').first();
  const box = await hotspot.boundingBox();
  const stage = await page.locator('.stage').boundingBox();
  assert.ok(box && stage, '热点与舞台应有布局盒子');

  const cx = Math.round(box.x + box.width / 2);
  const cy = Math.round(box.y + box.height / 2);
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
  assert.ok(second.includes(`${bx}px`) && second.includes(`${by}px`), `贴纸 transform 应包含第二次坐标 (${bx}, ${by})，实际 ${second}`);

  // 空白处松手取消拖拽，不产生收集
  await page.mouse.move(stage.x + 4, stage.y + 4, { steps: 4 });
  await page.mouse.up();
  assert.equal(await page.locator('.drag-sticker').count(), 0, '取消后应移除贴纸');
  assert.equal(await page.locator('.hole').count(), 0, '取消后应移除空洞');
  assert.equal(await page.locator('.hotspot.picked').count(), 0, '取消后应清除 picked');

  await drag(page, 'airplane', 'helicopter');
  assert.equal(await page.locator('.slot.filled').count(), 0, '放错不应填充');
  assert.equal(await page.locator('.hole').count(), 0, '放错应移除空洞');

  await drag(page, 'airplane', 'airplane');
  assert.equal(await page.locator('.slot.filled[data-word="airplane"]').count(), 1, '放对应填充');
  assert.equal(await page.locator('.hole').count(), 1, '放对应保留空洞');
  const remaining = await page.locator('.hotspot[data-word="airplane"]:not(:disabled)').count();
  assert.equal(remaining, 0, '同类热点应全部禁用');
  console.log('drag-smoke OK');
});
