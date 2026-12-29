# Site structure

The registry of every way the site organizes games. Keep it current: when a new
category, track or field is added, update this file, `data/taxonomy.js` (if it's a
category), the site (`assets/app.js`) and the check (`scripts/check.js`) together.

`node scripts/check.js` enforces the rules below. It must pass before every deploy.

## Where things live

| What | Defined in | Used by |
|---|---|---|
| Lanes (disciplines), core ideas, levels, weapons | `data/taxonomy.js` → `ECO_TAXONOMY` | game and lesson fields, filters, lane pages |
| Tracks | `data/taxonomy.js` → `ECO_TRACKS` | lesson `track`; Lesson plans page (one card per track), each track's own page `#/tracks/<id>`, home page cards, lesson breadcrumbs |
| Games | `data/games.js` → `ECO_GAMES` | game pages, lessons, skills |
| Lessons | `data/lessons.js` → `ECO_LESSONS` | lessons pages |
| Skills | `data/skills.js` → `ECO_SKILLS` (generated from `docs/skill-map.md`) | game `skills` / `alsoTrains`, skills pages |
| Resources | `data/resources.js` | resources page |
| Coaching rules and game format | `.claude/agents/cla-coach.md` | the cla-coach agent |
| Adding games end to end | `.claude/skills/add-game/SKILL.md` | the `/add-game` skill |
| Editing text by hand | `scripts/edit.js` (server), `assets/editor.js` / `editor.css` (panel) | `node scripts/edit.js`. The form fields come from `ECO_TAXONOMY`, so a new category shows up there too; a new game or lesson *field* needs adding to the form in `assets/editor.js`. |

## Game categories

Every game has one of each, from `ECO_TAXONOMY`:

- **Lane** (`discipline`): `striking`, `grappling`, `mma`, `ground`, `bjj` (BJJ is only the Slime Mold link card; pure BJJ games are never authored here). Games in `games.js` stay grouped by lane in this order.
- **Level** (`level`): `foundation`, `intermediate`, `advanced`.
- **Core ideas** (`core`, one or more): straight, looping, kicks, knees, elbows, evade, block, redirect, clinch, takedowns, ground control. These drive the Games page filter.
- **Weapons** (`weapons`): punches, kicks, knees, elbows, clinch, takedowns, ground control, ground strikes.
- **Skills** (`skills` = main focus, `alsoTrains` = secondary): ids from `data/skills.js`. Every core and important skill should have at least one main-focus game.

Flags and kinds:

- **Layer** (`layer: true`): extra rules added on top of another game. Layers don't need to be in a lesson, but a lesson should mention them.
- **Continuous** (`continuous: true`): play goes on through points; `reset` describes what happens after a point.
- **Video** (`video`, optional): a YouTube URL, or `{ "url", "start", "end", "caption" }`; `start`/`end` (`"1:35"` or seconds) play just that clip. YouTube Clip links (`/clip/`) can't be embedded. The game page embeds it (privacy-enhanced youtube-nocookie player, lazy-loaded) above the setup, and game cards get a "Video" tag. A `t=` start time in the URL is kept. The check rejects anything that isn't a YouTube link.
- **External** (`external: URL`): a link card (only the BJJ → Slime Mold card).

Safety fields (every game):

- No head contact, ever: no `headContact` field and no head-contact variations. Rules say "No head contact." and targets are body, shoulders and legs.
- Written for two partners with no coach: no `coachNotes` field, and no rule that needs a coach or a third person (use a timer, cards or the players' own calls). Safety points go in the setup or rules. `scripts/check.js` errors on `coachNotes` and warns on any mention of a coach.
- `kneesElbows.status`: `none`, `variant` (note gives the version without them) or `requires` (note tells non-knees/elbows players to skip). A game whose weapons include knees or elbows can't be `none`.

## Tracks and lessons

Every playable game (not layers, not the external card) must be in at least one lesson,
and every lesson belongs to one track. That is how a game is "tracked".

| Track | id | Rules |
|---|---|---|
| Fundamentals | `fundamentals` | Start here. Foundation games only, none needing knees/elbows. Each lesson has `context` (why it matters in a fight) and `leadsTo` (Fight craft lessons it leads into). Together the lessons cover every phase once. |
| Fight craft | `fightcraft` | Intermediate and advanced work. Each lesson has `after` (lessons to play first). A lesson where every game needs knees/elbows is marked `kneesElbows: "requires"`. |

Lessons are listed in `lessons.js` grouped by track, in the order the site shows them.
Each lesson: 3–5 games with a `why` each, `rounds` (at least 2 minutes), a `live` round and `feedback`.

Current lessons:

- **Fundamentals:** straights-and-loops ("Boxing"), kicks-and-defense ("Kickboxing"), hands-and-ties, shots-and-sprawls ("Takedowns and staying up"), balance-before-pound, every-phase
- **Fight craft:** angles-and-low-line, read-and-hide, strikes-meet-takedowns, sprawl-scramble-stand, fight-at-the-fence, shot-to-pound, top-and-bottom, clinch-strikes, phase-control

(`node scripts/check.js` prints the live list.)

## Where a new game goes

1. Lane by what the game is mostly about; `mma` when it joins two phases.
2. Level by what players need to already have.
3. Lesson:
   - Foundation, no knees/elbows, and it fills a gap in the basics → a Fundamentals lesson on that phase (keep each lesson at 3–5 games).
   - Otherwise → the Fight craft lesson with the same theme.
   - Nothing fits, or the lesson already has 5 games → propose a new lesson in the right track, with its `after`/`leadsTo` links, and add the matching `leadsTo` to the Fundamentals lessons that feed it.
4. Place the game in `games.js` inside its lane group: regular games by level, layers at the end of the lane.

## Removing, merging or renaming a game

Delete it from `games.js` (or keep the surviving slug), take it out of every lesson, and fix any text that names it. Add the old slug to `MOVED_GAMES` in `assets/app.js` so old links land on the game that replaced it. Update `docs/skill-map.md` if skill coverage changes.

## Adding a new kind of category

Example: a new track, or a new core idea.

1. Add it to `data/taxonomy.js`.
2. Make the site show it (`assets/app.js`, `assets/style.css`).
3. Add its rules to `scripts/check.js`, and its field to the editor form (`assets/editor.js`) if games or lessons get a new field.
4. Document it here and in `.claude/agents/cla-coach.md` if it changes how games are written.
5. Bump the `?v=` on changed assets in `index.html`.
