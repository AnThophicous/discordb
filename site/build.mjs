import { cpSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, posix } from "node:path";
import { fileURLToPath } from "node:url";
import { Marked } from "marked";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, "..");
const OUT = join(ROOT, "build", "site");
const ADDRESS = "https://anthophicous.github.io/discordb";
const CODE = "https://github.com/AnThophicous/discordb";
const VERSION = /VERSION: str = "(.*)"/.exec(readFileSync(join(ROOT, "src/rest/request.blood"), "utf8"))[1];

const SHELVES = [
  ["Begin", ["start", "toolkit", "settings", "computers", "hosting", "stability"]],
  ["Make the bot do things", ["commands", "buttons-and-menus", "forms", "messages", "panels-and-polls", "events", "servers", "timers-and-state"]],
  ["When something fails", ["errors", "diagnostics", "intents", "errors/index"]],
  ["Look something up", ["reference/index"]],
];

const escape = (text) => text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
const slug = (text) => text.toLowerCase().replace(/[^\p{L}\p{N}\- _]/gu, "").trim().replaceAll(" ", "-");
const plain = (text) => text.replace(/<[^>]+>/g, "").replace(/\[([^\]]*)\]\([^)]*\)/g, "$1").replace(/[*`]/g, "");

const KEYWORDS = new Set("as assert bundle catch const else enum fail fails false fn for from if impl in is layer let loop match move mut namespace needs priv provide pub return service struct test trait true try while".split(" "));

function painted(code, language) {
  const pattern = language === "blood" ? /("(?:[^"\\\n]|\\.)*")|(@[\w.]+)|([A-Za-z_]\w*)/g : language === "toml" ? /("(?:[^"\\\n]|\\.)*")|(^\[.*\]$)/gm : null;
  if (!pattern) return escape(code);
  let out = "";
  let last = 0;
  for (const hit of code.matchAll(pattern)) {
    const [whole, string, mark, word] = hit;
    const kind = string ? "s" : mark ? "a" : KEYWORDS.has(word) ? "k" : "";
    out += escape(code.slice(last, hit.index)) + (kind ? `<span class="${kind}">${escape(whole)}</span>` : escape(whole));
    last = hit.index + whole.length;
  }
  return out + escape(code.slice(last));
}

function placeOf(file) {
  if (file === "main.md") return "docs/index.html";
  if (file.startsWith("Docs/")) return `docs/${file.slice(5).replace(/README\.md$/, "index.md").replace(/\.md$/, ".html")}`;
  return null;
}

function linked(href, file) {
  if (/^(https?:|mailto:|#)/.test(href)) return href;
  const [path, anchor] = href.split("#");
  const target = posix.normalize(posix.join(posix.dirname(file), path));
  const place = placeOf(target);
  const end = anchor ? `#${anchor}` : "";
  return place ? posix.relative(posix.dirname(placeOf(file)), place) + end : `${CODE}/blob/main/${target}${end}`;
}

function reader(file) {
  const seen = new Map();
  const heads = [];
  const marked = new Marked({ gfm: true });
  marked.use({
    renderer: {
      heading({ tokens, depth, text }) {
        const base = slug(plain(text));
        const n = seen.get(base) ?? 0;
        seen.set(base, n + 1);
        const id = n ? `${base}-${n}` : base;
        heads.push({ depth, id, title: plain(text) });
        const inside = this.parser.parseInline(tokens);
        return depth === 1 ? `<h1>${inside}</h1>\n` : `<h${depth} id="${id}"><a href="#${id}">${inside}</a></h${depth}>\n`;
      },
      link({ href, tokens }) {
        return `<a href="${escape(linked(href, file))}">${this.parser.parseInline(tokens)}</a>`;
      },
      code({ text, lang }) {
        return `<pre tabindex="0"><code>${painted(text, lang)}</code></pre>\n`;
      },
      table(token) {
        const row = (cells, tag) => `<tr>${cells.map((c) => `<${tag}>${this.parser.parseInline(c.tokens)}</${tag}>`).join("")}</tr>`;
        return `<div class="table" tabindex="0" role="region" aria-label="Table"><table><thead>${row(token.header, "th")}</thead><tbody>${token.rows.map((r) => row(r, "td")).join("")}</tbody></table></div>\n`;
      },
    },
  });
  return { marked, heads };
}

const DROP = readFileSync(join(HERE, "icon.svg"), "utf8").replace("<svg ", '<svg width="20" height="20" aria-hidden="true" ').trim();

function bar(up, here) {
  const link = (address, text, name, extra = "") => `<a${extra} href="${address}"${name === here ? ' aria-current="page"' : ""}>${text}</a>`;
  return `<nav class="bar" aria-label="Main">
  <a class="name" href="${up || "./"}">${DROP}discordb</a>
  ${link(`${up}docs/index.html`, "Guides", "guides")}
  ${link(`${up}docs/reference/index.html`, "Reference", "reference", ' class="wide"')}
  ${link(`${up}docs/errors/index.html`, "Errors", "errors", ' class="wide"')}
  ${link(`${up || "./"}#download`, "Download", "download")}
  ${link(CODE, "GitHub", "github")}
</nav>`;
}

function foot(up) {
  return `<footer class="foot">
  <nav aria-label="More">
    <a href="${up}docs/index.html">Guides</a>
    <a href="${CODE}/releases">Releases</a>
    <a href="${CODE}/blob/main/CHANGELOG.md">Changelog</a>
    <a href="${CODE}/issues">Tell us what broke</a>
    <a href="${CODE}/blob/main/LICENSE">Apache 2.0</a>
  </nav>
  <p>discordb is a community project. Discord didn't make it and doesn't endorse it. The Discord name and logo belong to Discord Inc.</p>
</footer>`;
}

function filled(text, values) {
  return text.replace(/@(\w+)@/g, (whole, key) => values[key] ?? whole);
}

function downloads() {
  const groups = JSON.parse(readFileSync(join(HERE, "downloads.json"), "utf8").replaceAll("@version@", VERSION));
  const at = (file) => `${CODE}/releases/download/v${VERSION}/${file}`;
  const kind = (file) => /\.(tar\.gz|pkg\.tar\.zst|\w+)$/.exec(file)[1];
  const line = (f) => (f.also
    ? `<span>${f.for}</span><span><a href="${at(f.file)}" aria-label="${f.for}, x64">${kind(f.file)}, x64</a><a href="${at(f.also)}" aria-label="${f.for}, ARM">ARM</a></span>`
    : `<a href="${at(f.file)}">${f.for}</a><span>${kind(f.file)}</span>`);
  return groups
    .map((g) => `    <div class="group" data-system="${g.system}">
      <h3>${g.name}</h3>
      <ul>
${g.files.map((f) => `        <li>${line(f)}</li>`).join("\n")}
      </ul>
    </div>`)
    .join("\n");
}

function write(place, text) {
  mkdirSync(dirname(join(OUT, place)), { recursive: true });
  writeFileSync(join(OUT, place), text);
}

function sources() {
  const inside = (folder) => readdirSync(join(ROOT, folder), { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? inside(`${folder}/${e.name}`) : e.name.endsWith(".md") ? [`${folder}/${e.name}`] : []));
  return ["main.md", ...inside("Docs")];
}

function section(place) {
  if (place.startsWith("docs/reference/")) return "reference";
  if (place.startsWith("docs/errors/")) return "errors";
  return "guides";
}

function shelf(place, titles) {
  const from = posix.dirname(place);
  const item = (name) => {
    const target = `docs/${name}.html`;
    return `<li><a href="${posix.relative(from, target)}"${target === place ? ' aria-current="page"' : ""}>${escape(titles.get(target))}</a></li>`;
  };
  const more = section(place) === "guides" ? [] : [...titles.keys()].filter((t) => t.startsWith(`docs/${section(place)}/`) && !t.endsWith("index.html")).map((t) => t.slice(5, -5));
  return SHELVES.map(([name, pages]) => {
    const own = more.length && pages.some((p) => p.startsWith(section(place) + "/")) ? [...pages, ...more] : pages;
    return `<h2>${name}</h2><ul>${own.map(item).join("")}</ul>`;
  }).join("");
}

function build() {
  rmSync(OUT, { recursive: true, force: true });
  mkdirSync(OUT, { recursive: true });
  for (const name of ["style.css", "docs.css", "mark.js", "page.js", "docs.js", "icon.svg", "og.png", "fonts"]) cpSync(join(HERE, name), join(OUT, name), { recursive: true });
  const pages = sources().map((file) => {
    const text = readFileSync(join(ROOT, file), "utf8");
    const { marked, heads } = reader(file);
    return { file, place: placeOf(file), text, html: marked.parse(text), heads };
  });
  const titles = new Map(pages.map((p) => [p.place, p.heads[0].title]));
  const search = [];
  for (const page of pages) {
    const up = "../".repeat(page.place.split("/").length - 1);
    const title = titles.get(page.place);
    const first = plain(page.text.split("\n\n").find((b) => b && !/^[#|>`\-\d]/.test(b)) ?? "").replaceAll("\n", " ");
    write(page.place, `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escape(title)} · discordb</title>
<meta name="description" content="${escape(first.slice(0, 155))}">
<link rel="canonical" href="${ADDRESS}/${page.place}">
<meta name="theme-color" content="#0a0c16">
<link rel="icon" href="${up}icon.svg" type="image/svg+xml">
<link rel="preload" href="${up}fonts/onest.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${up}style.css">
<link rel="stylesheet" href="${up}docs.css">
<script type="module" src="${up}docs.js"></script>
</head>
<body>
<a class="skip" href="#main">Skip to the text</a>
${bar(up, section(page.place))}
<div class="manual">
<aside class="shelf" aria-label="Pages">
<input class="seek" type="search" placeholder="Search, or an error code" aria-label="Search the guides" data-up="${up}">
<ul class="found" aria-live="polite"></ul>
<details open><summary>All pages</summary>${shelf(page.place, titles)}</details>
</aside>
<main class="page" id="main">
${page.html}
<div class="turn"><a href="${CODE}/blob/main/${page.file}">This page in Markdown</a><a href="${CODE}/issues">Something here is wrong</a></div>
</main>
</div>
${foot(up)}
</body>
</html>
`);
    const blocks = page.text.split(/\n(?=#{1,3} )/);
    for (const [i, head] of page.heads.entries()) {
      const body = (blocks[i] ?? "").split("\n").slice(1).join(" ").replace(/```[\s\S]*?```/g, " ").replace(/[|#>]|---+/g, " ");
      search.push([head.title, `${page.place}${head.depth === 1 ? "" : `#${head.id}`}`, plain(body).replace(/\s+/g, " ").trim().slice(0, 90)]);
    }
  }
  write("search.json", JSON.stringify(search));
  const values = { address: ADDRESS, version: VERSION, nav: bar("", ""), footer: foot(""), downloads: downloads() };
  for (const name of ["install.sh", "install.ps1"]) write(name, filled(readFileSync(join(HERE, name), "utf8"), { version: VERSION }));
  write("index.html", filled(readFileSync(join(HERE, "index.html"), "utf8"), values));
  write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${["", ...pages.map((p) => p.place)].map((p) => `<url><loc>${ADDRESS}/${p}</loc></url>`).join("\n")}\n</urlset>\n`);
  write("404.html", filled(readFileSync(join(HERE, "404.html"), "utf8"), { ...values, nav: bar(`${ADDRESS}/`, ""), footer: foot(`${ADDRESS}/`) }));
  check(pages);
  console.log(`${pages.length + 2} pages and ${search.length} things to find are in build/site`);
}

function check(pages) {
  const all = new Map(["index.html", ...pages.map((p) => p.place)].map((p) => [p, readFileSync(join(OUT, p), "utf8")]));
  const bad = ["index.html", "404.html", "install.sh", "install.ps1"].filter((name) => /@(version|address|nav|footer|downloads)@/.test(readFileSync(join(OUT, name), "utf8"))).map((name) => `${name}: something wasn't filled in`);
  for (const [place, html] of all) {
    for (const [, href] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
      if (/^(https?:|mailto:|data:)/.test(href)) continue;
      const [path, anchor] = href.split("#");
      const target = path ? posix.normalize(posix.join(posix.dirname(place), path)).replace(/^\.$|^\.\/$/, "index.html").replace(/\/$/, "/index.html") : place;
      const text = all.get(target);
      if (!text) {
        try { readFileSync(join(OUT, target)); } catch { bad.push(`${place}: ${href}`); }
      } else if (anchor && !text.includes(`id="${anchor}"`)) bad.push(`${place}: ${href} has no such heading`);
    }
  }
  if (bad.length) {
    console.error(`broken:\n${bad.join("\n")}`);
    process.exit(1);
  }
}

build();
