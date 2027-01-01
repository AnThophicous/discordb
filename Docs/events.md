# Events

An event is something that happened on Discord. A function hears it, and the type of its parameter says which one.

```blood
fn welcome(e: discordb.MemberJoined) needs { discordb.Tools } fails { discordb.Error } {
    let guild = e.guild_id.fetch()?
    let .Some(channel) = guild.system_channel_id else { return }
    let _ = channel.send("Welcome, ${e.member.name()}.")?
}

fn thank(e: discordb.MessageCreated) needs { discordb.Tools } fails { discordb.Error } {
    if e.message.author.bot { return }
    if e.message.content.contains("thank you") { e.message.react("💙")? }
}
```

```blood
on.event(welcome)?
on.event(thank)?
```

`discordb add event welcome` writes the file and the line.

There are 76 of them: [the whole list](reference/events.md), with the fields of each.

## What happens by itself

- **Intents.** discordb looks at the events you registered and asks Discord for what they need. Three of the intents have to be on in the portal: [intents](intents.md).
- **Several at once.** Events begin in the order they arrive, and up to 16 run at the same time, so a quick one can end before a slow one that came earlier. Commands and buttons go first.
- **Failures.** When a function fails, the error goes to the log and the other functions still run. The bot goes on.
- **Outages.** When the connection breaks, discordb comes back and Discord sends what was missed.

## When the bot starts

`on.start` runs once, after the bot connected.

```blood
fn hello_log() needs { discordb.Tools } fails { discordb.Error } {
    let me = discordb.me()?
    discordb.log("I am ${me.name()}")
}
```

```blood
on.start(hello_log)?
```

Servers arrive one by one after that, each as a `discordb.GuildAvailable` with its channels and roles.

## Your own messages

A bot hears itself. A function that answers messages should leave when `e.message.author.bot` is true, or two bots can talk to each other without end.
