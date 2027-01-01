# Servers, members and channels

discordb works with ids. Any id that arrives in a command or an event already has the functions of what it points to, and nothing has to be fetched first.

```blood
let guild = ctx.guild()?
let person = ctx.user.id
guild.rename_member(person, "New name", "they asked for it")?
guild.timeout(person, std.time.seconds(600), "too much noise")?
guild.end_timeout(person)?
```

The last text is the reason, for the audit log.

## Changing only what you name

Functions that edit take labels. What you don't name stays as it is, `.Set(...)` changes it and `.Clear` empties it.

```blood
let channel = ctx.channel()?
channel.edit(name: .Set("general"), topic: .Clear, rate_limit_per_user: .Set(5), reason: "tidying up")?
```

## Roles

```blood
let guild = ctx.guild()?
let role = guild.create_role(name: "Helper", hoist: true, reason: "a new team")?
guild.add_role(ctx.user.id, role.id, "first helper")?
```

The bot can only give, take and change roles below its own highest role. Otherwise Discord refuses with [D203](errors/discordb.md#d203).

## Channels and permissions

```blood
let guild = ctx.guild()?
let team = guild.create_role(name: "Team")?
let room = guild.create_channel(name: "team-room", topic: .Some("Only the team"))?
room.id.permit(team.id, [.ViewChannel, .SendMessages], [], "the room of the team")?
```

`permit` allows the first list and denies the second, to a role or to a person. The role `@everyone` has the same id as the server:

```blood
let everyone = discordb.RoleId.new(ctx.guild()?.number())
ctx.channel()?.permit(everyone, [], [.SendMessages], "quiet hours")?
```

## Threads and forums

```blood
let channel = ctx.channel()?
let thread = channel.start_thread("Questions about the event")?
thread.id.send("Ask here.")?
```

`channel.create_post("Title", "The first message")` does the same in a forum.

## Bans

```blood
let guild = ctx.guild()?
let who = discordb.UserId.from_str("80351110224678912") catch { _ => fail discordb.sorry("That isn't an id.") }
guild.ban(who, reason: "spam", delete_hours: 24)?
if guild.ban_of(who)? is .Some(ban) { discordb.log("banned: ${ban.reason ?? "no reason"}") }
guild.unban(who, "it was a mistake")?
```

`ban_of` gives `.None` when there is no ban. The functions that look for something that may not exist work this way; the others fail with [D204](errors/discordb.md#d204).

## Going through a long list

Discord gives lists in pages. Ask for the next one from the last item you have.

```blood
let guild = ctx.guild()?
let after: Option<discordb.UserId> = .None
let bots: u64 = 0
loop {
    let page = guild.members(limit: 1000, after: after)?
    for m in page { if m.user is .Some(u) && u.bot { bots += 1 } }
    if page.len() < 1000 { break }
    after = if page[page.len() - 1].user is .Some(u) { .Some(u.id) } else { .None }
}
ctx.reply("$bots bots live here.")?
```

Everything else: [servers](reference/servers.md), [channels](reference/channels.md), [people](reference/people.md), [webhooks](reference/webhooks.md).
