# When something fails

Every function that talks to Discord can fail with a `discordb.Error`. Inside a command you can leave it: `?` passes it on, the person reads a short apology, and the log keeps the whole story.

```
2027-01-01 10:20:30 error /give: [D203] Discord refused PUT /guilds/5/members/6/roles/7: Missing Permissions (403, code 50013). `discordb explain D203` says more
```

- `D203` is the code of discordb: the kind of failure.
- `50013` is the code of Discord: exactly what it didn't accept.
- `discordb explain 50013` says what it means, where to look and how to fix it, without the internet.

Every code: [discordb](errors/discordb.md), [the gateway](errors/gateway.md), [Discord](errors/README.md).

## Doing something about it

```blood
let m = ctx.channel()?.send("This goes away.")?
m.delete() catch {
    discordb.Error.Refused { status: 404, .. } => discordb.debug("someone deleted it first"),
    e => fail e,
}
```

| Variant | What happened | Code |
|---|---|---|
| `.Invalid(what)` | discordb saw that Discord would refuse it, and sent nothing | D201 |
| `.Refused { status, code, message, request }` | Discord refused | D202 to D205 |
| `.Limited { wait_ms, request }` | The pause Discord asked for is over `patience_ms` | D206 |
| `.Network(why)` | No answer | D207 |
| `.Unavailable { status, request }` | Discord is having trouble | D208 |
| `.Unexpected(what)` | The answer can't be read | D209 |
| `.Sorry(text)` | Your own `discordb.sorry` | none |

`e.code()` gives the code as a text, `e.discord_code()` the number of Discord, and `e.is_temporary()` says whether trying later can work.

## What is tried again by itself

- When Discord asks for a pause, the request waits and goes again, up to `patience_ms`.
- When the network breaks or Discord answers with a 5xx, requests that are safe to repeat go again. Sending a message goes again only when Discord surely didn't get it, so nobody reads it twice.
- When the connection of the gateway breaks, the bot comes back and the events it missed arrive.

## Saying what you were doing

```blood
let text = std.sys.Fs.read_text("menu.txt") catch { _ => fail discordb.because("reading the menu", "the file isn't there") }
ctx.reply(text)?
```

The log shows `[D402] reading the menu: the file isn't there`.

## Telling the person

`fail discordb.sorry("...")` shows that text to the person and writes nothing in the log. [More about it](commands.md#telling-a-person-that-something-is-wrong).
