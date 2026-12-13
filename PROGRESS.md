# Upstream baseline and display calibration

Open `display.html` offline. Check that the circle stays round and the guide remains centered. Try the button, Alt+Enter or F11 (browser shortcuts can take precedence).

With Node 22 and installed Microsoft Edge, run `npm.cmd ci` then `npm.cmd test`. Headless Edge 159.0.4402.55 passed fullscreen entry by click and exit by Alt+Enter before resizing. Nine simulated viewport captures in `tests/screenshots/calibration/` passed PNG dimension checks. Only 1280x960 was visually inspected. No physical monitor tests or performance measurements.

Known issue: move the fullscreen assertions after the viewport loop to reproduce a timeout waiting for fullscreen entry. Resizing back to 1280x720 before clicking also timed out. Next, log fullscreenerror and the request rejection after each resize to isolate the trigger.

Geometry tests cover five simulated scaling factors, not Windows scaling itself. A standalone 50 Hz clock produced 3000 ticks over 60 synthetic seconds at 60, 75, 120, 144, 165 and 240 Hz. It caps gaps at 250 ms. Neither the clock rate nor the 4:3 guide represents a verified game specification.

All nine supplied downloads passed local checksum verification (`sha256sum --strict -c CHECKSUMS.sha256` from `ref/`). The manifest is a local baseline, not an independent authenticity check. The archive matches the commit noted in ref/SOURCES.md. Extract with `tar -xf ref/froggerHD-main.zip -C ref` if the clean baseline is absent.

`node tests/baseline.cjs` launched unmodified FroggerHD in Edge with HTTP(S) blocked. Start and right hop screenshots were inspected in tests/screenshots/upstream/. One right hop moved x from 240 to 280. This is not a C64 measurement.

Both disk directories passed structural checks. The Parker disk is a modified JA release. The Parker PSID has nine subtunes, default 9; the single-tune PSID and both MP3s are tagged Sega. The MP3 sources are undocumented. No Sierra soundtrack match established. Next: run each disk separately in a C64 emulator (x64sc not on PATH), capture movement and audio traces and compare before assigning music or timing. No remaster build yet.
