# Website progress

## Completed for review

[Issue 1](https://github.com/TronMetatron/quantumwave3d/issues/1) replaces the starter page at `b8e3d44` with the animated QuantumWave Q, “LightWave 3D reimagined”, seven rendered scenes, a 30-second reel, an interactive Layout and Modeler tour and Ko-fi links. The web assets are in `c8245ad` and the page and Modeler orbit in `b2ee99c`.

On Windows, headless Chrome 159 over loopback HTTP and Edge 159 from local files passed the following checks.

- Played, replayed and skipped the splash. A direct section link and the reduced motion preference both bypassed it.
- Loaded Manrope and all seven full renders. Exercised gallery scrolling, keyboard navigation, wrapping, the editor switches, enlargement and the comparison slider.
- Played and sought through both H.264 videos. Checked both support destinations against James’s Ko-fi URL.
- Checked widths from 320 to 1920 pixels at 17 sizes, mobile navigation, the two-line headline, overflow and console errors. Reviewed screenshots of desktop, tablet, phone, intro and comparison states.
- Decoded the media with FFmpeg. Verified that all 30 files in the portable ZIP match the Git objects.

Native Mac and Safari checks and production deployment are pending.
