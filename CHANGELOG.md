# Changelog

## 0.3.0

discordb on Blood 0.0.30, for computers that run a bot.

- Built and tested with Blood 0.0.30, which new projects use. 0.0.28 and 0.0.29 still build it.
- Blood 0.0.30 refuses a project that asks for an older version, so a bot made with discordb 0.2.0 stops building after you update Blood. Install this version and run `discordb update` in the folder of the bot: it now raises the version of Blood in `package.blood` too.
- On Mac it needs macOS 26 or later. macOS 15 is no longer tried.
- There are no files for Android. In Termux, install a Linux with `proot-distro` and use discordb there.
- There is no `.apk` of Alpine any more. The installer and the `static` files work on Alpine as before.

Nothing changes in the code of your bot.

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
