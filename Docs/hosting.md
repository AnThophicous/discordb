# Leaving the bot on

A bot only answers while it runs. Any computer that stays on will do: it needs no open port and no address of its own. `discordb deploy` writes what each system needs to keep it on.

## On Linux, with systemd

On the server, inside the project:

```sh
discordb deploy
```

It builds the bot for speed and writes `deploy/my_bot.service`. Then, as it says on the screen:

```sh
sudo cp deploy/my_bot.service /etc/systemd/system/
sudo systemctl enable --now my_bot
```

The bot starts with the computer and comes back if it fails. `--user ana` runs it as another user, who has to be able to read the folder and `.env`.

To publish a change:

```sh
discordb build --release
sudo systemctl restart my_bot
```

## On macOS

`discordb deploy` writes `deploy/discordb.my_bot.plist`, for launchd:

```sh
cp deploy/discordb.my_bot.plist ~/Library/LaunchAgents/
launchctl bootstrap gui/$(id -u) ~/Library/LaunchAgents/discordb.my_bot.plist
```

The bot starts when you log in and comes back if it fails. After a change, `discordb build --release` and:

```sh
launchctl kickstart -k gui/$(id -u)/discordb.my_bot
```

## On Windows

`discordb deploy` writes `deploy/my_bot.xml`, for the Task Scheduler:

```powershell
schtasks /create /tn my_bot /xml deploy/my_bot.xml
schtasks /run /tn my_bot
```

The bot starts when you log in and comes back if it fails. To publish a change, stop it, build it and start it again:

```powershell
schtasks /end /tn my_bot
discordb build --release
schtasks /run /tn my_bot
```

## Without building on the server

`.discordb/bot` is a single file. Copy it with `discord.toml` and `.env` to a computer with the same system and the same kind of processor, and start it in that folder. When the server is [older than your computer](computers.md#older-processors), build with `BLOOD_CPU=generic`.

```sh
./bot
```

The token can also come from the environment, in `DISCORD_TOKEN`, without a `.env`.

## Stopping

The bot listens to Ctrl+C and to the signal systemd sends. It stops accepting work, finishes what it began for up to `closing_ms`, and leaves. A second signal ends it at once.
