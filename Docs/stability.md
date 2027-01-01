# What to expect

**discordb is experimental.** Blood is a young language, in pre-alpha: it changes between versions, and so does its compiler. discordb is young too.

## Where it fits

- A bot for your server, a bot for a group of friends, a tool for a team, learning Blood.

## Where it doesn't, yet

- Very large bots, or a company with many bots that depend on each other. We don't recommend building that in Blood today.

## What the project promises

- To follow every version of Blood from 0.0.28 on, and to keep working on as many of them as it can.
- To keep the functions you call stable even when Blood changes under them. When one has to change, the [changelog](../CHANGELOG.md) says what to write in its place.
- Updates and fixes every week.

## Versions

Until 1.0, the second number changes when something you wrote may have to change, and the third when it doesn't. `package.blood` names an exact version, so nothing moves until you run `discordb update`.

## What is not there yet

- Voice and music.
- Rich Presence of the desktop app (RPC).
- A cache: discordb doesn't keep servers, members or messages in memory. It is the main reason it uses little. Ask Discord, or [remember what you need](timers-and-state.md).
- A long life. Each version is tested and builds a bot on Linux, macOS and Windows, but the tests with a real bot were short so far, and only on Linux.

## Helping

The project needs people who try it and say what broke. [How to help](../CONTRIBUTING.md).
