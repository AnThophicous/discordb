# Messages

Everything that sends takes the same things: a text, an embed, a draft, a [panel or a poll](panels-and-polls.md).

```blood
let channel = ctx.channel()?
channel.send("A text, with **markdown**.")?
channel.send(discordb.embed("A card").description("With a text inside."))?
```

`send` gives back the message it sent. When it is the last line of a function, write `let _ = channel.send(...)?`, because Blood takes the last value of a function as its result.

An id is enough to send: `discordb.ChannelId.from_str("123")?` or one that arrived in an event.

## Embeds

```blood
let card = discordb.embed("Weather")
    .description("Rain in the afternoon.")
    .color(0x5865F2)
    .short_field("Now", "18 °C")
    .short_field("Tonight", "11 °C")
    .field("Advice", "Take an umbrella.")
    .footer("Measured at noon")
ctx.reply(card)?
```

## Drafts

`discordb.text` begins a draft with a text, and `discordb.draft` with anything else. Then you add to it.

```blood
let log = discordb.File.text("log.txt", "line one\nline two\n").describe("The last two lines")
let d = discordb.text("Here it is.")
    .embed(discordb.embed("Two lines"))
    .file(log)
    .silent()
ctx.reply(d)?
```

| Function | What it does |
|---|---|
| `.embed(e)` | Up to 10 embeds |
| `.buttons([...])`, `.menu(m)` | [Buttons and menus](buttons-and-menus.md) |
| `.file(f)` | Up to 10 files |
| `.sticker(id)` | Up to 3 stickers |
| `.ping(...)` | Who gets a notification |
| `.silent()` | Nobody gets a notification |
| `.without_previews()` | Links stay as links |

## Who gets a notification

Mentions of people notify them. Mentions of roles and `@everyone` don't, even when the text came from someone else, unless you say so:

```blood
ctx.reply(discordb.text("@everyone, it starts now.").ping(discordb.Pings { everyone: true }))?
```

## Changing, answering, deleting

```blood
let m = ctx.channel()?.send("Loading")?
m.edit("Ready")?
m.react("👍")?
m.reply("And this is an answer to it.")?
m.pin("the rules of this channel")?
m.delete("it was only a test")?
```

The text that `pin` and `delete` take is the reason, which the audit log of the server shows. Most functions that change something take one.

## Reading

```blood
let channel = ctx.channel()?
let last = channel.messages(limit: 20)?
let mine = [m.id for m in last if m.author.id == ctx.user.id]
channel.delete_messages(mine, "asked by ${ctx.user.name()}")?
```

`messages` gives up to 100, the newest first. `before: last_id` goes further back.

Inside servers, the text of the messages of other people needs the [Message Content Intent](intents.md).

## Long texts

A message holds 2,000 characters. discordb refuses a longer one before it leaves, with [D201](errors/discordb.md#d201). To send it all:

```blood
let story = std.text.join([ "line $i" for i in 0..1000 ], "\n")
for part in discordb.in_parts(story) { ctx.reply(part)? }
```

It cuts between lines when it can, and between words when it can't.

## Dates

```blood
let soon = discordb.Time.unix(1_800_000_000)
ctx.reply("It starts ${soon.tag(.Relative)}, at ${soon.tag(.ShortTime)}.")?
```

Each person reads it in their own language and time zone.

## Direct messages

```blood
ctx.user.send("Only you read this.")?
```

It fails with [D203](errors/discordb.md#d203) when the person doesn't accept messages from the server.

Everything else about messages: [reference](reference/messages.md).
