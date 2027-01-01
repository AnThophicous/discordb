# 50000 to 59999: refused, or a wrong value

## 50001

**The bot cannot reach that channel or server**

The bot tried to act on a channel it cannot access. Discord leaves out channels a bot cannot view, so they do not show up in the bot's channel list.

- **Look at:** Call `GET /guilds/{guild.id}/channels` with the bot token. If the call fails, check that the bot is still in the server; if the channel id is missing (for a thread, look for its parent), the bot cannot view it.
- **Fix it:** Allow VIEW_CHANNEL for the bot's role, or for the bot itself, in that channel's permission overwrites. For a thread, change the parent channel; if the bot is not in the server, add it again.

## 50002

**The endpoint expects a different kind of account**

The endpoint is meant for a bot account or for a normal user account, and the token you sent belongs to the other kind. Discord refused the call for that reason.

- **Look at:** Print the first word of the Authorization header, Bot or Bearer, and compare it with the kind of account the endpoint is for.
- **Fix it:** Use the bot token on bot routes and the user's OAuth2 bearer token on routes that act for that user. Bots cannot have friends or join group DMs, so a bot token never works for those.

## 50003

**The action does not work on a DM channel**

This action is for server channels only, and the channel id you sent is a DM or a group DM. Discord refused the action for that channel type.

- **Look at:** Print the type field from `GET /channels/{channel.id}`; 1 is a DM and 3 is a group DM.
- **Fix it:** Send this call only for server channels. Look up the channel type first and skip DMs and group DMs in your code.

## 50004

**The server widget is turned off**

The server has its widget disabled, so Discord has no widget data to return for it. The request is refused until the widget is turned on.

- **Look at:** Call `GET /guilds/{guild.id}/widget` with a token that has MANAGE_GUILD and read the enabled field; false means the widget is off.
- **Fix it:** Turn it on with `PATCH /guilds/{guild.id}/widget`, sending enabled set to true, using a token with MANAGE_GUILD.

## 50005

**The bot tried to edit another user's message**

The bot tried to change the content, embeds or components of a message that another user wrote. Only the original author can change those fields.

- **Look at:** Print author.id of the message from `GET /channels/{channel.id}/messages/{message.id}` and compare it with the bot's id from `GET /users/@me`.
- **Fix it:** Edit only the messages the bot posted. For another user's message, the bot can change flags only, and only with MANAGE_MESSAGES in that channel.

## 50006

**The message has nothing to send**

The message request has nothing in it that Discord can post. It needs at least one of content, embeds, sticker_ids, components, files, poll or shared_client_theme, unless it forwards a message.

- **Look at:** Print the JSON body and the file list right before the send, and see whether content, embeds, sticker_ids, components, files or poll is set and not empty.
- **Fix it:** Add text to content, or add an embed, a sticker, a component, a file or a poll. To forward a message, send message_reference instead.

## 50007

**The bot cannot message this user**

Discord refused to deliver a direct message to this user. The docs do not name the cause.

- **Look at:** Send the same direct message from the bot to your own account. If that arrives, the refusal is specific to this user and not to your request.
- **Fix it:** Skip this user or reach them in a server channel, and do not retry in a loop. Open DMs only after a user action: opening many too quickly can get the bot rate limited or blocked from opening new ones.

## 50008

**This type of channel does not take messages**

The bot tried to post a message in a channel that cannot hold one. For example, a category only groups channels, and forum and media channels only contain threads.

- **Look at:** Print the type field from `GET /channels/{channel.id}:` 4 is a category, 15 is a forum and 16 is a media channel.
- **Fix it:** Send to a text channel, announcement channel, thread or DM instead. In a forum or media channel, create a post with `POST /channels/{channel.id}/threads`, sending a name and a message object.

## 50009

**The server's verification level blocks this member**

The server sets a verification level, and the account trying to reach the channel does not meet it. The levels are a verified email (LOW), registered on Discord for more than 5 minutes (MEDIUM), a server member for more than 10 minutes (HIGH) and a verified phone number (VERY_HIGH).

