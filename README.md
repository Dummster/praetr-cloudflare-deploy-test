# praetr-demo-site

A demo-worthy site for screen recording a Praetr walkthrough. Black space, a
twinkling starfield, and an alien head that zooms in from nothing, with a tagline
at the bottom. The v2 upgrade brings a flying saucer with a tractor beam and the
alien lights up in response.

Vite + vanilla JS, no framework. `npm run dev` (HMR on :5173), `npm test` (passing),
`npm run build` -> `dist/`. Deploys to any of the three providers exactly like the
other test sites (build `npm run build`, output `dist`).

## The two versions
- **v1 (shipped in this project):** `src/scene.js` — alien + starfield + tagline "a safe place to ship".
- **v2 (the upgrade):** the separate `scene.js` in the v2 drop-in — adds the saucer, beam, the alien's reaction, and the tagline "cleared for launch".

Same `mountScene(root)` export in both, so Praetr swaps the file cleanly.

## Demo loop
1. `npm install`, push to a GitHub repo, open in Praetr, connect a provider.
2. Deploy v1. Record the live site: alien zooms in, stars twinkle.
3. Drop the v2 `scene.js` into your watch folder -> Praetr catches it -> review the diff (a saucer appears in the code) -> apply -> the dev preview hot-reloads with the spaceship.
4. Save a version, deploy v2. Show the live upgrade.
5. Roll back the deploy -> the saucer vanishes, back to v1 on the live site.

See DEMO_SCRIPT.md for a shot-by-shot beat sheet.
