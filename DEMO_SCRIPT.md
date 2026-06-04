# Praetr demo — beat sheet

A ~2 minute walkthrough that hits every web-side feature and ends on the rollback.
The visuals carry it: every step changes something obvious on screen.

## Before you hit record
- `npm install`, push to a GitHub repo, open the project in Praetr, connect a provider, deploy v1 once so there's a live baseline.
- Have the v2 `scene.js` sitting somewhere outside your watch folder, ready to drop.
- Browser fullscreen on the live site in one window; Praetr in another (or screen-record Praetr and cut to the live tab).

## Beats

1. **Cold open — the live site (v1).** Fullscreen the deployed site. Alien zooms in from black, stars twinkle, "praetr // a safe place to ship". Let it breathe 3-4s. This is "here's a thing I shipped."

2. **The edit arrives.** Cut to Praetr. Drop the v2 `scene.js` into your watch folder. Intake catches it — "1 file · matched".

3. **Review the diff.** Open the diff. Narrate: "I can see exactly what changed before anything touches my project" — the saucer + beam code added, the tagline changed. This is the trust beat.

4. **Apply + hot reload.** Apply. Cut to the dev preview hot-reloading: the saucer drops in, beam switches on, the alien lights up, "cleared for launch". The upgrade, live, instantly.

5. **Verify.** Run the tests. Green. "Nothing ships unless it passes."

6. **Save the version.** Name it "add mothership". Show it land in the timeline.

7. **Deploy.** Hit deploy. Rail animates, goes live. Cut to the live URL refreshed: the upgrade is now in production.

8. **The payoff — rollback.** "Say that release was a mistake." Roll back the deploy. Cut to the live site: the saucer is gone, back to v1, "a safe place to ship". Recovery in one click.

9. **Close** on the version timeline showing both versions and the rollback, or back on the live v1 site.

## Notes
- Entrance animations replay on every load/hot-reload, so steps 1, 4, and 8 all get the satisfying zoom-in for free.
- If you want a cleaner diff to point at, the meaningful change is contained to `src/scene.js` (the SAUCER block + the alien--react class + the tagline string).
