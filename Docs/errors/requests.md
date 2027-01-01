# 40000 to 49999: the request can't go on

## 40001

**The token is missing or not valid**

Discord refused the request because the Authorization header was missing, or the token in it is not valid. Every call needs the bot's current token.

- **Look at:** Print the Authorization header with the token hidden, and confirm it reads Bot, one space, then the token.
- **Fix it:** Send the header as Authorization: Bot followed by the token. If the token was changed or leaked, use the current one.

## 40002

**The account must be verified for this action**

Discord refused the action because the user account that made it is not verified enough. A server can require a verified email or a verified phone number, or a minimum account or membership age, before a member can act.

- **Look at:** Read verification_level in `GET /guilds/{guild.id}` to see which requirement the server sets.
- **Fix it:** Verify the email or the phone number on the account that made the request, or wait until that account or membership is old enough for the server's level.

## 40003

**Direct messages were opened too fast**

Discord refused to open a direct message channel because the bot opened too many in a short time. The docs warn that a bot which opens many DMs quickly may be rate limited or blocked from opening new ones.

- **Look at:** Log each `POST /users/@me/channels` call with its time, and see how many were sent within a few seconds.
- **Fix it:** Open a DM only after a user action, such as a command, and spread the rest over time. Do not open DMs to everyone in a server at once.

## 40004

**Sending messages is temporarily disabled**

Discord refused the message because sending is switched off for now. The block is temporary, so the same send may work later.

- **Look at:** Print the full body and headers of the failed send, along with the time it happened.
- **Fix it:** Wait before retrying, and pause between attempts. Do not retry in a tight loop while the error lasts.

## 40005

**The request is larger than Discord accepts**

Discord refused the request because its body is too big. Each uploaded file has its own size limit, and a message request has a size limit as a whole.

- **Look at:** Print the size in bytes of each file and of the whole request body.
- **Fix it:** Send smaller files or fewer files per request. The default limit is 20 MiB per file, and the maximum request size when sending a message is 25 MiB.

## 40006

**The feature is turned off on Discord's side**

Discord refused the request because the feature is temporarily disabled on its servers. The bot cannot switch it on, so the same call fails until Discord turns it back on.

- **Look at:** Print the endpoint path and the message field of the response, to see which feature the call uses.
- **Fix it:** Stop calling that feature for now and retry later. If your users rely on it, tell them it is unavailable.

## 40007

**The user is banned from this server**

Discord refused the request because the user has a ban on this server. The request fails for that user while the ban stands.

- **Look at:** Call `GET /guilds/{guild.id}/bans/{user.id}` with the user ID from the request. If it returns a ban object, the user is banned.
- **Fix it:** Leave that user out of the request. Remove the ban with `DELETE /guilds/{guild.id}/bans/{user.id}` only if the server's moderators agree, since the call needs the BAN_MEMBERS permission.

## 40009

**Only one parent change per request**

Discord refused the request because it moves more than one channel to a new category in one call. A request may change parent_id for at most one channel.

- **Look at:** Count the entries in the body of `PATCH /guilds/{guild.id}/channels` that set a new parent_id.
- **Fix it:** Send one request for each channel that changes its category, and leave parent_id out of the other entries.

## 40012

**The user's linked connection was revoked**

Discord refused the request because the connection it uses has been revoked. A connection is an outside account that a user linked to their Discord profile, and requests that use it fail once it is revoked.

- **Look at:** Call `GET /users/@me/connections` with the user's OAuth2 token, which needs the connections scope, and read the revoked field of the connection with the ID from the request.
- **Fix it:** Ask the user to link the account again, and use the connection data from the new link.

## 40018

**Only consumable SKUs can be consumed**

Discord refused the consume call because the SKU of this entitlement is not a consumable one. Only consumable one-time purchases can be marked as consumed.

- **Look at:** Find the entitlement's sku_id in `GET /applications/{application.id}/skus` and read type. The consume call works only for type 3, which is CONSUMABLE.
- **Fix it:** Call consume only for CONSUMABLE SKUs. Durable items cannot be consumed, so leave their entitlements as they are.

## 40019

**Only test entitlements can be deleted**

Discord refused the delete because the entitlement was not made with the create test entitlement endpoint. Only test entitlements can be deleted.

- **Look at:** Read the entitlement object. If it has subscription_id, starts_at or ends_at set, it is not a test entitlement.
- **Fix it:** Delete only entitlements that the bot made with the create test entitlement endpoint, and leave real purchases in place.

## 40032

**The target user is not in a voice channel**

Discord refused the voice action because the user is not connected to a voice or stage channel. A move only works for a user who is connected.

- **Look at:** Call `GET /guilds/{guild.id}/voice-states/{user.id}` and read channel_id, which is the channel the user is connected to.
- **Fix it:** Check the voice state first, and send the move only for users who are connected. Skip the others and log them.

## 40033

**The message is already crossposted**

Discord refused the crosspost because the message has already been published to the channels that follow this announcement channel. A crosspost is the copy sent to those followers.

- **Look at:** Read the flags field of the message in `GET /channels/{channel.id}/messages/{message.id}` and see whether the CROSSPOSTED bit, 1 << 0, is set.
- **Fix it:** Skip the crosspost call for that message. Crosspost only messages in an announcement channel that have not been crossposted yet.

## 40041

**A command with that name already exists**

Discord refused the request because another command of the same type already uses that name in the same scope. Names must be unique per app, per type, and per scope.

