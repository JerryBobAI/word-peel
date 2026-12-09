import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { chromium } from '/Users/baoxiehao/Workspace/Creation/cat-chores/node_modules/playwright/index.mjs';

const ROOT = fileURLToPath(new URL('..', import.meta.url));

function waitForServer(server) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('server timeout')), 8000);
    server.stdout.on('data', chunk => {
      const match = String(chunk).match(/ready (http:\/\/\S+)/);
      if (match) {
        clearTimeout(timer);
        resolve(match[1]);
      }
    });
    server.stderr.on('data', chunk => process.stderr.write(chunk));
    server.on('exit', code => {
      if (code !== 0) {
        clearTimeout(timer);
        reject(new Error(`server exited ${code}`));
      }
    });
  });
}

export async function withApp(fn, options = {}) {
  const server = spawn(process.execPath, ['serve.mjs', '0'], { cwd: ROOT });
  const url = await waitForServer(server);
  const browser = await chromium.launch({
    headless: true,
    args: ['--no-proxy-server', '--autoplay-policy=no-user-gesture-required'],
  });
  const page = await browser.newPage({ viewport: { width: 900, height: 1200 } });
  try {
    if (options.init) await page.addInitScript(options.init);
    const query = new URLSearchParams({ debug: '1' });
    if (options.scene) query.set('scene', options.scene);
    await page.goto(`${url}/?${query}`);
    await page.waitForSelector('.stage');
    await fn(page, url);
  } finally {
    await browser.close();
    server.kill('SIGTERM');
  }
}

export async function drag(page, wordId, slotWordId) {
  const hotspot = page.locator(`.hotspot[data-word="${wordId}"]:not(:disabled)`).first();
  const slot = page.locator(`.slot[data-word="${slotWordId}"]`).first();
  const from = await hotspot.boundingBox();
  const to = await slot.boundingBox();
  if (!from || !to) throw new Error(`missing drag target ${wordId} -> ${slotWordId}`);
  await page.mouse.move(from.x + from.width / 2, from.y + from.height / 2);
  await page.mouse.down();
  await page.mouse.move(to.x + to.width / 2, to.y + to.height / 2, { steps: 8 });
  await page.mouse.up();
}
