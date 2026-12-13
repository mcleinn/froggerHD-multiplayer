const assert = require('node:assert/strict');
const {pathToFileURL} = require('node:url');
const {chromium} = require('playwright-core');

async function run() {
  const browser = await chromium.launch({channel:'msedge'});
  try {
    const page = await browser.newPage({offline:true});
    page.setDefaultTimeout(6000);
    await page.goto(pathToFileURL('index.html').href);
    await page.keyboard.press('Enter');
    await page.waitForFunction(() => music.error || music.readyState > 0);
    const missing = process.argv.includes('--missing');
    assert.equal(await page.locator('#music-enabled').isDisabled(), missing);
    await page.keyboard.press('Space');
    await page.waitForFunction(() => state.running);
    if (missing) {
      assert.ok(await page.evaluate(() => music.paused && !!music.error));
      console.log('PASS: playable without music');
      return;
    }
    await page.waitForFunction(() => music.loop && music.currentTime > 0.25);
    await page.evaluate(() => {
      window.meter = audioCtx.createAnalyser();
      meter.fftSize = 8192;
      effectsGain.connect(meter);
    });
    await page.keyboard.press('ArrowRight');
    await page.waitForFunction(() => {
      const samples = new Float32Array(meter.fftSize);
      meter.getFloatTimeDomainData(samples);
      return samples.some(sample => Math.abs(sample) > 0.05) && !music.paused;
    });
    await page.keyboard.press('p');
    assert.ok(await page.evaluate(() => music.paused));
    const time = await page.evaluate(() => music.currentTime);
    await page.keyboard.press('p');
    await page.waitForFunction(t => music.currentTime > t + 0.1, time);
    await page.locator('#sound-toggle').click();
    assert.ok(await page.evaluate(() => music.paused && effectsGain.gain.value === 0));
    await page.locator('#sound-toggle').click();
    await page.waitForFunction(() => !music.paused);
    await page.evaluate(() => endGame());
    assert.ok(await page.evaluate(() => music.paused && music.currentTime === 0));
    await page.locator('#modal-replay').click();
    await page.locator('#music-enabled').uncheck();
    await page.reload();
    await page.keyboard.press('Enter');
    await page.waitForFunction(() => !musicEnabled.disabled);
    await page.keyboard.press('Space');
    assert.ok(await page.evaluate(() => state.running && music.paused && !musicEnabled.checked));
    console.log('PASS: local MP3 playback, pause/resume, mute, game over, settings');
  } finally { await browser.close(); }
}
run().catch(error => {console.error(error); process.exitCode = 1;});
