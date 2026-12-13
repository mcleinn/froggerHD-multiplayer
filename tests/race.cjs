const assert = require('node:assert/strict');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium } = require('playwright-core');

async function run() {
  const browser = await chromium.launch({ channel: 'msedge' });
  try {
    const errors = [];
    const page = await browser.newPage({ viewport: { width: 1280, height: 720 }, offline: true });
    page.setDefaultTimeout(10000);
    page.on('pageerror', error => errors.push(error.message));
    const players = n => page.locator(`button[data-players="${n}"]`);
    async function start(n) {
      await players(n).click();
      await page.keyboard.press('Space');
      await page.waitForFunction(() => state.running && !state.paused && !state.over);
      assert.equal(await page.evaluate(() => racers.length), n);
    }

    await page.goto(pathToFileURL(path.resolve(__dirname, '../index.html')).href);
    await page.keyboard.press('Enter');
    await start(4);
    const cols = () => page.evaluate(() => racers.map(r => r.body.col));
    const initial = await cols();
    const move = () => page.evaluate(() => {
      for (const [key, code] of [['ArrowRight', 'ArrowRight'], ['4', 'Numpad4'], ['d', 'KeyD'], ['j', 'KeyJ']]) {
        document.dispatchEvent(new KeyboardEvent('keydown', { key, code, bubbles: true }));
      }
      return racers.map(r => !!r.hop);
    });
    await page.keyboard.press('p');
    await page.waitForFunction(() => state.paused);
    assert.deepEqual(await move(), [false, false, false, false]);
    assert.deepEqual(await cols(), initial);
    await page.keyboard.press('p');
    await page.waitForFunction(() => !state.paused);
    assert.deepEqual(await move(), [true, true, true, true]);
    await page.waitForFunction(() => racers.every(r => !r.hop));
    const landed = initial.map((col, i) => col + (i % 2 ? -1 : 1));
    assert.deepEqual(await cols(), landed);
    await page.screenshot({ path: path.join(__dirname, 'screenshots/multiplayer/race.png') });

    await page.evaluate(() => {
      const lane = lanes[START_ROW - 1];
      lane.vx = 0;
      lane.obstacles[0].x = racers[0].body.x;
      // A buffered second jump must not bypass the car on landing.
      requestHop(0, -1, racers[0]);
      requestHop(0, -1, racers[0]);
    });
    await page.waitForFunction(() => racers[0].respawn > 0);
    assert.ok(await page.evaluate(() => {
      document.dispatchEvent(new KeyboardEvent('keydown', { key: '6', code: 'Numpad6', bubbles: true }));
      return state.running && !state.over && racers[0].respawn > 0 && racers[1].hop &&
        racers.slice(1).every(r => !r.respawn);
    }));
    await page.waitForFunction(() => racers[0].respawn <= 0 && racers[0].body.row === START_ROW && !racers[1].hop);
    assert.deepEqual((await cols()).slice(1), [initial[1], landed[2], landed[3]]);

    await page.evaluate(() => {
      const col = HOME_SLOTS[0], row = GOAL_ROW + 1;
      Object.assign(racers[1].body, { col, row, x: col * CELL, y: row * CELL });
      document.dispatchEvent(new KeyboardEvent('keydown', { key: '8', code: 'Numpad8', bubbles: true }));
    });
    await page.waitForFunction(() => state.over);
    await page.locator('#modal-title').waitFor();
    assert.match(await page.locator('#modal-title').innerText(), /P2/);
    await page.locator('#modal-replay').click();
    await players(2).waitFor();
    assert.equal(await page.evaluate(() => state.running), false);
    await start(2);
    await page.evaluate(() => {
      for (const r of racers) {
        Object.assign(r.body, {row: 1, y: CELL});
        requestHop(0, -1, r);
      }
    });
    await page.waitForFunction(() => state.over);
    assert.match(await page.locator('#modal-text').innerText(), /P1 \+ P2/);
    await page.reload();
    await page.keyboard.press('Enter');
    await start(3);
    assert.deepEqual(errors, []);
    console.log('Multiplayer race passed');
  } finally {
    await browser.close();
  }
}

run().catch(error => { console.error(error); process.exitCode = 1; });
