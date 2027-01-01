import re

import surface

ROOT = surface.ROOT
OUT = ROOT / "Docs" / "errors"

PAGES = [
    (10000, "unknown", "10000 to 19999: it doesn't exist"),
    (20000, "not-for-bots", "20000 to 29999: the bot or the application can't do this"),
    (30000, "limits", "30000 to 39999: a limit was reached"),
    (40000, "requests", "40000 to 49999: the request can't go on"),
    (50000, "refused", "50000 to 59999: refused, or a wrong value"),
    (60000, "others", "60000 and above: the rest"),
]


def rows(name):
    text = (ROOT / "toolkit" / "src" / name).read_text()
    body = text[text.index('r##"') + 4 : text.rindex('"##')]
    return [line.split("\t") for line in body.splitlines() if line.strip()]


def safe(text):
    text = re.sub(r"(?<!`)\b((?:GET|POST|PATCH|PUT|DELETE) /[^\s,;]*[^\s,;.)])", r"`\1`", text)
    parts = re.split(r"(`[^`]*`)", text)
    return "".join(p if p.startswith("`") else re.sub(r"(\{[^}]*\}|<[^>]*>)", r"`\1`", p) for p in parts)


def entry(row):
    code, title, means, look, fix = row
    return [f"## {code}", "", f"**{safe(title)}**", "", safe(means), "", f"- **Look at:** {safe(look)}", f"- **Fix it:** {safe(fix)}", ""]


def table(list_of_rows, page):
    return ["| Code | What happened |", "|---|---|", *[f"| [{r[0]}]({page}#{r[0].lower()}) | {safe(r[1])} |" for r in list_of_rows], ""]


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    own, discord = rows("own_codes.blood"), rows("discord_codes.blood")
    ours = [r for r in own if r[0][0] in "DW"]
    gateway = [r for r in own if r[0][0] not in "DW"]
    low = [r for r in discord if int(r[0]) < 10000]
    made = {
        "discordb.md": ["# Codes of discordb", "", "They begin with `D` when something failed, and with `W` when something will not work as the code expects.", "", *[line for r in ours for line in entry(r)]],
        "gateway.md": ["# Codes of the gateway", "", "Discord closes the connection with one of these. After most of them discordb comes back by itself.", "", *[line for r in gateway for line in entry(r)]],
    }
    index = ["# Error codes", "", "The fastest way to read one is `discordb explain CODE`, which has the same texts as these pages.", "",
             "1. The log shows `[D203] Discord refused GET /channels/5: Missing Access (403, code 50001)`.",
             "2. `D203` is the code of discordb: it says what kind of failure it was.",
             "3. `50001` is the code of Discord: it says exactly what it didn't accept.", "",
             "## Codes of discordb", "", *table(ours, "discordb.md"), "## Codes of the gateway", "", *table(gateway, "gateway.md"), "## Codes of Discord", ""]
    seen = 0
    for i, (start, slug, title) in enumerate(PAGES):
        end = PAGES[i + 1][0] if i + 1 < len(PAGES) else 10**9
        mine = [r for r in discord if start <= int(r[0]) < end] + (low if slug == "others" else [])
        seen += len(mine)
        made[f"{slug}.md"] = [f"# {title}", "", *[line for r in mine for line in entry(r)]]
        index += [f"### {title}", "", *table(mine, f"{slug}.md")]
    made["README.md"] = index
    if seen != len(discord):
        raise SystemExit(f"{len(discord) - seen} codes have no page")
    for name, lines in made.items():
        (OUT / name).write_text("\n".join(lines).rstrip() + "\n")
    print(f"{len(own) + len(discord)} codes, {len(made)} pages")


main()
