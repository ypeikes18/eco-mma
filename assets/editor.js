// Local editor panel. Only loaded by scripts/edit.js (never on the live site).
// Edits the game or lesson on the current page; the page redraws as you type.
(() => {
  "use strict";
  if (!window.ECO_EDIT) return;

  const TAX = window.ECO_TAXONOMY, TRACKS = window.ECO_TRACKS || [];
  const GAMES = window.ECO_GAMES, LESSONS = window.ECO_LESSONS, SKILLS = window.ECO_SKILLS;
  const clone = (x) => JSON.parse(JSON.stringify(x));

  // ── Tiny DOM helper ─────────────────────────────────────
  function h(tag, attrs = {}, ...kids) {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v == null || v === false) continue;
      if (k.startsWith("on")) el.addEventListener(k.slice(2), v);
      else if (k === "class") el.className = v;
      else if (k in el && k !== "list") el[k] = v;
      else el.setAttribute(k, v === true ? "" : v);
    }
    for (const kid of kids.flat()) if (kid != null && kid !== false) el.append(kid.nodeType ? kid : String(kid));
    return el;
  }
  const autoSize = (ta) => { ta.style.height = "auto"; ta.style.height = ta.scrollHeight + 2 + "px"; };

  // ── State ───────────────────────────────────────────────
  let cur = null; // { kind, list, index, slug, original, draft }
  let dirty = false;
  let lastHash = location.hash;
  let redrawTimer = null;

  const panel = h("aside", { class: "ed-panel", "aria-label": "Editor" });
  const openBtn = h("button", { class: "ed-open", type: "button", onclick: () => openPanel() }, "Edit");
  const bar = h("div", { class: "ed-bar" });
  document.body.append(panel, openBtn, bar);

  function route() {
    const m = location.hash.match(/^#\/(games|lessons)\/([^/?]+)/);
    if (!m) return null;
    const kind = m[1] === "games" ? "game" : "lesson";
    const list = kind === "game" ? GAMES : LESSONS;
    const slug = decodeURIComponent(m[2]);
    const index = list.findIndex((x) => x.slug === slug);
    if (index < 0 || list[index].external) return null;
    return { kind, list, index, slug };
  }

  function changed() {
    dirty = true;
    panel.querySelector(".ed-save").disabled = false;
    setMsg("Unsaved changes. The page shows them as you type.", "warn");
    clearTimeout(redrawTimer);
    redrawTimer = setTimeout(redraw, 120);
  }

  // Redraw the page. On a lesson page, keep the rules of the game being edited open.
  function redraw() {
    if (window.ECO_RENDER) window.ECO_RENDER();
    if (cur && cur.kind === "game") {
      const link = document.querySelector(`.sequence a[href="#/games/${CSS.escape(cur.slug)}"]`);
      const peek = link && link.closest("li")?.querySelector("details.peek");
      if (peek) peek.open = true;
    }
  }

  const gameTarget = (slug) => {
    const index = GAMES.findIndex((g) => g.slug === slug);
    return index < 0 ? null : { kind: "game", list: GAMES, index, slug };
  };
  // Edit a game from a lesson page, then come back to the lesson
  function editGameFromLesson(slug) {
    const back = route();
    if (cur && !closePanel(true)) return;
    openPanel(gameTarget(slug), back && back.kind === "lesson" ? back : null);
  }

  // ── Field builders (each reads and writes cur.draft) ────
  const get = (path) => path.split(".").reduce((o, k) => (o == null ? o : o[k]), cur.draft);
  function set(path, value) {
    const keys = path.split(".");
    let o = cur.draft;
    for (const k of keys.slice(0, -1)) o = o[k] = o[k] && typeof o[k] === "object" ? o[k] : {};
    const last = keys[keys.length - 1];
    if (value === undefined) delete o[last]; else o[last] = value;
    changed();
  }
  const field = (label, hint, control) => h("div", { class: "ed-field" }, h("label", {}, label, hint ? h("small", {}, hint) : null), control);

  function text(path, label, hint, { optional = false } = {}) {
    const input = h("input", { type: "text", value: get(path) || "", oninput: (e) => set(path, optional && !e.target.value.trim() ? undefined : e.target.value) });
    return field(label, hint, input);
  }
  function area(path, label, hint, { optional = false } = {}) {
    const ta = h("textarea", { rows: 2, value: get(path) || "" });
    ta.addEventListener("input", () => { autoSize(ta); set(path, optional && !ta.value.trim() ? undefined : ta.value); });
    requestAnimationFrame(() => autoSize(ta));
    return field(label, hint, ta);
  }
  function select(path, label, options, hint) {
    const sel = h("select", { onchange: (e) => set(path, e.target.value) }, options.map(([v, t]) => h("option", { value: v, selected: get(path) === v }, t)));
    return field(label, hint, sel);
  }
  function check(path, label, hint) {
    const box = h("input", { type: "checkbox", checked: !!get(path), onchange: (e) => set(path, e.target.checked ? true : undefined) });
    return h("div", { class: "ed-field ed-check" }, h("label", {}, box, " ", label, hint ? h("small", {}, hint) : null));
  }
  function multi(path, label, options, hint) {
    const chosen = new Set(get(path) || []);
    const boxes = options.map(([v, t]) => h("label", { class: "ed-chip" }, h("input", {
      type: "checkbox", checked: chosen.has(v),
      onchange: (e) => { e.target.checked ? chosen.add(v) : chosen.delete(v); set(path, options.map(([o]) => o).filter((o) => chosen.has(o))); },
    }), " ", t));
    return field(label, hint, h("div", { class: "ed-chips" }, boxes));
  }
  // A list of strings: one textarea per item, with move/remove buttons
  function list(path, label, hint) {
    const wrap = h("div", { class: "ed-list" });
    const draw = () => {
      const arr = get(path) || [];
      wrap.replaceChildren(...arr.map((v, i) => {
        const ta = h("textarea", { rows: 1, value: v });
        ta.addEventListener("input", () => { autoSize(ta); arr[i] = ta.value; set(path, arr); });
        requestAnimationFrame(() => autoSize(ta));
        return h("div", { class: "ed-item" }, ta, itemButtons(arr, i, path, draw));
      }), h("button", { type: "button", class: "ed-add", onclick: () => { set(path, [...arr, ""]); draw(); wrap.querySelectorAll("textarea")[arr.length]?.focus(); } }, "+ Add"));
    };
    draw();
    return field(label, hint, wrap);
  }
  function itemButtons(arr, i, path, draw) {
    const move = (d) => { const j = i + d; if (j < 0 || j >= arr.length) return; [arr[i], arr[j]] = [arr[j], arr[i]]; set(path, arr); draw(); };
    return h("span", { class: "ed-item-btns" },
      h("button", { type: "button", title: "Move up", "aria-label": "Move up", onclick: () => move(-1) }, "↑"),
      h("button", { type: "button", title: "Move down", "aria-label": "Move down", onclick: () => move(1) }, "↓"),
      h("button", { type: "button", title: "Remove", "aria-label": "Remove", onclick: () => { arr.splice(i, 1); set(path, arr); draw(); } }, "✕"));
  }
  const section = (title, ...kids) => h("details", { class: "ed-sec", open: true }, h("summary", {}, title), ...kids);

  // ── Game form ───────────────────────────────────────────
  function skillOptions() {
    return (SKILLS?.groups || []).flatMap((g) => g.skills.filter((s) => !s.linkOut).map((s) => [s.id, `${s.name}`]));
  }
  function videoField() {
    const v = cur.draft.video;
    const o = typeof v === "object" && v ? v : {};
    const url = typeof v === "string" ? v : o.url || "", cap = o.caption || "";
    const write = () => {
      const u = urlIn.value.trim(), c = capIn.value.trim(), s = startIn.value.trim(), e = endIn.value.trim();
      if (!u) return set("video", undefined);
      if (!c && !s && !e) return set("video", u);
      const out = { url: u };
      if (s) out.start = s;
      if (e) out.end = e;
      if (c) out.caption = c;
      set("video", out);
    };
    const startIn = h("input", { type: "text", value: o.start ?? "", placeholder: "Start, e.g. 1:35", oninput: write });
    const endIn = h("input", { type: "text", value: o.end ?? "", placeholder: "End, e.g. 2:10", oninput: write });
    const urlIn = h("input", { type: "url", value: url, placeholder: "https://www.youtube.com/watch?v=…", oninput: write });
    const capIn = h("input", { type: "text", value: cap, placeholder: "Optional caption", oninput: write });
    return field("YouTube video", "Optional. Shown at the top of the game page. To show just a clip, add a start and end time (minutes:seconds). YouTube's own Clip links (youtube.com/clip/…) can't be embedded: use the normal video link.",
      h("div", { class: "ed-stack" }, urlIn, h("div", { class: "ed-times" }, startIn, endIn), capIn));
  }
  function gameForm() {
    const d = cur.draft;
    const ke = select("kneesElbows.status", "Knees and elbows", [["none", "None needed"], ["variant", "Optional (works without them)"], ["requires", "Required"]]);
    return [
      section("Basics",
        text("name", "Name"),
        area("problem", "The problem", "One or two sentences at the top of the page."),
        select("discipline", "Lane", TAX.order.filter((k) => k !== "bjj").map((k) => [k, TAX.disciplines[k].name])),
        select("level", "Level", Object.entries(TAX.levels)),
        multi("core", "Core ideas", Object.entries(TAX.core)),
        multi("weapons", "Weapons", TAX.weapons.map((w) => [w, w])),
        check("continuous", "Continuous", "Play goes on through points."),
        check("layer", "Layer", "Rules added on top of another game."),
        videoField()),
      section("How to play",
        area("setup", "Setup"),
        area("a.task", "Player A: task"), area("a.constraints", "Player A: constraints"), area("a.win", "Player A: win"),
        area("b.task", "Player B: task"), area("b.constraints", "Player B: constraints"), area("b.win", "Player B: win"),
        list("rules", "Rules", "Keep \"No head contact.\" in striking games."),
        area("scoring", "Scoring"),
        area("reset", d.continuous ? "Continuous (what happens after a point)" : "Reset")),
      section("Variations and what it builds",
        list("variations", "Make it easier or harder", "Start with \"Easier:\" or \"Harder:\"."),
        list("keyBehaviours", "What this game builds"),
        area("mmaLink", "Toward MMA"),
        ke,
        area("kneesElbows.note", "Knees and elbows note", "Needed unless \"None needed\". For optional: the version without them. For required: who should skip.", { optional: true })),
      section("Skills, tags and credit",
        multi("skills", "Main skills", skillOptions()),
        multi("alsoTrains", "Also trains", skillOptions()),
        list("tags", "Tags"),
        text("attribution", "Credit", "Optional. Where the game comes from.", { optional: true })),
    ];
  }

  // ── Lesson form ─────────────────────────────────────────
  function lessonGames() {
    const wrap = h("div", { class: "ed-list" });
    const opts = GAMES.filter((g) => !g.external).map((g) => [g.slug, g.name]).sort((a, b) => a[1].localeCompare(b[1]));
    const draw = () => {
      const arr = cur.draft.games;
      wrap.replaceChildren(...arr.map((s, i) => {
        const sel = h("select", { onchange: (e) => { s.slug = e.target.value; set("games", arr); } }, opts.map(([v, t]) => h("option", { value: v, selected: v === s.slug }, t)));
        const ta = h("textarea", { rows: 1, value: s.why || "", placeholder: "Why this game, after the one before" });
        ta.addEventListener("input", () => { autoSize(ta); s.why = ta.value; set("games", arr); });
        requestAnimationFrame(() => autoSize(ta));
        const editGame = h("button", { type: "button", class: "ed-link", onclick: () => editGameFromLesson(s.slug) }, "Edit this game's rules");
        return h("div", { class: "ed-item ed-item-game" }, h("div", { class: "ed-stack" }, sel, ta, editGame), itemButtons(arr, i, "games", draw));
      }), h("button", { type: "button", class: "ed-add", onclick: () => { arr.push({ slug: opts[0][0], why: "" }); set("games", arr); draw(); } }, "+ Add a game"));
    };
    draw();
    return field("Games, in order", "Fundamentals: foundation games only, none needing knees or elbows.", wrap);
  }
  function lessonForm() {
    const others = LESSONS.filter((l) => l.slug !== cur.slug).map((l) => [l.slug, l.name]);
    const keBox = h("input", { type: "checkbox", checked: cur.draft.kneesElbows === "requires", onchange: (e) => set("kneesElbows", e.target.checked ? "requires" : undefined) });
    return [
      section("Basics",
        text("name", "Name"),
        area("theme", "Theme"),
        select("track", "Track", TRACKS.map((t) => [t.id, t.name])),
        select("discipline", "Lane", TAX.order.filter((k) => k !== "bjj").map((k) => [k, TAX.disciplines[k].name])),
        select("level", "Level", Object.entries(TAX.levels)),
        h("div", { class: "ed-field ed-check" }, h("label", {}, keBox, " Needs knees and elbows", h("small", {}, "Every game in it uses them.")))),
      section("Games", lessonGames()),
      section("Session",
        area("rounds", "Rounds"),
        area("live", "Live round"),
        area("feedback", "Talk it through")),
      section("Where it fits",
        area("context", "Why it matters in a fight", "Fundamentals lessons need this.", { optional: true }),
        multi("leadsTo", "Leads to", others, "Fundamentals: the Fight craft lessons it leads into."),
        multi("after", "Play these first", others, "Fight craft lessons need at least one.")),
    ];
  }

  // ── Panel ───────────────────────────────────────────────
  let msgEl = null;
  function setMsg(text, tone = "", items = []) {
    if (!msgEl) return;
    msgEl.className = "ed-msg " + (tone ? "ed-" + tone : "");
    msgEl.replaceChildren(text, items.length ? h("ul", {}, items.map((x) => h("li", {}, x))) : "");
  }

  function openPanel(target, returnTo = null) {
    const r = target || route();
    if (!r) return;
    cur = { ...r, returnTo, original: clone(r.list[r.index]) };
    cur.draft = r.list[r.index] = clone(cur.original);
    dirty = false;
    msgEl = h("div", { class: "ed-msg" });
    panel.replaceChildren(
      h("div", { class: "ed-head" },
        h("div", {}, h("strong", {}, cur.returnTo ? `Editing ${cur.draft.name}` : `Editing this ${cur.kind}`), h("span", { class: "ed-slug" }, cur.returnTo ? "a game in this lesson" : cur.slug)),
        h("div", { class: "ed-actions" },
          cur.returnTo ? h("button", { type: "button", onclick: () => { const back = cur.returnTo; if (closePanel(true)) openPanel(back); } }, "Back to lesson") : null,
          h("button", { type: "button", class: "ed-save", disabled: true, onclick: saveDraft }, "Save"),
          h("button", { type: "button", onclick: () => closePanel(true) }, "Close"))),
      msgEl,
      h("form", { class: "ed-form", onsubmit: (e) => e.preventDefault() }, cur.kind === "game" ? gameForm() : lessonForm()));
    setMsg(cur.returnTo
      ? "You're editing the game itself, so changes show up everywhere it's used. Save it, then go back to the lesson."
      : "Change anything below. The page updates as you type. Save checks it and writes it to the data file.");
    document.body.classList.add("ed-editing");
    if (cur.returnTo) {
      redraw();
      // Coming from a lesson you're after the rules: fold Basics and start at How to play
      const secs = panel.querySelectorAll(".ed-sec");
      if (secs[0]) secs[0].open = false;
      if (secs[1]) secs[1].scrollIntoView({ block: "start" });
    }
  }

  function closePanel(ask) {
    if (dirty && ask && !confirm("Drop your unsaved changes?")) return false;
    if (cur && dirty) { cur.list[cur.index] = clone(cur.original); if (window.ECO_RENDER) window.ECO_RENDER(); }
    cur = null; dirty = false;
    panel.replaceChildren();
    document.body.classList.remove("ed-editing");
    return true;
  }

  async function api(path, body) {
    const r = await fetch(path, body === undefined ? {} : { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    return r.json();
  }

  async function saveDraft() {
    const btn = panel.querySelector(".ed-save");
    btn.disabled = true;
    setMsg("Saving and checking…");
    let r;
    try { r = await api("/api/save", { kind: cur.kind, slug: cur.slug, obj: cur.draft }); }
    catch (e) { setMsg("Couldn't reach the editor server. Is scripts/edit.js still running?", "bad"); btn.disabled = false; return; }
    if (r.error) { setMsg(r.error, "bad"); btn.disabled = false; return; }
    if (!r.saved) { setMsg("Not saved. Fix these first:", "bad", r.errors); btn.disabled = false; return; }
    cur.original = clone(cur.draft);
    if (cur.draft.slug !== cur.slug) { cur.slug = cur.draft.slug; location.hash = `#/${cur.kind === "game" ? "games" : "lessons"}/${cur.slug}`; }
    dirty = false;
    const mine = (r.warnings || []).filter((w) => w.includes(cur.slug));
    setMsg("Saved to the data file. It goes live when you publish.", "good", mine);
    refreshBar();
  }

  // ── Bottom bar: unpublished edits ───────────────────────
  async function refreshBar() {
    let s;
    try { s = await api("/api/status"); } catch { bar.replaceChildren(h("span", {}, "Editor server not reachable.")); return; }
    if (!s.changed.length) { bar.replaceChildren(h("span", {}, "Edit mode. No unpublished edits.")); bar.className = "ed-bar"; return; }
    bar.className = "ed-bar ed-bar-pending";
    bar.replaceChildren(
      h("span", {}, `Unpublished: ${s.changed.map((c) => c.name).join(", ")}`),
      h("span", { class: "ed-bar-btns" },
        h("button", { type: "button", class: "ed-primary", onclick: doPublish }, "Publish"),
        h("button", { type: "button", onclick: doDiscard }, "Discard")));
  }
  async function doPublish() {
    if (dirty && !confirm("You have unsaved changes in the panel. Publish only what's saved?")) return;
    const message = prompt("Describe the change (optional):", "");
    if (message === null) return;
    bar.replaceChildren(h("span", {}, "Checking, committing and pushing…"));
    const r = await api("/api/publish", { message });
    if (r.ok) { bar.replaceChildren(h("span", {}, `Published (${r.output}). The live site updates in about a minute.`)); setTimeout(refreshBar, 8000); }
    else { alert(`Publish stopped at ${r.step}.\n\n${(r.errors || []).join("\n") || r.output || ""}`); refreshBar(); }
  }
  async function doDiscard() {
    if (!confirm("Throw away every unpublished edit to games and lessons? This can't be undone.")) return;
    const r = await api("/api/discard", {});
    if (!r.ok) return alert(r.output);
    location.reload();
  }

  // ── Routing ─────────────────────────────────────────────
  function onHash() {
    if (cur) {
      const r = route();
      const same = r && r.kind === cur.kind && r.slug === cur.slug;
      if (!same && !closePanel(true)) { history.replaceState(null, "", lastHash); window.ECO_RENDER && window.ECO_RENDER(); return; }
    }
    lastHash = location.hash;
    openBtn.hidden = !route() || !!cur;
  }
  window.addEventListener("hashchange", onHash);
  window.addEventListener("beforeunload", (e) => { if (dirty) { e.preventDefault(); e.returnValue = ""; } });
  new MutationObserver(() => { openBtn.hidden = !route() || !!cur; }).observe(document.body, { attributes: true, attributeFilter: ["class"] });
  // On lesson pages, put an "Edit game" button beside each game (redone after every redraw)
  function addPageButtons() {
    const r = route();
    if (!r || r.kind !== "lesson") return;
    document.querySelectorAll(".sequence > li h3 > a[href^='#/games/']").forEach((a) => {
      if (a.parentElement.querySelector(".ed-inline")) return;
      const slug = decodeURIComponent(a.getAttribute("href").split("/").pop());
      a.after(h("button", { type: "button", class: "ed-inline", onclick: () => editGameFromLesson(slug) }, "Edit game"));
    });
  }
  const mainEl = document.getElementById("main");
  if (mainEl) new MutationObserver(addPageButtons).observe(mainEl, { childList: true });
  addPageButtons();
  onHash();
  refreshBar();
})();
