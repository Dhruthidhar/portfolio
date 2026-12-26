const esc = (s) => String(s).replace(/[&<>"']/g, (ch) => `&#${ch.charCodeAt(0)};`);
const clean = (s = "") => esc(s.replace(/^TODO\s*/, ""));
const link = (href, text, cls = "") => (href ? `<a${cls && ` class="${cls}"`} href="${clean(href)}">${text}</a>` : "");
const tags = (list) => `<ul class="tags">${list.map((t) => `<li>${clean(t)}</li>`).join("")}</ul>`;
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");
const sr = (s) => `<span class="sr">: ${clean(s)}</span>`;

const shapes = `<svg class="shape s1" viewBox="0 0 90 70" aria-hidden="true"><path d="M18 14v40M18 34h34M52 34l20-20M52 34l20 20" fill="none" stroke="#111" stroke-width="2"/><g stroke="#111" stroke-width="2"><circle cx="18" cy="14" r="8" fill="#fff"/><circle cx="18" cy="54" r="8" fill="#4d62e5"/><circle cx="52" cy="34" r="8" fill="#ffd84d"/><circle cx="74" cy="12" r="8" fill="#fff"/><circle cx="74" cy="56" r="8" fill="#fff"/></g></svg>
<svg class="shape s2" viewBox="0 0 60 60" aria-hidden="true"><path d="M12 8l38 18-17 6-6 18z" fill="#ffd84d" stroke="#111" stroke-width="2" stroke-linejoin="round"/></svg>
<svg class="shape s3" viewBox="0 0 80 60" aria-hidden="true"><path d="M26 10L8 30l18 20M54 10l18 20-18 20M45 6L35 54" fill="none" stroke="#111" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>
<svg class="shape s4" viewBox="0 0 60 66" aria-hidden="true"><path d="M30 5l23 8v18c0 15-9 24-23 30C16 55 7 46 7 31V13z" fill="#6fcf79" stroke="#111" stroke-width="2" stroke-linejoin="round"/><path d="M20 32l8 8 14-16" fill="none" stroke="#111" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

const icons = {
  agent: `<rect x="34" y="20" width="62" height="48" rx="8" fill="#111"/><rect x="28" y="14" width="62" height="48" rx="8" fill="#fff"/><path d="M59 14V5"/><circle cx="59" cy="5" r="3" fill="#ffd84d"/><circle cx="46" cy="33" r="6" fill="#4d62e5"/><circle cx="72" cy="33" r="6" fill="#4d62e5"/><path d="M46 50h26"/>`,
  web: `<rect x="24" y="14" width="80" height="58" rx="6" fill="#111"/><rect x="18" y="8" width="80" height="58" rx="6" fill="#fff"/><path d="M18 22h80M28 34h26M28 44h26M28 54h16"/><rect x="66" y="34" width="22" height="22" rx="3" fill="#6fcf79"/><g fill="#111"><circle cx="26" cy="15" r="1.500"/><circle cx="33" cy="15" r="1.500"/></g>`,
  systems: `<rect x="24" y="14" width="80" height="58" rx="6" fill="#111"/><rect x="18" y="8" width="80" height="58" rx="6" fill="#fff"/><path d="M18 27h80M18 47h80"/><g fill="#ffd84d"><circle cx="30" cy="17.500" r="4"/><circle cx="30" cy="37" r="4"/><circle cx="30" cy="56.500" r="4"/></g><path d="M44 17.500h42M44 37h30M44 56.500h36"/>`,
};
const icon = (name) => `<svg viewBox="0 0 122 80" aria-hidden="true" fill="none" stroke="#111" stroke-width="2" stroke-linecap="round">${icons[name] ?? icons.web}</svg>`;

const links = (p) => `<p class="links">${link(p.live, `Open the app${sr(p.title)}`, "pill lime")}${link(p.code, `See the code${sr(p.title)}`, "pill")}</p>`;

const project = (p) => `
<article class="project" id="${slug(p.title)}">
  <div class="frame ${esc(p.color ?? "lime")}">${p.image ? `<img src="${esc(p.image)}" alt="${esc(p.imageAlt)}" loading="lazy">` : `<span>Add a screenshot</span>`}</div>
  <div>
    <h3>${clean(p.title)}${p.draft ? ` <span class="draft">Draft</span>` : ""}</h3>
    <p>${clean(p.summary)}</p>
    <ul class="points">${p.points.map((d) => `<li>${clean(d)}</li>`).join("")}</ul>
    <p class="context">${clean(p.context)}</p>
    ${tags(p.stack)}${links(p)}
  </div>
  ${p.details?.length ? `<details class="more"><summary>Full details${sr(p.title)}</summary><dl>${p.details.map(([k, v]) => `<div><dt>${clean(k)}</dt><dd>${clean(v)}</dd></div>`).join("")}</dl></details>` : ""}
</article>`;

const small = (p) => `
<article class="card" id="${slug(p.title)}">
  ${p.image ? `<img src="${esc(p.image)}" alt="${esc(p.imageAlt)}" loading="lazy">` : ""}
  <h3>${clean(p.title)}</h3><p>${clean(p.summary)}</p>${tags(p.stack)}${links(p)}
</article>`;

export function render(c, problems = []) {
  const title = `${clean(c.name)}, ${clean(c.headline.join(" and "))}`;
  const url = c.siteUrl?.replace(/\/$/, "");
  const shown = new Set([...c.projects, ...c.more].map((p) => p.title));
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
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600&family=Syne:wght@700&display=swap">
<link rel="stylesheet" href="styles.css">
</head>
<body>
${problems.length ? `<details class="todo"><summary>Preview only: ${problems.length} left to fill in</summary><ul>${problems.map((p) => `<li>${esc(p)}</li>`).join("")}</ul></details>` : ""}
<a class="skip" href="#work">Skip to projects</a>
<header>
  <a class="logo" href="#top">${clean(c.name)}</a>
  <nav aria-label="Main"><a href="#about">About</a><a href="#work">Projects</a>${c.events.length ? `<a href="#events">Hackathons</a>` : ""}<a href="#contact">Contact</a></nav>
</header>
<main id="top">
  <section class="hero">
    ${shapes}
    <h1><span class="hello">Hello, I'm ${clean(c.name)}</span> ${c.headline.map((h) => `<span class="line">${clean(h)}</span>`).join(" ")}</h1>
    <p>${clean(c.intro)}</p>
    ${c.status ? `<p class="status">${clean(c.status)}</p>` : ""}
    <p class="links"><a class="pill lime" href="#contact">Get in touch</a><a class="pill" href="#work">View projects</a>${link(c.resume, "Résumé", "pill")}</p>
  </section>
  <ul class="strip" aria-label="Technologies">${c.strip.map((s) => `<li>${clean(s)}</li>`).join("")}</ul>
  <section id="about" class="about">
    <div><h2>${clean(c.aboutTitle)}</h2>${c.about.map((p) => `<p>${clean(p)}</p>`).join("")}</div>
    <ul class="stats">${c.stats.map((s) => `<li><strong>${clean(s.value)}</strong>${clean(s.label)}</li>`).join("")}</ul>
    <dl>${c.facts.map(([k, v]) => `<div><dt>${clean(k)}</dt><dd>${clean(v)}</dd></div>`).join("")}</dl>
  </section>
  <section>
    <h2 class="center">${clean(c.skillsTitle)}</h2>
    <div class="grid">${c.skills.map((s) => {
      const used = s.usedIn.filter((t) => shown.has(t));
      return `<article class="card skill"><div class="icon">${icon(s.icon)}</div><h3>${clean(s.title)}</h3><p>${clean(s.text)}</p>${tags(s.tools)}${used.length ? `<p class="used">Used in ${used.map((t) => `<a href="#${slug(t)}">${clean(t)}</a>`).join(", ")}</p>` : ""}</article>`;
    }).join("")}</div>
  </section>
  <section id="work">
    <div class="head"><h2>Things I've built</h2>${link(c.github, "All on GitHub", "pill")}</div>
    ${c.projects.map(project).join("")}
    ${c.more.length ? `<h2 class="sub">Smaller projects</h2><div class="grid">${c.more.map(small).join("")}</div>` : ""}
  </section>
  ${c.events.length ? `<section id="events"><h2>Hackathons</h2><ol class="events">${c.events.map((e) => `<li><span>${clean(e.when)}</span><div><h3>${clean(e.what)}</h3>${clean(e.where)}</div><p>${clean(e.note)}</p></li>`).join("")}</ol></section>` : ""}
</main>
<footer id="contact">
  <h2>${clean(c.contactTitle)}</h2>
  ${c.email ? `<a class="mail" href="mailto:${clean(c.email)}">${clean(c.email)}</a>` : ""}
  <p class="links">${link(c.linkedin, "LinkedIn", "pill")}${link(c.github, "GitHub", "pill")}${link(c.resume, "Résumé", "pill")}</p>
</footer>
</body>
</html>`;
}
