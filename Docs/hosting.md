# Leaving the bot on

A bot only answers while it runs. Any Linux computer that stays on will do: it needs no open port and no address of its own.

## With systemd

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

## Without building on the server

`.discordb/bot` is a single file. Copy it with `discord.toml` and `.env` to a computer with the same kind of processor, and start it in that folder:

```sh
./bot
```

The token can also come from the environment, in `DISCORD_TOKEN`, without a `.env`.

## Stopping

The bot listens to Ctrl+C and to the signal systemd sends. It stops accepting work, finishes what it began for up to `closing_ms`, and leaves. A second signal ends it at once.
