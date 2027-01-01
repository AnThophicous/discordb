# Panels and polls

## Panels

An embed has fixed places. A panel is a list of blocks in the order you add them, with buttons and menus between the texts.

```blood
@derive(discordb.Action)
@discordb.Action(label: "Join", style: .Success)
struct Join {}

fn Join.run(_: Join, ctx: discordb.Context) needs { discordb.Tools } fails { discordb.Error } {
    ctx.whisper("You are in.")?
}

@derive(discordb.Command)
@discordb.Command(description: "Show the next game night")
struct GameNight {}

fn GameNight.run(_: GameNight, ctx: discordb.Context) needs { discordb.Tools } fails { discordb.Error } {
    let rules = discordb.panel("1. Be kind.\n2. Bring snacks.")
    ctx.reply(discordb.panel("# Game night")
        .text_with_button("Saturday at eight.", discordb.button(Join {}))
        .line()
        .text("We play until someone falls asleep.")
        .pictures([discordb.picture("https://example.com/table.png", "The table of last week")])
        .fold("The rules", rules)
        .color(0x57F287))?
}
```

| Function | What it adds |
|---|---|
| `.text(words)` | A text |
| `.text_with_button(words, button)` | A text with a button beside it |
| `.text_with_picture(words, picture)` | A text with a small picture beside it |
| `.line()`, `.space()` | A line or a space |
| `.pictures([...])` | A gallery of up to 10 |
| `.file(file)` | A file to download |
| `.buttons([...])`, `.menu(m)` | [Buttons and menus](buttons-and-menus.md) |
| `.fold(label, panel)` | A part that opens and closes |
| `.color(0x...)`, `.boxed()` | A box around everything, with a color or without |
| `.hidden()` | A cover that goes away with a click |

To show a picture that isn't on the internet, send it along:

```blood
let bytes = std.sys.Fs.read("chart.png") catch { _ => fail discordb.sorry("There is no chart today.") }
ctx.reply(discordb.panel("Sales of the week")
    .attach(discordb.File.new("chart.png", move bytes))
    .pictures([discordb.picture("attachment://chart.png", "A line that goes up")]))?
```

A panel holds 40 blocks and 4,000 characters. The same message can't have a content, embeds or a poll: the text goes in the panel.

## Polls

```blood
ctx.reply(discordb.poll("Where do we eat?")
    .answer("Pizza", "🍕")
    .answer("Sushi", "🍣")
    .answer("At home")
    .hours(6)
    .several())?
```

A poll has up to 10 answers and lasts a day unless you say otherwise, and 32 days at most.

`discordb.PollVoteAdded` tells who voted. To close one and count:

```blood
let sent = ctx.channel()?.send(discordb.poll("Ready?", ["Yes", "No"]))?
let closed = sent.end_poll()?
if closed.poll is .Some(p) { discordb.log("${p.votes(1)} said yes") }
```

Discord takes a moment to count: `p.votes` can change until the poll says it is over.