- **Look at:** Print verification_level from `GET /guilds/{guild.id}` and compare it with the verification level table on the guild object page, where 0 is none and 4 is a verified phone number.
- **Fix it:** Ask the member to meet the level, or lower the verification level in the server's settings if you run the server.

## 50010

**The app has no bot user**

The call needs a bot user, and the application behind the token does not have one. Discord refused the call for that reason.

- **Look at:** Open the Bot page of the app in the Developer Portal and see whether a bot user and a bot token are listed there.
- **Fix it:** Open the Bot page, set up the bot user there and use its bot token. Newly created apps get a bot user automatically, so check that the token and client ID belong to the app you mean.

## 50011

**The OAuth2 application limit is reached**

The account has reached its limit on OAuth2 applications, so Discord will not create another one. The docs do not give the limit.

- **Look at:** Open the applications list in the Developer Portal and count the applications the account owns.
- **Fix it:** Use an application that already exists, or remove one you no longer need, and then create the new one.

## 50012

**The OAuth2 state does not match**

The state value that came back with the redirect is not the one the app stored for that login. The docs say a mismatch means the request should be denied.

- **Look at:** Print the state parameter from the redirect URL and the state the app saved before it sent the user to the authorize page, then compare the two.
- **Fix it:** Generate a new state for each authorization flow, keep it with that user's session, and deny the redirect when the two values differ. Then start the flow again.

## 50013

**The bot does not have the permission it needs**

The bot lacks a permission the route requires, either in the server or in that channel. Discord refused the action because the bot cannot do it.

- **Look at:** Call `GET /channels/{channel.id}/permissions/member/{user.id}` with the bot's id and test the bit for the permission the route needs. For roles, kicks, bans and nicknames, also compare role positions in `GET /guilds/{guild.id}/roles`.
- **Fix it:** Grant the missing permission to the bot's role, or remove the channel overwrite that denies it. To manage roles, kick, ban or rename, the bot's highest role must also be above the target role or the target's highest role.

## 50014

**The token is wrong, malformed or out of date**

Discord does not accept the token in the Authorization header. It is mistyped, sent with the wrong prefix, or no longer current, for example after a token reset.

- **Look at:** Print the Authorization header the bot really sends: for a bot token it must be Bot, one space, then the token, with no quotes or line break. Also check which .env or secret it was loaded from.
- **Fix it:** Fix the header. If the token still fails, click Reset Token on the Bot page, store the new token everywhere the old one was used, and restart the bot.

## 50015

**The note text is too long**

Discord refused a note because its text is too long. The official docs do not describe a notes route or its limit.

- **Look at:** Print the length of the note text in the request.
- **Fix it:** Shorten the note and send it again.

## 50016

**Bulk delete got too few or too many message ids**

The bulk delete call takes at least 2 and at most 100 message ids. Ids that do not exist or are invalid still count toward that number.

- **Look at:** Print the length of the messages array in the request, counting every id, including ones that no longer exist.
- **Fix it:** Send between 2 and 100 ids per call, and split a longer list into batches. If one message is left over, delete it with the single message delete route.

## 50017

**The MFA level value is not valid**

Discord refused the MFA level because it is not one of the two values the guild object defines: 0 for none and 1 for elevated.

- **Look at:** Print the mfa_level value in the request and compare it with 0 and 1, the two values in the MFA level table on the guild object page.
- **Fix it:** Send only 0 or 1. The Modify Guild route does not list mfa_level among its parameters, so do not send the field there.

## 50019

**The message cannot be pinned in this channel**

A message can only be pinned in the channel it was sent in. The pin request named a different channel than the one the message belongs to.

- **Look at:** Compare the channel id in the pin URL with the channel_id of the message object your message id came from. A thread has its own channel id, different from its parent's.
- **Fix it:** Send the pin request to the channel_id the message reports. The bot also needs PIN_MESSAGES in that channel.

## 50020

**The invite code is invalid or taken**

Discord does not accept this invite code, because it is not valid or is already taken. The docs do not say more.

- **Look at:** Call `GET /invites/{code}` with the exact code, not the full link. If it returns an invite, the code is in use; print expires_at to see when it ends.
- **Fix it:** To join or share a server, create a new invite with `POST /channels/{channel.id}/invites`, which needs CREATE_INSTANT_INVITE, and use the code it returns. If you were claiming a custom code, choose another.

