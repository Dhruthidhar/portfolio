// node build.mjs        -> writes the live site to dist/ (stops if TODOs remain)
// node build.mjs --dev  -> preview at http://localhost:4321, drafts included
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, resolve, sep } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { render } from "./template.mjs";

const root = fileURLToPath(new URL(".", import.meta.url));
const pub = join(root, "public");
const contentFile = join(root, "content.mjs");

// A photo saved as public/me.png (or .jpg, .jpeg, .webp) is used without editing content.mjs.
const findPhoto = () => readdirSync(pub).find((f) => /^me\.(png|jpe?g|webp)$/i.test(f)) ?? "";

export function findTodos(value, path = "") {
  if (typeof value === "string") return value.startsWith("TODO") ? [path] : [];
  if (!value || typeof value !== "object") return [];
  return Object.entries(value).flatMap(([k, v]) => findTodos(v, path ? `${path}.${k}` : k));
}

export function findProblems(c) {
  const problems = findTodos(c).map((p) => `${p} is still a TODO`);
  const file = (name, where) => {
    if (name && !existsSync(join(pub, name))) problems.push(`${where}: public/${name} does not exist`);
  };
  const link = (url, where) => {
    if (url && !/^(https?:\/\/|TODO)/.test(url)) problems.push(`${where} must start with https://`);
  };
  file(c.resume, "resume");
  file(c.photo, "photo");
  for (const key of ["siteUrl", "github", "linkedin"]) link(c[key], key);
  for (const p of [...c.projects, ...c.more]) {
    file(p.image, p.title);
    link(p.live, `${p.title} live link`);
    link(p.code, `${p.title} code link`);
    if (p.image && !p.imageAlt) problems.push(`${p.title}: describe the image in imageAlt`);
  }
  return problems;
}

async function build() {
  const all = (await import("./content.mjs")).default;
  const c = { ...all, projects: all.projects.filter((p) => !p.draft) };
  const problems = findProblems(c);
  if (!c.projects.length) problems.push("projects: every project is still a draft");
  if (problems.length) {
    console.error(`Not built. Fix these in content.mjs:\n${problems.map((p) => `  - ${p}`).join("\n")}`);
    process.exit(1);
  }
  const out = join(root, "dist");
  rmSync(out, { recursive: true, force: true });
  mkdirSync(out);
  cpSync(pub, out, { recursive: true });
  writeFileSync(join(out, "index.html"), render(c, [], findPhoto()));
  console.log("Built dist/");
}

function dev(port = Number(process.env.PORT) || 4321) {
  const types = { ".css": "text/css", ".js": "text/javascript", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp", ".pdf": "application/pdf" };
  createServer(async (req, res) => {
    try {
      const path = decodeURIComponent(new URL(req.url, "http://x").pathname);
      if (path === "/") {
        // A changing query makes Node re-read the file, so a refresh shows edits.
        const c = (await import(`${pathToFileURL(contentFile)}?t=${Date.now()}`)).default;
        res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
        return res.end(render(c, findProblems(c), findPhoto()));
      }
      const file = resolve(pub, `.${path}`);
      if (!file.startsWith(pub + sep) || !existsSync(file)) return res.writeHead(404).end("Not found");
      const body = readFileSync(file);
      res.writeHead(200, { "content-type": types[extname(file).toLowerCase()] ?? "application/octet-stream", "cache-control": "no-store" });
      res.end(body);
    } catch (err) {
      if (!res.headersSent) res.writeHead(500, { "content-type": "text/plain" });
      res.end(String(err.stack));
    }
  }).listen(port, "127.0.0.1", () => console.log(`Preview: http://localhost:${port}`));
}

if (process.argv.includes("--dev")) dev();
else await build();
