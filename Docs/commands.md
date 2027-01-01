# Commands

A command is a struct. Its fields are the options, and its `run` is what happens.

```blood
@derive(discordb.Command)
@discordb.Command(description: "Say something nice to someone")
struct Praise {
    @discordb.Command(description: "Who deserves it")
    who: discordb.User,
    @discordb.Command(description: "What to say", max_length: 200)
    words: str = "You did well today.",
}

fn Praise.run(c: Praise, ctx: discordb.Context) needs { discordb.Tools } fails { discordb.Error } {
    ctx.reply("${c.who.mention()} ${c.words}")?
}
```

Tell the bot about it in `src/routes.blood`:

```blood
on.command(Praise.run)?
```

`discordb add command praise` writes both for you. The bot registers its commands when it starts, and only when something in them changed.

The name on Discord is the name of the struct in small letters, with `_` between words: `GiveRole` becomes `/give_role`. `name: "give-role"` changes it.

## Options

The type of the field decides what Discord asks for.

| Type | What the person sees |
|---|---|
| `str` | A text |
| `i64`, `u64` | A whole number |
| `f64` | Any number |
| `bool` | True or false |
| `discordb.User`, `discordb.UserId` | A list of people |
| `discordb.Member` | A list of people. Refuses who isn't in the server |
| `discordb.Role`, `discordb.RoleId` | A list of roles |
| `discordb.Channel`, `discordb.ChannelId` | A list of channels |
| `discordb.Attachment` | A file to send |
| `std.time.Duration` | A text such as `10m`, `2h` or `7d` |
| An enum that derives `discordb.Choices` | A list with its values |

An option is optional when its type is `Option<...>` or when the field has a value after `=`.

| Attribute | On which options |
|---|---|
| `description:` | All. Without it people only see the name |
| `name:` | All. Changes the name on Discord |
| `min:`, `max:` | Numbers |
| `min_length:`, `max_length:` | Texts |
| `channels: "Text, Voice"` | Channels: only these types |
| `file_types: "image, .pdf"` | Files: only these kinds |
| `suggests: true` | Texts and numbers: [suggestions](#suggestions) while the person types |

## A list of values

```blood
@derive(Copy, Eq, discordb.Choices)
enum Size {
    Small
    @discordb.Choices(label: "Medium, the usual", emoji: "⭐")
    Medium
    Large
}

@derive(discordb.Command)
@discordb.Command(description: "Order a coffee")
struct Coffee {
    @discordb.Command(description: "How much of it")
    size: Size,
}

fn Coffee.run(c: Coffee, ctx: discordb.Context) needs { discordb.Tools } fails { discordb.Error } {
    let price = match c.size { .Small => 2, .Medium => 3, .Large => 4 }
    ctx.reply("That is $price.")?
}
```

The compiler checks that `match` covers every size. The same enum works in [menus](buttons-and-menus.md) and [forms](forms.md).

## Commands inside commands

An enum groups commands under one name: here, `/note add` and `/note clear`.

```blood
@derive(discordb.Command)
@discordb.Command(description: "Add a note")
struct NoteAdd {
    @discordb.Command(description: "What to remember")
    words: str,
}

@derive(discordb.Command)
@discordb.Command(description: "Forget every note")
struct NoteClear {}

@derive(discordb.Command)
@discordb.Command(description: "Your notes")
enum Note {
    Add(NoteAdd)
    Clear(NoteClear)
}

fn Note.run(c: Note, ctx: discordb.Context) needs { discordb.Tools } fails { discordb.Error } {
    match c {
        .Add(note) => ctx.whisper("Noted: ${note.words}")?,
        .Clear(_) => ctx.whisper("All gone.")?,
    }
}
```

## Who can use it

These go over the struct, beside `description:`.

| Attribute | What it does |
|---|---|
| `permission: .BanMembers` | Only people with this permission see the command. `permissions: "BanMembers, KickMembers"` asks for several |
| `bot_permission: .BanMembers` | When the bot doesn't have it, the person reads which permission is missing. `discordb invite` asks for it too |
| `place: .Servers` | Only in servers. `.DirectMessages` is the opposite |
| `owner_only: true` | Only the owners of the application |
| `cooldown: 10` | Seconds each person waits before using it again |
| `private: true` | Only the person sees the answers |
| `nsfw: true` | Only in age-restricted channels |
| `user_install: true` | People can add the command to their account and use it anywhere |

The administrators of a server can change who sees a command, in the settings of the server.

## Answering

| Function | What it does |
|---|---|
| `ctx.reply(what)` | Answers for everyone |
| `ctx.whisper(what)` | Answers only to the person |
| `ctx.edit(what)` | Changes the answer |
| `ctx.defer()` | Shows that the bot is thinking |
| `ctx.open(form)` | Opens a [form](forms.md) |

`what` is a text, an embed, a draft, a [panel or a poll](panels-and-polls.md).

Discord gives up after three seconds without an answer. discordb shows "thinking" by itself a little before two, so a slow command works without `defer`. After that there are 15 minutes to answer.

```blood
@derive(discordb.Command)
@discordb.Command(description: "Count the members of this server", place: .Servers)
struct Count {}

fn Count.run(_: Count, ctx: discordb.Context) needs { discordb.Tools } fails { discordb.Error } {
    let guild = ctx.guild()?.fetch()?
    ctx.reply("${guild.name} has about ${guild.approximate_member_count ?? 0} members.")?
}
```

`ctx.guild()` gives the id of the server. In a direct message it stops the command and tells the person that it only works in a server.

## Telling a person that something is wrong

`discordb.sorry` stops the command and shows its text to the person. Any other error goes to the log, and the person reads the text of `error` in `[replies]` of `discord.toml`.

```blood
@derive(discordb.Command)
@discordb.Command(description: "Divide two numbers")
struct Divide {
    @discordb.Command(description: "This one")
    a: i64,
    @discordb.Command(description: "by this one")
    b: i64,
}

fn Divide.run(c: Divide, ctx: discordb.Context) needs { discordb.Tools } fails { discordb.Error } {
    if c.b == 0 { fail discordb.sorry("Nothing can be divided by zero.") }
    ctx.reply("${c.a / c.b}")?
}
```

## Suggestions

An option with `suggests: true` asks the bot while the person types.

```blood
@derive(discordb.Command)
@discordb.Command(description: "Read about a fruit")
struct Fruit {
    @discordb.Command(description: "Which one", suggests: true)
    name: str,
}

fn Fruit.run(c: Fruit, ctx: discordb.Context) needs { discordb.Tools } fails { discordb.Error } {
    ctx.reply("${c.name} is good for you.")?
}

fn fruits(typed: str) -> Vec<discordb.Choice> needs { discordb.Tools } fails { discordb.Error } {
    let known: Vec<str> = ["Apple", "Banana", "Grape", "Orange"]
    [discordb.choice(f) for f in known if f.contains(typed)]
}
```

```blood
on.command(Fruit.run)?
on.suggest("fruit", "name", fruits)?
```

The person can still send something that isn't in the list.

## On a person or on a message

`menu:` puts the command in the menu that opens over a person (`.User`) or a message (`.Message`). The struct has one field, which receives it.

```blood
@derive(discordb.Command)
@discordb.Command(name: "Count the letters", menu: .Message)
struct CountLetters { message: discordb.Message }

fn CountLetters.run(c: CountLetters, ctx: discordb.Context) needs { discordb.Tools } fails { discordb.Error } {
    ctx.whisper("${c.message.content.len()} bytes.")?
}
```

See also: [buttons and menus](buttons-and-menus.md), [the reference of `ctx`](reference/commands.md).