## 50021

**The action does not apply to a system message**

The message is a system message, such as a join or pin notice, and Discord does not allow the action on it. Replies cannot point at system messages either.

- **Look at:** Print the type field of the message from `GET /channels/{channel.id}/messages/{message.id}`; 0, 19, 20 and 23 are messages written by users or commands, while 6 and 7 are pin and join notices.
- **Fix it:** Before acting on a message, skip it unless its type is DEFAULT (0), REPLY (19), CHAT_INPUT_COMMAND (20) or CONTEXT_MENU_COMMAND (23).

## 50024

**The route does not accept this channel type**

The route is not allowed on the type of channel it was sent to. For example, starting a thread from a message works in text and announcement channels but not in forum or media channels.

- **Look at:** Print the type field from `GET /channels/{channel.id}` and compare it with the channel types the route's reference page allows.
- **Fix it:** Send the call only for the types the route accepts. In a forum or media channel, do not start a thread from a message; create a post with a name and a message object instead.

## 50025

**The OAuth2 access token is invalid**

Discord does not accept the user's OAuth2 access token. The token may have expired, or it may have been revoked.

- **Look at:** Call `GET /oauth2/@me` with that same token. A success shows expires and scopes; a failure means the token cannot be used.
- **Fix it:** Refresh the token with the refresh_token from the token response, as the OAuth2 page describes. If the refresh fails as well, send the user through the authorization flow again.

## 50026

**The token lacks a scope the route needs**

The route requires an OAuth2 scope that the user's token was not granted. Discord refused the call because the token does not carry that scope.

- **Look at:** Print the scope field from the token response and compare it with the scope the route's reference page names.
- **Fix it:** Add the missing scope to the scope parameter of the authorization URL, then have the user authorize again. Some scopes need approval from Discord before they can be used.

## 50027

**The webhook token is not valid for this webhook**

The token in the URL is not accepted for that webhook id. This covers incoming webhooks and also follow-up messages, which use the application id with an interaction token.

- **Look at:** For a webhook, call `GET /webhooks/{webhook.id}/{webhook.token}` with the same pair. For an interaction, print how old it is: its token lasts 15 minutes.
- **Fix it:** Use the id and token from the same webhook object, and take the new pair if the webhook was made again. After 15 minutes, send a normal channel message with the bot token instead of an interaction follow-up.

## 50028

**The role is not a role of this server**

The role id in the request does not belong to the server the call targets. Discord refused the role because it is not in that server.

- **Look at:** Call `GET /guilds/{guild.id}/roles` and confirm the role id is in the list; the @everyone role has the same id as the server.
- **Fix it:** Use a role id from that server's role list. Do not send a role id from another server.

## 50033

**The recipient id or recipients are not valid**

Discord refused the recipients of a DM or group DM call, because at least one of them is not a valid user for it. The Create DM route takes one user id in recipient_id.

- **Look at:** Call `GET /users/{user.id}` for each recipient_id you send; the one that fails is the invalid recipient.
- **Fix it:** Send the snowflake of a real user as recipient_id. For a group DM, send access tokens only from users who granted the gdm.join scope, and remember that bots cannot join group DMs.

## 50034

**The message is too old to bulk delete**

The bulk delete route does not delete messages older than two weeks, and the batch includes at least one that is older. Duplicate ids in the batch also make the call fail.

- **Look at:** Compute the age of the oldest id in the batch: (id >> 22) + 1420070400000 gives its creation time in milliseconds. Compare that with two weeks ago.
- **Fix it:** Remove the old ids and any duplicates from the batch, then delete the old messages one at a time with `DELETE /channels/{channel.id}/messages/{message.id}`. Deleting a message the bot did not send needs MANAGE_MESSAGES.

## 50035

**The request body or Content-Type is invalid**

A field in the body is missing, has the wrong type or breaks a rule, or the Content-Type header is not one Discord accepts. Discord refused the request for that reason.

- **Look at:** Print the errors object from the response body; each key names the field at fault, for example access_token or activities.0.type, and its message says what is wrong.
- **Fix it:** Fix the field the errors object names. Send the Content-Type as application/json, application/x-www-form-urlencoded or multipart/form-data, as the request needs.

