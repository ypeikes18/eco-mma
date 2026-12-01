(() => {
  "use strict";

  const GAMES = window.ECO_GAMES || [];
  const LESSONS = window.ECO_LESSONS || [];
  const TRACKS = window.ECO_TRACKS || [];
  const RESOURCES = window.ECO_RESOURCES || [];
  const SKILLS = window.ECO_SKILLS || null; // { intro, groups: [{ id, name, blurb, skills: [{ id, name, problem, priority, linkOut? }] }] }

  const main = document.getElementById("main");
  const nav = document.getElementById("site-nav");
  const navToggle = document.querySelector(".nav-toggle");
  const prefs = document.getElementById("prefs");
  const prefsToggle = document.querySelector(".prefs-toggle");

  const DISCIPLINES = {
    striking: { name: "Striking", blurb: "Kickboxing and Muay Thai for MMA: straight and looping punches, kicks, and how to evade, block and redirect them." },
    grappling: { name: "Grappling", blurb: "Wrestling, judo and sambo for MMA: hand fighting, the clinch, takedowns and the cage." },
    ground: { name: "Ground fighting", blurb: "Both sides of the ground game in MMA. On top, stay balanced and in control with a hand free to strike. Underneath, off-balance, tie up, sweep and get up." },
    mma: { name: "MMA transitions", blurb: "Where the disciplines meet: strikes into shots, shots into the cage, the cage into get-ups." },
    bjj: { name: "BJJ", blurb: "For pure submission grappling, train with Slime Mold Grappling's games." }
  };
  const ORDER = ["striking", "grappling", "mma", "ground", "bjj"];
  const CORE = {
    straight: "Straight strikes", looping: "Looping strikes", kicks: "Kicks", knees: "Knees", elbows: "Elbows",
    evade: "Evading", block: "Blocking", redirect: "Redirecting", clinch: "Clinch", takedowns: "Takedowns",
    "ground control": "Ground control"
  };
  const LEVELS = { foundation: "Foundation", intermediate: "Intermediate", advanced: "Advanced" };

  // ── Helpers ─────────────────────────────────────────────
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const bySlug = (slug) => GAMES.find((g) => g.slug === slug);
  const needsKE = (g) => g.kneesElbows && g.kneesElbows.status === "requires";
  const keWord = (g) => {
    const w = g.weapons || [];
    if (w.includes("elbows") && !w.includes("knees")) return "elbows";
    if (w.includes("knees") && !w.includes("elbows")) return "knees";
    return "knees or elbows";
  };
  const allSkills = () => SKILLS ? SKILLS.groups.flatMap((grp) => grp.skills.map((s) => ({ ...s, group: grp }))) : [];
  const skillById = (id) => allSkills().find((s) => s.id === id);
  const gamesForSkill = (id) => ({
    primary: GAMES.filter((g) => !g.external && (g.skills || []).includes(id)),
    secondary: GAMES.filter((g) => !g.external && !(g.skills || []).includes(id) && (g.alsoTrains || []).includes(id))
  });
  const lessonsForGame = (slug) => LESSONS.filter((l) => l.games.some((x) => x.slug === slug));
  const lessonBySlug = (slug) => LESSONS.find((l) => l.slug === slug);
  const trackOf = (l) => TRACKS.find((t) => t.id === l.track);
  const inTrack = (id) => LESSONS.filter((l) => l.track === id);
  const lessonVisible = (l) => settings.ke || l.kneesElbows !== "requires";
  const lessonLinks = (slugs) => {
    const ls = (slugs || []).map(lessonBySlug).filter(Boolean).map((x) => `<a href="#/lessons/${x.slug}">${esc(x.name)}</a>`);
    return ls.length < 3 ? ls.join(" and ") : ls.slice(0, -1).join(", ") + " and " + ls[ls.length - 1];
  };
  const ul = (arr) => `<ul>${(arr || []).map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`;

  // ── Settings ────────────────────────────────────────────
  const store = {
    get(k, d) { try { const v = localStorage.getItem("eco." + k); return v === null ? d : v === "1"; } catch { return d; } },
    set(k, v) { try { localStorage.setItem("eco." + k, v ? "1" : "0"); } catch { /* storage unavailable */ } }
  };
  const settings = { ke: store.get("ke", true), head: store.get("head", false) };
  const visible = (g) => settings.ke || !needsKE(g);

  function setSetting(key, value) {
    settings[key] = value;
    store.set(key, value);
    renderPrefs();
    const y = window.scrollY;
    render();
    window.scrollTo(0, y);
  }

  function renderPrefs() {
    prefs.innerHTML = `
      <div class="prefs-inner">
        <p class="prefs-intro">These change which games and versions you see. They're saved on this device.</p>
        <label class="switch"><input type="checkbox" data-setting="ke" ${settings.ke ? "checked" : ""}><span class="track" aria-hidden="true"></span>
          <span><strong>I train knees and elbows</strong><small>Turn off to hide games that need them.</small></span></label>
        <label class="switch"><input type="checkbox" data-setting="head" ${settings.head ? "checked" : ""}><span class="track" aria-hidden="true"></span>
          <span><strong>Show head-contact versions</strong><small>For experienced players with a coach and headgear.</small></span></label>
      </div>`;
    const changed = [!settings.ke && "No knees or elbows", settings.head && "Head contact shown"].filter(Boolean);
    prefsToggle.innerHTML = `Your training${changed.length ? `<span class="prefs-state">${esc(changed.join(", "))}</span>` : ""}`;
  }

  // ── Shared pieces ───────────────────────────────────────
  function tagsFor(g, { withCore = false, lane = true } = {}) {
    const t = [];
    if (g.external) t.push(`<span class="tag tag-ext">Opens Slime Mold Grappling</span>`);
    else if (lane) t.push(`<span class="tag">${esc(DISCIPLINES[g.discipline]?.name)}</span>`);
    if (g.layer) t.push(`<span class="tag tag-layer">Layer</span>`);
    if (g.continuous) t.push(`<span class="tag tag-cont">Continuous</span>`);
    if (g.level && !g.external) t.push(`<span class="tag">${esc(LEVELS[g.level])}</span>`);
    if (needsKE(g)) t.push(`<span class="tag tag-ke">Needs ${keWord(g)}</span>`);
    else if (g.kneesElbows?.status === "variant") t.push(`<span class="tag tag-variant">Works without knees and elbows</span>`);
    if (withCore) (g.core || []).forEach((k) => t.push(`<span class="tag">${esc(CORE[k] || k)}</span>`));
    return t.join("");
  }

  function gameItem(g, opts = {}) {
    const href = g.external ? g.external : `#/games/${g.slug}`;
    const ext = g.external ? ` rel="noopener" target="_blank"` : "";
    return `<li class="game-item"><a href="${esc(href)}"${ext}>
      <span class="stripe" aria-hidden="true"></span>
      <span class="body"><span class="game-name">${esc(g.name)}</span><span class="game-problem">${esc(g.problem)}</span><span class="meta">${tagsFor(g, opts)}</span></span>
    </a></li>`;
  }

  function cornerBlock(g, H = "h3") {
    const c = (side, title, who, cls) => `
      <div class="corner ${cls}">
        <${H}>${title} <small>${who}</small></${H}>
        <dl>
          <dt>Task</dt><dd>${esc(side.task)}</dd>
          <dt>Constraints</dt><dd>${esc(side.constraints)}</dd>
          <dt>Win</dt><dd>${esc(side.win)}</dd>
        </dl>
      </div>`;
    return `<div class="corners">${c(g.a, "Red corner", "Player A", "corner-red")}${c(g.b, "Blue corner", "Player B", "corner-blue")}</div>`;
  }

  // ── Views ───────────────────────────────────────────────
  function viewHome() {
    const ohf = bySlug("one-hand-free");
    const count = (d) => GAMES.filter((g) => g.discipline === d && !g.external).length;
    const lanes = ORDER.filter((d) => d !== "bjj").map((d) => `
      <a class="lane lane-${d}" href="#/games?d=${d}">
        <h3>${esc(DISCIPLINES[d].name)}</h3><p>${esc(DISCIPLINES[d].blurb)}</p>
        <span class="count">${count(d)} games</span>
      </a>`).join("") + `
      <a class="lane external" href="https://slimemoldgrappling.com/" rel="noopener" target="_blank">
        <h3>BJJ</h3><p>${esc(DISCIPLINES.bjj.blurb)}</p><span class="count">Opens slimemoldgrappling.com</span>
      </a>`;

    return `
      <section class="hero">
        <div>
          <h1><span class="line line-red">Learn to fight</span><span class="line line-blue">by playing</span><span class="line">the fight.</span></h1>
          <p class="lede">Games and lesson plans for MMA, built on the constraints-led approach. Two partners, a problem to solve, and rules that draw out the skill. No lines of drills, and no head contact unless you choose it.</p>
          <div class="hero-actions">
            <a class="btn btn-primary" href="#/games">Browse games</a>
            <a class="btn" href="#/lessons/${inTrack("fundamentals")[0]?.slug || ""}">Start the fundamentals</a>
          </div>
        </div>
        <article class="hero-card" aria-labelledby="hc-title">
          <div class="hc-head"><p class="hc-kicker">A game from the library</p><h2 id="hc-title">${esc(ohf.name)}</h2><p>${esc(ohf.problem)}</p></div>
          ${cornerBlock(ohf)}
          <div class="hc-foot"><a href="#/games/${ohf.slug}">Read the full game</a></div>
        </article>
      </section>

      <h2>Two tracks</h2>
      <div class="tracks-home">${TRACKS.map((t) => { const ls = inTrack(t.id); return `
        <a class="track-card track-${t.id}" href="#/lessons/${ls[0].slug}">
          <h3>${esc(t.name)}</h3><p>${esc(t.blurb)}</p>
          <span class="count">${ls.length} lessons. Start with ${esc(ls[0].name)}</span>
        </a>`; }).join("")}</div>

      <h2>Choose a lane</h2>
      <div class="lanes">${lanes}</div>

      <h2>How the games work</h2>
      <div class="principles">
        <div><h3>A problem, not a technique</h3><p>Each game gives both players a goal and a few rules. The rules make good solutions more likely, and players find them by playing against real resistance.</p></div>
        <div><h3>Head contact is opt-in</h3><p>Every game is written without head contact, and that's how most people should play it. Head-contact versions stay hidden until you switch them on.</p></div>
        <div><h3>Knees and elbows are optional</h3><p>Games that need knees or elbows are marked. Switch them off under “Your training” and those games drop out of the lists.</p></div>
      </div>`;
  }

  function viewGames(params) {
    const d = params.get("d") || "all";
    const c = params.get("c") || "all";
    const q = (params.get("q") || "").trim().toLowerCase();

    const matches = GAMES.filter((g) =>
      (d === "all" || g.discipline === d) &&
      (c === "all" || (g.core || []).includes(c)) &&
      (!q || [g.name, g.problem, g.setup, ...(g.tags || [])].join(" ").toLowerCase().includes(q)));
    const shown = matches.filter(visible);
    const hiddenCount = matches.length - shown.length;

    const link = (key, val) => { const p = new URLSearchParams(params); if (val === "all") p.delete(key); else p.set(key, val); const s = p.toString(); return `#/games${s ? "?" + s : ""}`; };
    const chip = (key, val, label, cur) => `<a class="chip" ${cur === val ? 'aria-current="true"' : ""} href="${link(key, val)}">${esc(label)}</a>`;
    const coreKeys = Object.keys(CORE).filter((k) => settings.ke || (k !== "knees" && k !== "elbows"));

    let list;
    if (!shown.length) {
      list = `<div class="empty"><p>No games match. <a href="#/games">Clear the filters</a> to see every game.</p></div>`;
    } else if (d === "all") {
      const layers = shown.filter((g) => g.layer);
      list = ORDER.map((disc) => {
        const gs = shown.filter((g) => g.discipline === disc && !g.layer);
        if (!gs.length) return "";
        const n = gs.filter((g) => !g.external).length;
        return `<section class="lane-group"><h2>${esc(DISCIPLINES[disc].name)}${n ? ` <span class="n">${n} game${n > 1 ? "s" : ""}</span>` : ""}</h2><ul class="game-list">${gs.map((g) => gameItem(g, { lane: false })).join("")}</ul></section>`;
      }).join("") + (layers.length ? `<section class="lane-group"><h2>Layers <span class="n">${layers.length} to add to any game</span></h2><p class="group-blurb">Extra rules you put on top of another game to add a second problem, like feinting or keeping your hands light.</p><ul class="game-list">${layers.map((g) => gameItem(g)).join("")}</ul></section>` : "");
    } else {
      list = `<ul class="game-list">${shown.map((g) => gameItem(g, { lane: d === "all" })).join("")}</ul>`;
    }

    const total = shown.filter((g) => !g.external).length;
    const filtered = d !== "all" || c !== "all" || q;
    return `
      <div class="page-head"><h1>Games</h1><p>${filtered ? `${total} game${total === 1 ? "" : "s"} match.` : `${total} games.`} Each is a problem for two players. Pick one that fits what you're working on.</p></div>
      <div class="filters">
        <div class="filter-row"><span class="label" id="f-lane">Lane</span>
          <nav class="chips" aria-labelledby="f-lane">${chip("d", "all", "All", d)}${ORDER.map((k) => chip("d", k, DISCIPLINES[k].name, d)).join("")}</nav>
        </div>
        <div class="filter-row"><span class="label" id="f-core">Core idea</span>
          <nav class="chips" aria-labelledby="f-core">${chip("c", "all", "All", c)}${coreKeys.map((k) => chip("c", k, CORE[k], c)).join("")}</nav>
        </div>
        <form class="filter-row" data-search role="search"><label class="label" for="q">Search</label>
          <div class="search-wrap"><input class="search" id="q" name="q" type="search" value="${esc(q)}" placeholder="Try cage, teep or sprawl"><button class="btn btn-small" type="submit">Search</button></div>
        </form>
      </div>
      ${list}
      ${hiddenCount ? `<p class="hidden-note">${hiddenCount} game${hiddenCount > 1 ? "s need" : " needs"} knees or elbows and ${hiddenCount > 1 ? "are" : "is"} hidden. <button class="linkish" type="button" data-set="ke:1">Show ${hiddenCount > 1 ? "them" : "it"}</button></p>` : ""}`;
  }

  function viewGame(slug) {
    const g = bySlug(slug);
    if (!g || g.external) return viewNotFound();
    const list = GAMES.filter((x) => !x.external && x.discipline === g.discipline && visible(x));
    const i = list.indexOf(g);
    const prev = i > 0 ? list[i - 1] : null;
    const next = i >= 0 ? list[i + 1] : null;
    const ke = g.kneesElbows || { status: "none" };

    let keNotice = "";
    if (ke.status === "requires") keNotice = `<div class="notice notice-skip"><strong>Needs ${keWord(g)}</strong><p>${esc(ke.note)}</p></div>`;
    else if (ke.status === "variant") keNotice = `<div class="notice notice-ke"><strong>Not training knees or elbows?</strong><p>${esc(ke.note)}</p></div>`;

    const headBlock = !g.headContact ? "" : settings.head
      ? `<section class="panel panel-advanced"><h2>Head-contact version</h2><p>${esc(g.headContact)}</p><p class="small">Only with a coach present, headgear on, and partners who've agreed to it.</p></section>`
      : `<div class="advanced-hint"><p>This game has an advanced head-contact version. Most people should play the version above.</p><button class="linkish" type="button" data-set="head:1">Show the head-contact version</button></div>`;

    const skills = (g.skills || []).map(skillById).filter(Boolean);
    const also = (g.alsoTrains || []).filter((x) => !(g.skills || []).includes(x)).map(skillById).filter(Boolean);
    const lessons = lessonsForGame(g.slug);

    return `
      <p class="crumbs"><a href="#/games?d=${g.discipline}">${esc(DISCIPLINES[g.discipline].name)} games</a></p>
      <header class="game-head">
        <h1>${esc(g.name)}</h1>
        <p class="problem">${esc(g.problem)}</p>
        <div class="meta"><span class="tag tag-safe">Recommended: no head contact</span>${tagsFor(g, { withCore: true })}</div>
      </header>
      ${keNotice}
      <div class="game-grid">
        <div class="game-main">
          <section class="panel"><h2>Setup</h2><p>${esc(g.setup)}</p></section>
          ${cornerBlock(g)}
          <section class="panel"><h2>Rules</h2>${ul(g.rules)}</section>
          <section class="panel"><h2>Scoring</h2><p>${esc(g.scoring)}</p><p><strong>${g.continuous ? "Continuous:" : "Reset:"}</strong> ${esc(g.reset)}</p><p class="small muted">Play rounds of at least 2 minutes unless the game says otherwise.</p></section>
          <section class="panel"><h2>Make it easier or harder</h2>${ul(g.variations)}</section>
          ${headBlock}
        </div>
        <aside class="game-side">
          <section class="panel panel-ink"><h2>Coach notes</h2><p>${esc(g.coachNotes)}</p></section>
          <section class="panel"><h2>What to look for</h2>${ul(g.keyBehaviours)}</section>
          ${g.mmaLink ? `<section class="panel"><h2>Toward MMA</h2><p>${esc(g.mmaLink)}</p></section>` : ""}
          ${skills.length ? `<section class="panel"><h2>Skills it trains</h2><ul class="plain">${skills.map((s) => `<li><a href="#/skills/${s.id}">${esc(s.name)}</a></li>`).join("")}</ul>${also.length ? `<p class="also">Also works on ${also.map((s) => `<a href="#/skills/${s.id}">${esc(s.name.toLowerCase())}</a>`).join(", ")}.</p>` : ""}</section>` : ""}
          ${lessons.length ? `<section class="panel"><h2>Used in</h2><ul class="plain">${lessons.map((l) => `<li><a href="#/lessons/${l.slug}">${esc(l.name)}</a></li>`).join("")}</ul></section>` : ""}
          ${g.attribution ? `<p class="attribution">${esc(g.attribution)}</p>` : ""}
          <button class="btn btn-small print-btn" type="button" data-print>Print this game</button>
        </aside>
      </div>
      <nav class="pager" aria-label="More ${esc(DISCIPLINES[g.discipline].name.toLowerCase())} games">
        ${prev ? `<a class="pager-prev" href="#/games/${prev.slug}"><small>Previous</small>${esc(prev.name)}</a>` : "<span></span>"}
        ${next ? `<a class="pager-next" href="#/games/${next.slug}"><small>Next</small>${esc(next.name)}</a>` : "<span></span>"}
      </nav>`;
  }

  function lessonCard(l, n) {
    const ke = l.kneesElbows === "requires" ? `<span class="tag tag-ke">Needs knees and elbows</span>` : "";
    return `<li><a class="lesson-card lc-${l.discipline}" href="#/lessons/${l.slug}">
          <span class="step-n" aria-hidden="true">${n}</span>
          <span class="game-name">${esc(l.name)}</span><span class="game-problem">${esc(l.theme)}</span>
          <span class="meta"><span class="tag">${esc(DISCIPLINES[l.discipline].name)}</span>${ke}<span class="tag">${l.games.length} games and a live round</span></span>
        </a></li>`;
  }

  function viewLessons() {
    let hidden = 0;
    const tracks = TRACKS.map((t) => {
      const all = inTrack(t.id);
      const ls = all.filter(lessonVisible);
      hidden += all.length - ls.length;
      return `<section class="track track-${t.id}" aria-labelledby="t-${t.id}">
        <header class="track-head"><h2 id="t-${t.id}">${esc(t.name)} <span class="n">${ls.length} lessons</span></h2><p>${esc(t.blurb)}</p></header>
        <ol class="lesson-list track-list">${ls.map((l, i) => lessonCard(l, i + 1)).join("")}</ol></section>`;
    }).join("");
    const loose = LESSONS.filter((l) => !trackOf(l) && lessonVisible(l));
    return `
      <div class="page-head"><h1>Lesson plans</h1><p>Each plan strings a few games together around one theme and finishes with a freer live round. New to this? Work through Fundamentals in order. It gives you the context the Fight craft lessons build on.</p></div>
      ${tracks}
      ${loose.length ? `<section class="lane-group"><h2>More lessons</h2><ul class="lesson-list">${loose.map((l, i) => lessonCard(l, i + 1)).join("")}</ul></section>` : ""}
      ${hidden ? `<p class="hidden-note">${hidden} lesson${hidden > 1 ? "s need" : " needs"} knees and elbows and ${hidden > 1 ? "are" : "is"} hidden. <button class="linkish" type="button" data-set="ke:1">Show ${hidden > 1 ? "them" : "it"}</button></p>` : ""}`;
  }

  function viewLesson(slug) {
    const l = lessonBySlug(slug);
    if (!l) return viewNotFound();
    const t = trackOf(l);
    const list = t ? inTrack(t.id).filter((x) => x === l || lessonVisible(x)) : [];
    const i = list.indexOf(l);
    const prev = i > 0 ? list[i - 1] : null;
    const next = i >= 0 ? list[i + 1] : null;
    const steps = l.games.map((s) => {
      const g = bySlug(s.slug);
      if (!g) return "";
      const ke = g.kneesElbows?.status;
      const note = ke === "requires" ? `<p class="skip-note">Needs ${keWord(g)}. Skip it if you don't train them.</p>`
        : ke === "variant" ? `<p class="skip-note">No knees or elbows? ${esc(g.kneesElbows.note)}</p>` : "";
      return `<li class="${!visible(g) ? "is-skipped" : ""}"><h3><a href="#/games/${g.slug}">${esc(g.name)}</a></h3><p>${esc(s.why)}</p>${note}
        <details class="peek"><summary>Show the rules</summary><p class="peek-problem">${esc(g.problem)}</p>${cornerBlock(g, "h4")}</details></li>`;
    }).join("");

    const fits = l.context || (l.leadsTo || []).length ? `<section class="panel panel-fits"><h2>Where this fits</h2>${l.context ? `<p>${esc(l.context)}</p>` : ""}${(l.leadsTo || []).length ? `<p class="leads">Leads to ${lessonLinks(l.leadsTo)} in Fight craft.</p>` : ""}</section>` : "";
    const first = (l.after || []).length ? `<div class="notice notice-first"><strong>Play these first</strong><p>${lessonLinks(l.after)}.</p></div>` : "";
    const keNote = l.kneesElbows === "requires" ? `<div class="notice notice-skip"><strong>Needs knees and elbows</strong><p>Every game here uses them. If you don't train them, skip this lesson.</p></div>` : "";

    return `
      <p class="crumbs"><a href="#/lessons">All lesson plans</a></p>
      <header class="game-head"><h1>${esc(l.name)}</h1><p class="problem">${esc(l.theme)}</p>
        <div class="meta">${t ? `<span class="tag tag-track">${esc(t.name)}, lesson ${inTrack(t.id).indexOf(l) + 1} of ${inTrack(t.id).length}</span>` : ""}<span class="tag">${esc(DISCIPLINES[l.discipline].name)}</span><span class="tag">${esc(LEVELS[l.level])}</span></div></header>
      ${keNote}${first}
      <div class="notice notice-safe"><strong>Rounds</strong><p>${esc(l.rounds)} Every game is played without head contact.</p></div>
      ${fits}
      <ol class="sequence">${steps}<li class="live"><h3>Live round</h3><p>${esc(l.live)}</p></li></ol>
      <section class="panel"><h2>Talk it through</h2><p>${esc(l.feedback)}</p></section>
      <button class="btn btn-small print-btn" type="button" data-print>Print this lesson</button>
      ${t ? `<nav class="pager" aria-label="${esc(t.name)} lessons">
        ${prev ? `<a class="pager-prev" href="#/lessons/${prev.slug}"><small>Previous in ${esc(t.name)}</small>${esc(prev.name)}</a>` : "<span></span>"}
        ${next ? `<a class="pager-next" href="#/lessons/${next.slug}"><small>Next in ${esc(t.name)}</small>${esc(next.name)}</a>` : (t.id === "fundamentals" && TRACKS[1] ? `<a class="pager-next" href="#/lessons/${inTrack(TRACKS[1].id)[0].slug}"><small>Fundamentals done. Start ${esc(TRACKS[1].name)}</small>${esc(inTrack(TRACKS[1].id)[0].name)}</a>` : "<span></span>")}
      </nav>` : ""}`;
  }

  function viewSkills() {
    if (!SKILLS) return viewNotFound();
    const PRI = { core: "Core", important: "Important", later: "Later" };
    return `
      <div class="page-head"><h1>Skills</h1><p>${esc(SKILLS.intro || "What a fighter needs to become attuned to, and the games that train each one.")}</p></div>
      ${SKILLS.groups.map((grp) => `
        <section class="lane-group"><h2>${esc(grp.name)}</h2>${grp.blurb ? `<p class="group-blurb">${esc(grp.blurb)}</p>` : ""}
          <ul class="skill-list">${grp.skills.map((s) => {
            const { primary, secondary } = gamesForSkill(s.id);
            const n = primary.filter(visible).length + secondary.filter(visible).length;
            const count = n ? `${n} game${n > 1 ? "s" : ""}` : (s.linkOut ? "Slime Mold" : "Games coming");
            return `<li><a href="#/skills/${s.id}">
              <span class="skill-name">${esc(s.name)}</span>
              <span class="skill-problem">${esc(s.problem)}</span>
              <span class="meta"><span class="tag pri-${esc(s.priority)}">${PRI[s.priority] || ""}</span><span class="tag">${count}</span></span>
            </a></li>`;
          }).join("")}</ul></section>`).join("")}`;
  }

  function viewSkill(id) {
    const s = skillById(id);
    if (!s) return viewNotFound();
    const { primary, secondary } = gamesForSkill(id);
    const p = primary.filter(visible), sec = secondary.filter(visible);
    const hidden = primary.length + secondary.length - p.length - sec.length;
    const PRI = { core: "Core skill", important: "Important skill", later: "Later skill" };
    return `
      <p class="crumbs"><a href="#/skills">All skills</a></p>
      <header class="game-head"><h1>${esc(s.name)}</h1><p class="problem">${esc(s.problem)}</p>
        <div class="meta"><span class="tag">${esc(s.group.name)}</span><span class="tag pri-${esc(s.priority)}">${PRI[s.priority] || ""}</span></div></header>
      ${p.length ? `<section class="lane-group"><h2>Main focus</h2><ul class="game-list">${p.map((g) => gameItem(g)).join("")}</ul></section>` : ""}
      ${sec.length ? `<section class="lane-group"><h2>Also trains it</h2><ul class="game-list">${sec.map((g) => gameItem(g)).join("")}</ul></section>` : ""}
      ${!p.length && !sec.length ? `<div class="empty"><p>${s.priority === "later" ? "This is an advanced skill to work on once the core is solid. There are no games for it yet." : "There are no games for this skill yet."} For now, <a href="#/skills">browse the core skills</a>.</p></div>` : ""}
      ${hidden ? `<p class="hidden-note">${hidden} more need knees or elbows. <button class="linkish" type="button" data-set="ke:1">Show them</button></p>` : ""}`;
  }

  function viewApproach() {
    const terms = [
      ["Affordance", "An opportunity for action. A dropped hand affords a hook. A squared stance affords a double leg."],
      ["Constraint", "Anything that shapes how you move: your body, the rules of the game, the space, your partner."],
      ["Representative practice", "Practice that keeps the information you'd use in a fight: a live partner, real timing, a real threat."],
      ["Repetition without repetition", "Solving the same problem many times, never quite the same way twice."],
      ["Self-organization", "Good movement comes from the body solving a problem, not from following step-by-step instructions."],
      ["Rate limiter", "Whatever is holding a skill back right now: what you notice, strength, fear, or decision-making."]
    ];
    return `
      <div class="prose">
        <h1>The approach</h1>
        <p class="lede">Fighting is a relationship between two moving people. Distance, posture, openings and threats change all the time. So we learn it by meeting a scaled-down version of the real thing again and again, instead of rehearsing techniques against nobody.</p>
        <p>This is the <strong>constraints-led approach</strong>, which comes from a field called ecological dynamics. The coach designs games whose rules make good solutions likely to appear, then mostly stays out of the way while players find them.</p>
        <h2>The core problems of MMA</h2>
        <p>Rather than a long list of techniques, every game here is built on a small set of problems:</p>
        <ul>
          <li><strong>Striking:</strong> straight strikes, looping strikes and kicks, plus knees and elbows for those who train them.</li>
          <li><strong>Defense:</strong> evading, blocking and redirecting, then firing back.</li>
          <li><strong>Grappling:</strong> hand fighting, the clinch, takedowns, the cage, and getting back up.</li>
          <li><strong>Ground fighting:</strong> on top, control first, staying balanced with a hand free before any strike is thrown. Underneath, off-balance the top player, tie up the free hand, sweep or get up.</li>
        </ul>
        ${SKILLS ? `<p>The <a href="#/skills">skills page</a> breaks these down further and shows which games train each one.</p>` : ""}
        <h2>Both players are learning</h2>
        <p>Wherever possible, a game trains both players at once. One player's problem is the other player's opportunity: the top player learns to stay balanced while the bottom player learns to off-balance them. Many games are <strong>continuous</strong>. A point doesn't stop play, so players have to deal with what happens next, just like in a fight.</p>
        <h2>Rounds of at least 2 minutes</h2>
        <p>Play most games in rounds of 2 minutes or longer, with a minute of rest. Short rounds keep the intensity high but cut off the exploring, and the exploring is where the learning happens.</p>
        <h2>Safety is part of the design</h2>
        <p>Beginners learn best somewhere that isn't dangerous and isn't judgmental. So every game is written without head contact, and partners control their force. Your training partner is a person, not a pad.</p>
        <h2>Words you'll see</h2>
      </div>
      <dl class="glossary">${terms.map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join("")}</dl>
      <p>To go deeper, start with the <a href="#/resources">resources</a>.</p>`;
  }

  function viewResources() {
    return `
      <div class="page-head"><h1>Resources</h1><p>The coaches, researchers and podcasts this site learns from.</p></div>
      ${RESOURCES.map((grp) => `
        <section class="lane-group"><h2>${esc(grp.group)}</h2>
          <ul class="res-list">${grp.items.map((r) => `
            <li><p class="res-title">${r.url ? `<a href="${esc(r.url)}" rel="noopener" target="_blank">${esc(r.title)}</a>` : esc(r.title)}</p>
              <p class="res-by">${esc(r.kind)} by ${esc(r.by)}</p><p>${esc(r.note)}</p></li>`).join("")}
          </ul></section>`).join("")}`;
  }

  function viewNotFound() {
    return `<div class="page-head"><h1>Page not found</h1><p>That page doesn't exist. <a href="#/games">Browse all games</a> instead.</p></div>`;
  }

  // ── Router ──────────────────────────────────────────────
  let lastPath = null;
  function render() {
    const raw = location.hash.replace(/^#/, "") || "/";
    const [path, qs] = raw.split("?");
    const params = new URLSearchParams(qs || "");
    const parts = path.split("/").filter(Boolean);
    const section = parts[0] || "home";
    const id = parts[1] ? decodeURIComponent(parts[1]) : null;

    let html;
    if (!parts.length) html = viewHome();
    else if (section === "games") html = id ? viewGame(id) : viewGames(params);
    else if (section === "lessons") html = id ? viewLesson(id) : viewLessons();
    else if (section === "skills") html = id ? viewSkill(id) : viewSkills();
    else if (section === "approach") html = viewApproach();
    else if (section === "resources") html = viewResources();
    else html = viewNotFound();

    main.innerHTML = html;
    document.querySelectorAll("[data-nav]").forEach((a) => {
      if (a.dataset.nav === section) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    const h1 = main.querySelector("h1");
    document.title = (h1 && section !== "home" ? h1.textContent + " | " : "") + "Eco MMA";
    return path;
  }

  function onRoute() {
    const path = render();
    if (lastPath !== null && path !== lastPath) {
      window.scrollTo(0, 0);
      main.focus({ preventScroll: true });
    }
    lastPath = path;
    closeMenus();
  }

  // ── Events ──────────────────────────────────────────────
  function closeMenus() {
    nav.classList.remove("open"); navToggle.setAttribute("aria-expanded", "false");
    prefs.hidden = true; prefsToggle.setAttribute("aria-expanded", "false");
  }

  navToggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(open));
    prefs.hidden = true; prefsToggle.setAttribute("aria-expanded", "false");
  });
  prefsToggle.addEventListener("click", () => {
    prefs.hidden = !prefs.hidden;
    prefsToggle.setAttribute("aria-expanded", String(!prefs.hidden));
    nav.classList.remove("open"); navToggle.setAttribute("aria-expanded", "false");
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !prefs.hidden) { closeMenus(); prefsToggle.focus(); }
  });

  prefs.addEventListener("change", (e) => {
    const t = e.target.closest("[data-setting]");
    if (!t) return;
    setSetting(t.dataset.setting, t.checked);
    prefs.querySelector(`[data-setting="${t.dataset.setting}"]`)?.focus();
  });

  main.addEventListener("click", (e) => {
    const set = e.target.closest("[data-set]");
    if (set) {
      const [k, v] = set.dataset.set.split(":");
      setSetting(k, v === "1");
      return;
    }
    if (e.target.closest("[data-print]")) {
      main.querySelectorAll("details.peek").forEach((d) => { d.open = true; });
      window.print();
    }
  });

  main.addEventListener("submit", (e) => {
    const f = e.target.closest("[data-search]");
    if (!f) return;
    e.preventDefault();
    const [, qs] = (location.hash.replace(/^#/, "") || "/games").split("?");
    const p = new URLSearchParams(qs || "");
    const q = f.q.value.trim();
    if (q) p.set("q", q); else p.delete("q");
    const s = p.toString();
    location.hash = `#/games${s ? "?" + s : ""}`;
  });

  if (!SKILLS) document.querySelectorAll("[data-needs-skills]").forEach((a) => a.remove());

  window.addEventListener("hashchange", onRoute);
  renderPrefs();
  onRoute();
})();
