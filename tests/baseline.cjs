const { chromium } = require('playwright-core');
const { pathToFileURL } = require('node:url');
const assert = require('node:assert/strict');

async function run() {
  const browser = await chromium.launch({channel:'msedge'});
  try {
    const page = await browser.newPage({viewport:{width:1280,height:960}});
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    await page.route(/^https?:/, route => route.abort());
    await page.goto(pathToFileURL('ref/froggerHD-main/index.html').href);
    await page.keyboard.press('Enter');
    await page.keyboard.press('Space');
    await page.waitForTimeout(600);
    const board = page.locator('#game-canvas');
    await board.screenshot({path:'tests/screenshots/upstream/start.png'});
    const before = await page.evaluate(() => frog.x);
    await page.keyboard.press('ArrowRight');
    await page.waitForFunction(x => frog.x > x, before, {timeout:2000});
    await board.screenshot({path:'tests/screenshots/upstream/hop.png'});
    const after = await page.evaluate(() => frog.x);
    assert.deepEqual(errors, []);
    console.log({before, after});
  } finally { await browser.close(); }
}
run().catch(error => {console.error(error); process.exitCode = 1;});
