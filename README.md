# Eco MMA

Constraint games and lesson plans for learning MMA: striking (kickboxing/Muay Thai for MMA), grappling, ground fighting, and the transitions between them. Pure BJJ links out to [Slime Mold Grappling](https://slimemoldgrappling.com/).

## Run it

It's a static site with no build step and no dependencies.

```sh
python3 -m http.server 4321
# open http://localhost:4321
```

Live at https://ypeikes18.github.io/eco-mma/ (GitHub Pages, built from the root of `main`: pushing to `main` deploys). Bump the `?v=` in `index.html` on any changed file in `assets/` or `data/` so browsers don't mix cached and new files.

## Edit games and lessons

```sh
node scripts/edit.js
# open http://localhost:4322
```

Open any game or lesson and click **Edit**. A panel opens beside the page, and the page updates as you type. **Save** runs the content check and writes the change to `data/`; if the check fails, nothing is saved and you see why. The bar at the bottom lists unpublished edits: **Publish** commits and pushes them (the live site updates in about a minute), **Discard** throws them away. The editor only runs on your machine; the live site never loads it.

## Add content

The easy way: in Claude Code, run `/add-game` with an idea or a finished game. It gets the `cla-coach` agent to design or refine the game, files it in a lesson track, runs the checks and deploys.

By hand: see `docs/site-structure.md` for every category and filing rule, use `node scripts/place.js` to insert games and lessons, and run `node scripts/check.js` before deploying.


- **Categories and tracks:** `data/taxonomy.js` (lanes, core ideas, levels, weapons, tracks).
- **Games:** `data/games.js`. One object per game. Required safety fields:
  - No head contact: games have no head-contact version, and the rules say so.
  - No coach needed: games are written for two partners on their own. There are no coach notes, and nothing needs a third person to run it.
  - `video` (optional): a YouTube link, or `{ "url", "start", "end", "caption" }`, embedded on the game page. Give `start` and `end` (like `"1:35"`) to show just a clip.
  - `kneesElbows.status`: `none`, `variant` (with a `note` describing a version without knees/elbows), or `requires` (players who don't train them should skip).
- **Skills:** `data/skills.js`, generated from `docs/skill-map.md` (86 perception–action problems with priorities). Games reference them with `skills` (main focus) and `alsoTrains` (secondary).
- **Layers:** games with `layer: true` are extra rules you add on top of another game.
- **Lesson plans:** `data/lessons.js`. An ordered list of game slugs, each with a `why`, plus a closing live round. Every lesson belongs to a track (`ECO_TRACKS` in `data/taxonomy.js`):
  - `fundamentals`: foundation games only, no knees or elbows. Add `context` (why it matters in a fight) and `leadsTo` (Fight craft lesson slugs).
  - `fightcraft`: add `after` (lesson slugs to play first). Set `kneesElbows: "requires"` on a lesson that can't be played without them.
  - Lessons are listed in track order; that order is the order shown on the site.
- **Resources:** `data/resources.js` (notes in `docs/resources.md`).

The `cla-coach` subagent (`.claude/agents/cla-coach.md`) knows the format and the coaching philosophy. Ask it to design or convert games.

## Structure

```
index.html          app shell
assets/style.css    styles (mobile-first)
assets/app.js       hash router + views (home, games, game, lessons, lesson, skills, skill, approach, resources)
data/*.js           content
docs/resources.md   research notes
docs/skill-map.md   skill map, coverage audit and gap plan
docs/site-structure.md  registry of categories, tracks and filing rules
scripts/check.js    validates all content; must pass before deploy
scripts/place.js    inserts or replaces games/lessons in the right place
.claude/            cla-coach agent and the /add-game skill
```