## 50036

**An invite was accepted for a server the bot is not in**

Discord refused the request because an invite was accepted for a server that the bot is not a member of.

- **Look at:** Compare the guild ID of the invite with the servers the bot is in, as listed by Get Current User Guilds with the bot token.
- **Fix it:** Add the bot to that server with its OAuth2 link (scope=bot), then try again.

## 50039

**The activity invite action is not valid**

Discord refused an activity invite because its action is not valid. Activity invites are sent by games and Activities running on the user's client.

- **Look at:** Print the action type you send and compare it with the ActivityActionType table: Join is 1 and Spectate is 2.
- **Fix it:** Send Join or Spectate, and set the activity fields that the Activity Action Field Requirements table lists for that action.

## 50041

**The API version in the URL is not valid**

Discord refused the request because the API version in its URL is not one it accepts. Versions the docs label as discontinued fail with 400 Bad Request.

- **Look at:** Print the version number in the request URL, such as the 10 in /api/v10, and compare it with the API Versioning table.
- **Fix it:** Use a version the table marks as Available, such as 10. On the Gateway the same problem closes the connection with code 4012.

## 50045

**The uploaded file is over the size limit**

Discord refused a file because it is larger than the upload limit for that request. The default limit is 20 MiB for each file, and some users and servers get a higher one.

- **Look at:** Print the size in bytes of each file and compare it with the limit: 20 MiB by default for attachments, 512 KiB for stickers and 512kb for soundboard sounds.
- **Fix it:** Shrink or compress the file until it fits. In an interaction, the attachment_size_limit field gives the attachment limit in bytes.

## 50046

**The uploaded file is not valid**

Discord could not use a file that the request sent, so it refused the upload.

- **Look at:** Print each file part of the request and confirm it has a filename and content that is not empty. For files[n] parts, each name must also be unique.
- **Fix it:** Send the body as multipart/form-data, with the file field name the endpoint lists and a filename on every file part.

## 50054

**A user cannot redeem a gift from their own account**

A user tried to redeem a gift from their own account, which Discord does not allow.

- **Look at:** Compare the account that bought the gift with the account that is redeeming it.
- **Fix it:** Have a different account redeem the gift.

## 50055

**The guild ID in the request is not valid**

Discord could not use the guild that the request names, so it refused the call.

- **Look at:** Print the guild ID the request sends and call Get Guild with that ID and the bot token.
- **Fix it:** Send the ID of a server the bot is a member of, copied exactly from the server or from an API response.

## 50057

**The SKU ID is not valid for this app**

Discord could not find the SKU that the request names for this app, so it refused the call.

- **Look at:** Call List SKUs for your app (`GET /applications/{application.id}/skus`) and look for the sku_id you send.
- **Fix it:** Use the ID of a SKU that belongs to this app. If the SKU does not exist yet, create it first, as the Managing SKUs guide describes.

## 50067

**The request origin is not allowed for this app**

Discord refused the request because the origin it came from is not allowed for the app. For RPC connections, Discord checks the Origin header against the app's RPC origins.

- **Look at:** Print the Origin header of the failed request and compare it with the rpc_origins list of the app in the Developer Portal.
- **Fix it:** Add that origin to the app's RPC origins, or send the request from an origin that is already listed.

## 50068

**The message type is not valid for this action**

Discord refused the request because a message type in it is not valid. Each message has a type, such as a normal message or a system notice.

- **Look at:** Fetch the message that the request names with Get Channel Message and look up its type in the Message Types table.
- **Fix it:** Run the action on a normal message, such as type 0 (DEFAULT), and skip the types that do not allow it.

## 50070

**The account needs a payment source to redeem**

A gift could not be redeemed because the redeeming account has no payment source set up.

- **Look at:** Check whether the account that redeems the gift has a payment method added.
- **Fix it:** Add a payment method to the redeeming account, then try the redemption again.

## 50073

**A system webhook cannot be changed**

Discord refused to change or delete a system webhook, one that Discord manages itself.

