# Display calibration only

Open `display.html` offline. Check that the circle stays round and the guide remains centered. Try the button, Alt+Enter or F11 (browser shortcuts can take precedence).

With Node 22 and installed Microsoft Edge, run `npm.cmd ci` then `npm.cmd test`. Headless Edge 159.0.4402.55 passed fullscreen entry by click and exit by Alt+Enter before resizing. Nine simulated viewport captures in `tests/screenshots/calibration/` passed PNG dimension checks. Only 1280x960 was visually inspected. No physical monitor tests or performance measurements.

Known issue: move the fullscreen assertions after the viewport loop to reproduce a timeout waiting for fullscreen entry. Resizing back to 1280x720 before clicking also timed out. Next, log fullscreenerror and the request rejection after each resize to isolate the trigger.

Geometry tests cover five simulated scaling factors, not Windows scaling itself. A standalone 50 Hz clock produced 3000 ticks over 60 synthetic seconds at 60, 75, 120, 144, 165 and 240 Hz. It caps gaps at 250 ms. Neither the clock rate nor the 4:3 guide represents a verified game specification.

No game, game reference archive, audio, emulator comparison or production build is included. To continue with an adaptation, supply the project archive and relevant original source or assets. Inventory and hash supplied files, retain notices and establish a separate unmodified baseline before integration.
