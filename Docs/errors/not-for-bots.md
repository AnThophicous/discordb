# 20000 to 29999: the bot or the application can't do this

## 20001

**Bot tokens cannot call this endpoint**

Discord refused the request because the caller is a bot, and this endpoint is not open to bots. Bots cannot accept normal invites, cannot have friends, and cannot join Group DMs.

- **Look at:** Print the request path and compare the action with those limits, since a friend, Group DM or normal invite action is not open to a bot.
- **Fix it:** Use a route that bots can call. For an action that needs a user, such as a friendship or a Group DM, have the user do it from their own account.

## 20002

**Only bots can call this endpoint**

This endpoint accepts only bots, and Discord did not see the caller as one.

- **Look at:** Print the first word of the Authorization header. For a bot it is Bot, not Bearer.
- **Fix it:** Send the request with the bot token as Authorization: Bot TOKEN, not with an OAuth2 bearer token or a user token.

## 20009

**Explicit media blocked for this recipient**

Discord did not send the message because it has explicit content that the recipients are not allowed to receive.

- **Look at:** Send the message again without its attachments and embeds. If it goes through, one of them was the cause.
- **Fix it:** Remove or replace that media.

## 20012

**Token is not authorized for this application**

The token used is not allowed to do this to the application named in the request.

- **Look at:** Call Get Current Application with the same token and compare its ID with the application ID in the request path.
- **Fix it:** Use the token and the ID of the same application. For an app owned by a team, also check that your team role allows the action.

## 20015

**Action needs a premium (Nitro) subscription**

Discord refused the action because it requires a premium subscription, which a user account buys. The premium type is a property of user accounts.

- **Look at:** Look in the Discord app to see whether the account that made the request has Nitro.
- **Fix it:** Use an action that does not need a subscription, or have the user subscribe from their own account first.

## 20016

**Slowmode is holding back this message**

The channel has slowmode on, and the user sent again before the wait was over. Bots are not affected by slowmode, so only user accounts get this error.

- **Look at:** Read the channel's rate_limit_per_user value and the time of the user's last message in that channel.
- **Fix it:** Wait for the slowmode time to pass, or give the user the BYPASS_SLOWMODE permission in that channel.

## 20018

**Only the account owner can do this**

The action belongs to the owner of the account, so Discord refuses it when the token belongs to someone else. A bot or another user cannot perform it.

- **Look at:** Print the account that the token belongs to, and check whether the action is for that account itself.
- **Fix it:** Have the account owner run the action from their own login, not with another token.

## 20022

**Announcement message edit blocked by rate limit**

Discord refused the edit because the message is in an announcement channel and it was edited too often. Announcement channels can be followed and crossposted, and their edits have their own rate limit.

- **Look at:** Read the channel's type, where 5 is an announcement channel, and count the recent edits to this message.
- **Fix it:** Wait before editing the message again, and space the edits further apart.

## 20024

**User is under the minimum age for this action**

Discord refused the action because the user is below the minimum age for it. For Social SDK features, the docs require users to be at least 13 and to meet the minimum age in their country.

- **Look at:** Print the user ID and the action in the request that failed.
- **Fix it:** Do not retry for this user. Only users who meet the age rule can use the feature.

## 20028

**Too many writes to this channel**

Discord refused the write because the bot has made too many writes to this channel in a short time. The limit is for the channel, not for the whole server.

- **Look at:** Count the bot's requests other than GET for this channel ID in the last minute of your logs.
- **Fix it:** Slow down and spread out writes to that channel. If the response has retry_after, wait that long before retrying.

## 20029

**Too many writes to this server**

Discord refused the write because the bot has made too many writes to this server in a short time. The limit applies to the server as a whole, not to one channel.

- **Look at:** Count the bot's requests other than GET for this server in the last minute of your logs.
- **Fix it:** Spread out changes to the server instead of sending them in a burst. If the response has retry_after, wait that long before retrying.

## 20031

**Stage topic or name contains blocked words**

Discord refused a Stage topic, server name, server description or channel name because it contains words that are not allowed. The docs do not list the words.

- **Look at:** Send the same request with a plain placeholder such as test as the text. If it passes, the original text is the cause.
- **Fix it:** Reword the text and send the request again.

## 20035

**The server's Boost level is too low**

Discord refused the request because the server does not have the Boost level that this feature needs. The Boost level is the premium_tier value of the guild.

- **Look at:** Print premium_tier from `GET /guilds/{guild.id}` and compare it with the Boost level the feature needs.
- **Fix it:** Use the feature only on servers at the required level, or ask the server owner to raise the Boost level. The error does not say which level the feature needs, so find that in the feature's own docs.
