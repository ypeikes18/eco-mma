# To do

Ideas and open work for Eco MMA. Add to it freely; move things to "Done" (or delete them) when they ship.

## Credit the people behind the games

Many games come from, or build on, other coaches' work (the Ecological Boxing Games draft, Slime Mold Grappling, Rob Gray's work, coaches in the community). Credit should be clear and consistent.

- [ ] Decide what a credit holds: who designed the game, where it comes from (a doc, a video, a gym), a link, and how it was changed ("adapted", "extended", "inspired by").
- [ ] Replace the free-text `attribution` on 11 games with a structured `credits` field, and validate it in `scripts/check.js`.
- [ ] Find the right name (and permission to use it) for the author of the Ecological Boxing Games draft, and credit them by name instead of "the draft".
- [ ] Show credits clearly on the game page (not just small grey text), and add a credits page listing every contributor and their games.
- [ ] Let people submit a game with credit to themselves (a simple form or an issue template).
- [ ] Teach `/add-game` and `cla-coach` to ask where a game came from and fill in its credit.

## Videos

- [x] Optional YouTube `video` on any game, embedded on the game page.
- [ ] Add videos to the first games (start with Fundamentals).
- [ ] A "Has video" filter on the Games page once enough games have one.
- [ ] Credit the person in the video, and check they're happy to be embedded.

## Content

- [ ] Every Fight craft lesson at 3–5 games; check which are thin (`node scripts/check.js` lists them by track).
- [ ] Skills with no main-focus game (see the check's warnings).
- [ ] More layers, and mention each layer in at least one lesson.

## Site

- [ ] Editor: a "New game" button (for now, use `/add-game`), and click-to-edit on the page text itself.

- [ ] Remove `.vercelignore` and the local `.vercel` link if Vercel isn't coming back.
- [ ] `docs/` and `scripts/` are published by GitHub Pages; decide whether to hide them (e.g. a `docs` → `notes` move with a `_config.yml` exclude).
- [ ] Custom domain for GitHub Pages.

## Done

- [x] Local editor: `node scripts/edit.js`.

- [x] Fundamentals and Fight craft tracks.
- [x] `/add-game` skill, taxonomy file, registry and content check.
- [x] Moved from Vercel to GitHub Pages.
- [x] Removed head-contact versions; every game is no head contact.