- **Look at:** Read the type of the webhook with Get Webhook: 1 is Incoming, 2 is Channel Follower (an internal webhook) and 3 is Application.
- **Fix it:** Skip this webhook in your code. Edit or delete only webhooks that your app or your server members created.

## 50074

**A Community server needs this channel**

A Community server needs this channel, such as its rules or community updates channel, so Discord refuses to delete it.

- **Look at:** Print rules_channel_id and public_updates_channel_id from Get Guild and compare them with the channel ID in the delete call.
- **Fix it:** Point the rules or community updates setting at another text channel with Modify Guild (needs MANAGE_GUILD), then delete the channel.

## 50080

**Stickers cannot be edited in an existing message**

Discord refused an edit that tried to change the stickers of a message. The Edit Message endpoint has no field for stickers.

- **Look at:** Print the body of the Edit Message call and look for any sticker field.
- **Fix it:** Remove the sticker field from the edit. To send different stickers, send a new message.

## 50081

**The sticker ID in the message is not valid**

Discord refused a sticker in sticker_ids. The bot can send stickers of the server where the message goes, if they are still available there.

- **Look at:** Compare each ID in sticker_ids with List Guild Stickers for the channel's server, and check that available is not false.
- **Fix it:** Send up to 3 IDs of available stickers from that server.

## 50083

**The thread is archived and cannot be changed**

Discord refused an action, such as editing a message or adding a user, because the thread is archived.

- **Look at:** Read thread_metadata.archived of the thread with Get Channel and check whether it is true.
- **Fix it:** Set archived to false on the thread first. That needs only SEND_MESSAGES_IN_THREADS when locked is false, and MANAGE_THREADS otherwise.

## 50084

**The thread notification setting is not valid**

Discord refused the notification settings for a thread because a value in them is not valid.

- **Look at:** Print the notification value your request sends and compare it with the flags of a thread member object that Discord returns.
- **Fix it:** Send a valid value, or leave the setting out of the request.

## 50085

**The before timestamp is earlier than the thread**

Discord refused a request because its before value is earlier than the creation of the thread it concerns.

- **Look at:** Print the before value and the thread ID, then decode the creation time with (snowflake >> 22) + 1420070400000 and compare the result with the before value.
- **Fix it:** Send a before value later than the thread's creation time, or leave before out of the request.

## 50086

**This Community server setting needs a text channel**

Discord refused a channel for a Community server setting, such as rules or community updates, because it is not a text channel.

- **Look at:** Read the type of the channel you send with Get Channel. A text channel is 0 (GUILD_TEXT).
- **Fix it:** Use the ID of a text channel (type 0) for that setting.

## 50091

**The event type does not match what you are starting**

Discord refused to start a scheduled event because its entity type is not the one for this action. An example is a Stage instance linked to a voice or external event.

- **Look at:** Read entity_type with Get Guild Scheduled Event: 1 is STAGE_INSTANCE, 2 is VOICE and 3 is EXTERNAL.
- **Fix it:** In Create Stage Instance, send the guild_scheduled_event_id of a STAGE_INSTANCE event only. Start other events by setting status to ACTIVE with Modify Guild Scheduled Event.

## 50095

**This server is not available in the user's location**

Discord refused the action because the server is not open in the location of the user it concerns. The docs do not say how this is decided.

- **Look at:** Open the same server in the Discord app with the affected user's account and see whether it is blocked there too.
- **Fix it:** The bot cannot change this. Tell the user that the server is not available where they are.

## 50097

**The server needs monetization turned on first**

Discord refused the action because monetization is not turned on for the server.

- **Look at:** Read the features array from Get Guild and look for CREATOR_MONETIZABLE_PROVISIONAL, which means monetization is enabled.
- **Fix it:** Ask the server owner to turn on monetization for the server, then try again.

## 50101

**The server needs a higher Boost level**

The action needs a Server Boost level that the server has not reached.

- **Look at:** Read premium_tier from Get Guild and compare it with the Premium Tier table, where NONE is 0 and TIER_3 is 3.
- **Fix it:** Raise the server's Boost level, or send a value that the current level allows. Sticker slots and voice bitrate both grow with the level.

## 50109

**The request body is not valid JSON**

Discord could not parse the request body as JSON, so it refused the request.

