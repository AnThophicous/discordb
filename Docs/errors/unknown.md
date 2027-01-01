# 10000 to 19999: it doesn't exist

## 10001

**The account does not exist**

Discord could not find the account that the request refers to. The documentation gives no more detail than that.

- **Look at:** Print the full request URL and body and find the account ID in it. If it belongs to a server integration, compare it with account.id from `GET /guilds/{guild.id}/integrations`.
- **Fix it:** Send an account ID that Discord returned to you, and remove stored IDs that no longer match.

## 10002

**The application ID does not exist**

Discord could not find an application with the ID in the request. The ID is wrong for this call, or it does not belong to any application.

- **Look at:** Compare the ID in the request with the Application ID on the General Information page of your app in the Developer Portal.
- **Fix it:** Replace the ID with the Application ID from General Information and use that one value in every call.

## 10003

**The channel ID does not exist**

Discord could not find the channel that the request names. The ID may be wrong, or the channel may have been deleted.

- **Look at:** Print the channel ID the bot sends, then copy the ID of the intended channel with Developer Mode on and compare the two.
- **Fix it:** Use the copied ID. If the channel was deleted, remove its ID from your stored data.

## 10004

**The server ID is unknown or wrong**

Discord could not find the server that the request names. The ID may be wrong, or the server may no longer exist.

- **Look at:** Call `GET /users/@me/guilds` with the bot token and look for the server ID in the list.
- **Fix it:** Use an ID from that list, and remove stored IDs of servers that are gone. If the server is not listed, add the bot to it again.

## 10005

**The server integration does not exist**

Discord could not find the server integration with the ID in the request. The integration may have been removed, or the ID is wrong.

- **Look at:** Call `GET /guilds/{guild.id}/integrations` and look for the integration.id in the list.
- **Fix it:** Use an ID from that list. If the integration is not in the list, it was removed, so remove the ID from your stored data.

## 10006

**The invite code does not exist**

Discord could not find an invite for the code in the request. The code may be wrong, or the invite may have been deleted or may have expired.

- **Look at:** Take the code from the end of the invite link, after discord.gg/, and call `GET /invites/{invite.code}` with it.
- **Fix it:** Store only the code, not the full link. Create a new invite if the old one is gone, since invites can expire.

## 10007

**The user is not a member of the server**

Discord could not find a member with the user ID in that server. The user may not be in the server, or the ID may be wrong.

- **Look at:** Call `GET /guilds/{guild.id}/members/{user.id}` with the same two IDs and read the response.
- **Fix it:** Use the ID of a user who is in the server, and handle members who have left. For the basic user profile only, call `GET /users/{user.id}`.

## 10008

**The message is not in that channel**

Discord could not find the message in the channel named in the request. The message may have been deleted, or the message ID may belong to another channel.

- **Look at:** Call `GET /channels/{channel.id}/messages/{message.id}` with the same two IDs and read the response.
- **Fix it:** Send the message ID with the channel it was posted in. If the message was deleted, remove its ID from your stored data.

## 10009

**No permission overwrite exists for that target**

The channel has no permission overwrite for the role or user ID in the request. The request tried to act on an overwrite that is not there.

- **Look at:** Print the permission_overwrites list from `GET /channels/{channel.id}` and look for the id you sent.
- **Fix it:** Delete only the overwrites that the list shows. If the list has no entry for that ID, skip the call.

## 10010

**The provider is unknown**

Discord does not recognise the provider named in the request. A provider is the outside service that an account comes from.

- **Look at:** Print the provider value exactly as the request sends it.
- **Fix it:** Use a provider value that the endpoint accepts.

## 10011

**The role does not exist in the server**

Discord could not find the role ID in the server. The role may have been deleted, or the ID is wrong.

- **Look at:** Call `GET /guilds/{guild.id}/roles` and look for the role.id in the list.
- **Fix it:** Use an ID from that list. If the role is missing from it, the role was deleted, so remove the ID from your stored data.

## 10012

**Discord does not recognise the token**

Discord does not recognise a token used in the request. The documentation does not say which kind of token this covers.

- **Look at:** Print the URL and find which token the request sends, then compare it with the one Discord issued, character for character.
- **Fix it:** Send the complete token from its original source. If it was revoked or replaced, get a new one.

