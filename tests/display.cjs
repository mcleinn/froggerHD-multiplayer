const assert = require('node:assert/strict');
const {pathToFileURL} = require('node:url');
const {chromium} = require('playwright-core');
const {viewport, fixedClock} = require('../display');

for (const rate of [60,75,120,144,165,240]) {
  let ticks = 0;
  const clock = fixedClock(50, () => ticks++);
  for (let frame=0; frame<=rate*60; frame++) clock(frame*1000/rate);
  assert.equal(ticks,3000);
}

async function test() {
  const browser = await chromium.launch({channel:'msedge'});
  try {
    const errors = [];
    const page = await browser.newPage();
    page.on('pageerror', err => errors.push(err));
    await page.goto(pathToFileURL('display.html').href);
    await page.getByRole('button').click();
    await page.waitForFunction(()=>!!document.fullscreenElement);
    await page.keyboard.press('Alt+Enter');
    await page.waitForFunction(()=>!document.fullscreenElement);
    for (const [width,height] of [[1280,960],[1920,1080],[1920,1200],[2560,1440],[3440,1440],[3840,2160],[5120,1440],[5120,2160],[7680,2160]]) {
      for (const ratio of [1,1.25,1.5,1.75,2]) {
        const v = viewport(width,height,ratio);
        assert.ok(v.x>=0 && v.y>=0);
        assert.deepEqual(v.point(width/2,height/2).map(Math.round),[400,300]);
      }
      await page.setViewportSize({width,height});
      await page.waitForFunction(([w,h])=>canvas.width===w && canvas.height===h,[width,height]);
      const png = await page.screenshot({path:`tests/screenshots/calibration/${width}x${height}.png`});
      assert.equal(png.readUInt32BE(16),width);
      assert.equal(png.readUInt32BE(20),height);
    }
    assert.deepEqual(errors,[]);
    console.log('PASS: timing, geometry, 9 captures, fullscreen API',browser.version());
  } finally { await browser.close(); }
}
test().catch(err=>{console.error(err);process.exitCode=1});
