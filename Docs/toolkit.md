# The `discordb` command

It works from any folder inside the project. `discordb COMMAND --help` shows the options.

| Command | What it does |
|---|---|
| `discordb new "My bot"` | Makes a project |
| `discordb add command give-role` | Adds a command, and its line in the routes. Also `event`, `action`, `form` and `task` |
| `discordb dev` | Starts the bot, and starts it again when a file changes |
| `discordb run` | Builds and starts it once |
| `discordb build` | Only builds it, to `.discordb/bot` |
| `discordb doctor` | Finds what is wrong: [diagnosis](diagnostics.md) |
| `discordb explain 50013` | Explains an [error code](errors/README.md) |
| `discordb token` | Saves the token without showing it |
| `discordb intents` | Shows and turns on the [privileged intents](intents.md) |
| `discordb commands` | Shows the commands of the code next to the ones Discord has |
| `discordb invite` | The address that adds the bot to a server, with the permissions its commands need |
| `discordb status` | How the running bot is doing |
| `discordb logs -f` | Follows the log |
| `discordb update` | Moves the bot to the version of discordb that came with the command, and to the Blood it needs |
| `discordb deploy` | Prepares the bot to [stay on](hosting.md), on Linux, macOS or Windows |
| `discordb info` | The versions in use |

## `new`

| Option | What it does |
|---|---|
| `--from starter` | The usual beginning: two commands, a button, a form and an event |
| `--from minimal` | One command |
| `--from moderation` | `/ban`, `/kick`, `/quiet` and `/clear` |
| `--guild 1234567890` | Registers the commands only in that server, where changes show at once |
| `--description`, `--license` | Go to `discord.toml` |
| `--into folder` | Where to put the project |
| `--no-token`, `--no-git`, `--no-fetch` | Skip that step |

It never writes over a folder that has something in it.

## `add`

```sh
discordb add command give-role
discordb add event welcome
discordb add action accept
discordb add form report
discordb add task clean-up
```

Each writes a small file that already builds, and the line in `src/routes.blood`.

## `dev`

It looks at `src/`, `discord.toml`, `package.blood` and `.env` twice a second. While the new version builds, the old one goes on answering, and it stays when the new one doesn't build. Ctrl+C stops the bot after it finishes what it is doing.

## `token`

It asks Discord whose token it is before saving it, so a wrong one never replaces a good one. In a script, send it through the standard input:

```sh
discordb token < token.txt
```

## Completions

`discordb --completions bash` writes the completions for your shell. `zsh` and `fish` work too.
