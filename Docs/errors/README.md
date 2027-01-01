# Error codes

The fastest way to read one is `discordb explain CODE`, which has the same texts as these pages.

1. The log shows `[D203] Discord refused GET /channels/5: Missing Access (403, code 50001)`.
2. `D203` is the code of discordb: it says what kind of failure it was.
3. `50001` is the code of Discord: it says exactly what it didn't accept.

## Codes of discordb

| Code | What happened |
|---|---|
| [D101](discordb.md#d101) | There is no token |
| [D102](discordb.md#d102) | The token is not valid |
| [D103](discordb.md#d103) | discord.toml has a mistake |
| [D201](discordb.md#d201) | Nothing was sent |
| [D202](discordb.md#d202) | Discord refused the request |
| [D203](discordb.md#d203) | The bot is not allowed to do this |
| [D204](discordb.md#d204) | It does not exist any more |
| [D205](discordb.md#d205) | A field of the request is wrong |
| [D206](discordb.md#d206) | Discord asked for a pause that is too long |
| [D207](discordb.md#d207) | Discord could not be reached |
| [D208](discordb.md#d208) | Discord is having trouble |
| [D209](discordb.md#d209) | The answer was not what discordb expects |
| [D301](discordb.md#d301) | An intent is not switched on |
| [D302](discordb.md#d302) | The number of shards is wrong |
| [D303](discordb.md#d303) | Discord closed the connection for good |
| [D304](discordb.md#d304) | The bot started too many times today |
| [D401](discordb.md#d401) | The commands cannot be registered |
| [D402](discordb.md#d402) | Something failed while the bot did this |
| [W101](discordb.md#w101) | Presence Intent is off |
| [W102](discordb.md#w102) | Server Members Intent is off |
| [W103](discordb.md#w103) | Message Content Intent is off |

## Codes of the gateway

| Code | What happened |
|---|---|
| [4000](gateway.md#4000) | The gateway had an unknown error |
| [4001](gateway.md#4001) | The gateway did not know an opcode |
| [4002](gateway.md#4002) | The gateway could not read a message |
| [4003](gateway.md#4003) | Not authenticated yet |
| [4004](gateway.md#4004) | The gateway refused the token |
| [4005](gateway.md#4005) | Authenticated twice |
| [4007](gateway.md#4007) | The session could not go on |
| [4008](gateway.md#4008) | Too many messages to the gateway |
| [4009](gateway.md#4009) | The session timed out |
| [4010](gateway.md#4010) | There is no such shard |
| [4011](gateway.md#4011) | The bot needs shards |
| [4012](gateway.md#4012) | This version of the gateway is gone |
| [4013](gateway.md#4013) | An intent does not exist |
| [4014](gateway.md#4014) | An intent is not switched on |

## Codes of Discord

### 10000 to 19999: it doesn't exist

| Code | What happened |
|---|---|
| [10001](unknown.md#10001) | The account does not exist |
| [10002](unknown.md#10002) | The application ID does not exist |
| [10003](unknown.md#10003) | The channel ID does not exist |
| [10004](unknown.md#10004) | The server ID is unknown or wrong |
| [10005](unknown.md#10005) | The server integration does not exist |
| [10006](unknown.md#10006) | The invite code does not exist |
| [10007](unknown.md#10007) | The user is not a member of the server |
| [10008](unknown.md#10008) | The message is not in that channel |
| [10009](unknown.md#10009) | No permission overwrite exists for that target |
| [10010](unknown.md#10010) | The provider is unknown |
| [10011](unknown.md#10011) | The role does not exist in the server |
| [10012](unknown.md#10012) | Discord does not recognise the token |
| [10013](unknown.md#10013) | The user ID does not exist |
| [10014](unknown.md#10014) | Discord cannot read the emoji |
| [10015](unknown.md#10015) | The webhook does not exist or the token is wrong |
| [10016](unknown.md#10016) | Discord does not know the webhook service |
| [10020](unknown.md#10020) | The session does not exist |
| [10021](unknown.md#10021) | The asset does not exist |
| [10026](unknown.md#10026) | The user is not banned from the server |
| [10027](unknown.md#10027) | The SKU does not exist for the app |
| [10028](unknown.md#10028) | The store listing does not exist |
| [10029](unknown.md#10029) | The entitlement does not exist |
| [10030](unknown.md#10030) | The build does not exist |
| [10031](unknown.md#10031) | The lobby does not exist |
| [10032](unknown.md#10032) | The branch does not exist |
| [10033](unknown.md#10033) | The store directory layout does not exist |
| [10036](unknown.md#10036) | The redistributable does not exist |
| [10038](unknown.md#10038) | The gift code does not exist |
| [10049](unknown.md#10049) | The stream does not exist |
| [10050](unknown.md#10050) | No server boost cooldown record found |
| [10057](unknown.md#10057) | No guild template matches this code |
| [10059](unknown.md#10059) | Server discovery category does not exist |
| [10060](unknown.md#10060) | Sticker with this ID does not exist |
| [10061](unknown.md#10061) | Sticker pack with this ID does not exist |
| [10062](unknown.md#10062) | Interaction is unknown or its token expired |
| [10063](unknown.md#10063) | Application command with this ID not found |
| [10065](unknown.md#10065) | User is not connected to voice in this server |
| [10066](unknown.md#10066) | No permissions saved for this command |
| [10067](unknown.md#10067) | No live stage instance for this channel |
| [10068](unknown.md#10068) | Membership screening form does not exist |
| [10069](unknown.md#10069) | Welcome screen is not set up for this server |
| [10070](unknown.md#10070) | Scheduled event with this ID does not exist |
| [10071](unknown.md#10071) | User is not subscribed to this scheduled event |
| [10087](unknown.md#10087) | Forum tag with this ID does not exist |
| [10097](unknown.md#10097) | Soundboard sound with this ID does not exist |
| [10124](unknown.md#10124) | No target users job exists for this invite |
| [10129](unknown.md#10129) | Invite has no target users list |

### 20000 to 29999: the bot or the application can't do this

| Code | What happened |
|---|---|
| [20001](not-for-bots.md#20001) | Bot tokens cannot call this endpoint |
| [20002](not-for-bots.md#20002) | Only bots can call this endpoint |
| [20009](not-for-bots.md#20009) | Explicit media blocked for this recipient |
| [20012](not-for-bots.md#20012) | Token is not authorized for this application |
| [20015](not-for-bots.md#20015) | Action needs a premium (Nitro) subscription |
| [20016](not-for-bots.md#20016) | Slowmode is holding back this message |
| [20018](not-for-bots.md#20018) | Only the account owner can do this |
| [20022](not-for-bots.md#20022) | Announcement message edit blocked by rate limit |
| [20024](not-for-bots.md#20024) | User is under the minimum age for this action |
| [20028](not-for-bots.md#20028) | Too many writes to this channel |
| [20029](not-for-bots.md#20029) | Too many writes to this server |
| [20031](not-for-bots.md#20031) | Stage topic or name contains blocked words |
| [20035](not-for-bots.md#20035) | The server's Boost level is too low |

### 30000 to 39999: a limit was reached

| Code | What happened |
|---|---|
| [30001](limits.md#30001) | The account is in the maximum number of servers |
| [30002](limits.md#30002) | The account has too many friends |
| [30003](limits.md#30003) | The channel has too many pinned messages |
| [30004](limits.md#30004) | The group DM has too many recipients |
| [30005](limits.md#30005) | The server has too many roles |
| [30007](limits.md#30007) | The channel has too many webhooks |
| [30008](limits.md#30008) | The server has too many emojis |
| [30010](limits.md#30010) | The message already has 20 different reactions |
| [30011](limits.md#30011) | Too many active group DMs |
| [30013](limits.md#30013) | The server has too many channels |
| [30015](limits.md#30015) | The message has too many attachments |
| [30016](limits.md#30016) | The server has too many invites |
| [30018](limits.md#30018) | The server has too many animated emojis |
| [30019](limits.md#30019) | The server has reached its member limit |
| [30030](limits.md#30030) | Too many server categories |
| [30031](limits.md#30031) | The server already has a template |
| [30032](limits.md#30032) | The application has too many commands |
| [30033](limits.md#30033) | The thread has too many members |
| [30034](limits.md#30034) | The bot has used its daily command creates |
| [30035](limits.md#30035) | Too many bans for users outside the server |
| [30037](limits.md#30037) | The ban list was fetched too many times |
| [30038](limits.md#30038) | The server has too many scheduled events |
| [30039](limits.md#30039) | The server has no free sticker slots left |
| [30040](limits.md#30040) | Too many prune requests for now |
| [30042](limits.md#30042) | Too many widget settings updates for now |
| [30045](limits.md#30045) | The server has too many soundboard sounds |
| [30046](limits.md#30046) | Too many edits to old messages for now |
| [30047](limits.md#30047) | The forum has too many pinned threads |
| [30048](limits.md#30048) | The forum has too many tags |
| [30052](limits.md#30052) | Bitrate is above the limit for this channel type |
| [30056](limits.md#30056) | Too many premium emojis on the server |
| [30058](limits.md#30058) | Too many webhooks on the server |
| [30060](limits.md#30060) | Too many permission overwrites on the channel |
| [30061](limits.md#30061) | The server's channels are too large |
| [30084](limits.md#30084) | The server has reached its target users limit |

### 40000 to 49999: the request can't go on

| Code | What happened |
|---|---|
| [40001](requests.md#40001) | The token is missing or not valid |
| [40002](requests.md#40002) | The account must be verified for this action |
| [40003](requests.md#40003) | Direct messages were opened too fast |
| [40004](requests.md#40004) | Sending messages is temporarily disabled |
| [40005](requests.md#40005) | The request is larger than Discord accepts |
| [40006](requests.md#40006) | The feature is turned off on Discord's side |
| [40007](requests.md#40007) | The user is banned from this server |
| [40009](requests.md#40009) | Only one parent change per request |
| [40012](requests.md#40012) | The user's linked connection was revoked |
| [40018](requests.md#40018) | Only consumable SKUs can be consumed |
| [40019](requests.md#40019) | Only test entitlements can be deleted |
| [40032](requests.md#40032) | The target user is not in a voice channel |
| [40033](requests.md#40033) | The message is already crossposted |
| [40041](requests.md#40041) | A command with that name already exists |
| [40043](requests.md#40043) | The interaction reply could not be sent |
| [40058](requests.md#40058) | Messages cannot go directly into a forum channel |
| [40060](requests.md#40060) | The interaction was already answered |
| [40061](requests.md#40061) | Forum tag names must be unique |
| [40062](requests.md#40062) | A shared service resource is rate limited |
| [40066](requests.md#40066) | The forum has no tag that non-moderators can set |
| [40067](requests.md#40067) | A forum post needs at least one tag |
| [40074](requests.md#40074) | The entitlement already exists for this resource |
| [40094](requests.md#40094) | The interaction reached its follow-up limit |
| [40114](requests.md#40114) | Target users for this invite are still processing |
| [40115](requests.md#40115) | The invite's target users file is not ready yet |
| [40333](requests.md#40333) | Cloudflare blocked the request |

### 50000 to 59999: refused, or a wrong value

| Code | What happened |
|---|---|
| [50001](refused.md#50001) | The bot cannot reach that channel or server |
| [50002](refused.md#50002) | The endpoint expects a different kind of account |
| [50003](refused.md#50003) | The action does not work on a DM channel |
| [50004](refused.md#50004) | The server widget is turned off |
| [50005](refused.md#50005) | The bot tried to edit another user's message |
| [50006](refused.md#50006) | The message has nothing to send |
| [50007](refused.md#50007) | The bot cannot message this user |
| [50008](refused.md#50008) | This type of channel does not take messages |
| [50009](refused.md#50009) | The server's verification level blocks this member |
| [50010](refused.md#50010) | The app has no bot user |
| [50011](refused.md#50011) | The OAuth2 application limit is reached |
| [50012](refused.md#50012) | The OAuth2 state does not match |
| [50013](refused.md#50013) | The bot does not have the permission it needs |
| [50014](refused.md#50014) | The token is wrong, malformed or out of date |
| [50015](refused.md#50015) | The note text is too long |
| [50016](refused.md#50016) | Bulk delete got too few or too many message ids |
| [50017](refused.md#50017) | The MFA level value is not valid |
| [50019](refused.md#50019) | The message cannot be pinned in this channel |
| [50020](refused.md#50020) | The invite code is invalid or taken |
| [50021](refused.md#50021) | The action does not apply to a system message |
| [50024](refused.md#50024) | The route does not accept this channel type |
| [50025](refused.md#50025) | The OAuth2 access token is invalid |
| [50026](refused.md#50026) | The token lacks a scope the route needs |
| [50027](refused.md#50027) | The webhook token is not valid for this webhook |
| [50028](refused.md#50028) | The role is not a role of this server |
| [50033](refused.md#50033) | The recipient id or recipients are not valid |
| [50034](refused.md#50034) | The message is too old to bulk delete |
| [50035](refused.md#50035) | The request body or Content-Type is invalid |
| [50036](refused.md#50036) | An invite was accepted for a server the bot is not in |
| [50039](refused.md#50039) | The activity invite action is not valid |
| [50041](refused.md#50041) | The API version in the URL is not valid |
| [50045](refused.md#50045) | The uploaded file is over the size limit |
| [50046](refused.md#50046) | The uploaded file is not valid |
| [50054](refused.md#50054) | A user cannot redeem a gift from their own account |
| [50055](refused.md#50055) | The guild ID in the request is not valid |
| [50057](refused.md#50057) | The SKU ID is not valid for this app |
| [50067](refused.md#50067) | The request origin is not allowed for this app |
| [50068](refused.md#50068) | The message type is not valid for this action |
| [50070](refused.md#50070) | The account needs a payment source to redeem |
| [50073](refused.md#50073) | A system webhook cannot be changed |
| [50074](refused.md#50074) | A Community server needs this channel |
| [50080](refused.md#50080) | Stickers cannot be edited in an existing message |
| [50081](refused.md#50081) | The sticker ID in the message is not valid |
| [50083](refused.md#50083) | The thread is archived and cannot be changed |
| [50084](refused.md#50084) | The thread notification setting is not valid |
| [50085](refused.md#50085) | The before timestamp is earlier than the thread |
| [50086](refused.md#50086) | This Community server setting needs a text channel |
| [50091](refused.md#50091) | The event type does not match what you are starting |
| [50095](refused.md#50095) | This server is not available in the user's location |
| [50097](refused.md#50097) | The server needs monetization turned on first |
| [50101](refused.md#50101) | The server needs a higher Boost level |
| [50109](refused.md#50109) | The request body is not valid JSON |
| [50110](refused.md#50110) | Discord could not read the uploaded file |
| [50123](refused.md#50123) | The file format is not one the endpoint accepts |
| [50124](refused.md#50124) | The sound is longer than the 5.2 second limit |
| [50131](refused.md#50131) | The server owner cannot be a pending member |
| [50132](refused.md#50132) | Ownership cannot go to a bot user |
| [50138](refused.md#50138) | The image could not be shrunk under the size limit |
| [50144](refused.md#50144) | The emoji mixes premium and normal roles |
| [50145](refused.md#50145) | Premium and normal emoji cannot be converted |
| [50146](refused.md#50146) | The uploaded file was not found in the request |
| [50151](refused.md#50151) | The emoji in the request is not valid |
| [50159](refused.md#50159) | Voice messages cannot include other content |
| [50160](refused.md#50160) | Voice messages need exactly one audio attachment |
| [50161](refused.md#50161) | Voice message lacks its required metadata |
| [50162](refused.md#50162) | Voice messages cannot be edited |
| [50163](refused.md#50163) | The guild subscription integration cannot be deleted |
| [50167](refused.md#50167) | Voice effect blocked: sender is muted or suppressed |
| [50173](refused.md#50173) | Voice messages are not allowed in this channel |
| [50178](refused.md#50178) | The user must verify their email first |
| [50192](refused.md#50192) | The audio file has no valid duration |
| [50270](refused.md#50270) | The invite has expired |
| [50278](refused.md#50278) | The bot and the user share no server |
| [50600](refused.md#50600) | No permission to send this sticker |

### 60000 and above: the rest

| Code | What happened |
|---|---|
| [60003](others.md#60003) | Two-factor authentication is required for this action |
| [80004](others.md#80004) | No user matches the DiscordTag |
| [90001](others.md#90001) | Discord blocked the reaction |
| [90002](others.md#90002) | The user cannot send a super reaction |
| [110000](others.md#110000) | The search index is not ready yet |
| [110001](others.md#110001) | The application is not ready yet |
| [130000](others.md#130000) | The API resource is overloaded right now |
| [150006](others.md#150006) | The stage channel already has an open stage |
| [160002](others.md#160002) | Replying needs permission to read message history |
| [160004](others.md#160004) | The message already has a thread |
| [160005](others.md#160005) | The thread is locked |
| [160006](others.md#160006) | The server has reached its active thread limit |
| [160007](others.md#160007) | The server has too many active announcement threads |
| [160009](others.md#160009) | Referencing a message needs read history permission |
| [160010](others.md#160010) | Reply or forward involving an age-restricted channel |
| [160014](others.md#160014) | Cannot forward a message the bot cannot read |
| [170001](others.md#170001) | Uploaded Lottie sticker file is not valid JSON |
| [170002](others.md#170002) | Lottie sticker contains a PNG or JPEG image |
| [170003](others.md#170003) | Sticker frame rate is above the maximum |
| [170004](others.md#170004) | Sticker animation has more than 1000 frames |
| [170005](others.md#170005) | Lottie animation is larger than 320 x 320 pixels |
| [170006](others.md#170006) | Sticker frame rate is outside the allowed range |
| [170007](others.md#170007) | Sticker animation is longer than 5 seconds |
| [180000](others.md#180000) | Scheduled event is already completed or canceled |
| [180002](others.md#180002) | Stage instance for a stage event could not be created |
| [200000](others.md#200000) | Message blocked by an AutoMod rule |
| [200001](others.md#200001) | Post title blocked by an AutoMod rule |
| [220001](others.md#220001) | Forum webhook message needs thread_name or thread_id |
| [220002](others.md#220002) | Forum webhook message sends both thread fields |
| [220003](others.md#220003) | Webhook thread_name used outside a forum or media channel |
| [220004](others.md#220004) | Slack or GitHub webhook endpoint used in a forum |
| [240000](others.md#240000) | Message blocked by the harmful links filter |
| [340015](others.md#340015) | Joining new servers is limited for this user |
| [350000](others.md#350000) | Onboarding cannot be enabled yet |
| [350001](others.md#350001) | Onboarding update refused until requirements are met |
| [400001](others.md#400001) | File uploads are limited for this server |
| [500000](others.md#500000) | Bulk ban could not ban any of the users |
| [520000](others.md#520000) | Apps are not allowed to vote on polls |
| [520001](others.md#520001) | Poll has already expired |
| [520002](others.md#520002) | Channel type does not accept polls |
| [520003](others.md#520003) | Poll messages cannot be edited |
| [520004](others.md#520004) | Emoji from a poll answer cannot be used here |
| [520006](others.md#520006) | Poll end requested for a message without a poll |
| [530000](others.md#530000) | Application lacks permission for provisional accounts |
| [530001](others.md#530001) | The ID token has expired |
| [530002](others.md#530002) | The ID token issuer does not match your configuration |
| [530003](others.md#530003) | The ID token audience does not match your configuration |
| [530004](others.md#530004) | The ID token was issued more than a week ago |
| [530006](others.md#530006) | Discord could not generate a unique username |
| [530007](others.md#530007) | The client secret is invalid |
| [0](others.md#0) | General error, often a malformed request |
| [1000](others.md#1000) | Unknown RPC error |
| [4000](others.md#4000) | Invalid RPC payload, or invalid client ID on connect |
| [4001](others.md#4001) | RPC connection closed for an invalid origin |
| [4002](others.md#4002) | Invalid RPC command, or rate limited |
| [4003](others.md#4003) | Invalid RPC guild ID, or a revoked token |
| [4004](others.md#4004) | Invalid RPC event name, or unsupported RPC version |
| [4005](others.md#4005) | Invalid RPC channel ID, or unsupported encoding |
| [4006](others.md#4006) | RPC connection is not authenticated or lacks permission |
| [4007](others.md#4007) | The OAuth2 application ID is invalid |
| [4008](others.md#4008) | The OAuth2 origin for RPC is invalid |
| [4009](others.md#4009) | The OAuth2 token for RPC is invalid |
| [4010](others.md#4010) | The user ID in the RPC request is invalid |
| [5000](others.md#5000) | An OAuth2 error from the RPC server |
| [5001](others.md#5001) | Joining a channel timed out in RPC |
| [5002](others.md#5002) | Fetching a guild timed out in RPC |
| [5003](others.md#5003) | The user is already in a voice channel |
| [5004](others.md#5004) | Another shortcut capture is already running |
