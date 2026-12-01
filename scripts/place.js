#!/usr/bin/env node
// Insert or replace games and lessons in the data files, in the right place.
//
//   node scripts/place.js --game new-game.json      one game object or an array
//   node scripts/place.js --lesson new-lesson.json  one lesson object or an array
//
// Games: an existing slug is replaced in place (a refinement). A new game goes in its
// lane group, after the other games of the same level (layers stay at the end of the lane).
// Lessons: an existing slug is replaced in place. A new lesson goes at the end of its track.
// Run `node scripts/check.js` afterwards.
"use strict";
const fs = require("fs");
const path = require("path");
const root = path.join(__dirname, "..");
global.window = {};
require(path.join(root, "data", "taxonomy.js"));
const TAX = window.ECO_TAXONOMY, TRACKS = window.ECO_TRACKS;

function load(file, global) {
  const p = path.join(root, "data", file);
  const src = fs.readFileSync(p, "utf8");
  const at = src.indexOf(`window.${global} =`);
  if (at < 0) throw new Error(`${file}: can't find window.${global}`);
  delete window[global];
  require(p);
  return { p, header: src.slice(0, at), list: window[global] };
}
const save = ({ p, header, list }, global) => fs.writeFileSync(p, `${header}window.${global} = ${JSON.stringify(list, null, 2)};\n`);
const readItems = (f) => { const x = JSON.parse(fs.readFileSync(f, "utf8")); return Array.isArray(x) ? x : [x]; };

const args = process.argv.slice(2);
const report = [];
for (let i = 0; i < args.length; i += 2) {
  const flag = args[i], file = args[i + 1];
  if (!file) throw new Error(`${flag} needs a JSON file`);
  if (flag === "--game") {
    const data = load("games.js", "ECO_GAMES");
    for (const g of readItems(file)) {
      const old = data.list.findIndex((x) => x.slug === g.slug);
      if (old >= 0) { data.list[old] = g; report.push(`replaced game ${g.slug}`); continue; }
      if (!TAX.disciplines[g.discipline]) throw new Error(`${g.slug}: unknown discipline ${g.discipline}`);
      const lane = TAX.order.indexOf(g.discipline);
      const lv = Object.keys(TAX.levels).indexOf(g.level);
      const rank = (x) => [TAX.order.indexOf(x.discipline), x.external ? 2 : x.layer ? 1 : 0, Object.keys(TAX.levels).indexOf(x.level)];
      const me = [lane, g.layer ? 1 : 0, lv];
      const gt = (a, b) => a[0] - b[0] || a[1] - b[1] || a[2] - b[2];
      let at = data.list.findIndex((x) => gt(rank(x), me) > 0);
      if (at < 0) at = data.list.length;
      data.list.splice(at, 0, g);
      report.push(`added game ${g.slug} (${g.discipline}, ${g.level}${g.layer ? ", layer" : ""}) at position ${at + 1}`);
    }
    save(data, "ECO_GAMES");
  } else if (flag === "--lesson") {
    const data = load("lessons.js", "ECO_LESSONS");
    for (const l of readItems(file)) {
      const old = data.list.findIndex((x) => x.slug === l.slug);
      if (old >= 0) { data.list[old] = l; report.push(`replaced lesson ${l.slug}`); continue; }
      const ti = TRACKS.findIndex((t) => t.id === l.track);
      if (ti < 0) throw new Error(`${l.slug}: unknown track ${l.track}`);
      let at = data.list.findIndex((x) => TRACKS.findIndex((t) => t.id === x.track) > ti);
      if (at < 0) at = data.list.length;
      data.list.splice(at, 0, l);
      report.push(`added lesson ${l.slug} at the end of ${TRACKS[ti].name}`);
    }
    save(data, "ECO_LESSONS");
  } else throw new Error(`unknown flag ${flag}`);
}
console.log(report.join("\n") || "Nothing to do. Usage: node scripts/place.js --game file.json [--lesson file.json]");
