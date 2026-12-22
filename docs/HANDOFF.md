# QuantumWave website

This is the standalone static site for [quantumwave3d.com](https://quantumwave3d.com/). Open `index.html` directly, or run `python -m http.server --bind 127.0.0.1 8000` here for HTTP. No build, account, third-party scripts or external font requests are needed.

## Production

GitHub Pages publishes the root of **`codex/interactive-showcase`** with HTTPS enforced. Pushes to this branch can change the public site. Keep it until the production source has moved. The website's `main` branch still has the starter page.

After [PR 2](https://github.com/TronMetatron/quantumwave3d/pull/2) merges, switch the Pages source to `main` at `/`, keeping the custom domain and HTTPS setting. Verify a successful deployment, both hostnames, the gallery, videos and Airmail download before deleting the old branch.

## Editing and verification

- Keep the gallery anchors and their captions in `index.html`. New scenes need a full WebP and a smaller thumbnail. The gallery and keyboard controls use DOM order.
- The Q, wave field, splash timing and responsive breakpoints are in `styles.css` and `script.js`. Check initial entry, Replay intro, Escape, direct links and reduced motion. A touch screen can scroll the scene strip. Open a scene, use both arrow keys and close with Escape.
- In Layout, select Keyframes and Compare render. Drag the divider and check the center walker. If the source capture changes, update the camera crop under `.before img` in the stylesheet.
- In Modeler, play the orbit and switch between wireframe, UV and textured views. Enlarge both editors. Check video playback and seeking on the production host. Only an explicit play action loads a movie.
- In Blender, enlarge the screenshot to inspect the selected biplane at frame 12, play the Cycles clip and download the example. Extract the ZIP before opening either file. For an independent check, run `layout_re -S Airmail.lws --export-blend check.blend` in the extracted folder, then open both Blender files and compare the animations.
- In Features, choose each of the four sample tiles and enlarge the corresponding F8 window. The motion sheets use four columns and three rows at 100 ms per frame. A reduced motion preference keeps the stills. Open the three screenshots below the samples to check their labels at full size.
- The two Ko-fi links open James’s page. This site collects no payment data. The footer explains the cost of AI tokens. The headline and product reference follow James’s wording.
- See [test results](PROGRESS.md). Check iOS Safari and macOS after review.

## Sources

The product artwork and demo scenes are QuantumWave’s own. The Q comes from the application splash. The stills are from the seven showcase scenes. Layout shows Night Patrol with the status path removed. The Airmail biplane orbit uses 120 Modeler captures at 20 fps. The other Modeler images show the booster from the launch tutorial. The silent reel combines the ten-second Crater Relay sequence and 20 seconds of Launch and Splashdown at 24 fps. Preserve the Manrope variable font’s [SIL Open Font License](../assets/manrope-license.txt).

The download uses QuantumWave’s original Airmail geometry and motion saved as LWSC 8 and six LWO files. QuantumWave read the LWS and built the Blender animation through its background exporter. The sample includes the finished Blender lighting, emission and camera clipping adjustments. Its mesh and camera motion is unchanged. The two legacy scenes and the 2024.2 save were separate verification inputs and are excluded from the site. Compatibility varies with the scene and its plug-ins.

The feature images show the Preset Library, Indigo Check material graph, demonstration assets and rocket launch scene. The four stills and motion sheets come from the application's bundled previews. Recheck the 67 presets and 28 finishes when refreshing the library.
