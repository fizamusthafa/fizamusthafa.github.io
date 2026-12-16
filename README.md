# Fiza in the Loop

GitHub Pages serves this directory from `main` at [fizamusthafa.com](https://fizamusthafa.com/). Keep the root `CNAME` file in the published branch. Cloudflare manages DNS: the root uses the four [GitHub Pages A records](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site#configuring-an-apex-domain), and `www` points to `fizamusthafa.github.io`. Both use DNS only. Keep the GitHub verification TXT record in place.

Open `index.html` in Edge for a local preview.

The homepage uses the original Blob Fiza GLB and its nine animation clips. Peek holds the open-eyed midpoint at the desk edge. Only the head and pupils follow the mouse, and rendering stops when they settle. Tap to wave, drag to turn, or open **Blob Fiza** to change poses or pause tracking. With reduced motion enabled, tracking starts off.

The homepage, post and 404 page share the light and dark palettes in `site.css`. Check the desk in both themes at desktop and phone widths.

The [Copilotforce setup guide](posts/setup-salesforce-in-copilot/index.html) is the first listed article. Keep its [Markdown copy](posts/setup-salesforce-in-copilot.md), homepage preview and `llms.txt` entry in sync. Check the expandable skills list against the [connector reference](https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/salesforce-admin-published-federated-connector#available-skills). Each walkthrough has a cropped GIF for Markdown, a muted MP4 for the article and a PNG poster for reduced motion. Only use the redacted copies here. The MCP Apps example is an unlisted draft. Its files are still accessible by direct URL if deployed.

Keep homepage cards short: product illustration, date, step count, headline, summary and guide link. Put demos in the article. The 37-second Copilotforce recording uses sample deals and masks the Salesforce record IDs. Keep the poster, playback controls and `preload="none"` on the recording. Only the short walkthroughs use `loop` and play as they scroll into view, unless the reader prefers reduced motion.

Posts share `posts/article.css` and `posts/article.js`. They use transparent WebP strips from the homepage model without loading WebGL. Each `img/blob-*-strip.webp` contains 16 square frames in one row. The `react` animation steps between them and holds the last pose. Callouts and the goodbye wave play once as they enter view. Reduced motion keeps the poses still.

After editing `blob/viewer.js` or replacing `blob/blob-fiza.glb`, run `npm ci` and `npm run build`, then commit the updated `blob/viewer.bundle.js`. The bundle includes the model so the viewer works from both GitHub Pages and a local `file:` URL.

[Cloudflare Web Analytics](https://dash.cloudflare.com/?to=/:account/web-analytics) counts visits and page views without cookies. GitHub Pages serves the HTML directly, so keep manual installation enabled. For each new HTML page, copy the `data-cf-beacon` script from the homepage once, just before `</body>`.
