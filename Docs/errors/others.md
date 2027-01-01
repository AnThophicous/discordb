# 60000 and above: the rest

## 60003

**Two-factor authentication is required for this action**

The server requires two-factor authentication for moderation, and the account behind the action does not have it. For a bot, the owner's account needs it when the bot has elevated permissions.

- **Look at:** Call Get Guild and read mfa_level, where 1 means the requirement is on. Then check whether the bot owner's account has two-factor authentication turned on.
- **Fix it:** Turn on two-factor authentication for the bot owner's Discord account, then try the action again.

## 80004

**No user matches the DiscordTag**

The Social SDK could not find a user with the username you passed. Only the username-based calls return this error.

- **Look at:** Print the username string you pass and compare it with the exact name shown on the target user's Discord profile.
- **Fix it:** Use the overload that takes the user's ID, or correct the username.

## 90001

**Discord blocked the reaction**

Discord blocked this reaction. The error does not say why.

- **Look at:** Add the same emoji to one of the bot's own messages in that channel. If it works, the block is tied to the message you tried first.
- **Fix it:** Make sure the bot has READ_MESSAGE_HISTORY and ADD_REACTIONS there. If it does, skip that message and do not retry in a loop.

## 90002

**The user cannot send a super reaction**

Discord refused a super reaction, also called a burst reaction, because the user who tried it cannot use them. The docs give no bot endpoint for sending super reactions.

- **Look at:** Check which account sent the reaction, and whether it was a super (burst) reaction.
- **Fix it:** Send a normal reaction instead.

## 110000

**The search index is not ready yet**

Discord returned no search results because the server has not finished indexing its messages. The response asks the bot to retry after a delay.

- **Look at:** Read the status code and the retry_after field of the response body.
- **Fix it:** Wait the number of seconds in retry_after and send the search again. If retry_after is 0, wait a short delay and retry.

## 110001

**The application is not ready yet**

Discord could not handle the request because the application is not available yet. The error asks you to try again later.

- **Look at:** Read the response body for a retry_after value, then send the same request once more after a short wait.
- **Fix it:** Wait and retry, with a longer delay after each failure. Stop after a few attempts and log the error.

## 130000

**The API resource is overloaded right now**

Discord could not handle the request because that part of its API is overloaded. The load is on Discord's side, so the same request can work a little later.

- **Look at:** Print the response headers and body and see whether there is a Retry-After header or a retry_after value.
- **Fix it:** Wait for the time the response gives, or a few seconds if it gives none. Retry with a longer delay after each failure and stop after a few attempts.

## 150006

**The stage channel already has an open stage**

Discord refused to open a stage because the channel already has a stage instance. A stage channel holds one stage instance at a time.

- **Look at:** Send Get Stage Instance for the channel id and see whether it returns a stage instance.
- **Fix it:** Change the existing stage with Modify Stage Instance, or end it with Delete Stage Instance before you open a new one.

## 160002

**Replying needs permission to read message history**

Discord refused a reply because the bot cannot read the message history of the channel. The docs require READ_MESSAGE_HISTORY to create a message as a reply.

- **Look at:** Read the bot's effective permissions in the channel and check whether READ_MESSAGE_HISTORY, which is 1 << 16, is set.
- **Fix it:** Grant the bot READ_MESSAGE_HISTORY in that channel, or send the message without its message_reference.

## 160004

**The message already has a thread**

Discord refused to start a thread from a message that already has one. A message can have only one thread, and that thread has the same id as the message.

- **Look at:** Call Get Channel with the message id as the channel id. It returns the thread that already exists.
- **Fix it:** Post in that thread, using the message id as the channel id. If two bot instances or a retry can handle the same message, treat this error as already done.

## 160005

**The thread is locked**

Discord refused the action because the thread is locked. In a locked thread, a bot without MANAGE_THREADS cannot send or edit messages or change the thread.

- **Look at:** Read thread_metadata.locked on the thread's channel object and see whether it is true.
- **Fix it:** Have a moderator unlock the thread, or give the bot MANAGE_THREADS so it can still make changes there.

## 160006

**The server has reached its active thread limit**

Discord refused to create or reopen a thread because the server is at its limit of active threads.

- **Look at:** Call List Active Guild Threads for the server and count the threads. Threads the bot cannot access may be missing from the list.
- **Fix it:** Archive or delete threads that are no longer needed, then try again. Archived threads do not count as active.

## 160007

