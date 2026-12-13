const assert = require('node:assert/strict');
const {pathToFileURL} = require('node:url');
const {chromium} = require('playwright-core');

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
            if (state.difficulty === 'froglet') {
              if (!(lane.speed > 0 && lane.speed < lane.def.baseSpeed)) throw Error('River speed');
              continue;
            }
            for (let col = 0; col < COLS; col++) {
              const body = {...makeFrog(col), row};
              handleGroundedRow(body, () => { throw Error(`Unsafe landing ${col},${row}`); });
              if (body.x !== col * CELL) throw Error('Drifting in still water');
            }
          }
        });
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
