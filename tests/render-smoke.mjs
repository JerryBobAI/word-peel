import assert from 'node:assert/strict';
import { mkdirSync } from 'node:fs';
import { withApp } from './harness.mjs';

mkdirSync('artifacts', { recursive: true });

await withApp(async page => {
  assert.equal(await page.locator('.slot').count(), 6, '应有 6 个底框');
  const hotspots = await page.locator('.hotspot').count();
  assert.ok(hotspots >= 18, `热点数量应 >= 18，实际 ${hotspots}`);
  const loaded = await page.locator('.scene').evaluate(img => img.complete && img.naturalWidth > 0);
  assert.ok(loaded, '场景图应加载成功');
  assert.match(await page.locator('.counter').textContent(), /0\s*\/\s*6/);
  await page.screenshot({ path: 'artifacts/render.png', fullPage: true });
  console.log(`render-smoke OK ${hotspots} hotspots`);
});
