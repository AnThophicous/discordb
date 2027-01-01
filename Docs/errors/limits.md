# 30000 to 39999: a limit was reached

## 30001

**The account is in the maximum number of servers**

Discord refused to add the user to a server because that user account is already in the maximum number of servers. The limit is on normal user accounts, but a bot that adds users to servers can receive the error.

- **Look at:** Print the user ID the bot tried to add, and ask that user how many servers their account is in.
- **Fix it:** Ask the user to leave a server they no longer need, then try the join again.

## 30002

**The account has too many friends**

Discord refused the friend request because the sending account already has the maximum of 1000 friends. Bots cannot have friends, so the limit only applies to user accounts.

- **Look at:** Count the friends on the sending account and compare the total with 1000.
- **Fix it:** Remove a friend from that account, then send the request again.

## 30003

**The channel has too many pinned messages**

Discord refused the pin because the channel already holds the maximum of 250 pinned messages. The limit applies to each channel.

- **Look at:** Call `GET /channels/{channel.id}/messages/pins` and count the items, using before to get more while has_more is true.
- **Fix it:** Unpin old messages with `DELETE /channels/{channel.id}/messages/pins/{message.id}`, then pin the new one.

## 30004

**The group DM has too many recipients**

Discord refused to add a user to the group DM because it already has the maximum of 10 recipients.

- **Look at:** Count the users in the recipients array from `GET /channels/{channel.id}` for the group DM.
- **Fix it:** Remove a recipient with `DELETE /channels/{channel.id}/recipients/{user.id}`, or leave the new user out.

## 30005

**The server has too many roles**

Discord refused to create the role because the server already has the maximum of 250 roles.

- **Look at:** Count the roles that `GET /guilds/{guild.id}/roles` returns.
- **Fix it:** Delete roles that no member or channel uses with `DELETE /guilds/{guild.id}/roles/{role.id}`, then create the new one.

## 30007

**The channel has too many webhooks**

Discord refused to create the webhook because the channel already has the maximum of 15 webhooks.

- **Look at:** Count the webhooks that `GET /channels/{channel.id}/webhooks` returns.
- **Fix it:** Delete the webhooks that are no longer used with `DELETE /webhooks/{webhook.id}`, then create the new one.

## 30008

**The server has too many emojis**

Discord refused to add the emoji because the server already holds the maximum number of emojis. The docs do not give a number for this limit.

- **Look at:** Count the emojis that `GET /guilds/{guild.id}/emojis` returns where animated is false.
- **Fix it:** Delete emojis that are not used with `DELETE /guilds/{guild.id}/emojis/{emoji.id}`, then upload again.

## 30010

**The message already has 20 different reactions**

Discord refused the reaction because the message already has the maximum of 20 different emojis as reactions. Reacting with an emoji that is already on the message does not need the ADD_REACTIONS permission.

- **Look at:** Count the entries in the reactions array of `GET /channels/{channel.id}/messages/{message.id}`.
- **Fix it:** React with an emoji that is already on the message. To free a place, delete all reactions for one emoji with `DELETE /channels/{channel.id}/messages/{message.id}/reactions/{emoji.id}`, which needs MANAGE_MESSAGES.

## 30011

**Too many active group DMs**

Discord refused to create the group DM because the limit of 10 active group DMs for this endpoint has been reached.

- **Look at:** Count in your logs the group DMs the bot has created with `POST /users/@me/channels` and still uses.
- **Fix it:** Reuse an existing group DM instead of creating a new one. For a one-to-one message, send recipient_id to the same endpoint.

## 30013

**The server has too many channels**

Discord refused to create the channel because the server already has the maximum of 500 channels.

- **Look at:** Count the channels that `GET /guilds/{guild.id}/channels` returns.
- **Fix it:** Delete channels the server no longer uses with `DELETE /channels/{channel.id}`, then create the new one. A deleted channel cannot be restored, so confirm the list first.

## 30015

**The message has too many attachments**

Discord refused the message because it has more files than the maximum of 10 allowed in one message.

- **Look at:** Count the files[n] parts in the request body of the message.
- **Fix it:** Split the files across several messages, with at most 10 in each.

## 30016

**The server has too many invites**

Discord refused to create the invite because the server already has the maximum of 1000 invites.

- **Look at:** Count the invites that `GET /guilds/{guild.id}/invites` returns.
- **Fix it:** Delete the invites that are no longer used with `DELETE /invites/{invite.code}`, then create the new one.

## 30018

**The server has too many animated emojis**

