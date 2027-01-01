# Intents

An intent is a kind of event that a bot asks Discord for. discordb asks for the ones your [events](reference/events.md) need, and only those.

Three of them are privileged. They stay off until someone turns them on in the portal:

| Intent | What doesn't arrive without it |
|---|---|
| Presence | Who comes online and what they are doing |
| Server Members | Who joins, leaves or changes, and the list of members |
| Message Content | The text, files and embeds of messages, except in direct messages, in the bot's own messages and where it was mentioned |

Commands, buttons and forms need none of them.

## Seeing and turning them on

```sh
discordb intents
discordb intents --enable
```

The first shows which are on and which the bot needs. The second turns on the missing ones, in bots that fewer than 10,000 people can see. Above that, Discord reviews the bot first, in the portal.

By hand: https://discord.com/developers/applications, your application, **Bot**, **Privileged Gateway Intents**.

## When one is missing

The bot starts anyway, without asking for that intent, because asking would make Discord refuse the connection with code 4014. The warning ([W101](errors/discordb.md#w101), [W102](errors/discordb.md#w102) or [W103](errors/discordb.md#w103)) shows in `discordb doctor` and `discordb status`. To see it in the log too:

```toml
[warnings]
show = true
```

## Asking for more

```toml
[intents]
extra = ["GuildVoiceStates"]
```

The names are in the [reference](reference/bot.md#types), under `Intent`.
