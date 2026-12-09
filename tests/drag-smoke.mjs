import assert from 'node:assert/strict';
import { withApp, drag } from './harness.mjs';

await withApp(async page => {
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