Discord refused to add the animated emoji because the server already holds the maximum number of animated emojis. The docs do not give a number for this limit.

- **Look at:** Count the emojis that `GET /guilds/{guild.id}/emojis` returns where animated is true.
- **Fix it:** Delete animated emojis that are not used with `DELETE /guilds/{guild.id}/emojis/{emoji.id}`, then upload again.

## 30019

**The server has reached its member limit**

Discord refused to add the user because the server already has as many members as it can hold.

- **Look at:** Call `GET /guilds/{guild.id}?with_counts=true` and compare approximate_member_count with max_members.
- **Fix it:** Try the join again after the server has room. The documentation gives no way for a bot to raise this limit.

## 30030

**Too many server categories**

Discord refused the request because a limit of 5 server categories is already reached. The documentation gives only this name and does not say what kind of category it counts.

- **Look at:** Print the route and body of the failed request to see which category it was adding.
- **Fix it:** Remove one of the existing categories of that kind, then send the request again.

## 30031

**The server already has a template**

Discord refused to create a second template because the server already has one.

- **Look at:** List the existing template with `GET /guilds/{guild.id}/templates` and read its code.
- **Fix it:** Sync that template with `PUT /guilds/{guild.id}/templates/{template.code}`, or delete it with DELETE on the same path and create a new one.

## 30032

**The application has too many commands**

Discord refused to create the command because the application is at its command limit. The limits are 100 global CHAT_INPUT, 15 global USER and 15 global MESSAGE commands, with the same amounts again for each server.

- **Look at:** Call `GET /applications/{application.id}/commands`, or the guild commands route for server commands, and count the entries of each type.
- **Fix it:** Delete the commands the bot no longer uses with `DELETE /applications/{application.id}/commands/{command.id}`, then create the new one.

## 30033

**The thread has too many members**

Discord refused to add the member because the thread already has the maximum of 1000 participants.

- **Look at:** Page through `GET /channels/{channel.id}/thread-members` with with_member=true, limit and after, and count the members. The member_count field of the thread stops at 50.
- **Fix it:** Remove members the thread no longer needs with `DELETE /channels/{channel.id}/thread-members/{user.id}`, or start a new thread.

## 30034

**The bot has used its daily command creates**

Discord refused the create because the bot has reached the limit of 200 application command creates per day, per guild.

- **Look at:** Search the bot's logs for today's POST and PUT requests to the commands routes of that server.
- **Fix it:** Stop registering new commands on every start or deploy, and change existing ones with PATCH. Create the remaining commands on another day.

## 30035

**Too many bans for users outside the server**

Discord refused the ban because the bot has exceeded the limit for banning users who are not members of the server. The docs do not give a number for this limit.

- **Look at:** Call `GET /guilds/{guild.id}/members/{user.id}` for the user in the failed ban. An Unknown Member error means the user is not in the server.
- **Fix it:** Stop sending bans for users who are not in the server for now, and try those again later. Bans of current members are not part of this limit.

## 30037

**The ban list was fetched too many times**

Discord refused the request because the bot has fetched the ban list more times than the limit allows. The list is read in pages of up to 1000 users.

- **Look at:** Count how often the bot calls `GET /guilds/{guild.id}/bans` for that server.
- **Fix it:** Fetch the list once, page with limit and after, and keep the result. To check one user, use `GET /guilds/{guild.id}/bans/{user.id}`.

## 30038

**The server has too many scheduled events**

Discord refused to create the event because the server already has the maximum of 100 events with the scheduled or active status.

- **Look at:** List the events with `GET /guilds/{guild.id}/scheduled-events` and count those with status 1 or 2.
- **Fix it:** Delete events that are no longer needed with `DELETE /guilds/{guild.id}/scheduled-events/{event.id}`, then create the new one. You can also set an active event to completed or a scheduled event to canceled.

## 30039

**The server has no free sticker slots left**

Discord refused the sticker because the server has no free sticker slot left. The docs say every server gets five free sticker slots, and each Boost level grants access to more.

- **Look at:** Count the stickers that `GET /guilds/{guild.id}/stickers` returns, and read premium_tier from the guild object.
- **Fix it:** Delete stickers the server does not use with `DELETE /guilds/{guild.id}/stickers/{sticker.id}`, or raise the server's Boost level.

## 30040

**Too many prune requests for now**

Discord refused the prune because the server has had too many prune requests recently. The error asks the caller to try again later.

- **Look at:** Count the POST requests to /guilds/`{guild.id}`/prune that the bot sent recently.
- **Fix it:** Wait before sending another prune, and send one prune per run instead of several.

## 30042