- **Look at:** Pass the exact body to a JSON parser, such as python3 -m json.tool, and read the error it prints.
- **Fix it:** Fix the syntax, such as trailing commas or single quotes. Send Content-Type application/json with a JSON body, because a wrong Content-Type gives 50035 instead.

## 50110

**Discord could not read the uploaded file**

The file Discord received is not valid, so it cannot be used. It may be damaged, or it may not be the format its name claims.

- **Look at:** Open the file on your own computer in a viewer for its format; if the viewer fails, the file is damaged.
- **Fix it:** Export the file again and upload the new copy in a format the endpoint accepts.

## 50123

**The file format is not one the endpoint accepts**

Discord refused the file because its format is not one that this endpoint takes.

- **Look at:** Print the file's real format and compare it with what the endpoint lists: stickers take PNG, APNG, GIF or Lottie JSON; emoji take JPEG, PNG, GIF, WebP or AVIF; soundboard sounds take MP3 or Ogg.
- **Fix it:** Convert the file to a listed format and upload it with a matching file name or content type.

## 50124

**The sound is longer than the 5.2 second limit**

Discord refused a soundboard sound because its duration is over the limit the docs give for soundboard sounds, 5.2 seconds.

- **Look at:** Read the duration of the audio file and compare it with 5.2 seconds.
- **Fix it:** Trim the sound to 5.2 seconds or less. The file must also stay within the max file size of 512kb that the docs give for soundboard sounds.

## 50131

**The server owner cannot be a pending member**

Discord refused a change because the server owner, or the member becoming owner, would be a pending member. A pending member has not passed Membership Screening.

- **Look at:** Read the pending field of that member with Get Guild Member and check whether it is true.
- **Fix it:** Have the member finish the screening first, or choose another owner.

## 50132

**Ownership cannot go to a bot user**

Discord refused to transfer a server to a bot. Only a user account can receive ownership.

- **Look at:** Read the bot field of the new owner's user object and check whether it is true.
- **Fix it:** Choose a human member as the new owner.

## 50138

**The image could not be shrunk under the size limit**

Discord tried to resize the image and could not bring it below the size in the error, 262144 bytes. The docs give the same 256 KiB limit for emoji and animated emoji.

- **Look at:** Read the file size in bytes and compare it with 262144, which is 256 KiB.
- **Fix it:** Upload a smaller image, with fewer pixels or a smaller file, until it is under 256 KiB.

## 50144

**The emoji mixes premium and normal roles**

Discord refused to save an emoji whose roles include both subscription roles and ordinary roles. An emoji has to use one kind of role or the other.

- **Look at:** Call Get Guild Roles and, for each role on the emoji, compare tags.integration_id with the id of the guild_subscription integration from Get Guild Integrations.
- **Fix it:** Send only subscription roles or only non-subscription roles for the emoji. Remove the roles of the other kind before you create or edit it.

## 50145

**Premium and normal emoji cannot be converted**

Discord refused to change an emoji from premium to normal, or the other way round. An emoji cannot be converted after it is created.

- **Look at:** Read the roles of the emoji with Get Guild Emoji. It is premium if they are subscription roles, whose tags.integration_id is the server's guild_subscription integration.
- **Fix it:** Create a new emoji of the kind you want and delete the old one, instead of changing its status.

## 50146

**The uploaded file was not found in the request**

Discord could not match an attachment in the message to a file sent with it. Each new attachment must point to a file part in the multipart body.

- **Look at:** Print the id of each attachment in the JSON payload next to the names of the file parts, such as files[0], and see whether they match.
- **Fix it:** Set each attachment id to the n of its files[n] part, and send every file in the same multipart request.

## 50151

**The emoji in the request is not valid**

Discord refused the emoji in your request because it is not valid.

- **Look at:** Print the emoji value you send, with its name and id, and compare it with the emoji list from List Guild Emojis.
- **Fix it:** Send a standard emoji character, or the name and id of a custom emoji that exists. In a reaction URL, write a custom emoji as name:id and URL encode it.

## 50159

**Voice messages cannot include other content**

Discord refused a voice message that also carries text, stickers or other content. A voice message holds only its single audio file.