**The server has too many active announcement threads**

Discord refused to create or reopen an announcement thread because the server is at its limit of active announcement threads.

- **Look at:** Call List Active Guild Threads and count the threads whose type is ANNOUNCEMENT_THREAD.
- **Fix it:** Archive the announcement threads you no longer need, then try again.

## 160009

**Referencing a message needs read history permission**

Discord refused a reply or other message reference because the bot lacks permission to read the history of the channel that holds the referenced message.

- **Look at:** Read the bot's effective permissions in the channel of the referenced message and check whether READ_MESSAGE_HISTORY, which is 1 << 16, is set.
- **Fix it:** Grant READ_MESSAGE_HISTORY in that channel, or remove the message_reference from the request.

## 160010

**Reply or forward involving an age-restricted channel**

Discord refused a message_reference, used by replies and forwards, that involves an age-restricted channel. The docs do not say which channel combinations are refused.

- **Look at:** Print the nsfw field of the referenced message's channel and of the channel you post to. For a thread, print the field of its parent channel.
- **Fix it:** Send the message without the message_reference, or point the reference at a message in a channel that is not age-restricted.

## 160014

**Cannot forward a message the bot cannot read**

Discord refused a forward because a forward needs the content of the message, and the bot cannot read that content.

- **Look at:** Fetch the message you tried to forward and print its content, embeds, attachments and components. All empty on another user's message means the bot lacks the Message Content intent.
- **Fix it:** Turn on the Message Content intent on the Bot page of the Developer Portal; an app that qualifies for verification must also be approved for it. Without it, forward only messages the bot can read, such as its own or ones that mention it.

## 170001

**Uploaded Lottie sticker file is not valid JSON**

Discord refused a sticker because the uploaded Lottie file is not valid JSON. A Lottie sticker must be a Lottie JSON file.

- **Look at:** Run the file through a JSON parser, for example python3 -m json.tool on the file, and read the line where it fails.
- **Fix it:** Export the animation again as Lottie JSON and upload that file. It must also stay within the 512 KiB limit the sticker page gives.

## 170002

**Lottie sticker contains a PNG or JPEG image**

Discord refused a Lottie sticker that embeds a rasterized image such as a PNG or JPEG. Lottie stickers cannot hold rasterized images, so the animation must be built from vector content.

- **Look at:** Search the Lottie JSON text for png and jpeg, for example with grep -i -E 'png|jpe?g' on the file.
- **Fix it:** Rebuild the animation with vector shapes, remove the embedded bitmap images, and upload it again.

## 170003

**Sticker frame rate is above the maximum**

Discord refused a sticker because its animation runs at a frame rate above the allowed maximum. The docs do not give the maximum.

- **Look at:** Read the frame rate the animation was exported with, in the export settings of your animation tool.
- **Fix it:** Export the animation at a lower frame rate and upload it again.

## 170004

**Sticker animation has more than 1000 frames**

Discord refused an animated sticker with more than 1000 frames. The limit is 1000 frames.

- **Look at:** Count the frames by multiplying the length of the animation in seconds by its frame rate, in your animation tool.
- **Fix it:** Shorten the animation or lower its frame rate until the frame count is 1000 or less, then upload it again.

## 170005

**Lottie animation is larger than 320 x 320 pixels**

Discord refused a Lottie sticker whose canvas is larger than the allowed maximum. The sticker page gives the size limit as 320 x 320 pixels.

- **Look at:** Read the width and height of the animation canvas in your animation tool and compare them with 320 x 320 pixels.
- **Fix it:** Resize the canvas to fit within 320 x 320 pixels and export the animation again.

## 170006

**Sticker frame rate is outside the allowed range**

Discord refused a sticker because its frame rate is either too low or too high. The docs do not give the allowed range.

- **Look at:** Read the frame rate the animation was exported with, in the export settings of your animation tool.
- **Fix it:** Export the animation at a different frame rate and upload it again. Try a few values until one is accepted.

## 170007

**Sticker animation is longer than 5 seconds**

Discord refused an animated sticker that lasts more than 5 seconds. The sticker page sets the limit at 5 seconds.

- **Look at:** Read the length of the animation in seconds in your animation tool, or divide its frame count by its frame rate.
- **Fix it:** Shorten the animation to 5 seconds or less and upload it again.

## 180000

**Scheduled event is already completed or canceled**

Discord refused to change a scheduled event that has finished. Once an event is COMPLETED or CANCELED, its status can no longer be updated.

