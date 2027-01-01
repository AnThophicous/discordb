# Start here

From nothing to a bot that answers, on Linux. It takes Blood 0.0.28, git and a Discord account.

## 1. Install `discordb`

```sh
git clone https://github.com/AnThophicous/discordb
cd discordb
blood build toolkit.main --release -o ~/.local/bin/discordb
```

`discordb info` shows the two versions when it worked. If the command isn't found, put `~/.local/bin` in your `PATH`.

## 2. Create the bot on Discord

1. Open https://discord.com/developers/applications and press **New Application**.
2. Under **Bot**, press **Reset Token** and copy the token. Discord shows it once.

Whoever has the token controls the bot. discordb keeps it in a file called `.env`, which git leaves out and only your user can read.

## 3. Make the project

```sh
discordb new "My bot"
```

It asks for the token, which doesn't show on the screen, and confirms with Discord whose it is. Then it writes the project:

| File | What it is |
|---|---|
| `discord.toml` | The name, the presence, where the log goes. [Every setting](settings.md) |
| `.env` | The token |
| `src/main.blood` | Where the bot starts. You rarely open it |
| `src/routes.blood` | The list of everything the bot answers to |
| `src/commands/` | One file for each command |
| `src/actions/`, `src/forms/`, `src/events/` | One file for each button, form and event |
| `package.blood` | The libraries |

`--from minimal` begins with one command and `--from moderation` with `/ban`, `/kick`, `/quiet` and `/clear`.

## 4. Start it

```sh
cd "My bot"
discordb dev
```

The first build takes about half a minute. After that, saving a file puts the new version online in a few seconds. When the code has a mistake, the version from before goes on answering.

## 5. Add it to a server

```sh
discordb invite
```

Open the address, choose the server and use `/hello`.

While you try things out, put the id of your server in `discord.toml`: changes in commands show up at once there.

```toml
[commands]
guild = "1234567890"
```

## When something doesn't work

`discordb doctor` checks the files, the token, the portal and the commands, and says what to do about each thing it finds.

Next: [commands](commands.md), [messages](messages.md), or the [whole list](../main.md).
