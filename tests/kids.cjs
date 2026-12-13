const assert = require('node:assert/strict');
const {pathToFileURL} = require('node:url');
const {chromium} = require('playwright-core');

const DEATH_WAIT = 1000;
async function run() {
  const browser = await chromium.launch({channel: 'msedge'});
  try {
    for (const width of [390, 1280, 2560]) {
      const page = await browser.newPage({viewport: {width, height: 720}, offline: true});
      const errors = [];
      page.on('pageerror', e => errors.push(e.message));
      await page.goto(pathToFileURL('index.html').href);
      await page.keyboard.press('Enter');
      let previous = Infinity;
      for (const difficulty of ['easy', 'froglet', 'tadpole']) {
        await page.locator(`[data-diff="${difficulty}"]`).click();
        const traffic = await page.evaluate(() => ROAD_ROWS.reduce((sum, row) => sum + lanes[row].obstacles.length, 0));
        assert.ok(traffic < previous);
        previous = traffic;
        if (difficulty === 'easy') continue;
        await page.evaluate(() => {
          for (const row of RIVER_ROWS) {
            const lane = lanes[row];
            if (turtleDiveState(row).submerged || turtleDiveState(row).warn) throw Error('Diving turtle');
            const moving = lanes[row].speed > 0 && lanes[row].speed < lane.def.baseSpeed;
            if (!moving) throw Error('River speed');
            // Every river lane needs open water that actually drowns the frog.
            const [first, second] = [...lane.obstacles].sort((a, b) => a.x - b.x).slice(1, 3);
            let drowned = false;
            const x = (first.x + first.width + second.x) / 2 - CELL / 2;
            handleGroundedRow({...makeFrog(), row, x}, () => { drowned = true; });
            if (!drowned) throw Error(`Walked on water in lane ${row}`);
          }
        });
      }
      await page.locator('[data-diff="normal"]').click();
      await page.keyboard.press('Space');
      await page.evaluate(() => {
        lanes[START_ROW - 7].obstacles.forEach(o => { o.x = -10 * CW; });
        Object.assign(frog, {row: MEDIAN_ROW, y: MEDIAN_ROW * CELL});
        state.invulnerableTimer = INVULNERABLE_MS;
        requestHop(0, -1);
        requestHop(0, -1);
      });
      await page.waitForFunction(() => state.transitioning);
      assert.equal(await page.evaluate(() => frog.row), 5, 'Buffered hop skipped the water');
      await page.keyboard.press('Escape');
      await page.locator('[data-diff="tadpole"]').click();
      // Space pauses and resumes; Escape abandons the game, including a death still in progress.
      await page.keyboard.press('Escape');
      await page.keyboard.press('Space');
      await page.keyboard.press('Space');
      assert.ok(await page.evaluate(() => state.running && state.paused));
      await page.keyboard.press('Space');
      assert.ok(await page.evaluate(() => state.running && !state.paused));
      await page.evaluate(() => die('drown'));
      await page.keyboard.press('Escape');
      await page.waitForTimeout(DEATH_WAIT);
      assert.ok(await page.evaluate(() => !state.running && !state.over && state.lives === cfg.lives &&
        !document.body.classList.contains('playing')));
      assert.ok(await page.locator('[data-diff="hard"]').isVisible());
      for (const lang of ['de', 'uk', 'pt', 'en']) {
        await page.evaluate(lang => setLang(lang), lang);
        const missing = await page.evaluate(() => Object.keys(TRANSLATIONS.en).filter(k => !(k in TRANSLATIONS[state.lang])));
        assert.deepEqual(missing, [], lang);
        if (width !== 2560) await page.screenshot({path: `tests/screenshots/lang-${lang}-${width}.png`});
      }
      await page.locator('[data-players="4"]').click();
      await page.keyboard.press('Space');
      assert.ok(await page.evaluate(() => state.running && racers.length === 4 && cfg === DIFFICULTIES.tadpole));
      assert.deepEqual(errors, []);
      await page.close();
    }
    console.log('Kids difficulties passed at 390, 1280 and 2560 pixels');
  } finally { await browser.close(); }
}
run().catch(error => { console.error(error); process.exitCode = 1; });
