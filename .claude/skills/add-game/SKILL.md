---
name: add-game
description: Add, create or refine Eco MMA games end to end. Gets the game designed or refined by the cla-coach agent when needed, files it in the right lane, level and lesson track, keeps docs/site-structure.md current, runs the checks, and deploys. Use whenever the user wants a game added to the site, wants an existing game changed, gives a game idea, or asks to file, organize or re-track games.
---

# Add a game

You own the full path from idea to live site. The `cla-coach` agent is the game designer; you are the editor who files, checks and ships. Never leave a game half-filed: a game isn't done until it's in a lesson, the check passes and it's deployed.

## 0. Load the map

Before anything else:

1. Read `docs/site-structure.md`. It is the registry of every category, track and filing rule.
2. Run `node scripts/check.js`. If it already fails, tell the user and fix or flag it before adding more.
3. If the user names a game that might already exist, search `data/games.js` by slug and name.

## 1. Decide who writes the game

| The user gives you | Do this |
|---|---|
| A rough idea ("a game for the jab vs the low kick") | Ask `cla-coach` to **create** it. |
| An existing game plus a change or complaint | Ask `cla-coach` to **refine** it. |
| A fully written game (all the fields, or a doc to convert) | Convert it to the schema yourself. Ask `cla-coach` to review it only if it breaks a site rule (any head contact, no problem for player B, rounds under 2 minutes) or the user asked for feedback. |
| Something only about filing ("put X in Fundamentals") | No coach. Go to step 3. |
| A video for a game ("add this YouTube link to Loosy Goosey") | No coach. Set the game's `video` to the URL (or `{ "url", "start", "end", "caption" }` for a clip or a caption), run the check, then steps 5–7. |

If you can't tell whether the user wants their game used word for word or improved, ask one short question. Otherwise don't ask; choose and say what you chose.

### Prompt for cla-coach

Use the Agent tool with `subagent_type: "cla-coach"`. Give it everything; it starts cold:

- What to make or change, in the user's words, plus anything they said about level, lane or players.
- For a refinement: the current game object (copy it from `data/games.js`).
- The neighbours: slugs and problems of the 3–6 closest existing games, so it doesn't duplicate one.
- The skill ids it can use (from `data/skills.js`), pointing at gaps if `scripts/check.js` warned about any.
- The output contract: "Write the finished game(s) as JSON (one object or an array) in the exact schema of `data/games.js` to `<scratchpad>/new-games.json`. Don't edit files in `data/`. Reply with a 2–3 line summary of each game and anything you weren't sure about."

The coach's own instructions cover the coaching rules: no head contact at all, knees and elbows called out, both players learning, continuous play where it fits, rounds of 2+ minutes, named positions.

## 2. Check the game yourself

Read every game you're about to add, all of it. Look for:

- Required fields and valid values (lane, level, core, weapons and skill ids from `data/taxonomy.js` and `data/skills.js`).
- No head contact anywhere: no `headContact` field, no head-contact variations, and the rules say "No head contact."
- No coach needed: no `coachNotes` field, nothing that needs a coach or third person to run, and safety points (pair by size, keep power low) in the setup or rules.
- `kneesElbows` is right for the weapons (`requires` or `variant` with a note if knees or elbows appear).
- Both players have a real task and a way to win.
- The writing matches the site: plain, short sentences, sentence case, "Harder:" / "Easier:" variations.

Fix small things yourself. Send real design problems back to `cla-coach` (via SendMessage if it's still running, or a new prompt).

## 3. File it

Follow "Where a new game goes" in `docs/site-structure.md`:

1. Insert or replace the game: `node scripts/place.js --game <scratchpad>/new-games.json`.
2. Put it in at least one lesson (layers excepted), in the right track:
   - Foundation, no knees/elbows, fills a gap in the basics → a Fundamentals lesson.
   - Otherwise → the Fight craft lesson with that theme.
   - No lesson fits, or the lesson already has 5 games → write a new lesson (all the fields in the registry, with `after` or `context`/`leadsTo`), add it with `node scripts/place.js --lesson <file>`, and link it from the lessons that lead into it.
   - Give every game a `why` that says how it follows the game before it.
3. If the game fills a skill gap, say so; if it covers a skill with no games, check `docs/skill-map.md` and update its coverage notes.
4. Run `node scripts/check.js`. Fix every error. Read the warnings and fix the ones this change caused.

## 4. Keep the registry current

If this change added anything new to how the site is organized (a track, a lane, a core idea, a weapon, a lesson, a new field), follow "Adding a new kind of category" in `docs/site-structure.md`: update `data/taxonomy.js`, the site, `scripts/check.js`, and the registry, so the next run knows about it. At minimum, update the "Current lessons" list when lessons change.

## 5. Look at it

If the local server isn't running, start it in the background: `python3 -m http.server 4321 --bind 127.0.0.1`. With the Playwright tools, open the new game page and each lesson you changed at 390px and 1440px wide. Check for: no horizontal overflow, no "undefined" in the text, the game appearing under "Used in" and in the lesson. Bump the `?v=` in `index.html` on every file you changed in `assets/` or `data/` (GitHub Pages lets browsers cache files for 10 minutes, and an old `games.js` with a new `lessons.js` breaks lesson pages). The local Python server lets the browser cache `data/*.js`, so a new game can show "Page not found" locally: first run `fetch('data/games.js', {cache: 'reload'})` (and the same for `data/lessons.js`) in the page, then reload. The `?v=` bump keeps the live site from mixing old and new files.

## 6. Ship it

The user set this skill up to deploy, so deploy unless they said not to this time:

1. `git add` the changed files and commit with a message naming the games and where they were filed.
2. `git push origin main`. The site is on GitHub Pages, built from the root of `main`, so the push is the deploy.
3. Wait for the build: `gh api repos/ypeikes18/eco-mma/pages/builds/latest --jq '{status,commit}'` until `status` is `built` and `commit` is the one you pushed (usually under a minute; `errored` means stop and report).
4. Confirm the live file has the new slug, skipping caches: `curl -s "https://ypeikes18.github.io/eco-mma/data/games.js?nocache=$(date +%s)" | grep -c '"<slug>"'`.

If anything fails, stop and report it with the output; don't claim it's live.

## 7. Report

Tell the user, briefly:

- each game: name, lane, level, one line on the problem;
- where it's filed (track → lesson, position), and any lesson you created or changed;
- anything the coach wasn't sure about, or that you changed in its draft;
- the live link: `https://ypeikes18.github.io/eco-mma/#/games/<slug>`.
