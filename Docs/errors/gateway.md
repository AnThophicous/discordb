# Codes of the gateway

Discord closes the connection with one of these. After most of them discordb comes back by itself.

## 4000

**The gateway had an unknown error**

Discord closed the connection without saying why.

- **Look at:** Nothing to check.
- **Fix it:** Nothing to do: discordb connects again.

## 4001

**The gateway did not know an opcode**

Something was sent that the gateway does not accept.

- **Look at:** See if the bot sends its own gateway messages.
- **Fix it:** Update discordb, and open an issue if it goes on.

## 4002

**The gateway could not read a message**

Something was sent that is not a valid message.

- **Look at:** See if the bot sends its own gateway messages.
- **Fix it:** Update discordb, and open an issue if it goes on.

## 4003

**Not authenticated yet**

Something was sent before the session began, or the session is no longer valid.

- **Look at:** Nothing to check.
- **Fix it:** Nothing to do: discordb starts a new session.

## 4004

**The gateway refused the token**

The token is not valid.

- **Look at:** Run `discordb doctor`.
- **Fix it:** Make a new token under Bot at https://discord.com/developers/applications and run `discordb token`.

## 4005

**Authenticated twice**

The session was started twice on the same connection.

- **Look at:** Nothing to check.
- **Fix it:** Nothing to do: discordb connects again.

## 4007

**The session could not go on**

The place where the session stopped is not valid any more.

- **Look at:** Nothing to check.
- **Fix it:** Nothing to do: discordb starts a new session.

## 4008

**Too many messages to the gateway**

The bot sent more than the gateway accepts, which is 120 in a minute.

- **Look at:** See how often the bot changes its presence or asks for members.
- **Fix it:** Do it less often.

## 4009

**The session timed out**

The connection was quiet for too long.

- **Look at:** Nothing to check.
- **Fix it:** Nothing to do: discordb starts a new session.

## 4010

**There is no such shard**

The number of the shard does not exist.

- **Look at:** Look at `shards` under `[limits]` in discord.toml.
- **Fix it:** Take the line out.

## 4011

**The bot needs shards**

The bot is in more servers than one connection holds, which is 2,500.

- **Look at:** Look at `shards` under `[limits]` in discord.toml.
- **Fix it:** Take the line out: discordb asks Discord how many it needs.

## 4012

**This version of the gateway is gone**

The bot uses a version that Discord turned off.

- **Look at:** Run `discordb info`.
- **Fix it:** Update discordb.

## 4013

**An intent does not exist**

The bot asked for an intent with a number that Discord does not know.

- **Look at:** Look at `extra` under `[intents]` in discord.toml.
- **Fix it:** Correct the name.

## 4014

**An intent is not switched on**

The bot asked for a privileged intent that is off in the portal.

- **Look at:** Run `discordb intents`.
- **Fix it:** Run `discordb intents --enable`.
