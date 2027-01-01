# Buttons and menus

A button is a struct that derives `discordb.Action`. What is in its fields travels inside the button, so it works after the bot restarts and needs no storage.

```blood
@derive(discordb.Action)
@discordb.Action(label: "Give back", emoji: "🎁", style: .Success)
struct GiveBack {
    to: discordb.UserId,
    amount: u64,
}

fn GiveBack.run(a: GiveBack, ctx: discordb.Context) needs { discordb.Tools } fails { discordb.Error } {
    ctx.update("${ctx.user.name()} gave ${a.amount} back to ${a.to.mention()}.")?
}

@derive(discordb.Command)
@discordb.Command(description: "Give coins to someone")
struct Give {
    @discordb.Command(description: "Who gets them")
    who: discordb.UserId,
    @discordb.Command(description: "How many", min: 1, max: 1000)
    amount: u64,
}

fn Give.run(c: Give, ctx: discordb.Context) needs { discordb.Tools } fails { discordb.Error } {
    let back = discordb.button(GiveBack { to: ctx.user.id, amount: c.amount })
    ctx.reply(discordb.text("${c.who.mention()} got ${c.amount} coins.").buttons([back]))?
}
```

```blood
on.command(Give.run)?
on.action(GiveBack.run)?
```

The fields can be a `str`, a `bool`, `i64`, `u64`, an id, or an enum that derives `discordb.Choices`. Discord gives a button 100 characters in all. Anyone who can press the button could send other values in it, so check who pressed it (`ctx.user`, `ctx.can`) before doing something that matters.

## Answering a button

| Function | What it does |
|---|---|
| `ctx.update(what)` | Changes the message the button is in |
| `ctx.reply(what)` | Sends a new message |
| `ctx.whisper(what)` | Answers only to the person |
| `ctx.open(form)` | Opens a [form](forms.md) |

## Changing a button

```blood
let wave = discordb.button(GiveBack { to: ctx.user.id, amount: 1 })
ctx.reply(discordb.text("Three buttons").buttons([
    wave.clone().label("Give one"),
    wave.label("Not now").style(.Secondary).disabled(),
    discordb.link("Read more", "https://example.com"),
]))?
```

A row holds five buttons. `.buttons(first, more: second)` adds two rows, and a message holds five.

## Menus

`discordb.menu` uses an action too. What the person picked is in `ctx.picked`.

```blood
@derive(discordb.Action)
struct PickColor {}

fn PickColor.run(_: PickColor, ctx: discordb.Context) needs { discordb.Tools } fails { discordb.Error } {
    ctx.update("You like ${std.text.join(ctx.picked, " and ")}.")?
}

@derive(discordb.Command)
@discordb.Command(description: "Say which colors you like")
struct Colors {}

fn Colors.run(_: Colors, ctx: discordb.Context) needs { discordb.Tools } fails { discordb.Error } {
    let list = discordb.menu(PickColor {}, [
        discordb.choice("Red").emoji("🟥"),
        discordb.choice("Green").emoji("🟩").describe("Like the grass"),
        discordb.choice("Blue").emoji("🟦"),
    ])
    ctx.reply(discordb.text("Which ones?").menu(list.hint("Up to two").pick(1, 2)))?
}
```

`discordb.choice("Red", "ff0000")` shows one text and gives you another.

Other menus already know what to list:

| Function | What was picked |
|---|---|
| `discordb.user_menu(action)` | `ctx.picked_users()` |
| `discordb.role_menu(action)` | `ctx.picked_roles()` |
| `discordb.people_menu(action)` | Both |
| `discordb.channel_menu(action, [.Text])` | `ctx.picked_channels()` |
| `discordb.choices_menu(action, ...)` | `ctx.picked_choices()`, as values of an enum |

See also: [panels](panels-and-polls.md), where buttons and menus sit between texts and pictures.
