const seek = document.querySelector(".seek");
const found = document.querySelector(".found");
const list = document.querySelector(".shelf details");
if (matchMedia("(max-width: 52rem)").matches) list.open = false;

const shelf = document.querySelector(".shelf");
const here = shelf.querySelector("[aria-current]");
if (here) shelf.scrollTop = here.offsetTop - shelf.clientHeight / 2;

let pages;
async function index() {
  pages ??= fetch(new URL(`${seek.dataset.up}search.json`, document.baseURI)).then((r) => r.json());
  return pages;
}

seek.addEventListener("focus", index, { once: true });
seek.addEventListener("input", async () => {
  const words = seek.value.toLowerCase().split(/\s+/).filter(Boolean);
  const all = words.length ? await index() : [];
  const score = ([title, , about]) => {
    const name = title.toLowerCase();
    const text = `${name} ${about.toLowerCase()}`;
    if (!words.every((w) => text.includes(w))) return 0;
    return words.reduce((n, w) => n + (name === w ? 9 : name.startsWith(w) ? 5 : name.includes(w) ? 3 : 1), 0);
  };
  const best = all.map((p) => [score(p), p]).filter(([n]) => n > 0).sort((a, b) => b[0] - a[0]).slice(0, 12);
  found.replaceChildren(...best.map(([, [title, address, about]]) => {
    const item = document.createElement("li");
    const link = document.createElement("a");
    const name = document.createElement("strong");
    link.href = seek.dataset.up + address;
    name.textContent = title;
    link.append(name, about);
    item.append(link);
    return item;
  }));
  if (words.length && !best.length) {
    const nothing = document.createElement("li");
    nothing.textContent = "Nothing found. Try the number of an error, or one word.";
    found.replaceChildren(nothing);
  }
  list.hidden = words.length > 0;
});
