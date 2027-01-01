# Reference

Every public function and type of discordb. The names before the dot are examples: `channel` is any `ChannelId`, `ctx` is the `Context` your function receives.

Functions marked with † can fail with a [`discordb.Error`](../errors.md).

`Labels` are written with their name, in any order, and can be left out when they have a value after the `=`. What comes after `Can change` is written as `.Set(value)` or `.Clear`: `channel.edit(name: .Set("general"), topic: .Clear)`.

| Page | What is in it |
|---|---|
| [The bot](bot.md) | Starting, stopping, the log, secrets and diagnosis. |
| [Commands, buttons and forms](commands.md) | What arrives when a person uses the bot, and how to answer. |
| [Messages](messages.md) | Writing, sending, changing and finding messages. |
| [Channels and threads](channels.md) | Channels, their permissions, threads, posts, stages and voice channels. |
| [Servers](servers.md) | The server, its roles, emojis, stickers, sounds, calendar, AutoMod and templates. |
| [People and permissions](people.md) | Users, members, bans, timeouts and permissions. |
| [Webhooks](webhooks.md) | Sending messages without being a bot. |
| [The application](application.md) | The portal, registered commands, emojis of the bot and sales. |
| [Ids, times, pictures and requests](basics.md) | Small pieces that the rest uses. |
| [Events](events.md) | Everything a bot can hear. |