- **Look at:** List the commands in the same scope with `GET /applications/{application.id}/commands`, or the guild route for guild commands, and compare their name and type with what you send.
- **Fix it:** Look for a duplicate in your bulk overwrite list, or a rename to a name that is taken, and use a different name. A plain create with a used name updates that command.

## 40043

**The interaction reply could not be sent**

Discord could not deliver the bot's reply to the interaction, so the user does not get it. The error does not say which part of the reply failed.

- **Look at:** Print the number of seconds between the interaction arriving and the bot's reply, and the body of the reply.
- **Fix it:** Send the first reply within 3 seconds, or send a deferred response first and edit it later. Interaction tokens are valid for 15 minutes.

## 40058

**Messages cannot go directly into a forum channel**

Discord refused a plain message in a forum channel. A forum holds only threads, so each post starts as a thread with its first message.

- **Look at:** Call `GET /channels/{channel.id}` and read type; 15 means GUILD_FORUM.
- **Fix it:** Create the post with `POST /channels/{channel.id}/threads`, which starts a thread with its first message in the forum. Send later messages to the thread's own channel ID.

## 40060

**The interaction was already answered**

Discord refused the reply because the bot has already sent the first response for this interaction. Each interaction gets one initial response, and later messages go through the follow-up or edit endpoints.

- **Look at:** Print the interaction ID and every callback the bot sent for it; two initial responses mean the second one fails.
- **Fix it:** Send only one initial response; a deferred response counts as one. After it, edit with `PATCH /webhooks/{application.id}/{interaction.token}/messages/@original`, or send extra messages with the follow-up endpoint.

## 40061

**Forum tag names must be unique**

Discord refused the tag list because two tags in the forum share one name. Each tag in a forum needs its own name.

- **Look at:** Print the name of each tag in available_tags for the forum channel and look for a name that appears twice.
- **Fix it:** Rename one of the duplicate tags. Tag names are 0-20 characters long.

## 40062

**A shared service resource is rate limited**

Discord refused the request because a limit on a shared resource is in effect. The limit belongs to the resource, not only to your bot.

- **Look at:** Read the X-RateLimit-Scope header of the response, where the value shared means a per resource limit.
- **Fix it:** Wait for the retry_after value in the response before the next try, and do not retry in a loop.

## 40066

**The forum has no tag that non-moderators can set**

Discord refused the request because the forum has no tag that the bot is allowed to set. Moderated tags can be set only with the MANAGE_THREADS permission.

- **Look at:** Call `GET /channels/{channel.id}` on the forum and read the moderated field of each tag in available_tags.
- **Fix it:** Give the bot the MANAGE_THREADS permission in that forum, or add a tag with moderated set to false.

## 40067

**A forum post needs at least one tag**

Discord refused the new post because the forum requires a tag and the request sent none. The requirement is set on the forum channel itself.

- **Look at:** Read the flags field of `GET /channels/{channel.id}` and see whether the REQUIRE_TAG bit, 1 << 4, is set.
- **Fix it:** Send at least one tag ID in applied_tags when you create the post. The tag IDs come from the forum's available_tags.

## 40074

**The entitlement already exists for this resource**

Discord refused to create the test entitlement because the user or server already has an entitlement to that SKU. The request would add a second one.

- **Look at:** Call `GET /applications/{application.id}/entitlements` with user_id or guild_id and sku_ids, and read the list it returns.
- **Fix it:** Skip the create call when the entitlement is already in the list. To grant it again, delete the entitlement first if it is a test entitlement, with `DELETE /applications/{application.id}/entitlements/{entitlement.id}`.

## 40094

**The interaction reached its follow-up limit**

Discord refused the follow-up because this interaction has reached its maximum number of follow-up messages. The limit is 5 when the interaction comes from a user-installed app that is not installed in the server.

- **Look at:** Print the authorizing_integration_owners field of the interaction. If it only contains USER_INSTALL, count the follow-ups sent with its token.
- **Fix it:** Edit the original response or an earlier follow-up instead of sending a new one. Installing the app in the server also removes this case.

## 40114

**Target users for this invite are still processing**

Discord refused the new target user file because the earlier file for this invite is still being processed. Target users from a CSV are handled asynchronously, so this can take time.

- **Look at:** Call `GET /invites/{invite.code}/target-users/job-status` and read the status field, where 1 means PROCESSING.
- **Fix it:** Wait until the status is 2 (COMPLETED) or 3 (FAILED), then send the new file. If the status is 3, read error_message first.

## 40115

**The invite's target users file is not ready yet**

Discord reads a target users CSV in the background after you upload it. The call you made needs that job to finish, and it has not.

- **Look at:** Call `GET /invites/{code}/target-users/job-status` and read the status field: 1 means still processing, 3 means failed, and error_message says why.
- **Fix it:** Wait and call again once status is 2 (COMPLETED). If status is 3, fix the problem named in error_message and upload a CSV with one column of user IDs.

## 40333

**Cloudflare blocked the request**

Cloudflare, which sits in front of the Discord API, blocked the request. The docs say requests without a valid User Agent may be blocked, and an IP that sends too many invalid requests is restricted for a while.

- **Look at:** Print the User-Agent header your client sends and compare it with the format DiscordBot ($url, $versionNumber) from the reference page.
- **Fix it:** Set the User-Agent to that format, with your bot's URL and version. Also stop sending requests that get 401, 403 or 429, because 10,000 invalid requests per 10 minutes triggers the temporary block.