- **Look at:** Print the status field of the event with GET on the scheduled event. The value 3 (COMPLETED) or 4 (CANCELED) explains the error.
- **Fix it:** Do not update a finished event. Create a new scheduled event if you need another one.

## 180002

**Stage instance for a stage event could not be created**

Discord could not create the stage instance that a stage event needs, so the event request failed.

- **Look at:** Print the type of the event's channel and compare it with 13 (GUILD_STAGE_VOICE), since a stage event needs a stage channel.
- **Fix it:** Use a stage channel as channel_id and check the bot's permissions there: MANAGE_CHANNELS, MUTE_MEMBERS and MOVE_MEMBERS, plus CREATE_EVENTS to create the event.

## 200000

**Message blocked by an AutoMod rule**

Discord did not post the message because a server Auto Moderation rule matched its content and blocked it.

- **Look at:** Fetch `GET /guilds/{guild.id}/auto-moderation/rules` (needs MANAGE_GUILD) and compare each rule's trigger_type and trigger_metadata with the message you sent.
- **Fix it:** Change the message so it no longer matches the rule. If it must be posted as it is, ask a server admin to change the rule or add the bot's role to exempt_roles or the channel to exempt_channels.

## 200001

**Post title blocked by an AutoMod rule**

Discord did not create the forum post or thread because its title matched a server Auto Moderation rule.

- **Look at:** Compare the thread name you send with the keyword list of each rule from `GET /guilds/{guild.id}/auto-moderation/rules`, which needs MANAGE_GUILD.
- **Fix it:** Send a title that does not match the rule, or ask a server admin to change the rule or exempt the bot's role.

## 220001

**Forum webhook message needs thread_name or thread_id**

Discord refused a webhook message sent to a forum or media channel because it did not say which post to use. The request needs thread_id to post in an existing post, or thread_name to create a new one.

- **Look at:** Print the type of the webhook's channel. A value of 15 (GUILD_FORUM) or 16 (GUILD_MEDIA) means the request needs one of the two fields.
- **Fix it:** Add thread_id to the query string to post in an existing post, or add thread_name to the JSON or form body to create a new post.

## 220002

**Forum webhook message sends both thread fields**

Discord refused a webhook message to a forum or media channel that gave both thread_name and thread_id. The docs say to give one of them.

- **Look at:** Look at the request and see whether the query string has thread_id while the JSON or form body also has thread_name.
- **Fix it:** Remove one of the two. Keep thread_id to post in an existing post, or keep thread_name to create a new post.

## 220003

**Webhook thread_name used outside a forum or media channel**

Discord refused a webhook request that asks to create a thread with thread_name, because the webhook's channel is not a forum or media channel.

- **Look at:** Print the type of the webhook's channel. If it is not 15 (GUILD_FORUM) or 16 (GUILD_MEDIA), thread_name is the cause.
- **Fix it:** Remove thread_name so the message goes to the channel itself, or use a webhook that belongs to a forum or media channel.

## 220004

**Slack or GitHub webhook endpoint used in a forum**

Discord refused a message sent through a webhook service endpoint, such as the Slack or GitHub compatible routes, because the target is a forum channel.

- **Look at:** Look at the end of the request URL. A path ending in slack or github means a service endpoint, and then print the webhook's channel type, where 15 or 16 means a forum or media channel.
- **Fix it:** Use the standard execute route with thread_name or thread_id for a forum post, or send through the service endpoint only to a text channel.

## 240000

**Message blocked by the harmful links filter**

Discord did not post the message because one of its links was flagged by the harmful links filter. The docs give no detail on how the filter decides.

- **Look at:** Send the same text without the links. If it posts, one of the links is the cause.
- **Fix it:** Remove the flagged link, or replace it with a link to a page that the filter does not flag.

## 340015

**Joining new servers is limited for this user**

Discord refused to add the user to a server because that user account is limited from joining new servers. The limit is on the user, not on the server.

- **Look at:** Repeat the same add-member request for a different user. If that one works, the limit is on the first account.
- **Fix it:** Stop sending add-member requests for this user. The bot cannot lift a limit on a user account.

## 350000

**Onboarding cannot be enabled yet**

Discord refused to turn on onboarding because the server does not meet its requirements. Onboarding needs at least 7 default channels, and at least 5 of them must allow the @everyone role to send messages.

