#!/usr/bin/env node
// Checks that every game, lesson, track and skill link is valid and that every
// game is filed somewhere. Run before every commit/deploy:  node scripts/check.js
// Exit code 1 = errors (don't deploy). Warnings are things to look at, not blockers.
"use strict";
const path = require("path");
const fs = require("fs");
const root = path.join(__dirname, "..");
global.window = {};
for (const f of ["taxonomy", "games", "lessons", "skills", "resources"]) require(path.join(root, "data", f + ".js"));
const { ECO_TAXONOMY: TAX, ECO_TRACKS: TRACKS, ECO_GAMES: GAMES, ECO_LESSONS: LESSONS, ECO_SKILLS: SKILLS } = window;

const errors = [], warnings = [];
const err = (m) => errors.push(m), warn = (m) => warnings.push(m);
const isStr = (x) => typeof x === "string" && x.trim().length > 0;
const isStrArr = (x) => Array.isArray(x) && x.every(isStr);

const skillIds = new Set(SKILLS.groups.flatMap((g) => g.skills.map((s) => s.id)));
const trackIds = TRACKS.map((t) => t.id);
const gameBySlug = new Map();
const lessonBySlug = new Map();

// ── Games ────────────────────────────────────────────────
GAMES.forEach((g, i) => {
  const id = g.slug || `games[${i}]`;
  if (!isStr(g.slug) || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(g.slug)) err(`${id}: slug must be lowercase-with-dashes`);
  if (gameBySlug.has(g.slug)) err(`${id}: duplicate game slug`);
  gameBySlug.set(g.slug, g);
  if (!isStr(g.name)) err(`${id}: missing name`);
  if (!TAX.disciplines[g.discipline]) err(`${id}: unknown discipline "${g.discipline}" (see data/taxonomy.js)`);
  if (g.external) { if (!isStr(g.external)) err(`${id}: external must be a URL`); return; }

  if (!TAX.levels[g.level]) err(`${id}: unknown level "${g.level}"`);
  for (const k of g.core || []) if (!TAX.core[k]) err(`${id}: unknown core idea "${k}"`);
  if (!(g.core || []).length) err(`${id}: needs at least one core idea`);
  for (const w of g.weapons || []) if (!TAX.weapons.includes(w)) err(`${id}: unknown weapon "${w}"`);
  for (const f of ["setup", "problem", "scoring", "reset", "mmaLink"]) if (!isStr(g[f])) err(`${id}: missing ${f}`);
  for (const f of ["rules", "variations", "keyBehaviours", "tags", "weapons"]) if (!isStrArr(g[f]) || !g[f].length) err(`${id}: ${f} must be a non-empty list of strings`);
  for (const side of ["a", "b"]) for (const f of ["task", "constraints", "win"]) if (!isStr(g[side]?.[f])) err(`${id}: missing ${side}.${f}`);

  // Safety rules
  const ke = g.kneesElbows;
  if (!ke || !["none", "variant", "requires"].includes(ke.status)) err(`${id}: kneesElbows.status must be none, variant or requires`);
  else if (ke.status !== "none" && !isStr(ke.note)) err(`${id}: kneesElbows "${ke.status}" needs a note`);
  const usesKE = (g.weapons || []).some((w) => w === "knees" || w === "elbows");
  if (usesKE && ke?.status === "none") err(`${id}: weapons include knees/elbows but kneesElbows.status is "none"`);
  if ("headContact" in g) err(`${id}: remove headContact. The site has no head-contact versions`);
  // Games are for two partners training on their own. No coach notes, and no rule that needs a coach to run it.
  if ("coachNotes" in g) err(`${id}: remove coachNotes. The site is written for players without a coach`);
  if (JSON.stringify(g).match(/\bcoach/i)) warn(`${id}: mentions a coach. Games should run with just the two players (use a timer, cards or the players' own calls)`);
  const headLines = [g.setup, g.scoring, ...(g.rules || []), ...(g.variations || []), g.a?.task, g.b?.task].filter(isStr);
  if (headLines.some((t) => /\b(to|touch(es)?|tap(s)?|hit(s)?|on) the (head|face|forehead)\b/i.test(t) && !/\b(no|never|not)\b/i.test(t))) warn(`${id}: text may describe head contact; the site has none`);

  // Optional video: a YouTube URL, or { url, start, end, caption }
  if ("video" in g) {
    const v = g.video, url = typeof v === "string" ? v : v?.url;
    const ok = isStr(url) && /^https:\/\/(www\.|m\.)?(youtube\.com\/(watch\?(.*&)?v=|shorts\/|embed\/|live\/)|youtu\.be\/)[\w-]{11}/.test(url);
    if (!ok) err(`${id}: video must be a YouTube link (youtube.com/watch?v=…, youtu.be/…, /shorts/…), or { url, caption }`);
    if (isStr(url) && /youtube\.com\/clip\//.test(url)) err(`${id}: YouTube Clip links can't be embedded. Use the normal video link with "start" and "end" times instead`);
    if (v && typeof v === "object" && "caption" in v && !isStr(v.caption)) err(`${id}: video.caption must be text`);
    if (v && typeof v === "object") {
      const secs = (t) => typeof t === "number" ? t : !isStr(t) ? NaN : (m => m ? m.slice(1).reduce((a, x) => a * 60 + +(x || 0), 0) : NaN)(t.trim().match(/^(?:(\d+):)?(\d+):(\d{1,2})$/) || (/^\d+$/.test(t.trim()) ? [0, 0, 0, t.trim()] : null));
      for (const k of ["start", "end"]) if (k in v && !(secs(v[k]) >= 0)) err(`${id}: video.${k} must be a time like "1:35" or a number of seconds`);
      if ("start" in v && "end" in v && secs(v.end) <= secs(v.start)) err(`${id}: video.end must come after video.start`);
    }
  }

  // Skills
  if (!(g.skills || []).length) warn(`${id}: no main-focus skills`);
  for (const s of [...(g.skills || []), ...(g.alsoTrains || [])]) if (!skillIds.has(s)) err(`${id}: unknown skill id "${s}"`);
  for (const f of ["layer", "continuous"]) if (f in g && typeof g[f] !== "boolean") err(`${id}: ${f} must be true/false`);
});

// Games must stay grouped by lane in taxonomy order (the site relies on it for prev/next)
const laneSeq = GAMES.map((g) => TAX.order.indexOf(g.discipline));
for (let i = 1; i < laneSeq.length; i++) if (laneSeq[i] < laneSeq[i - 1]) { err(`games order: "${GAMES[i].slug}" is out of lane order (${TAX.order.join(" → ")})`); break; }

// ── Lessons and tracks ───────────────────────────────────
if (new Set(trackIds).size !== trackIds.length) err("tracks: duplicate track id");
for (const t of TRACKS) if (!isStr(t.id) || !isStr(t.name) || !isStr(t.blurb)) err(`track ${t.id}: needs id, name and blurb`);

LESSONS.forEach((l, i) => {
  const id = "lesson " + (l.slug || i);
  if (lessonBySlug.has(l.slug)) err(`${id}: duplicate lesson slug`);
  lessonBySlug.set(l.slug, l);
});
LESSONS.forEach((l) => {
  const id = "lesson " + l.slug;
  for (const f of ["name", "theme", "rounds", "live", "feedback"]) if (!isStr(l[f])) err(`${id}: missing ${f}`);
  if (!TAX.disciplines[l.discipline]) err(`${id}: unknown discipline "${l.discipline}"`);
  if (!TAX.levels[l.level]) err(`${id}: unknown level "${l.level}"`);
  if (!trackIds.includes(l.track)) err(`${id}: track "${l.track}" isn't in ECO_TRACKS`);
  if (!(l.games || []).length) err(`${id}: has no games`);
  const games = (l.games || []).map((s) => {
    if (!isStr(s.why)) err(`${id}: game "${s.slug}" needs a why`);
    const g = gameBySlug.get(s.slug);
    if (!g) err(`${id}: unknown game "${s.slug}"`);
    else if (g.external) err(`${id}: "${s.slug}" is an external link card, not a game`);
    return g;
  }).filter(Boolean);
  for (const x of [...(l.after || []), ...(l.leadsTo || [])]) if (!lessonBySlug.has(x)) err(`${id}: links to unknown lesson "${x}"`);
  if (l.kneesElbows && l.kneesElbows !== "requires") err(`${id}: kneesElbows can only be "requires"`);
  const requiresKE = games.filter((g) => g.kneesElbows?.status === "requires");
  if (requiresKE.length === games.length && games.length && l.kneesElbows !== "requires") err(`${id}: every game needs knees/elbows, so mark the lesson kneesElbows: "requires"`);

  if (l.track === "fundamentals") {
    for (const g of games) {
      if (g.level !== "foundation") err(`${id}: Fundamentals lessons use foundation games only ("${g.slug}" is ${g.level})`);
      if (g.kneesElbows?.status !== "none") err(`${id}: Fundamentals lessons can't need knees/elbows ("${g.slug}" is ${g.kneesElbows?.status})`);
    }
    if (!isStr(l.context)) err(`${id}: Fundamentals lessons need context (why it matters in a fight)`);
    if (!(l.leadsTo || []).length) err(`${id}: Fundamentals lessons need leadsTo (Fight craft lessons it leads into)`);
    for (const x of l.leadsTo || []) if (lessonBySlug.get(x) && lessonBySlug.get(x).track === "fundamentals") warn(`${id}: leadsTo "${x}" is also in Fundamentals`);
  }
  if (l.track === "fightcraft" && !(l.after || []).length) err(`${id}: Fight craft lessons need after (lessons to play first)`);
});

// Lessons stay grouped by track in track order (the site shows them in file order)
const trackSeq = LESSONS.map((l) => trackIds.indexOf(l.track));
for (let i = 1; i < trackSeq.length; i++) if (trackSeq[i] < trackSeq[i - 1]) { err(`lessons order: "${LESSONS[i].slug}" is out of track order`); break; }

// ── Coverage: every game must be filed somewhere ─────────
const inLessons = new Map();
for (const l of LESSONS) for (const s of l.games) inLessons.set(s.slug, [...(inLessons.get(s.slug) || []), l]);
for (const g of GAMES) {
  if (g.external) continue;
  const ls = inLessons.get(g.slug) || [];
  if (!g.layer && !ls.length) err(`${g.slug}: not in any lesson. Every game must be filed in a track (layers excepted)`);
  if (g.layer && !ls.length) {
    const mentioned = LESSONS.some((l) => (l.live + " " + l.theme + " " + l.games.map((x) => x.why).join(" ")).includes(g.name));
    if (!mentioned) warn(`${g.slug}: layer isn't used or mentioned in any lesson`);
  }
}
for (const grp of SKILLS.groups) for (const s of grp.skills) {
  if (s.priority === "later" || s.linkOut) continue;
  const n = GAMES.filter((g) => (g.skills || []).includes(s.id)).length;
  if (!n) warn(`skill ${s.id} (${s.priority}): no game has it as a main focus`);
}

// ── The page loads every data file ───────────────────────
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
for (const f of fs.readdirSync(path.join(root, "data"))) if (f.endsWith(".js") && !html.includes(`data/${f}`)) err(`index.html doesn't load data/${f}`);

// ── Report ───────────────────────────────────────────────
const playable = GAMES.filter((g) => !g.external);
console.log(`Games: ${playable.length} (${playable.filter((g) => g.layer).length} layers)  Lessons: ${LESSONS.length}  ` +
  TRACKS.map((t) => `${t.name}: ${LESSONS.filter((l) => l.track === t.id).length}`).join("  "));
for (const t of TRACKS) console.log(`  ${t.name}: ` + LESSONS.filter((l) => l.track === t.id).map((l) => l.slug).join(", "));
if (warnings.length) console.log(`\nWarnings (${warnings.length}):\n  ` + warnings.join("\n  "));
if (errors.length) { console.log(`\nErrors (${errors.length}):\n  ` + errors.join("\n  ")); process.exit(1); }
console.log("\nOK: no errors.");
