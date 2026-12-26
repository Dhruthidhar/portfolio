const esc = (s) => String(s).replace(/[&<>"']/g, (ch) => `&#${ch.charCodeAt(0)};`);
const clean = (s = "") => esc(s.replace(/^TODO\s*/, ""));
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");
const sr = (s) => `<span class="sr">: ${clean(s)}</span>`;
const arrow = `<svg class="arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 12l8-8M5.500 4H12v6.500" fill="none" stroke="currentColor" stroke-width="2"/></svg>`;
const btn = (href, text, cls = "") => (href ? `<a class="btn ${cls}" href="${clean(href)}"><span>${text}</span>${arrow}</a>` : "");
const tags = (list) => `<ul class="tags">${list.map((t) => `<li>${clean(t)}</li>`).join("")}</ul>`;
const date = (d) => new Date(`${d}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

const glyph = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">${d}</svg>`;
const glyphs = {
  search: glyph(`<circle cx="11" cy="11" r="6.500"/><path d="M16 16l5 5"/>`),
  theme: glyph(`<circle cx="12" cy="12" r="8"/><path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor"/>`),
  menu: glyph(`<path d="M4 7h16M4 12h16M4 17h16"/>`),
};

const robot = `<svg class="robot" viewBox="0 0 360 380" role="img" aria-label="A friendly robot at work" stroke="#111" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
<ellipse cx="184" cy="362" rx="112" ry="10" fill="#111" opacity=".16" stroke="none"/>
<g class="bob">
<path d="M180 62V32" fill="none"/><circle class="blink" cx="180" cy="24" r="10" fill="#ffd84d"/>
<rect x="86" y="70" width="204" height="142" rx="30" fill="#111"/><rect x="76" y="60" width="204" height="142" rx="30" fill="#fff"/>
<rect x="98" y="82" width="160" height="84" rx="20" fill="#111"/>
<g class="eyes" fill="#d4f25a" stroke="none"><circle cx="142" cy="122" r="15"/><circle cx="214" cy="122" r="15"/></g>
<path d="M150 184h56" fill="none"/><path d="M76 112H60v38h16M280 112h16v38h-16" fill="#6fcf79"/>
<rect x="120" y="224" width="134" height="104" rx="18" fill="#111"/><rect x="112" y="216" width="134" height="104" rx="18" fill="#a9b4ff"/>
<path d="M180 202v14" fill="none"/><path d="M160 252l-14 14 14 14M198 252l14 14-14 14M186 246l-14 40" fill="none"/>
<path class="arm" d="M246 242q46 4 56-44" fill="none"/><circle class="arm" cx="303" cy="190" r="12" fill="#ffd84d"/>
<path d="M112 244q-40 14-34 58" fill="none"/><circle cx="78" cy="310" r="12" fill="#ffd84d"/>
<path d="M146 320v32h-16M212 320v32h16" fill="none"/>
</g></svg>`;

const details = (p) => (p.details?.length ? `<details class="more"><summary><span>Full details${sr(p.title)}</span><small>${p.details.length} topics</small><i class="plus" aria-hidden="true"></i></summary><dl>${p.details.map(([k, v]) => `<div><dt>${clean(k)}</dt><dd>${clean(v)}</dd></div>`).join("")}</dl></details>` : "");
const links = (p) => `<p class="links">${btn(p.live, `Live demo${sr(p.title)}`, "dark")}${btn(p.code, `Code${sr(p.title)}`)}</p>`;
const pic = (p) => (p.image ? `<div class="pic"><img src="${esc(p.image)}" alt="${esc(p.imageAlt)}" loading="lazy"></div>` : "");
const attrs = (p) => `id="${slug(p.title)}" data-kinds="${esc(p.kinds.join("|"))}"`;

const project = (p, i) => `
<article class="project tilt ${esc(p.color ?? "lime")}" ${attrs(p)}>
  <div class="shot">${pic(p)}</div>
  <div class="body"><p class="no">Project ${i + 1}</p><h3>${clean(p.title)}${p.draft ? ` <span class="draft">Draft</span>` : ""}</h3><p>${clean(p.summary)}</p>
  <ul class="points">${p.points.map((d) => `<li>${clean(d)}</li>`).join("")}</ul><p class="context">${clean(p.context)}</p>${tags(p.stack)}${links(p)}</div>
  ${details(p)}
</article>`;
const small = (p) => `<article class="card tilt" ${attrs(p)}>${pic(p)}<h3>${clean(p.title)}</h3><p>${clean(p.summary)}</p>${tags(p.stack)}${links(p)}</article>`;

export function render(content, problems = [], found = "") {
  const c = { ...content, photo: content.photo || found };
  const title = `${clean(c.name)}, ${clean(c.headline.join(" and "))}`;
  const url = c.siteUrl?.replace(/\/$/, "");
  const all = [...c.projects, ...c.more];
  const shown = new Set(all.map((p) => p.title));
  const kinds = [...new Set(all.flatMap((p) => p.kinds))];
  const user = clean(c.github).split("/").pop();
  const sections = [["about", "About"], ["projects", "Projects"], ["skills", "Skills"], ["github", "GitHub"], ...(c.events.length ? [["hackathons", "Hackathons"]] : []), ["contact", "Contact"]];
  const label = (id) => { const i = sections.findIndex(([s]) => s === id); return `<p class="label">${String(i + 1).padStart(2, "0")} / ${sections[i][1]}</p>`; };
  const strip = c.strip.map((s) => `<li>${clean(s)}</li>`).join("");
  const results = [...sections.map(([id, t]) => [id, t, "Section"]), ...all.map((p) => [slug(p.title), p.title, `Project: ${p.stack.join(", ")}`])];
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title>
<meta name="description" content="${clean(c.intro)}">
<meta property="og:type" content="website">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${clean(c.intro)}">
${url ? `<link rel="canonical" href="${esc(url)}/"><meta property="og:url" content="${esc(url)}/">` : ""}
<script>document.documentElement.classList.add("js");try{if(localStorage.theme==="dark")document.documentElement.dataset.theme="dark"}catch{}</script>
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600&family=Syne:wght@700&display=swap">
<link rel="stylesheet" href="styles.css">
<script src="app.js" defer></script>
</head>
<body id="top">
<canvas id="bg" aria-hidden="true"></canvas>
<a class="skip" href="#projects">Skip to projects</a>
<header>
  <a class="logo" href="#top" aria-label="${clean(c.name)}, back to top">${clean(c.name)[0]}<i>.</i></a>
  <div class="tools">
    <button class="btn square" id="search-open" aria-label="Search this site">${glyphs.search}</button>
    <button class="btn square" id="theme" aria-label="Dark mode" aria-pressed="false">${glyphs.theme}</button>
    <details id="menu"><summary class="btn square" aria-label="Menu">${glyphs.menu}</summary><nav aria-label="Main">${sections.map(([id, t]) => `<a href="#${id}">${t}</a>`).join("")}</nav></details>
  </div>
</header>
${problems.length ? `<details class="todo"><summary>Preview only: ${problems.length} left to fill in</summary><ul>${problems.map((p) => `<li>${esc(p)}</li>`).join("")}</ul></details>` : ""}
<main>
  <section class="hero">
    <div>
      ${c.status ? `<p class="status">${clean(c.status)}</p>` : ""}
      <p class="hello">Hello, I'm</p>
      <h1>${clean(c.name)}<i>.</i></h1>
      <p class="roles">${c.headline.map((h, i) => `<span${i ? "" : ` class="mark"`}>${clean(h)}</span>`).join(" ")}</p>
      <p class="intro">${clean(c.intro)}</p>
      <p class="links">${btn("#projects", "My work", "lime")}${btn("#contact", "Contact")}${btn(c.resume, "Résumé", "yellow")}</p>
      <p class="social"><a href="${clean(c.github)}">GitHub</a><a href="${clean(c.linkedin)}">LinkedIn</a></p>
    </div>
    <div class="portrait">${c.photo ? `<img src="${esc(c.photo)}" alt="${clean(c.name)}">` : robot}</div>
  </section>
  <div class="strip"><ul aria-label="Technologies">${strip}</ul>${`<ul aria-hidden="true" class="copy">${strip}</ul>`.repeat(3)}</div>
  <section id="about">
    ${label("about")}
    <div class="about"><div><h2>${clean(c.aboutTitle)}</h2>${c.about.map((p) => `<p>${clean(p)}</p>`).join("")}</div>
    <ul class="stats">${c.stats.map((s) => `<li><strong>${clean(s.value)}</strong>${clean(s.label)}</li>`).join("")}</ul></div>
    <dl class="facts">${c.facts.map(([k, v]) => `<div class="tilt"><dt>${clean(k)}</dt><dd>${clean(v)}</dd></div>`).join("")}</dl>
  </section>
  <section id="projects">
    ${label("projects")}<h2>${clean(c.workTitle)}</h2>
    <div class="filters" role="group" aria-label="Filter projects">${["All", ...kinds].map((k, i) => `<button class="btn" data-kind="${esc(k)}" aria-pressed="${!i}"><span>${esc(k)}</span></button>`).join("")}</div>
    ${c.projects.map(project).join("")}
    ${c.more.length ? `<div class="group"><h3 class="sub">More projects</h3><div class="grid">${c.more.map(small).join("")}</div></div>` : ""}
  </section>
  <section id="skills">
    ${label("skills")}<h2>${clean(c.skillsTitle)}</h2><p class="hint">Pick a skill to see where I used it.</p>
    <div class="skills">${Object.entries(c.skills).map(([g, list]) => {
      const items = Object.entries(list).map(([k, v]) => [k, v.filter((t) => shown.has(t))]);
      return `<div class="card skillset"><h3>${esc(g)}</h3><div class="chips">${items.map(([k], i) => `<button data-skill="${i}" aria-pressed="${!i}">${esc(k)}</button>`).join("")}</div>${items.map(([k, v], i) => `<p class="used"${i ? " data-off" : ""}><b>${esc(k)}</b> ${v.length ? `is used in ${v.map((t) => `<a href="#${slug(t)}">${clean(t)}</a>`).join(" and ")}` : ""}</p>`).join("")}</div>`;
    }).join("")}</div>
  </section>
  <section id="github" data-user="${user}">
    ${label("github")}<h2>${clean(c.githubTitle)}</h2>
    <div class="repos">${c.repos.map((r) => `<a class="card tilt" href="${clean(c.github)}/${esc(r.name)}"><strong>${esc(r.name)}</strong><span>${esc(r.language)}</span><small>Updated ${date(r.updated)}</small></a>`).join("")}</div>
    <p class="links">${btn(c.github, "GitHub profile")}</p>
  </section>
  ${c.events.length ? `<section id="hackathons">${label("hackathons")}<h2>${clean(c.eventsTitle)}</h2><ol class="events">${c.events.map((e) => `<li class="card tilt"><span class="when">${clean(e.when)}</span><h3>${clean(e.what)}</h3><p>${clean(e.where)}</p><p><b>${clean(e.note)}</b></p></li>`).join("")}</ol></section>` : ""}
</main>
<footer id="contact">
  <div>${label("contact")}<h2>${clean(c.contactTitle)}</h2><p>My inbox is open.</p>
  <p><a class="mail" href="mailto:${clean(c.email)}">${clean(c.email)}</a></p><p class="links">${btn(c.linkedin, "LinkedIn")}${btn(c.github, "GitHub")}</p></div>
  <form id="form" data-to="${clean(c.email)}">
    <label for="f-name">Your name</label><input id="f-name" name="name" autocomplete="name" required>
    <label for="f-msg">Message</label><textarea id="f-msg" name="message" rows="5" required></textarea>
    <button class="btn dark"><span>Write email</span>${arrow}</button><small>Opens your email app with the message filled in.</small>
  </form>
</footer>
<dialog id="search" aria-label="Search this site"><form method="dialog"><label class="sr" for="q">Search</label><input id="q" type="search" placeholder="Search projects, skills, sections" autocomplete="off"><button class="btn"><span>Close</span></button></form>
<ul>${results.map(([id, t, k]) => `<li><a href="#${id}"><b>${clean(t)}</b> <small>${clean(k)}</small></a></li>`).join("")}</ul><p id="none" hidden>Nothing matches. Try a language or project name.</p></dialog>
</body>
</html>`;
}
