import re
import sys

import surface

ROOT = surface.ROOT
OUT = ROOT / "Docs" / "reference"

PAGES = [
    ("bot", "The bot", "Starting, stopping, the log, secrets and diagnosis.",
     ["run", "bot", "runtime/router", "secrets", "presence", "settings", "health", "diagnose", "error", "gateway/intents"]),
    ("commands", "Commands, buttons and forms", "What arrives when a person uses the bot, and how to answer.",
     ["runtime/context", "commands/action", "commands/argument", "commands/choices", "commands/command", "commands/form", "commands/spec", "commands/carried", "interaction/interaction"]),
    ("messages", "Messages", "Writing, sending, changing and finding messages.",
     ["api/sending", "api/messages", "compose/draft", "compose/panel", "compose/parts", "compose/poll", "compose/checks", "model/message", "model/component", "model/poll"]),
    ("channels", "Channels and threads", "Channels, their permissions, threads, posts, stages and voice channels.",
     ["api/channels", "api/threads", "model/channel"]),
    ("servers", "Servers", "The server, its roles, emojis, stickers, sounds, calendar, AutoMod and templates.",
     ["api/guilds", "api/roles", "api/expressions", "api/rules", "api/schedule", "api/templates", "model/guild", "model/expression", "model/moderation", "model/schedule", "model/connection", "api/invites"]),
    ("people", "People and permissions", "Users, members, bans, timeouts and permissions.",
     ["api/people", "api/members", "model/people", "model/permissions"]),
    ("webhooks", "Webhooks", "Sending messages without being a bot.", ["api/webhooks"]),
    ("application", "The application", "The portal, registered commands, emojis of the bot and sales.",
     ["api/store", "api/registered", "model/store"]),
    ("basics", "Ids, times, pictures and requests", "Small pieces that the rest uses.",
     ["ids", "model/time", "model/image", "model/numbered", "rest/request", "rest/client"]),
]

NICK = {
    "GuildId": "guild", "ChannelId": "channel", "Message": "message", "UserId": "user_id", "User": "user", "Member": "member",
    "RoleId": "role_id", "Role": "role", "Context": "ctx", "Router": "on", "Draft": "draft", "Panel": "panel", "Embed": "embed",
    "Button": "button", "Menu": "menu", "Choice": "choice", "PollDraft": "poll", "Poll": "poll", "Webhook": "webhook",
    "WebhookId": "webhook_id", "ApplicationId": "app_id", "Invite": "invite", "Error": "error", "Health": "health",
    "Guild": "guild", "Channel": "channel", "File": "file", "Picture": "picture", "Request": "request", "Response": "response",
    "Time": "time", "Entitlement": "entitlement", "SkuId": "sku_id", "StickerId": "sticker_id", "PackId": "pack_id",
    "CommandId": "command_id", "RegisteredCommand": "command", "CustomEmoji": "emoji", "ScheduledEvent": "event",
    "Template": "template", "Found": "found", "Given": "given", "ChannelType": "kind", "Permission": "permission",
    "Permissions": "permissions", "Snowflake": "id", "GuildGone": "event", "Intent": "intent",
}


def shown(f, kinds):
    name, params = f["name"], list(f["params"])
    labels = ""
    if "." in name:
        owner, short = name.rsplit(".", 1)
        first = re.sub(r"^(mut|move) ", "", params[0]) if params else ""
        if first.endswith(f": {owner}"):
            name = f"{NICK.get(owner, owner.lower())}.{short}"
            params = params[1:]
        else:
            name = f"discordb.{f['name']}"
    else:
        name = f"discordb.{name}"
    if params:
        last = re.match(r"(?:move |mut )?\w+: (\w+)(?: = .*)?$", params[-1])
        kind = kinds.get(last.group(1)) if last else None
        if kind and kind["kind"] == "struct" and kind["parts"] and re.search(r"(Options|Edit|Page|As|Prune|Search|How|New\w+)$", kind["name"]):
            changes = [re.match(r"(\w+): std\.FieldPatch<(.*)> = ", p) for p in kind["parts"]]
            kept = [f"`{p}`" for p, c in zip(kind["parts"], changes) if not c]
            changed = [f"`{c.group(1)}: {c.group(2)}`" for c in changes if c]
            labels = " ".join([*(["Can change: " + ", ".join(changed) + "."] if changed else []), *(["Labels: " + ", ".join(kept) + "."] if kept else [])])
            params = params[:-1] + ["..."]
    params = [re.sub(r"^(move|mut) ", "", p) for p in params]
    back = f" -> {f['back']}" if f["back"] else ""
    return f"{name}({', '.join(params)}){back}", labels