- **Look at:** Fetch `GET /guilds/{guild.id}/onboarding`, count default_channel_ids, and count how many of those channels let @everyone send messages. Read mode too.
- **Fix it:** Have at least 7 default channels, with at least 5 that let @everyone send messages, then enable onboarding again. In ONBOARDING_ADVANCED mode, questions also count toward these requirements.

## 350001

**Onboarding update refused until requirements are met**

Discord refused to change onboarding while the server is below the onboarding requirements. The update is not applied.

- **Look at:** Count the default_channel_ids in `GET /guilds/{guild.id}/onboarding`, then check how many of those channels let @everyone send messages.
- **Fix it:** Meet the requirements first: at least 7 default channels, with at least 5 that let @everyone send messages (in ONBOARDING_ADVANCED mode, questions also count). Then send the update again.

## 400001

**File uploads are limited for this server**

Discord refused a request with a file because uploads are limited for this server. The limit applies to the whole server.

- **Look at:** Send the same file to another server where the bot works. If it is accepted there, the limit is set on this server.
- **Fix it:** Send the message without the file in this server and tell a server admin. The docs do not say how the limit is lifted.

## 500000

**Bulk ban could not ban any of the users**

Discord refused the bulk ban because none of the listed users could be banned. A bulk ban takes up to 200 user IDs, and the bot needs BAN_MEMBERS and MANAGE_GUILD.

- **Look at:** Compare the bot's highest role with the highest role of a user in the list, since the bot can only ban users whose highest role is lower than its own.
- **Fix it:** Give the bot BAN_MEMBERS and MANAGE_GUILD, and move its role above the roles of the users to ban. Remove IDs that are already banned, since they cannot be banned again.

## 520000

**Apps are not allowed to vote on polls**

Discord refused a vote from an app. The docs state that apps are not allowed to vote on polls.

- **Look at:** Look at the failing request in your logs and confirm that it tries to cast a vote with the bot's token.
- **Fix it:** Remove the vote from the bot. Let users vote in Discord, and read the results with the Get Answer Voters endpoint.

## 520001

**Poll has already expired**

Discord refused an action because the poll has already ended. Every poll has an expiry time.

- **Look at:** Print the expiry field of the poll object on the message and compare it with the current UTC time.
- **Fix it:** Create a new poll if the question must stay open. The duration field sets how many hours the poll stays open, up to 32 days, and defaults to 24.

## 520002

**Channel type does not accept polls**

Discord refused to create the poll because the type of the channel does not take polls. The docs do not list the channel types that accept them.

- **Look at:** Print the type field of the channel you post to. A server text channel is 0 (GUILD_TEXT).
- **Fix it:** Send the poll to a server text channel or a DM instead. The docs do not say which other channel types accept polls.

## 520003

**Poll messages cannot be edited**

Discord refused an edit to a poll message. The docs say a poll message cannot be edited after it is created.

- **Look at:** Fetch the message the request edits and print its poll field. If it is present, the edit targets a poll message.
- **Fix it:** Do not edit the poll. Send a new poll message instead, with the question and answers you need.

## 520004

**Emoji from a poll answer cannot be used here**

Discord refused a request that uses an emoji included with the poll. The docs do not say in which requests this applies.

- **Look at:** Compare the emoji in the request with the emoji field of each poll answer in the poll object.
- **Fix it:** Use an emoji that is not one of the poll's answer emoji.

## 520006

**Poll end requested for a message without a poll**

Discord refused to end a poll because the message does not hold a poll. The end poll endpoint works only on poll messages.

- **Look at:** Fetch the message with `GET /channels/{channel.id}/messages/{message.id}` and print its poll field. If a message the bot sent has none, you are using the wrong message ID.
- **Fix it:** Use the ID of the bot's own message that holds the poll in `POST /channels/{channel.id}/polls/{message.id}/expire`.

## 530000

**Application lacks permission for provisional accounts**

Discord refused a provisional account request because the application has not been granted permission to use them. Provisional accounts are a Social SDK feature for games.

- **Look at:** Confirm in the Developer Portal that the Social SDK is enabled for this application, and that the request uses this application's credentials.
- **Fix it:** Enable the Social SDK for the application if it is not, then retry. The docs do not say how the provisional account permission is granted.

## 530001

**The ID token has expired**

Discord refused the OpenID Connect ID token you sent for a provisional account because its expiry time has passed. The token has to be issued again by your identity provider.

