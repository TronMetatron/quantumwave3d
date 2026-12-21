# QuantumWave website

This is the standalone static site for quantumwave3d.com. Open `index.html` directly, or run `python -m http.server --bind 127.0.0.1 8000` here for HTTP. No build, account, third-party scripts or external font requests are needed. The starter CNAME and deployment configuration are unchanged.

## Editing and verification

- Keep the gallery anchors and their captions in `index.html`. New scenes need a full WebP and a smaller thumbnail. The gallery and keyboard controls use DOM order.
- The Q, wave field, splash timing and responsive breakpoints are in `styles.css` and `script.js`. Check initial entry, Replay intro, Escape, direct links and reduced motion. A touch screen can scroll the scene strip. Open a scene, use both arrow keys and close with Escape.
- In Layout, select Keyframes and Compare render. Drag the divider and check the center walker. If the source capture changes, update the camera crop under `.before img` in the stylesheet.
- In Modeler, play the orbit and switch between wireframe, UV and textured views. Enlarge both editors. Check video playback and seeking on the production host. Only an explicit play action loads a movie.
- The two Ko-fi links open James’s page. This site collects no payment data. The footer explains the cost of AI tokens. The headline and product reference follow James’s wording.
- The publishing branch is `main`. This change is for review on `codex/interactive-showcase`. See [test results](PROGRESS.md). Check iOS Safari and macOS after review.

## Sources

The product artwork and demo scenes are QuantumWave’s own. The Q comes from the application splash. The stills are from the seven showcase scenes. Layout shows Night Patrol with the status path removed. The Airmail biplane orbit uses 120 Modeler captures at 20 fps. The other Modeler images show the booster from the launch tutorial. The silent reel combines the ten-second Crater Relay sequence and 20 seconds of Launch and Splashdown at 24 fps. Preserve the Manrope variable font’s [SIL Open Font License](../assets/manrope-license.txt).
