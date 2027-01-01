import pathlib
import re
import shutil
import sys

import surface

ROOT = surface.ROOT
DECLARATION = re.compile(r"^(@|fn |struct |enum |pub |impl |const |layer |service |shareable |bundle )")


def blocks(text):
    return [m.group(1) for m in re.finditer(r"^```blood\n(.*?)^```", text, re.M | re.S)]


def indented(text):
    return "".join(f"    {line}\n" if line.strip() else "\n" for line in text.splitlines())


def code_of(name, text):
    out, snippets, routes = [f"namespace docs.{name}\n"], [], []
    for block in blocks(text):
        first = block.lstrip().splitlines()[0]
        if first.startswith(("namespace ", "Package ")):
            continue
        if first.startswith("on."):
            routes.append(block)
        elif DECLARATION.match(first):
            out.append(block)
        else:
            snippets.append(block)
    for i, block in enumerate(snippets):
        out.append(f"fn snippet_{i}(ctx: discordb.Context) needs {{ discordb.Tools }} fails {{ discordb.Error }} {{\n{indented(block)}    return\n}}\n")
    runs = "".join(f"    snippet_{i}(ctx)?\n" for i in range(len(snippets)))
    out.append(
        f"@derive(discordb.Command)\n@discordb.Command(name: \"{name.replace('_', '-')}\", description: \"Every snippet\")\nstruct Every {{}}\n\n"
        f"fn Every.run(_: Every, ctx: discordb.Context) needs {{ discordb.Tools }} fails {{ discordb.Error }} {{\n{runs}    ctx.defer()?\n}}\n"
    )
    joined = "".join(f"    {{\n{indented(indented(r))}    }}\n" for r in routes)
    out.append(f"pub fn routes(mut on: discordb.Router) needs {{ discordb.Tools }} fails {{ discordb.Error }} {{\n{joined}    on.command(Every.run)?\n}}\n")
    return "\n".join(out), len(snippets) + len(routes) + len(out) - 3


def package():
    text = (ROOT / "toolkit/package.blood").read_text().replace("toolkit", "docs")
    return text.replace(".Random, .Scheduler] }", ".Random, .Scheduler, .Stdio] }", 1)


def broken_links():
    pages = [ROOT / "README.md", ROOT / "main.md", ROOT / "CONTRIBUTING.md", *sorted((ROOT / "Docs").rglob("*.md"))]
    bad = []
    for page in pages:
        if not page.exists():
            bad.append(f"{page.relative_to(ROOT)} is missing")
            continue
        text = re.sub(r"```.*?```", "", page.read_text(), flags=re.S)
        for target in re.findall(r"\]\(([^)\s]+)\)", text):
            if target.startswith(("http", "mailto:")):
                continue
            path, _, anchor = target.partition("#")
            there = (page.parent / path).resolve() if path else page
            if not there.exists():
                bad.append(f"{page.relative_to(ROOT)}: {target}")
            elif anchor:
                heads = re.findall(r"^#+ (.+)$", there.read_text(), re.M)
                slugs = {re.sub(r"[^\w\- ]", "", h.lower()).strip().replace(" ", "-") for h in heads}
                if anchor not in slugs:
                    bad.append(f"{page.relative_to(ROOT)}: no heading for {target}")
    return bad


def main():
    bad = broken_links()
    out = ROOT / "build" / "docs"
    shutil.rmtree(out, ignore_errors=True)
    (out / "src").mkdir(parents=True)
    names, total = [], 0
    for page in sorted((ROOT / "Docs").glob("*.md")):
        text = page.read_text()
        if not blocks(text):
            continue
        name = page.stem.replace("-", "_")
        code, count = code_of(name, text)
        (out / "src" / f"{name}.blood").write_text(code)
        names.append(name)
        total += count
    calls = "".join(f"    docs.{n}.routes(mut on)?\n" for n in names)
    (out / "src" / "main.blood").write_text(
        "namespace docs\n\npub fn main() -> u8 {\n    provide { tls.awslc.Sys, tls.awslc.Live, discordb.Live } {\n"
        "        discordb.run { mut on => try routes(mut on) }\n    }\n}\n\n"
        f"fn routes(mut on: discordb.Router) needs {{ discordb.Tools }} fails {{ discordb.Error }} {{\n{calls}}}\n"
    )
    (out / "package.blood").write_text(package())
    print(f"{total} pieces of code from {len(names)} pages are in build/docs. Add \"build/docs\" to the members in workspace.blood and run `blood build docs.main`")
    if bad:
        sys.exit("broken links:\n" + "\n".join(bad))


main()
