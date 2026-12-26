const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const root = document.documentElement;
const still = matchMedia("(prefers-reduced-motion: reduce)");
const mouse = matchMedia("(hover: hover) and (pointer: fine)").matches;

// Background: dots that swell near the pointer, and cubes that drift as you scroll
const canvas = $("#bg"), ctx = canvas.getContext("2d");
// [side, how far into the side margin, height on screen, size]: they stay clear of the text
const cubes = [[0, .5, .2, 30], [1, .4, .16, 38], [1, .55, .58, 24], [0, .35, .68, 40], [1, .3, .9, 32], [0, .7, .95, 18], [1, .75, .36, 14], [0, .75, .44, 14]];
let W, H, dotColor, dark, pointer = { x: -999, y: -999 }, frame = 0;
function resize() {
  const d = Math.min(devicePixelRatio || 1, 1.5);
  W = innerWidth; H = innerHeight;
  canvas.width = W * d; canvas.height = H * d;
  ctx.setTransform(d, 0, 0, d, 0, 0);
  draw(performance.now());
}
function face(points, fill) {
  ctx.beginPath(); points.forEach(([x, y]) => ctx.lineTo(x, y)); ctx.closePath();
  ctx.fillStyle = fill; ctx.fill(); ctx.stroke();
}
function draw(t) {
  ctx.clearRect(0, 0, W, H);
  ctx.fillStyle = dotColor;
  const gap = 34, shift = (scrollY * .15) % gap;
  for (let x = gap / 2; x < W; x += gap) for (let y = gap / 2 - shift; y < H + gap; y += gap) {
    const near = Math.max(0, 1 - Math.hypot(x - pointer.x, y - pointer.y) / 150);
    ctx.beginPath(); ctx.arc(x, y, 1.3 + near * 2.2, 0, 7); ctx.fillStyle = near ? (dark ? "#8fa53a" : "#c3e04a") : dotColor; ctx.fill();
  }
  const tones = dark ? ["#33372a", "#282b20", "#1e2018"] : ["#f7fbe6", "#e9f3c4", "#dbe9a6"];
  ctx.strokeStyle = dark ? "#4b4f3c" : "#c3cda0"; ctx.lineWidth = 1.5;
  const margin = Math.max(0, (W - 1040) / 2);
  cubes.forEach(([side, inset, cy, size], i) => {
    const s = Math.min(size, 16 + margin * .3), a = t / 2600 + i * 1.7, span = H + 160;
    const x = (side ? W - margin * inset : margin * inset) + Math.cos(a) * 5 + (pointer.x > 0 ? (pointer.x / W - .5) * s * -.2 : 0);
    const y = ((cy * H + Math.sin(a) * 12 - scrollY * (.04 + s / 500) + 80) % span + span) % span - 80;
    const w = s * .87 * (1 + Math.sin(a * .7) * .06), h = s / 2;
    face([[x, y - s], [x + w, y - h], [x, y], [x - w, y - h]], tones[0]);
    face([[x - w, y - h], [x, y], [x, y + s], [x - w, y + h]], tones[1]);
    face([[x + w, y - h], [x, y], [x, y + s], [x + w, y + h]], tones[2]);
  });
}
function loop(t) { draw(t); frame = requestAnimationFrame(loop); }
function run() {
  cancelAnimationFrame(frame);
  if (still.matches) draw(0); else if (!document.hidden) frame = requestAnimationFrame(loop);
}
function readTheme() {
  dark = root.dataset.theme === "dark";
  dotColor = getComputedStyle(root).getPropertyValue("--dot");
  $("#theme").setAttribute("aria-pressed", dark);
}
readTheme(); resize(); run();
addEventListener("resize", resize);
document.addEventListener("visibilitychange", run);
still.addEventListener("change", run);
$("#theme").onclick = () => {
  if (dark) delete root.dataset.theme; else root.dataset.theme = "dark";
  try { localStorage.theme = dark ? "light" : "dark"; } catch {}
  readTheme(); draw(performance.now());
};

// Pointer effects: button fill, card tilt, robot eyes
addEventListener("pointermove", (e) => {
  if (!mouse || still.matches) return;
  pointer = { x: e.clientX, y: e.clientY };
  const card = e.target.closest?.(".tilt");
  if (card) {
    const r = card.getBoundingClientRect(), max = r.width > 600 ? 1.5 : 5;
    card.style.setProperty("--ry", `${((e.clientX - r.left) / r.width - .5) * max * 2}deg`);
    card.style.setProperty("--rx", `${(.5 - (e.clientY - r.top) / r.height) * max * 2}deg`);
  }
  const eyes = $(".eyes");
  if (eyes) {
    const r = eyes.getBoundingClientRect(), a = Math.atan2(e.clientY - r.top - r.height / 2, e.clientX - r.left - r.width / 2);
    eyes.style.transform = `translate(${Math.cos(a) * 12}px,${Math.sin(a) * 10}px)`;
  }
});
$$(".tilt").forEach((c) => c.addEventListener("pointerleave", () => { c.style.removeProperty("--rx"); c.style.removeProperty("--ry"); }));
$$(".btn").forEach((b) => b.addEventListener("pointerenter", (e) => {
  const r = b.getBoundingClientRect();
  b.style.setProperty("--x", `${e.clientX - r.left}px`); b.style.setProperty("--y", `${e.clientY - r.top}px`);
}));