- **Look at:** Print the content, embeds, sticker_ids, components and poll fields of the request and see which of them are set.
- **Fix it:** Send the voice message with only the audio attachment, and post any text as a separate message.

## 50160

**Voice messages need exactly one audio attachment**

Discord refused a voice message that does not have exactly one audio attachment. A voice message allows only one audio file.

- **Look at:** Count the attachments in the request and print the Content-Type of each one, which must start with audio/.
- **Fix it:** Upload one audio file whose Content-Type starts with audio/, and remove any other attachment.

## 50161

**Voice message lacks its required metadata**

Discord refused a voice message that is missing required data about its audio. The attachment needs a duration and a waveform.

- **Look at:** Print the duration_secs and waveform fields of the attachment and see whether both are set.
- **Fix it:** Add duration_secs, the length in seconds, and waveform, a base64 string that samples the audio, to the attachment. Then send it again.

## 50162

**Voice messages cannot be edited**

Discord refused an edit to a voice message. Voice messages cannot be edited.

- **Look at:** Read the flags field of the message and check whether the IS_VOICE_MESSAGE bit, which is 1 << 13, is set.
- **Fix it:** Stop calling Edit Message on that message. Send a new message with the change.

## 50163

**The guild subscription integration cannot be deleted**

Discord refused to delete an integration of the type guild_subscription. This type cannot be deleted.

- **Look at:** Call Get Guild Integrations and read the type of the integration whose id you tried to delete.
- **Fix it:** Skip integrations of the type guild_subscription in the code that deletes integrations.

## 50167

**Voice effect blocked: sender is muted or suppressed**

Discord refused a voice effect, such as a soundboard sound, because the sender is server muted, deafened or suppressed in the voice channel.

- **Look at:** Call Get Current User Voice State for the server and see whether mute, deaf or suppress is true.
- **Fix it:** Have a moderator unmute or undeafen the bot, or make it a speaker in a stage channel. For a soundboard sound, the bot must not be self deafened either.

## 50173

**Voice messages are not allowed in this channel**

Discord refused to post a voice message in this channel. A missing permission to send voice messages is the first thing to rule out.

- **Look at:** Read the bot's effective permissions in the channel and see whether SEND_VOICE_MESSAGES, which is 1 << 46, is set.
- **Fix it:** Grant the bot SEND_VOICE_MESSAGES in that channel. If it already has it, post the voice message in another channel.

## 50178

**The user must verify their email first**

Discord refused an action because the user account is not verified yet. The user object's verified field shows whether the account email is verified.

- **Look at:** Read the verified field from Get Current User, which needs the email scope, and see whether it is false.
- **Fix it:** Ask the user to verify the email on their Discord account, then repeat the action.

## 50192

**The audio file has no valid duration**

Discord refused an audio attachment because it has no usable duration. A voice message needs a duration_secs value on its attachment.

- **Look at:** Print the duration_secs value of the attachment in the request and check that it is set and is a number.
- **Fix it:** Set duration_secs to the length of the audio in seconds and send it again. If it is already correct, check that the file itself plays and has a length.

## 50270

**The invite has expired**

Discord refused to use an invite because its expiry has passed. The invite object reports when it expires.

- **Look at:** Print the expires_at value you got when the invite was created or fetched and compare it with the current time.
- **Fix it:** Create a new invite with Create Channel Invite. Set max_age in seconds, up to 604800 (7 days), or 0 for never; the default is 86400 (24 hours).

## 50278

**The bot and the user share no server**

Discord refused a direct message because the bot and that user are not in any server together. This often means the user left the server.

- **Look at:** Call Get Guild Member with the user's id in the server where you expect them to be. An Unknown Member error means they are not there.
- **Fix it:** Message only users who share a server with the bot, and remove people who left from your send list. To reach this user, they need to join one of the bot's servers again.

## 50600

**No permission to send this sticker**

Discord refused to send a sticker because the bot is not allowed to use it here. This is likely when the sticker belongs to another server.

- **Look at:** Call Get Sticker and compare its guild_id with the server id of the channel.
- **Fix it:** Send a sticker from the channel's own server. Using a custom sticker from another server takes the USE_EXTERNAL_STICKERS permission.