- **Look at:** Decode the token payload and compare its exp claim with the current UTC time.
- **Fix it:** Get a new ID token from your identity provider and send that one in place of the old token.

## 530002

**The ID token issuer does not match your configuration**

Discord refused the ID token because its iss claim is not the issuer URL in your OIDC configuration. The token came from a different issuer or a different URL than the one you set up.

- **Look at:** Print the iss claim of the token and compare it, character for character, with the issuer URL in your OIDC configuration.
- **Fix it:** Change the configured issuer URL, or use tokens from the identity provider the configuration names, so that the two match exactly.

## 530003

**The ID token audience does not match your configuration**

Discord refused the ID token because its aud claim does not include the client ID in your OIDC configuration. The token was not issued to your application, or the configuration names a different audience.

- **Look at:** Print the aud claim of the token and compare it with the client ID set for your app's external auth provider in the Developer Portal.
- **Fix it:** Either change the audience in your OIDC configuration, or send an ID token that was issued to your application.

## 530004

**The ID token was issued more than a week ago**

Discord refused the ID token because it was issued too long ago. Discord does not accept an ID token issued beyond a week ago.

- **Look at:** Print the iat claim of the token and compare it with today's date.
- **Fix it:** Get a new ID token from your identity provider and send it right away, because the token must have been issued within the past 7 days.

## 530006

**Discord could not generate a unique username**

Discord could not generate a unique username for a new provisional account in the time it allows. The docs say this is not a terminal error and should resolve itself on a retry.

- **Look at:** Log the code of each failed provisional account request and see whether a retry of the same request succeeds.
- **Fix it:** Retry the request in your code and do not treat the error as permanent.

## 530007

**The client secret is invalid**

Discord refused the client secret you sent in a provisional account request. The secret does not match the one Discord has for your application.

- **Look at:** Print the first and last few characters of the client_secret your server loads, and compare them with the secret you saved for this app.
- **Fix it:** Send the current client secret of the same app as your client ID. If you no longer have it, regenerate it in the Developer Portal and update your server.

## 0

**General error, often a malformed request**

Discord refused the request with a general error. A malformed request body is one common cause, and the code alone does not say what is wrong.

- **Look at:** Print the whole response body, with message and errors, next to the method, URL and body the bot sent.
- **Fix it:** Fix the field named in errors, if there is one. If not, compare the method, URL, Content-Type and JSON body with what the endpoint expects.

## 1000

**Unknown RPC error**

The local RPC server returned an error without a specific cause. RPC runs on the user's own machine, so the error only comes from a local Discord client.

- **Look at:** Print the full reply and the command you sent that caused it.
- **Fix it:** Retry the command once. If the error comes back, compare the command with its page in the RPC docs, because the error gives no more detail.

## 4000

**Invalid RPC payload, or invalid client ID on connect**

As an RPC reply, 4000 means the payload you sent was invalid. As a socket close code, it means you connected with an invalid client ID.

- **Look at:** Note whether 4000 came as an error reply or closed the connection. Print the payload you sent, or compare the client_id you connected with to your app's ID.
- **Fix it:** For a reply, send valid JSON with the cmd, nonce and args that the command expects. For a close, connect with the client ID of your own app.

## 4001

**RPC connection closed for an invalid origin**

The local RPC server closed the connection because the Origin header did not match. The origin must match one of the RPC origins set for the app on the Developers site.

- **Look at:** Print the Origin header sent with the WebSocket upgrade and compare it with the RPC origins listed for the app in the Developer Portal.
- **Fix it:** Send the origin you registered for the app, for example https://localhost for local tests. Add the origin you use to the app's RPC origins if it is missing.

## 4002

**Invalid RPC command, or rate limited**

As an RPC reply, 4002 means the command name is not one the RPC server knows. As a socket close code, it means you are being rate limited.

- **Look at:** Print the cmd value of a failed reply, or for a socket close count the requests you sent shortly before it.
- **Fix it:** Use a command name from the RPC command list. If the socket closes with this code, send requests more slowly and connect again later.

## 4003

**Invalid RPC guild ID, or a revoked token**

As an RPC reply, 4003 means the guild ID is not valid for the command. As a socket close code, it means the OAuth2 token for the connection was revoked and you need a new one.

- **Look at:** Compare the guild ID in the failed request with the IDs that GET_GUILDS returns, or for a socket close note which token the connection used and when you got it.
- **Fix it:** Use a guild ID that GET_GUILDS returned for the user. If the socket closes with this code, get a new OAuth2 token and connect again with it.

