#!/usr/bin/env node
// Local editor for games and lessons.
//
//   node scripts/edit.js          then open http://localhost:4322
//
// Serves the site with an Edit panel (assets/editor.js). Save writes the change to
// data/games.js or data/lessons.js and runs scripts/check.js; if the check fails the
// file is put back and the errors are shown. Publish bumps the ?v= numbers in
// index.html, commits and pushes (GitHub Pages then deploys). Only listens on
// 127.0.0.1, and the live site never loads the editor.
"use strict";
const http = require("http");
const fs = require("fs");
const path = require("path");
const { spawnSync } = require("child_process");

const root = path.join(__dirname, "..");
const PORT = Number(process.env.PORT) || 4322;
// Inside WSL with NAT networking, a Windows browser can only reach servers that listen on
// all interfaces. WSL's NAT network is private to this PC, so that's still local-only.
function defaultHost() {
  if (!process.env.WSL_DISTRO_NAME) return "127.0.0.1";
  const mode = spawnSync("wslinfo", ["--networking-mode"], { encoding: "utf8" });
  return mode.status === 0 && mode.stdout.trim() === "nat" ? "0.0.0.0" : "127.0.0.1";
}
const HOST = process.env.HOST || defaultHost();
const FILES = {
  game: { file: "games.js", global: "ECO_GAMES" },
  lesson: { file: "lessons.js", global: "ECO_LESSONS" },
};
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".png": "image/png", ".jpg": "image/jpeg", ".svg": "image/svg+xml", ".ico": "image/x-icon", ".webp": "image/webp", ".woff2": "font/woff2" };

// ── Data files ───────────────────────────────────────────
function load(kind) {
  const { file, global } = FILES[kind];
  const p = path.join(root, "data", file);
  const src = fs.readFileSync(p, "utf8");
  const at = src.indexOf(`window.${global} =`);
  if (at < 0) throw new Error(`can't find window.${global} in ${file}`);
  const sandbox = { window: {} };
  new Function("window", src)(sandbox.window);
  return { p, src, header: src.slice(0, at), list: sandbox.window[global] };
}
const serialize = (d, kind) => `${d.header}window.${FILES[kind].global} = ${JSON.stringify(d.list, null, 2)};\n`;

function runCheck() {
  const r = spawnSync(process.execPath, [path.join(root, "scripts", "check.js")], { cwd: root, encoding: "utf8" });
  const out = (r.stdout || "") + (r.stderr || "");
  const section = (name) => { const m = out.match(new RegExp(`${name} \\(\\d+\\):\\n([\\s\\S]*?)(?:\\n\\n|$)`)); return m ? m[1].split("\n").map((s) => s.trim()).filter(Boolean) : []; };
  return { ok: r.status === 0, errors: section("Errors"), warnings: section("Warnings") };
}

function save(kind, slug, obj) {
  if (!FILES[kind]) throw new Error("unknown kind " + kind);
  if (!obj || typeof obj !== "object" || !obj.slug) throw new Error("missing object or slug");
  const d = load(kind);
  const i = d.list.findIndex((x) => x.slug === slug);
  if (i < 0) throw new Error(`no ${kind} with slug "${slug}"`);
  if (obj.slug !== slug && d.list.some((x) => x.slug === obj.slug)) throw new Error(`slug "${obj.slug}" is already used`);
  d.list[i] = obj;
  fs.writeFileSync(d.p, serialize(d, kind));
  const check = runCheck();
  if (!check.ok) fs.writeFileSync(d.p, d.src); // put it back
  return { saved: check.ok, ...check };
}

const git = (...args) => spawnSync("git", args, { cwd: root, encoding: "utf8" });
const DATA_PATHS = ["data/games.js", "data/lessons.js"];

function changedSlugs() {
  // Compare each data file with the last commit, by slug
  const out = [];
  for (const kind of Object.keys(FILES)) {
    const rel = "data/" + FILES[kind].file;
    const head = git("show", "HEAD:" + rel);
    if (head.status !== 0) continue;
    const w = {}; new Function("window", head.stdout)(w);
    const before = new Map((w[FILES[kind].global] || []).map((x) => [x.slug, JSON.stringify(x)]));
    for (const x of load(kind).list) if (before.get(x.slug) !== JSON.stringify(x)) out.push({ kind, slug: x.slug, name: x.name });
  }
  return out;
}

function status() {
  const changed = changedSlugs();
  const branch = git("rev-parse", "--abbrev-ref", "HEAD").stdout.trim();
  const other = git("status", "--porcelain").stdout.split("\n").filter((l) => l.trim() && !DATA_PATHS.some((p) => l.endsWith(p)));
  return { changed, branch, otherChanges: other };
}

