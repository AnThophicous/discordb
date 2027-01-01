# discordb, page by page

## Begin

- [Start here](Docs/start.md): from nothing to a bot that answers
- [The `discordb` command](Docs/toolkit.md)
- [Settings](Docs/settings.md): every line of `discord.toml`, and `.env`
- [What works on each computer](Docs/computers.md): every system, and processors without AVX2
- [What to expect](Docs/stability.md): where discordb fits and where it doesn't yet

## Make the bot do things

| I want to | Page |
|---|---|
| Answer a command | [Commands](Docs/commands.md) |
| Ask for a person, a file, a duration, a value from a list | [Options](Docs/commands.md#options) |
| Put several commands under one name | [Commands inside commands](Docs/commands.md#commands-inside-commands) |
| Suggest values while the person types | [Suggestions](Docs/commands.md#suggestions) |
| Add a command to the menu of a person or a message | [On a person or on a message](Docs/commands.md#on-a-person-or-on-a-message) |
| Choose who can use a command | [Who can use it](Docs/commands.md#who-can-use-it) |
| Put buttons and menus in a message | [Buttons and menus](Docs/buttons-and-menus.md) |
| Ask several questions in a window | [Forms](Docs/forms.md) |
| Send embeds, files and direct messages | [Messages](Docs/messages.md) |
| Mix texts, pictures and buttons in any order | [Panels](Docs/panels-and-polls.md#panels) |
| Make a poll and count the votes | [Polls](Docs/panels-and-polls.md#polls) |
| React to what happens in the server | [Events](Docs/events.md) |
| Manage members, roles, channels, threads and bans | [Servers](Docs/servers.md) |
| Do something every hour | [Timers](Docs/timers-and-state.md#timers) |
| Remember something between two commands | [Remembering](Docs/timers-and-state.md#remembering-while-the-bot-runs) |
| Leave the bot on | [Hosting](Docs/hosting.md) |

## When something fails

- [When something fails](Docs/errors.md): reading an error, catching it, telling the person
- [Error codes](Docs/errors/README.md): all of them, with the fix of each
- [Diagnosis](Docs/diagnostics.md): `discordb doctor`, `discordb status` and the same things from the code
- [Intents](Docs/intents.md): when an event or the text of a message doesn't arrive

## Look something up

- [Reference](Docs/reference/README.md): every public function and type
- [Events](Docs/reference/events.md): all 76

## Take part

- [How to help](CONTRIBUTING.md)
- [Changelog](CHANGELOG.md)
