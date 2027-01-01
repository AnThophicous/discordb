# Codes of discordb

They begin with `D` when something failed, and with `W` when something will not work as the code expects.

## D101

**There is no token**

The bot looked for DISCORD_TOKEN in the environment and in the file .env and found nothing.

- **Look at:** Run `discordb doctor` in the folder of the bot: it says where it looked.
- **Fix it:** Run `discordb token` and paste the token. It is under Bot at https://discord.com/developers/applications.

## D102

**The token is not valid**

Either the text is not the token of a bot, or Discord refused it because someone made a new one.

- **Look at:** See if the client secret or the public key was saved in its place: a token has three parts with a dot between them.
- **Fix it:** Press Reset Token under Bot at https://discord.com/developers/applications and run `discordb token`.

## D103

**discord.toml has a mistake**

A value has the wrong type, or the file is not valid TOML. The bot does not start with settings it cannot trust.

- **Look at:** The message names the line and what was expected there.
- **Fix it:** Correct that line. `discordb doctor` reads the file again without starting the bot.

## D201

**Nothing was sent**

discordb saw that Discord would refuse this, so it never left: an empty message, a text over the limit, a row with too many buttons.

- **Look at:** The message says which limit, and how far over it is.
- **Fix it:** Shorten it, split a long text with `in_parts`, or send it as a file.

## D202

**Discord refused the request**

Discord answered with an error that has no group of its own here.

- **Look at:** Read the number after `code` in the message.
- **Fix it:** Run `discordb explain` with that number.

## D203

**The bot is not allowed to do this**

The role of the bot lacks a permission in that server or channel, or it stands below the person or role it tries to change.

- **Look at:** Look at the role of the bot in the server settings, and at the permissions of that channel. `ctx.bot_can(.BanMembers)` answers it in the code.
- **Fix it:** Give the role the permission, move it up in the list of roles, or declare `bot_permission` on the command so that people get a clear answer.

## D204

**It does not exist any more**

A message, a channel, a member or something else in the request is gone, or the bot cannot see it.

- **Look at:** Compare the id in the message of the error with what is on Discord.
- **Fix it:** Treat it as normal: people delete things. Catch the error where that can happen.

## D205

**A field of the request is wrong**

Discord understood the request and refused a value in it.

- **Look at:** The message lists each field and what is wrong with it.
- **Fix it:** Correct those fields. If discordb should have warned before sending, please open an issue.

## D206

**Discord asked for a pause that is too long**

The bot made too many requests of one kind. discordb waits and repeats on its own, and gives up only when the pause is over `patience_ms`.

- **Look at:** See in the log which request repeats. A loop that edits a message or renames a channel is the usual one.
- **Fix it:** Do it less often. Names of channels change only twice in ten minutes.

## D207

**Discord could not be reached**

There was no answer: the network is down, the name could not be found, or the connection broke.

- **Look at:** Open https://discord.com on the same computer.
- **Fix it:** Nothing to change in the bot: it keeps trying and comes back on its own.

## D208

**Discord is having trouble**

Discord answered with an error of its own, more than once.

- **Look at:** https://discordstatus.com
- **Fix it:** Wait. discordb already repeated what is safe to repeat.

## D209

**The answer was not what discordb expects**

Discord sent something that discordb cannot read.

- **Look at:** The message names the field.
- **Fix it:** Update discordb. If it goes on, open an issue with the message: that is a defect of the library.

## D301

**An intent is not switched on**

The bot asked for a privileged intent that is off in the portal.

- **Look at:** Run `discordb intents`.
- **Fix it:** Run `discordb intents --enable`, or turn it on under Bot at https://discord.com/developers/applications.

## D302

**The number of shards is wrong**

The bot is in so many servers that it has to split its connection, or `shards` in discord.toml does not fit.

- **Look at:** Look at `shards` under `[limits]` in discord.toml.
- **Fix it:** Take the line out: discordb asks Discord for the right number.

## D303

**Discord closed the connection for good**

Discord ended the connection with a code that does not allow coming back.

- **Look at:** The message has the code.
- **Fix it:** Run `discordb explain` with that code.

## D304

**The bot started too many times today**

Discord allows a number of new sessions a day, usually 1,000, and they are used up.

- **Look at:** Look in the log for a bot that falls and starts again in a loop.
- **Fix it:** Fix what makes it fall, and wait for the time in the message.

## D401

**The commands cannot be registered**

Two commands, buttons or forms have the same name, or Discord refused one of them.

- **Look at:** The message names it.
- **Fix it:** Rename one of the two with `name:`.

## D402

**Something failed while the bot did this**

The code of the bot wrapped another error with `because`.

- **Look at:** The message says what it was doing and why it failed.
- **Fix it:** Fix the second part of the message.

## W101

**Presence Intent is off**

The bot listens to who comes online, and Discord does not send it.

- **Look at:** Run `discordb intents`.
- **Fix it:** Run `discordb intents --enable`.

## W102

**Server Members Intent is off**

The bot listens to who joins or leaves, and Discord does not send it.

- **Look at:** Run `discordb intents`.
- **Fix it:** Run `discordb intents --enable`.

## W103

**Message Content Intent is off**

Messages arrive without their text, except in direct messages and when they mention the bot.

- **Look at:** Run `discordb intents`.
- **Fix it:** Run `discordb intents --enable`. Commands do not need it.