// Cards below the first screen slide in, and numbers count up, once
if (!still.matches && "IntersectionObserver" in window) {
  const seen = new IntersectionObserver((list) => list.forEach(({ isIntersecting, target }) => {
    if (!isIntersecting) return;
    seen.unobserve(target);
    target.classList.remove("wait");
    setTimeout(() => target.classList.remove("come"), 600);
    const n = $("strong", target);
    if (target.matches(".stats li") && n) count(n);
  }), { rootMargin: "0px 0px -6% 0px" });
  $$(".project,.card,.facts div,.stats li").forEach((el) => {
    if (el.getBoundingClientRect().top > innerHeight) { el.classList.add("wait", "come"); seen.observe(el); }
  });
  addEventListener("beforeprint", () => $$(".wait").forEach((el) => el.classList.remove("wait")));
}
function count(el) {
  const text = el.textContent, start = performance.now();
  (function step(now) {
    const k = Math.min(1, Math.max(0, now - start) / 900);
    el.textContent = k < 1 ? text.replace(/^[\d,]+/, (n) => Math.round(+n.replace(/,/g, "") * k).toLocaleString("en-US")) : text;
    if (k < 1) requestAnimationFrame(step);
  })(start);
}

// Project filters
function filter(kind) {
  $$("[data-kind]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.kind === kind));
  $$("[data-kinds]").forEach((p) => { p.hidden = kind !== "All" && !p.dataset.kinds.split("|").includes(kind); });
  $$(".group").forEach((g) => { g.hidden = !$("[data-kinds]:not([hidden])", g); });
}
$$("[data-kind]").forEach((b) => { b.onclick = () => filter(b.dataset.kind); });

// Skill picker
$$(".skillset").forEach((set) => $$("button", set).forEach((b, i) => {
  b.onclick = () => {
    $$("button", set).forEach((x) => x.setAttribute("aria-pressed", x === b));
    $$(".used", set).forEach((p, j) => p.toggleAttribute("data-off", i !== j));
  };
}));

// Search and menu
const search = $("#search"), q = $("#q"), menu = $("#menu");
function find() {
  const words = q.value.toLowerCase().split(/\s+/).filter(Boolean);
  let hits = 0;
  $$("li", search).forEach((li) => {
    const hit = words.every((w) => li.textContent.toLowerCase().includes(w));
    li.hidden = !hit; hits += hit;
  });
  $("#none").hidden = hits > 0;
}
$("#search-open").onclick = () => { q.value = ""; find(); search.showModal(); q.focus(); };
q.oninput = find;
q.onkeydown = (e) => {
  if (e.key !== "Enter") return;
  e.preventDefault(); $("li:not([hidden]) a", search)?.click();
};
search.addEventListener("click", (e) => { if (e.target === search) search.close(); });
document.addEventListener("click", (e) => {
  if (!menu.contains(e.target) || e.target.closest("nav a")) menu.open = false;
  const a = e.target.closest('a[href^="#"]');
  if (!a) return;
  search.close();
  // A link to a project must work even if a filter is hiding it
  if (document.getElementById(a.getAttribute("href").slice(1))?.hidden) filter("All");
});
addEventListener("keydown", (e) => { if (e.key === "Escape" && menu.open) { menu.open = false; $("summary", menu).focus(); } });

// Contact form: opens the visitor's own email app
$("#form").onsubmit = (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  location.href = `mailto:${e.target.dataset.to}?subject=${encodeURIComponent(`Hello from ${f.get("name")}`)}&body=${encodeURIComponent(`${f.get("message")}\n\n${f.get("name")}`)}`;
};

// Refresh the repository list; the built-in list stays if GitHub can't be reached
const gh = $("#github");
fetch(`https://api.github.com/users/${encodeURIComponent(gh.dataset.user)}/repos?sort=pushed&per_page=30`)
  .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
  .then((list) => {
    const cards = $$(".repos a");
    const repos = list.filter((r) => !r.fork && r.size > 0 && r.language && !/^(portfolio|skills-)/.test(r.name)).slice(0, cards.length);
    if (repos.length < cards.length) return;
    repos.forEach((r, i) => {
      cards[i].href = `https://github.com/${gh.dataset.user}/${encodeURIComponent(r.name)}`;
      $("strong", cards[i]).textContent = r.name;
      $("span", cards[i]).textContent = r.language;
      $("small", cards[i]).textContent = `Updated ${new Date(r.pushed_at).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}`;
    });
  })
  .catch(() => {});

// Cursor ring that trails the pointer. Only for a mouse, and not with reduced motion.
if (mouse) {
  const ring = document.createElement("div");
  ring.id = "ring"; ring.setAttribute("aria-hidden", "true");
  document.body.append(ring);
  let x = 0, y = 0, tx = 0, ty = 0, moving = false;
  const follow = () => {
    x += (tx - x) * .2; y += (ty - y) * .2;
    ring.style.transform = `translate(${x}px,${y}px)`;
    moving = Math.hypot(tx - x, ty - y) > .2;
    if (moving) requestAnimationFrame(follow);
  };
  addEventListener("pointermove", (e) => {
    if (still.matches || e.target.closest?.("input,textarea,dialog")) { ring.classList.remove("on"); return; }
    tx = e.clientX; ty = e.clientY;
    if (!ring.classList.contains("on")) { x = tx; y = ty; ring.classList.add("on"); }
    ring.classList.toggle("link", !!e.target.closest?.("a,button,summary"));
    if (!moving) { moving = true; requestAnimationFrame(follow); }
  });
  addEventListener("pointerdown", () => ring.classList.add("down"));
  addEventListener("pointerup", () => ring.classList.remove("down"));
  root.addEventListener("pointerleave", () => ring.classList.remove("on"));
}