## 10013

**The user ID does not exist**

Discord does not know the user ID in the request, so there is no user to act on. The ID may be wrong, or the user may not exist.

- **Look at:** Call `GET /users/{user.id}` with the same ID and read the response body.
- **Fix it:** Use a user ID copied with Developer Mode on, or taken from an event payload. Remove IDs that fail this call from your stored data.

## 10014

**Discord cannot read the emoji**

Discord could not read the emoji in the request. Emoji in reactions must be URL encoded, and a custom emoji must be written as name:id before it is encoded.

- **Look at:** Print the request URL and check that the emoji part is URL encoded, and that a custom emoji is name:id before encoding.
- **Fix it:** URL encode the whole emoji string, colon included. For a custom emoji, use its current name and ID.

## 10015

**The webhook does not exist or the token is wrong**

Discord could not find the webhook named in the URL. The webhook may have been deleted, or its ID or token is wrong.

- **Look at:** Call `GET /webhooks/{webhook.id}/{webhook.token}` with the ID and token from the URL and read the response.
- **Fix it:** Create a new webhook and store its new URL. Stop calling a webhook that returns 404, because repeated attempts lead to a temporary restriction.

## 10016

**Discord does not know the webhook service**

Discord does not recognise the service named in the webhook request. The docs list only the Slack and GitHub compatible routes, which are /slack and /github after the webhook token.

- **Look at:** Print the full webhook URL and look at what follows the token: nothing, /slack or /github are the documented forms.
- **Fix it:** Remove any other segment, or use /slack or /github to send payloads in those formats.

## 10020

**The session does not exist**

Discord could not find the session named in the request. The documentation does not say more than that.

- **Look at:** Print the session_id the bot sends and compare it with the latest one Discord gave it, in the Ready event or in its voice state.
- **Fix it:** Use the current session_id and discard the ones stored from earlier connections.

## 10021

**The asset does not exist**

Discord could not find the asset that the request names, for example an image key that the app does not have.

- **Look at:** Print the asset value you send. For a Rich Presence key, compare it with the list on the Art Assets page under Rich Presence in the Developer Portal.
- **Fix it:** Use an asset that exists, or upload it first. Uploaded Rich Presence keys are changed to lowercase, so write them that way.

## 10026

**The user is not banned from the server**

Discord has no ban on record for that user in the server. The request to read or remove the ban has nothing to act on.

- **Look at:** Call `GET /guilds/{guild.id}/bans/{user.id}`, which needs BAN_MEMBERS or VIEW_AUDIT_LOG. A 404 means there is no ban for that user.
- **Fix it:** Skip the unban call when no ban exists, or read the list with `GET /guilds/{guild.id}/bans` before you act.

## 10027

**The SKU does not exist for the app**

Discord could not find the SKU in the request. A SKU is a premium offering of the app, such as a subscription or a one-time purchase.

- **Look at:** Call `GET /applications/{application.id}/skus` and look for the sku.id in the list.
- **Fix it:** Use the sku.id from that list. If the ID is missing there, it is wrong for this application.

## 10028

**The store listing does not exist**

Discord could not find the store listing in the request. Store pages for the Discord Store are managed entirely in the Developer Portal.

- **Look at:** Open the app's store page in the Developer Portal and confirm that the listing exists.
- **Fix it:** Create the store listing in the Developer Portal, then use the ID that belongs to it.

## 10029

**The entitlement does not exist**

Discord could not find the entitlement in the request. An entitlement shows that a user or server has access to a premium offering of the app.

- **Look at:** Call `GET /applications/{application.id}/entitlements` and look for the entitlement.id in the list, which includes expired ones.
- **Fix it:** Use the entitlement.id from that list. If it is not there, the ID is wrong for this application.

## 10030

**The build does not exist**

Discord could not find the build that the request names. The build ID is wrong, or the build is not there.

- **Look at:** Print the build ID in the request and compare it with the ID the earlier call returned for that build.
- **Fix it:** Use the ID from the earlier response rather than typing it by hand.

## 10031

**The lobby does not exist**

Discord could not find the lobby in the request. A lobby is a temporary group used for matchmaking, mostly with the Social SDK, and it may have been deleted or shut down after being idle.

