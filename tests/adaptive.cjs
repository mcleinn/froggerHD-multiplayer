const assert = require('node:assert/strict');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium } = require('playwright-core');

const sizes = [
  [1280, 720], [2560, 720], [1280, 960], [1920, 1080], [1920, 1200],
  [2560, 1440], [3440, 1440], [3840, 2160], [5120, 1440], [5120, 2160], [7680, 2160],
];

async function checkCanvas(page) {
  await page.waitForFunction(() => {
    const canvas = document.querySelector('#game-canvas');
    const { width, height } = canvas.getBoundingClientRect();
    return width > 0 && height > 0 &&
      Math.abs(canvas.width - width * devicePixelRatio) <= 2 &&
      Math.abs(canvas.height - height * devicePixelRatio) <= 2;
  });
}

async function run() {
  const browser = await chromium.launch({ channel: 'msedge' });
  try {
    const errors = [];
    async function start(deviceScaleFactor) {
      const page = await browser.newPage({
        viewport: { width: 1280, height: 720 }, deviceScaleFactor, offline: true,
      });
      page.setDefaultTimeout(10000);
      page.on('pageerror', error => errors.push(error.message));
      await page.goto(pathToFileURL(path.resolve(__dirname, '../index.html')).href);
      await page.keyboard.press('Enter');
      await page.keyboard.press('Space');
      await page.waitForFunction(() => state.running && !state.paused);
      return page;
    }

    const page = await start(1);
    const position = () => page.evaluate(() => [frog.x, frog.row]);
    const [before] = await position();
    await page.keyboard.press('ArrowRight');
    await page.waitForFunction(x => !state.hop && frog.x > x, before);
    const landed = await position();
    assert.equal(landed[0] - before, 40);

    // Exercise fullscreen before Edge's emulated viewport changes.
    await page.locator('#fullscreen-btn').click();
    await page.waitForFunction(() => !!document.fullscreenElement);
    await page.keyboard.press('Alt+Enter');
    await page.waitForFunction(() => !document.fullscreenElement);

    for (const [width, height] of sizes) {
      const size = `${width}x${height}`;
      const time = await page.evaluate(() => state.timeLeft);
      await page.setViewportSize({ width, height });
      await page.waitForFunction(t => state.running && !state.paused && !state.over && state.timeLeft < t, time);
      await checkCanvas(page);
      assert.deepEqual(await position(), landed, `Frog moved at ${size}`);

      if (width / height >= 2) {
        const board = await page.locator('#game-canvas').boundingBox();
        assert.ok(Math.abs(board.x) <= 1 && Math.abs(board.width - width) <= 1,
          `Game canvas does not span ${size}`);
      }
      await page.screenshot({ path: path.join(__dirname, 'screenshots/adaptive', `${size}.png`), timeout: 60000 });
    }

    await page.keyboard.press('p');
    await page.waitForFunction(() => state.paused);
    const pausedTime = await page.evaluate(() => state.timeLeft);
    await page.keyboard.press('ArrowLeft');
    await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
    assert.equal(await page.evaluate(() => state.timeLeft), pausedTime);
    assert.deepEqual(await position(), landed);
    await page.keyboard.press('p');
    await page.waitForFunction(t => !state.paused && state.timeLeft < t, pausedTime);
    await page.close();

    const hidpi = await start(2);
    await checkCanvas(hidpi);
    assert.deepEqual(errors, []);
    console.log(`Adaptive gameplay passed at ${sizes.length} sizes and DPR 2`);
  } finally {
    await browser.close();
  }
}

run().catch(error => { console.error(error); process.exitCode = 1; });
