'use strict';
function viewport(width, height, ratio, worldWidth=800, worldHeight=600) {
  const w = Math.round(width * ratio), h = Math.round(height * ratio);
  const scale = Math.min(w / worldWidth, h / worldHeight);
  const x = (w - worldWidth * scale) / 2, y = (h - worldHeight * scale) / 2;
  return {w, h, x, y, scale, point(cx, cy) {
    return [(cx * w / width - x) / scale, (cy * h / height - y) / scale];
  }};
}

function fixedClock(hz, step) {
  let last, credit = 0, tick = 0;
  return now => {
    if (last !== undefined) credit += Math.min(250, Math.max(0, now - last)) * hz;
    last = now;
    while (credit >= 1000 - 1e-7) {
      credit -= 1000;
      step(++tick);
    }
    return Math.max(0, credit / 1000);
  };
}
if (typeof module !== 'undefined') module.exports = {viewport, fixedClock};