- **Look at:** Print the lobby ID and call `GET /lobbies/{lobby.id}` with it.
- **Fix it:** Use the ID returned when the lobby was created. If the lobby is gone, create a new one and drop the old ID.

## 10032

**The branch does not exist**

Discord could not find the branch in the request. The value is wrong, or the branch does not exist for this app.

- **Look at:** Print the branch value the request sends and compare it with the branch the game reports as its current branch.
- **Fix it:** Use the value the game reports, not one typed by hand.

## 10033

**The store directory layout does not exist**

Discord could not find the store directory layout in the request. It belongs to game distribution, not to bot features.

- **Look at:** Print the request and find the layout value it sends.
- **Fix it:** Use a layout that exists for this application.

## 10036

**The redistributable does not exist**

Discord could not find the redistributable in the request. A redistributable is an extra package that a game needs in order to run.

- **Look at:** Print the redistributable ID that the request sends.
- **Fix it:** Use an ID that exists for this application.

## 10038

**The gift code does not exist**

Discord could not find the gift code in the request. Gift codes carry premium offers that a user or developer gives to someone else.

- **Look at:** Print the code exactly as the request sends it and check that the whole code is there, with no part cut off.
- **Fix it:** Send the full code again as the user gave it, or ask for a new code.

## 10049

**The stream does not exist**

Discord could not find the stream in the request. The stream may have ended, or the ID may be wrong.

- **Look at:** Print the stream value in the request and confirm that the person is still streaming with Go Live.
- **Fix it:** Use a stream that is still running, or drop the request if it has ended.

## 10050

**No server boost cooldown record found**

Discord found no record of a server boost cooldown for this request. Boosting is something a user does, so a bot does not normally meet this.

- **Look at:** Print the request path and see which account made the call.
- **Fix it:** A bot has nothing to change. A user who meets it while boosting can try again in the Discord app.

## 10057

**No guild template matches this code**

Discord has no server template for the code the bot sent. The template may have been deleted, or the code may be mistyped.

- **Look at:** Print the template code from the request path and compare it with the codes that Get Guild Templates lists for the source server (needs MANAGE_GUILD).
- **Fix it:** Send only the code, taken from that list. If the template was deleted, create a new one and store its code.

## 10059

**Server discovery category does not exist**

Discord does not recognise the category chosen for server discovery, so the discovery setting cannot be saved with it.

- **Look at:** Print the category value sent in the request that failed.
- **Fix it:** Choose one of the categories offered in the server's discovery settings. Discovery needs a server with the COMMUNITY feature.

## 10060

**Sticker with this ID does not exist**

Discord could not find the sticker the bot asked for. The sticker may have been deleted, or the ID may be wrong.

- **Look at:** Print the sticker ID, then look for it in List Guild Stickers for the server or, for a standard sticker, in List Sticker Packs.
- **Fix it:** Use an ID from the current list. If the sticker was deleted, send a different sticker instead.

## 10061

**Sticker pack with this ID does not exist**

Discord could not find the sticker pack for the ID the bot sent. Sticker packs have their own IDs, separate from the stickers inside them.

- **Look at:** Print the pack ID and call List Sticker Packs to see whether that ID appears in the list.
- **Fix it:** Use a pack ID from List Sticker Packs, not the ID of a sticker.

## 10062

**Interaction is unknown or its token expired**

Discord no longer accepts an answer to this interaction. The usual reason is that the first response was sent more than 3 seconds after the interaction arrived, which invalidates its token.

- **Look at:** Log the milliseconds between receiving the interaction and sending the first response, and see whether it is over 3000.
- **Fix it:** Respond within 3 seconds. If the work takes longer, defer first (callback type 5), then send the result within 15 minutes.

## 10063

**Application command with this ID not found**

Discord has no application command with the ID in the request. The command may have been deleted, or a global command ID may be sent to a server route, or the other way round.

- **Look at:** Print the command ID and the request path, then call Get Global Application Commands or Get Guild Application Commands for the same scope and compare the IDs.
- **Fix it:** Use the ID from the list for the matching scope. If the command is gone, register it again and store the ID that the response returns.

## 10065

**User is not connected to voice in this server**

