# Website progress

## Published on quantumwave3d.com

GitHub Pages [deployed the showcase](https://github.com/TronMetatron/quantumwave3d/actions/runs/50939844437) from `e43e73c`. The resulting page, styles, JavaScript and 46 asset files matched the tested release over HTTPS after text line-ending normalization. Both hostnames passed certificate validation on all four published IPv4 addresses. HTTPS enforcement is enabled. See [the publishing handoff](HANDOFF.md#production) before changing branches.

## Preset Library and feature tour

- Added the F8 browser and four animated previews, the F5 material graph, the F6 Asset Browser and the F7 Scene Map in `c5bde60`. All three tools and the browser can be enlarged.
- Windows Chrome 159 over HTTP and Edge 159 from the unpacked site passed the full interaction checks, including all four preview changes, reduced motion, tool enlargement, Blender playback and download. Reviewed the new desktop and phone captures. The 49 packaged files matched Git after normalizing Windows text line endings.
- Application checks on the Windows checkout passed 70 tests across the presets, recipes and blend_animation targets, with two ignored. The manual export checks below used Blender 5.2.1.

## Blender transfer

- Reopened three exported scenes in Blender 5.2.1. The cube from a LightWave 2024.2 save moved across 40 frames. Two meshes from an older landing scene moved across 120 frames. The older car's positions on frames 25, 35 and 60 matched its scene keys after axis conversion.
- Extracted the downloadable Airmail ZIP, ran QuantumWave’s `--export-blend` on its LWS and compared the fresh export with the finished Blender file. All 49 source height keys matched. All mesh and camera transforms agreed at every frame from 0 through 144. The six-second clip uses frames 0 through 143 at 24 fps.
- Checked the Blender timeline enlargement, video playback, seeking, notes and exact downloaded bytes in Windows Chrome. The 17-width check passed.

## Completed for review

[Issue 1](https://github.com/TronMetatron/quantumwave3d/issues/1) replaces the starter page at `b8e3d44` with the animated QuantumWave Q, “LightWave 3D reimagined”, seven rendered scenes, a 30-second reel, an interactive Layout and Modeler tour and Ko-fi links. The web assets are in `c8245ad` and the page and Modeler orbit in `b2ee99c`.

On Windows, headless Chrome 159 over loopback HTTP and Edge 159 from local files passed the following checks.

- Played, replayed and skipped the splash. A direct section link and the reduced motion preference both bypassed it.
- Loaded Manrope and all seven full renders. Exercised gallery scrolling, keyboard navigation, wrapping, the editor switches, enlargement and the comparison slider.
- Played and sought through both H.264 videos. Checked both support destinations against James’s Ko-fi URL.
- Checked widths from 320 to 1920 pixels at 17 sizes, mobile navigation, the two-line headline, overflow and console errors. Reviewed screenshots of desktop, tablet, phone, intro and comparison states.
- Decoded the media with FFmpeg. Verified the initial 30-file ZIP against Git.

Native Mac and Safari checks are pending.