**Too many widget settings updates for now**

Discord refused the change because the server has updated its widget settings too many times recently. The error asks the caller to try again later.

- **Look at:** Count the PATCH requests the bot sent to /guilds/`{guild.id}`/widget recently.
- **Fix it:** Send all the widget changes in one PATCH, then wait before sending another.

## 30045

**The server has too many soundboard sounds**

Discord refused to add the sound because the server already holds the maximum number of soundboard sounds. The docs do not give a number for this limit.

- **Look at:** Count the entries in the items array of `GET /guilds/{guild.id}/soundboard-sounds`.
- **Fix it:** Delete unused sounds with `DELETE /guilds/{guild.id}/soundboard-sounds/{sound.id}`, then upload the new one.

## 30046

**Too many edits to old messages for now**

Discord refused the edit because the bot has edited too many messages older than one hour recently. The error asks the caller to try again later.

- **Look at:** Print the timestamp of the message being edited and count the edits the bot sent to messages older than one hour.
- **Fix it:** Edit only recent messages, and send a new message instead of editing an old one. Wait before trying again.

## 30047

**The forum has too many pinned threads**

Discord refused to pin the thread because the forum channel already holds the maximum number of pinned threads. The docs do not give a number for this limit.

- **Look at:** Call `GET /guilds/{guild.id}/threads/active` and count the threads of that forum whose flags include PINNED, value 2.
- **Fix it:** Unpin a thread with `PATCH /channels/{thread.id}`, sending flags without the PINNED bit, then pin the new one.

## 30048

**The forum has too many tags**

Discord refused to add the tag because the forum channel already has the maximum of 20 tags.

- **Look at:** Count the entries in available_tags from `GET /channels/{channel.id}` for the forum.
- **Fix it:** Remove tags that no post uses by sending a PATCH to the channel with a shorter available_tags list, then add the new tag.

## 30052

**Bitrate is above the limit for this channel type**

Discord refused the bitrate because it is higher than the channel type allows. For voice channels the limit depends on the server's Boost level.

- **Look at:** Print the bitrate and the channel type you send, then read premium_tier in `GET /guilds/{guild.id}` to get the Boost level.
- **Fix it:** Lower the bitrate to the limit for that level: 96000 on a normal server, 128000 at Boost level 1, 256000 at Boost level 2, and 384000 at Boost level 3 or with the VIP_REGIONS feature. Stage channels can go up to 64000.

## 30056

**Too many premium emojis on the server**

Discord refused the new emoji because the server already has 25 premium emojis. A premium emoji is one that has a subscription role, and it counts toward a separate limit from normal emojis.

- **Look at:** Call `GET /guilds/{guild.id}/emojis` and count the emojis whose roles include a subscription role. Such a role has the ID of the guild_subscription integration in tags.integration_id.
- **Fix it:** Delete one premium emoji to make room, or create the new emoji without subscription roles so that it counts as a normal emoji. An emoji cannot be changed between normal and premium after it is created.

## 30058

**Too many webhooks on the server**

Discord refused to create the webhook because the server already has 1000 webhooks. The limit counts the whole server, not one channel.

- **Look at:** Call `GET /guilds/{guild.id}/webhooks`, which needs the MANAGE_WEBHOOKS permission, and count the webhooks in the list.
- **Fix it:** Delete the webhooks that the bot no longer uses with `DELETE /webhooks/{webhook.id}`, then create the new one.

## 30060

**Too many permission overwrites on the channel**

Discord refused the overwrite because the channel already has 1000 permission overwrites. Each overwrite is one rule for a role or for a member.

- **Look at:** Call `GET /channels/{channel.id}` and count the entries in permission_overwrites.
- **Fix it:** Delete the overwrites you no longer need. Where many members need the same rule, put it on a role so each member does not need an overwrite of their own.

## 30061

**The server's channels are too large**

Discord refused the request because the server's channels, taken together, are too large. It does not say what size or number is the limit.

- **Look at:** Call `GET /guilds/{guild.id}/channels` and count the channels in the response.
- **Fix it:** Delete channels that are no longer needed, then send the request again.

## 30084

**The server has reached its target users limit**

Discord refused to add more target users because the server has reached its limit for them. Only users on an invite's target list can see and accept that invite.

- **Look at:** Call `GET /invites/{invite.code}/target-users` for the invite with your longest user list, and count the user IDs in the CSV it returns.
- **Fix it:** Remove users from invites that no longer need them, with `DELETE /invites/{invite.code}/target-users/{user.id}` or the bulk-delete endpoint, and then add the new users.
