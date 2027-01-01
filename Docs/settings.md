# Settings: `discord.toml`

`discord.toml` says who the bot is and how it behaves. Every line is optional. A wrong value stops the bot with [D103](errors/discordb.md#d103) and the number of the line, and an unknown name is pointed out when it starts. The token never goes here: it lives in [`.env`](#env).

```toml
[bot]
name = "My bot"
version = "0.1.0"
description = "Helps with game nights"
license = "MIT"
authors = ["Ana"]
repository = "https://example.com/my-bot"

[presence]
status = "online"
activity = "listening"
text = "/ping"

[commands]
sync = true
guild = "1234567890"

[logs]
level = "info"
console = true
file = "logs/bot.log"
max_mb = 10
keep = 5

[replies]
auto_defer = true
error = "Something went wrong."
done = "Done."
gone = "This isn't available any more."
cooldown = "Try again in {seconds} seconds."

[warnings]
show = false

[intents]
extra = []

[limits]
workers = 16
queue = 10000
patience_ms = 60000
closing_ms = 10000
shards = 0

[token]
env = "DISCORD_TOKEN"

[health]
file = ".discordb/health.json"
```

## `[bot]`

The name and the version show in the log and in `discordb status`. They don't change the bot on Discord: `discordb.edit_me` does that.

## `[presence]`

| Name | Values |
|---|---|
| `status` | `online`, `idle`, `dnd`, `invisible` |
| `activity` | `playing`, `listening`, `watching`, `competing`, `streaming`, `custom` |
| `text` | What people read after it |
| `url` | For `streaming`: an address of Twitch or YouTube |

To change it while the bot runs:

```blood
discordb.appear(discordb.Presence { status: .Idle, activity: .Some(.Watching("the rain")) })
```

## `[commands]`

| Name | What it does |
|---|---|
| `sync` | Registers the commands when the bot starts, if something in them changed |
| `guild` | Registers them only in this server. Good while you write the bot. Take it out to offer them everywhere |

## `[logs]`

| Name | What it does |
|---|---|
| `level` | `debug`, `info`, `warn` or `error`: the least serious line that is written |
| `console` | Also writes on the screen |
| `file` | The file of the log. Without it there is none |
| `max_mb` | When the file reaches this size, a new one begins |
| `keep` | How many older files stay: `bot.log.1`, `bot.log.2`... |

`discordb logs -f` follows the file.

## `[replies]`

The texts people read when the bot has nothing better to say.

| Name | When |
|---|---|
| `auto_defer` | Shows "thinking" when a command takes long. `false` leaves it to you |
| `error` | The command failed |
| `done` | The command ended without an answer |
| `gone` | The button or form isn't in the code any more |
| `cooldown` | The person has to wait. `{seconds}` becomes the number |

## `[warnings]`

discordb notices when a [privileged intent](intents.md) is off and the bot needs it. With `show = false` the log stays clean and the warning waits in `discordb doctor` and `discordb status`. `true` writes it in the log too.

## `[intents]`

discordb asks for the intents your events need. `extra = ["GuildVoiceStates"]` asks for more.

## `[limits]`

| Name | What it does |
|---|---|
| `workers` | How many commands and events run at the same time |
| `queue` | How many may wait. Above that, events are left out and counted in `discordb status` |
| `patience_ms` | The longest pause asked by Discord that a request waits through before it fails with [D206](errors/discordb.md#d206) |
| `closing_ms` | How long the bot has to finish its work after it is told to stop |
| `shards` | Connections to Discord. `0` lets Discord say how many |

## `.env`

```sh
DISCORD_TOKEN=...
WEATHER_KEY=...
```

Variables of the environment win over the file. `discordb token` writes the token there without showing it.

Your own secrets go in the same place:

```blood
let key = discordb.secret("WEATHER_KEY")?
discordb.debug("the key has ${key.len()} characters")
```
