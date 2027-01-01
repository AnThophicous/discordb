# Changelog

## 0.2.0

discordb for every system Blood reaches, and a site.

- Files for Linux, macOS, Windows and Android, packages for the main distributions, and a version for processors without AVX2.
- One line installs it: see [Start here](https://anthophicous.github.io/discordb/docs/start.html).
- `discordb deploy` also keeps a bot on in macOS, with launchd, and in Windows, with the Task Scheduler.
- On a processor without AVX2, `discordb` tells Blood to build for any processor, and `discordb doctor` says when the compiler can't run there.
- New projects use Blood 0.0.29. 0.0.28 still works.
- The guides, the reference and the error codes are at https://anthophicous.github.io/discordb/, with a search.

Nothing changes in the code of your bot.

## 0.1.0

The first version.

- Bots: commands with typed options, commands inside commands, suggestions, buttons, menus, forms, embeds, panels, polls, files, 76 events, timers.
- The bot API of Discord in typed functions, and `Bot.send` for what has none.
- Settings in `discord.toml` and secrets in `.env`.
- The `discordb` command: `new`, `add`, `dev`, `run`, `build`, `doctor`, `explain`, `token`, `intents`, `commands`, `invite`, `status`, `logs`, `update`, `deploy`, `info`.
- Tested with Blood 0.0.28 on Linux.
