# discordb

[![Blood 0.0.29](https://img.shields.io/badge/Blood-0.0.29-a3122a)](https://github.com/anomalyco/blood)
[![Version 0.2.0](https://img.shields.io/badge/version-0.2.0-5865f2)](CHANGELOG.md)
[![License Apache 2.0](https://img.shields.io/badge/license-Apache%202.0-444)](LICENSE)

discordb is a framework for writing Discord bots in [Blood](https://github.com/anomalyco/blood). A command is a struct, its options are the fields, and the compiler checks them. The `discordb` command makes the project, runs it while you write, and finds what is wrong.

```blood
@derive(discordb.Command)
@discordb.Command(description: "Say hello to someone")
struct Hello {
    @discordb.Command(description: "Who gets the hello")
    who: discordb.User,
}

fn Hello.run(c: Hello, ctx: discordb.Context) needs { discordb.Tools } fails { discordb.Error } {
    ctx.reply("Hello, ${c.who.name()}!")?
}
```

- Commands, buttons, menus, forms, panels, polls, 76 events and typed functions for the whole bot API.
- The token is read from `.env`, and everything else from one file, `discord.toml`.
- It reconnects, respects the limits of Discord and gives slow commands more time by itself.
- `discordb doctor` checks the files, the token and the portal, and `discordb explain` knows every error code of Discord.

**It is experimental.** Blood is new and changes often, so we don't recommend very large bots or whole ecosystems of bots in it yet. The project follows Blood from 0.0.28 on, tries to keep its own functions stable while the language moves, and is updated every week. [What to expect](Docs/stability.md).

## Install

On Linux, macOS or Termux:

```sh
curl -fsSL https://anthophicous.github.io/discordb/install.sh | sh
```

On Windows, in PowerShell:

```powershell
irm https://anthophicous.github.io/discordb/install.ps1 | iex
```

There are also [packages and files for each system](https://github.com/AnThophicous/discordb/releases), one of them for processors without AVX2. To build a bot you also need [Blood](https://github.com/anomalyco/blood). [What works on each computer](Docs/computers.md).

Then make a bot:

```sh
discordb new "My bot"
cd "My bot"
discordb dev
```

`discordb new` asks for the token of the bot. [Where to get it, step by step](Docs/start.md).

Every guide, example and error code: [on the site](https://anthophicous.github.io/discordb/docs/) or in [main.md](main.md).

## What comes next

The project will have voice bots, streams and Rich Presence (RPC). They aren't in this version.

discordb wants to be a project that everyone can take part in. Trying it and saying what broke already helps: [how to help](CONTRIBUTING.md).

## How it is built

| Folder | What is in it |
|---|---|
| `src/gateway` | The connection to Discord: heartbeat, reconnection, shards, intents |
| `src/runtime` | The queue, the workers, the router and the answers to commands |
| `src/commands`, `src/derive` | What turns structs into commands, buttons and forms while the bot compiles |
| `src/rest`, `src/api` | Requests, limits and retries, and one function for each thing the API does |
| `src/compose`, `src/model`, `src/events` | Messages, what Discord sends, and events |
| `toolkit` | The `discordb` command |
| `site` | The site, made from the same guides |

An event comes in through the gateway and waits in the queue. A worker takes it and runs your function, and what the function sends goes out through `src/rest`, which waits when Discord asks. Nothing is kept in memory beyond that.

## License

[Apache 2.0](LICENSE). discordb isn't made or endorsed by Discord.