Discord has no voice state for that user in this server, so the user is not in a voice channel there. The request fails until the user joins one.

- **Look at:** Print the guild ID and user ID from the request, then open the server's voice channels and see whether that user is in one.
- **Fix it:** Act only on users who are in a voice channel. Track Voice State Update events to know who is connected, and treat this error as not connected.

## 10066

**No permissions saved for this command**

This command has no permission settings of its own in this server. That is the case when nobody set any for it, and deleting or renaming a command also removes them.

- **Look at:** Call Get Guild Application Command Permissions for the server and see whether the command ID is in the list.
- **Fix it:** When reading, treat it as no override, so the app-wide permissions apply. To set one, call Edit Application Command Permissions with a user's Bearer token, because a bot token is refused.

## 10067

**No live stage instance for this channel**

The Stage channel is not live, so there is no Stage instance to read or change. A Stage is live only while a Stage instance is attached to its channel.

- **Look at:** Open the channel from the request in Discord and see whether it is a Stage channel with a live stage.
- **Fix it:** Start one with Create Stage Instance before you read or change it; this needs MANAGE_CHANNELS, MUTE_MEMBERS and MOVE_MEMBERS. A stage with no speakers is closed automatically after some minutes.

## 10068

**Membership screening form does not exist**

Discord found no membership screening form for this server. Membership screening is a feature of Community servers.

- **Look at:** Print the server's features list and look for MEMBER_VERIFICATION_GATE_ENABLED, which shows that screening is on.
- **Fix it:** Turn on Community for the server, then turn on membership screening in its settings, and try again.

## 10069

**Welcome screen is not set up for this server**

The server has no welcome screen to read or change. A welcome screen needs a Community server, and it must be enabled.

- **Look at:** Print the server's features list and look for COMMUNITY and WELCOME_SCREEN_ENABLED.
- **Fix it:** Turn on Community for the server, then enable the welcome screen in the server settings or with Modify Guild Welcome Screen (needs MANAGE_GUILD).

## 10070

**Scheduled event with this ID does not exist**

Discord has no scheduled event with the ID the bot sent in this server. The event may have been deleted, or the ID may come from another server.

- **Look at:** Print the event ID and call List Scheduled Events for Guild, then compare the event ID with the list.
- **Fix it:** Use the ID from the current list, or store the ID that Create Guild Scheduled Event returned. Stop sending requests for events that are no longer listed.

## 10071

**User is not subscribed to this scheduled event**

Discord found no subscription to this scheduled event for that user.

- **Look at:** Call Get Guild Scheduled Event Users for the event and look for the user ID. It returns up to 100 users per page, so page with after.
- **Fix it:** Treat the user as not subscribed and do not repeat the request.

## 10087

**Forum tag with this ID does not exist**

The forum or media channel has no tag with the ID the bot sent. The tag may have been deleted, or the ID may belong to another channel.

- **Look at:** Print the channel ID and the tag IDs in its available_tags field, then compare them with the IDs in the request.
- **Fix it:** Read available_tags from the channel before you send tag IDs, and use only the IDs in that list.

## 10097

**Soundboard sound with this ID does not exist**

Discord could not find a soundboard sound with the ID the bot used. The sound may have been deleted, or it may belong to another server or to the default sounds.

- **Look at:** Print the sound ID and look for it in List Guild Soundboard Sounds and List Default Soundboard Sounds.
- **Fix it:** Use an ID from the current lists. To play a sound from another server, also send that server's ID as source_guild_id.

## 10124

**No target users job exists for this invite**

The invite exists, but there is no target users job for it. A job processes the CSV of users allowed to accept an invite, and this invite has none on record.

- **Look at:** Find the request that created this invite and see whether it sent target_users_file.
- **Fix it:** Upload a CSV with Update Target Users, then read Get Target Users Job Status. Status 2 means completed and 3 means failed, with the reason in error_message.

## 10129

**Invite has no target users list**

The invite exists but has no list of target users, so there is no list to read. A target list is what limits an invite to specific users.

- **Look at:** Find the request that created this invite and see whether it sent target_user_ids or target_users_file.
- **Fix it:** If the invite should be limited, add users with Add Target User or Update Target Users (as the inviter or with MANAGE_GUILD). If not, treat the list as empty.
