# Eco MMA

Constraint games and lesson plans for learning MMA: striking (kickboxing/Muay Thai for MMA), grappling, ground fighting, and the transitions between them. Pure BJJ links out to [Slime Mold Grappling](https://slimemoldgrappling.com/).

## Run it

It's a static site with no build step and no dependencies.

```sh
python3 -m http.server 4321
# open http://localhost:4321
```

## Add content

- **Games:** `data/games.js`. One object per game. Required safety fields:
  - `headContact`: `null`, or a description of the *optional* advanced head-contact version. Base rules never include head contact.
  - `kneesElbows.status`: `none`, `variant` (with a `note` describing a version without knees/elbows), or `requires` (players who don't train them should skip).
- **Skills:** `data/skills.js`, generated from `docs/skill-map.md` (86 perception–action problems with priorities). Games reference them with `skills` (main focus) and `alsoTrains` (secondary).
- **Layers:** games with `layer: true` are extra rules you add on top of another game.
- **Lesson plans:** `data/lessons.js`. An ordered list of game slugs, each with a `why`, plus a closing live round. Every lesson belongs to a track (`ECO_TRACKS`):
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
```
