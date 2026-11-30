# INSERT DISK 404 — Recovery Console

A self-contained 1997-inspired recovery screen for the haX.baby 404 Hackathon.

## Concept
A fictional desktop computer has lost the requested file. Visitors can inspect surviving files, discover a hidden sector, and return to the root directory. The page explains the error in plain language and provides a visible Home route without requiring an interaction.

## Stack
- HTML5, CSS3, vanilla JavaScript
- Node.js built-in HTTP server for local testing
- Netlify static hosting with a 404 rewrite rule

## Run locally
Requires Node.js 18+.

```bash
npm start
```
Open http://localhost:3000

## Verify genuine HTTP status codes
In another terminal:

```bash
curl -I http://localhost:3000/
curl -I http://localhost:3000/this-does-not-exist
curl -I http://localhost:3000/deep/lost/page
curl -I http://localhost:3000/style.css
```

Expected:
- `/` → `200`
- missing single and nested routes → `404`
- `/style.css` and `/app.js` → `200`

## Deploy to Netlify
1. Push this folder to a public Git repository.
2. In Netlify, choose **Add new site → Import an existing project**.
3. Select the repository.
4. Set publish directory to `public`. No build command is required.
5. Deploy, then test two missing paths using `curl -I https://YOUR-SITE.netlify.app/no-such-file` and `curl -I https://YOUR-SITE.netlify.app/a/b/c`.
6. Confirm both document responses show `404`, not `200` or `302`.

`netlify.toml` contains a catch-all 404 rule. Do not add a `200` SPA fallback after it.

## Controls
- Mouse/touch: select a file or use the buttons.
- Arrow Up / Arrow Down: move selection.
- Enter: inspect selected file.
- H: go Home.
- Escape: close the current inspection message.

## Accessibility and safety
- Visible keyboard focus and semantic buttons/links.
- Live status announcements.
- Reduced-motion preference is respected; motion is limited to a subtle power LED.
- No audio, autoplay, trackers, or pop-ups.
- Home is always visible and works in a fresh tab.

## Credits and disclosure
- Fonts: Share Tech Mono, served by Google Fonts when online; system monospace fallback is provided.
- Other visual assets: CSS and text created for this project; no third-party image assets.
- AI assistance: ChatGPT assisted with project scaffolding, code drafting, and documentation. Review and test the final deployed build before submission.

## Important
The included Node server is for local testing. Deploy the `public` directory to Netlify to use the included Netlify 404 configuration. Always verify the deployed HTTP status with `curl` before submitting.
