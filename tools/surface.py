import pathlib
import re

ROOT = pathlib.Path(__file__).resolve().parents[1]
SOURCE = ROOT / "src"


def sources():
    return [p for p in sorted(SOURCE.rglob("*.blood")) if "tests" not in p.name]


def area_of(path):
    return str(path.relative_to(SOURCE).with_suffix(""))


def closing(text, start):
    depth = 0
    for i in range(start, len(text)):
        if text[i] in "([{":
            depth += 1
        elif text[i] in ")]}":
            depth -= 1
            if depth == 0:
                return i
    raise ValueError(text[start : start + 80])


def split_top(text):
    parts, depth, now = [], 0, ""
    for c in text:
        depth += c in "([{<"
        depth -= c in ")]}" or (c == ">" and not now.endswith("-"))
        if c == "," and depth == 0:
            parts.append(now.strip())
            now = ""
        else:
            now += c
    return [p for p in [*parts, now.strip()] if p]


def functions():
    found = []
    for path in sources():
        text = path.read_text()
        for m in re.finditer(r"^pub fn ([\w.]+)(<[^(]*>)?\(", text, re.M):
            name, generics = m.group(1), m.group(2) or ""
            if ".internal." in name:
                continue
            end = closing(text, m.end() - 1)
            tail = text[end + 1 :]
            sign = re.match(r"\s*(?:->\s*([^{]*?))?\s*((?:(?:needs|fails)\s*(?:\{[^}]*\}|\w+)\s*)*)\{", tail)
            found.append(
                {
                    "area": area_of(path),
                    "name": name,
                    "generics": generics,
                    "params": split_top(" ".join(text[m.end() : end].split())),
                    "back": " ".join((sign.group(1) or "").split()),
                    "fails": "fails" in sign.group(2),
                    "bot": "Bot" in sign.group(2),
                }
            )
    return found


def types():
    found = {}
    for path in sources():
        text = path.read_text()
        for m in re.finditer(r"^pub (?:linear )?(struct|enum) (\w+)(<[^{]*>)? \{", text, re.M):
            end = closing(text, m.end() - 1)
            body = re.sub(r"@[\w.]+(\([^)]*\))?\s*", "", text[m.end() : end])
            parts = [p for line in split_top(body.replace("\n", "," if m.group(1) == "enum" else " ")) for p in [line]]
            if m.group(1) == "struct":
                parts = [p[4:] for p in parts if p.startswith("pub ")]
            above = text[: m.start()].rsplit("\n\n", 1)[-1]
            found[m.group(2)] = {
                "area": area_of(path),
                "kind": m.group(1),
                "name": m.group(2),
                "parts": [" ".join(p.split()) for p in parts],
                "above": above,
            }
    return found


def words(name):
    rows = (ROOT / "tools" / name).read_text().splitlines()
    return dict(row.split("\t", 1) for row in rows if row.strip())