## 4004

**Invalid RPC event name, or unsupported RPC version**

As an RPC reply, 4004 means the event name is not one the RPC server knows. As a socket close code, it means the RPC version in the connection string is not valid.

- **Look at:** Print the evt value for a reply, or the v value you connected with for a close.
- **Fix it:** Use an event name from the RPC events list. If the connection closes with this code, set v to 1, the version listed in the RPC Versions table.

## 4005

**Invalid RPC channel ID, or unsupported encoding**

As an RPC reply, 4005 means the channel ID is not valid. As a socket close code, it means the encoding in the connection string is not one the server supports.

- **Look at:** Compare the channel ID in the failed request with the IDs the client has returned to you, or for a socket close print the encoding value in the connection string.
- **Fix it:** Use a channel ID that the client returned to you for the user. If the socket closes with this code, set the encoding to json or etf.

## 4006

**RPC connection is not authenticated or lacks permission**

The RPC server refused the command because the connection may not use what it asked for. Any command sent before the connection is authenticated gets this error.

- **Look at:** Check that AUTHENTICATE succeeded before the failed command, and print the scopes it returned.
- **Fix it:** Run AUTHORIZE, exchange the code for an access token and send AUTHENTICATE before other commands. If you already do, authorize again with the scope the command needs.

## 4007

**The OAuth2 application ID is invalid**

The RPC server did not accept the application (client) ID used to authorize or authenticate, or none was sent. It must be the client ID of your app.

- **Look at:** Compare the client_id in the failed request with the application ID shown for your app in the Developer Portal, and check that it is not empty.
- **Fix it:** Use the client ID of the app you registered on the Developers site, and send it unchanged.

## 4008

**The OAuth2 origin for RPC is invalid**

The RPC server did not accept the application origin used to authorize or authenticate. It must match an RPC origin entered for the app on the Developers site.

- **Look at:** Print the Origin header your client sends and compare it with the RPC origins listed for the app.
- **Fix it:** Send an origin that is listed for the app, or add the one you use to the app's RPC origins. The match must be exact.

## 4009

**The OAuth2 token for RPC is invalid**

The RPC server did not accept the OAuth2 access token sent with AUTHENTICATE. The token is not valid.

- **Look at:** Print the access_token sent in AUTHENTICATE and compare it with the token the OAuth2 token exchange returned.
- **Fix it:** Get a new access token through the OAuth2 flow and send it in AUTHENTICATE.

## 4010

**The user ID in the RPC request is invalid**

The RPC server did not accept the user ID in the request. The value is not a valid user ID.

- **Look at:** Print the user ID in the failed request and check that it is the snowflake the client returned for that user.
- **Fix it:** Send the user ID exactly as the client returned it, without changing or retyping it.

## 5000

**An OAuth2 error from the RPC server**

An OAuth2 step failed. The RPC server puts the standard OAuth2 error in the data object of the reply, so the code alone does not show the cause.

- **Look at:** Print the data object of the reply and read the OAuth2 error in it.
- **Fix it:** Fix the OAuth2 step that the error names, then run the flow again.

## 5001

**Joining a channel timed out in RPC**

The client did not finish joining the user to the text or voice channel before the timeout you set ran out.

- **Look at:** Print the timeout value in the SELECT_TEXT_CHANNEL or SELECT_VOICE_CHANNEL request and compare it with how long the reply took.
- **Fix it:** Raise the timeout value in the request and send the command again.

## 5002

**Fetching a guild timed out in RPC**

The client did not return the guild before the timeout you set ran out, so the GET_GUILD request ended.

- **Look at:** Print the timeout value in the GET_GUILD request and compare it with how long the reply took.
- **Fix it:** Raise the timeout value and send the request again.

## 5003

**The user is already in a voice channel**

You asked to move a user into a voice channel, but the user is already in one. The move needs the force flag, and the user has to approve it.

- **Look at:** Send GET_SELECTED_VOICE_CHANNEL and see whether it returns a channel.
- **Fix it:** Set force only after the user approves the move to the new channel. Otherwise leave the user in the channel they are in.

## 5004

**Another shortcut capture is already running**

You tried to capture a second shortcut key while the client was still capturing the first one. The client does not allow more than one capture at a time.

- **Look at:** Log each start and stop of a shortcut capture and look for a second start with no stop in between.
- **Fix it:** Wait until the first capture ends before you start another one.