function bumpVersions(files) {
  const p = path.join(root, "index.html");
  let html = fs.readFileSync(p, "utf8");
  for (const f of files) html = html.replace(new RegExp(`(data/${f.replace(".", "\\.")}\\?v=)(\\d+)`), (_, a, n) => a + (Number(n) + 1));
  fs.writeFileSync(p, html);
}

function publish(message) {
  const check = runCheck();
  if (!check.ok) return { ok: false, step: "check", ...check };
  const { changed, otherChanges } = status();
  if (otherChanges.some((l) => l.endsWith("index.html"))) return { ok: false, step: "index.html", output: "index.html has other uncommitted changes. Commit or undo them first." };
  if (!changed.length) return { ok: false, step: "nothing", output: "No unpublished edits." };
  const files = [...new Set(changed.map((c) => FILES[c.kind].file))];
  bumpVersions(files);
  const names = changed.map((c) => c.name).join(", ");
  const msg = (message && message.trim()) || `Edit ${names}`;
  const add = git("add", "index.html", ...files.map((f) => "data/" + f));
  if (add.status) return { ok: false, step: "git add", output: add.stderr };
  const commit = git("commit", "-m", msg + "\n\nEdited with scripts/edit.js: " + names);
  if (commit.status) return { ok: false, step: "git commit", output: commit.stdout + commit.stderr };
  const branch = git("rev-parse", "--abbrev-ref", "HEAD").stdout.trim();
  const push = git("push", "origin", branch);
  if (push.status) return { ok: false, step: "git push", output: "Committed but not pushed:\n" + push.stderr };
  return { ok: true, output: git("log", "-1", "--oneline").stdout.trim(), branch };
}

function discard() {
  const r = git("checkout", "--", ...DATA_PATHS);
  return { ok: r.status === 0, output: r.stderr };
}

// ── Server ───────────────────────────────────────────────
const EDITOR_TAGS = `<link rel="stylesheet" href="assets/editor.css"><script>window.ECO_EDIT = true;</script><script src="assets/editor.js"></script>`;

function readBody(req) {
  return new Promise((resolve, reject) => {
    let b = "";
    req.on("data", (c) => { b += c; if (b.length > 5e6) reject(new Error("too big")); });
    req.on("end", () => { try { resolve(b ? JSON.parse(b) : {}); } catch (e) { reject(e); } });
  });
}
function send(res, code, body, type = "application/json") {
  res.writeHead(code, { "Content-Type": type, "Cache-Control": "no-store" });
  res.end(typeof body === "string" || Buffer.isBuffer(body) ? body : JSON.stringify(body));
}

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, "http://localhost");
    if (url.pathname.startsWith("/api/")) {
      // Same-origin only: refuse requests made by other sites
      const origin = req.headers.origin;
      if (origin && origin !== `http://${req.headers.host}`) return send(res, 403, { error: "forbidden" });
      if (req.method === "GET" && url.pathname === "/api/status") return send(res, 200, status());
      if (req.method !== "POST") return send(res, 405, { error: "POST only" });
      const body = await readBody(req);
      if (url.pathname === "/api/save") return send(res, 200, save(body.kind, body.slug, body.obj));
      if (url.pathname === "/api/publish") return send(res, 200, publish(body.message));
      if (url.pathname === "/api/discard") return send(res, 200, discard());
      return send(res, 404, { error: "unknown action" });
    }
    let rel = decodeURIComponent(url.pathname);
    if (rel === "/") rel = "/index.html";
    const p = path.normalize(path.join(root, rel));
    if (!p.startsWith(root + path.sep) || rel.includes("/.")) return send(res, 404, "Not found", "text/plain");
    if (!fs.existsSync(p) || fs.statSync(p).isDirectory()) return send(res, 404, "Not found", "text/plain");
    let data = fs.readFileSync(p);
    const type = TYPES[path.extname(p)] || "application/octet-stream";
    if (rel === "/index.html") data = data.toString("utf8").replace("</body>", EDITOR_TAGS + "\n</body>");
    send(res, 200, data, type);
  } catch (e) {
    send(res, 500, { error: e.message });
  }
});
server.listen(PORT, HOST, () => {
  console.log(`Eco MMA editor: http://localhost:${PORT}  (Ctrl+C to stop)`);
  if (HOST === "0.0.0.0") {
    const ip = spawnSync("hostname", ["-I"], { encoding: "utf8" }).stdout.trim().split(/\s+/)[0];
    if (ip) console.log(`If localhost doesn't open from Windows, try http://${ip}:${PORT}`);
  }
});
