# Fiza in the Loop

GitHub Pages serves this directory from `main`. Open `index.html` in Edge for a local preview.

The homepage uses the original Blob Fiza GLB and its nine animation clips. It opens on Peek; the still image is only a loading and WebGL fallback.

After editing `blob/viewer.js` or replacing `blob/blob-fiza.glb`, run `npm ci` and `npm run build`, then commit the updated `blob/viewer.bundle.js`. The bundle includes the model so the viewer works from both GitHub Pages and a local `file:` URL.