def type_block(t):
    parts = t["parts"]
    if t["kind"] == "enum" and all(re.match(r"^\w+( = .*)?$", p) for p in parts):
        return f"- `{t['name']}`: " + ", ".join(f"`.{p.split(' ')[0]}`" for p in parts)
    parts = [re.sub(r"std\.FieldPatch<(.*)> = \.Unchanged", r"\1", p) for p in parts]
    return f"- `{t['name']}`: " + ", ".join(f"`{p}`" for p in parts) if parts else f"- `{t['name']}`"


def main():
    said, kinds, all_functions = surface.words("words.tsv"), surface.types(), surface.functions()
    names = {f["name"] for f in all_functions}
    silent, stale = sorted(names - said.keys()), sorted(said.keys() - names)
    events = {n: t for n, t in kinds.items() if t["area"].startswith("events/")}
    event_words = surface.words("events.tsv")
    heard = {n for n, t in events.items() if "discordb.Event(" in t["above"]}
    silent += sorted(heard - event_words.keys())
    stale += sorted(event_words.keys() - heard)
    placed = {a for page in PAGES for a in page[3]}
    lost = sorted({f["area"] for f in all_functions} - placed - {"events/guild"})
    if silent or stale or lost:
        sys.exit(f"no words: {silent}\nwords for nothing: {stale}\nno page: {lost}")
    OUT.mkdir(parents=True, exist_ok=True)
    made = {}
    index = ["# Reference", "", "Every public function and type of discordb. The names before the dot are examples: `channel` is any `ChannelId`, `ctx` is the `Context` your function receives.",
             "", "Functions marked with † can fail with a [`discordb.Error`](../errors.md).", "",
             "`Labels` are written with their name, in any order, and can be left out when they have a value after the `=`. What comes after `Can change` is written as `.Set(value)` or `.Clear`: `channel.edit(name: .Set(\"general\"), topic: .Clear)`.", "", "| Page | What is in it |", "|---|---|"]
    for slug, title, about, areas in PAGES:
        lines = [f"# {title}", "", about, ""]
        for area in areas:
            own = [f for f in all_functions if f["area"] == area]
            if own and len(areas) > 1:
                lines += [f"## {area.split('/')[-1].capitalize()}", ""]
            for f in own:
                call, labels = shown(f, kinds)
                lines += [f"**`{call}`**{' †' if f['fails'] else ''}  ", said[f["name"]] + ("  " if labels else ""), *([labels] if labels else []), ""]
        own_types = [t for a in areas for t in kinds.values() if t["area"] == a and t["parts"] and not t["name"].endswith("Attributes")]
        if own_types:
            lines += ["## Types", "", *[type_block(t) for t in own_types], ""]
        made[f"{slug}.md"] = "\n".join(lines)
        index.append(f"| [{title}]({slug}.md) | {about} |")
    index.append("| [Events](events.md) | Everything a bot can hear. |")
    made["events.md"] = events_page(events, event_words, heard)
    made["README.md"] = "\n".join(index) + "\n"
    for name, text in made.items():
        (OUT / name).write_text(text.rstrip() + "\n")
    print(f"{len(names)} functions, {len(heard)} events, {len(made)} pages")


def intents_of(name):
    text = (ROOT / "src/gateway/intents.blood").read_text()
    body = text[text.index("priv fn intents_for") : text.index("priv struct Switch")]
    for m in re.finditer(r'((?:"[A-Z_]+"(?: \| )?)+) => \[(.*?)\]', body, re.S):
        if f'"{name}"' in m.group(1):
            return re.findall(r"\.(\w+)", m.group(2))
    if name.startswith("GUILD_SCHEDULED_EVENT"):
        return ["GuildScheduledEvents"]
    starts = ("GUILD_", "CHANNEL_", "THREAD_", "STAGE_INSTANCE_", "VOICE_CHANNEL_")
    return ["Guilds"] if name.startswith(starts) else []


def events_page(events, event_words, heard):
    lines = ["# Events", "", "Register a function with `on.event(...)`: the type of its parameter says which event it hears. [How events work](../events.md).", "",
             "The privileged intents are in bold: they have to be on in the portal. discordb asks for the others by itself.", ""]
    titles = {"message": "Messages", "member": "People", "guild": "Servers", "channel": "Channels and threads", "moderation": "AutoMod", "voice": "Voice", "app": "The application"}
    for area, title in titles.items():
        lines += [f"## {title}", "", "| Type | When | Fields | Intents |", "|---|---|---|---|"]
        for name in event_words:
            t = events[name]
            if t["area"] != f"events/{area}":
                continue
            wire = re.search(r'name: "(\w+)"', t["above"]).group(1)
            asked = ", ".join(f"**{i}**" if i in ("GuildMembers", "GuildPresences", "MessageContent") else i for i in intents_of(wire)) or "none"
            fields = ", ".join(f"`{re.split(r' = ', p)[0]}`" for p in t["parts"])
            lines.append(f"| `{name}` | {event_words[name]} | {fields} | {asked} |")
        lines.append("")
    return "\n".join(lines)


main()
