# Events

Register a function with `on.event(...)`: the type of its parameter says which event it hears. [How events work](../events.md).

The privileged intents are in bold: they have to be on in the portal. discordb asks for the others by itself.

## Messages

| Type | When | Fields | Intents |
|---|---|---|---|
| `MessageCreated` | Someone sent a message. It comes for the bot's own messages too. | `message: Message` | GuildMessages, DirectMessages, **MessageContent** |
| `MessageEdited` | A message changed. | `message: Message` | GuildMessages, DirectMessages, **MessageContent** |
| `MessageDeleted` | A message was deleted. Only its id comes. | `id: MessageId`, `channel_id: ChannelId`, `guild_id: Option<GuildId>` | GuildMessages, DirectMessages |
| `MessagesDeleted` | Many messages were deleted at once. | `ids: Vec<MessageId>`, `channel_id: ChannelId`, `guild_id: Option<GuildId>` | GuildMessages |
| `ReactionAdded` | Someone reacted to a message. | `user_id: UserId`, `channel_id: ChannelId`, `message_id: MessageId`, `guild_id: Option<GuildId>`, `member: Option<Member>`, `emoji: Emoji`, `message_author_id: Option<UserId>`, `burst: bool` | GuildMessageReactions, DirectMessageReactions |
| `ReactionRemoved` | Someone took a reaction back. | `user_id: UserId`, `channel_id: ChannelId`, `message_id: MessageId`, `guild_id: Option<GuildId>`, `emoji: Emoji`, `burst: bool` | GuildMessageReactions, DirectMessageReactions |
| `ReactionsCleared` | Every reaction of a message was taken away. | `channel_id: ChannelId`, `message_id: MessageId`, `guild_id: Option<GuildId>` | GuildMessageReactions, DirectMessageReactions |
| `ReactionEmojiCleared` | Every reaction with one emoji was taken away. | `channel_id: ChannelId`, `message_id: MessageId`, `guild_id: Option<GuildId>`, `emoji: Emoji` | GuildMessageReactions, DirectMessageReactions |
| `PollVoteAdded` | Someone voted in a poll. | `user_id: UserId`, `channel_id: ChannelId`, `message_id: MessageId`, `guild_id: Option<GuildId>`, `answer_id: u64` | GuildMessagePolls, DirectMessagePolls |
| `PollVoteRemoved` | Someone took a vote back. | `user_id: UserId`, `channel_id: ChannelId`, `message_id: MessageId`, `guild_id: Option<GuildId>`, `answer_id: u64` | GuildMessagePolls, DirectMessagePolls |
| `TypingStarted` | Someone began to type. | `channel_id: ChannelId`, `guild_id: Option<GuildId>`, `user_id: UserId`, `timestamp: i64`, `member: Option<Member>` | GuildMessageTyping, DirectMessageTyping |

## People

| Type | When | Fields | Intents |
|---|---|---|---|
| `MemberJoined` | Someone joined the server. | `member: Member`, `guild_id: GuildId` | **GuildMembers** |
| `MemberLeft` | Someone left, was kicked or was banned. | `guild_id: GuildId`, `user: User` | **GuildMembers** |
| `MemberUpdated` | A member changed: nickname, roles, timeout. | `member: Member`, `guild_id: GuildId` | **GuildMembers** |
| `MembersChunk` | Part of the list of members that the bot asked the gateway for. | `guild_id: GuildId`, `members: Vec<Member>`, `chunk_index: u64`, `chunk_count: u64`, `not_found: Vec<Snowflake>`, `presences: Vec<UserPresence>`, `nonce: str` | Guilds |
| `MemberBanned` | Someone was banned. | `guild_id: GuildId`, `user: User` | GuildModeration |
| `MemberUnbanned` | A ban was lifted. | `guild_id: GuildId`, `user: User` | GuildModeration |
| `PresenceChanged` | Someone went online, offline or changed activity. | `presence: UserPresence` | **GuildPresences** |
| `BotUserUpdated` | The bot itself changed: name or avatar. | `user: User` | none |

## Servers

| Type | When | Fields | Intents |
|---|---|---|---|
| `GuildAvailable` | A server arrived: when the bot connects, when it is added, and after an outage. | `guild: Guild`, `joined_at: Option<Time>`, `large: bool`, `unavailable: bool`, `member_count: u64`, `voice_states: Vec<VoiceState>`, `members: Vec<Member>`, `channels: Vec<Channel>`, `threads: Vec<Channel>`, `presences: Vec<UserPresence>`, `stage_instances: Vec<StageRoom>`, `guild_scheduled_events: Vec<ScheduledEvent>`, `soundboard_sounds: Vec<Sound>` | Guilds |
| `GuildUpdated` | The settings of a server changed. | `guild: Guild` | Guilds |
| `GuildGone` | The bot was taken out, or the server is in an outage. `is_outage` tells which. | `id: GuildId`, `unavailable: bool` | Guilds |
| `AuditLogged` | Something entered the audit log. | `entry: AuditEntry`, `guild_id: GuildId` | GuildModeration |
| `EmojisChanged` | The emojis of a server changed. All of them come. | `guild_id: GuildId`, `emojis: Vec<CustomEmoji>` | GuildExpressions |
| `StickersChanged` | The stickers of a server changed. All of them come. | `guild_id: GuildId`, `stickers: Vec<Sticker>` | GuildExpressions |
| `IntegrationsChanged` | The integrations of a server changed. | `guild_id: GuildId` | GuildIntegrations |
| `IntegrationCreated` | An integration was connected. | `integration: Integration`, `guild_id: GuildId` | GuildIntegrations |
| `IntegrationUpdated` | An integration changed. | `integration: Integration`, `guild_id: GuildId` | GuildIntegrations |
| `IntegrationDeleted` | An integration was disconnected. | `id: IntegrationId`, `guild_id: GuildId`, `application_id: Option<ApplicationId>` | GuildIntegrations |
| `RoleCreated` | A role was created. | `guild_id: GuildId`, `role: Role` | Guilds |
| `RoleUpdated` | A role changed. | `guild_id: GuildId`, `role: Role` | Guilds |
| `RoleDeleted` | A role was deleted. | `guild_id: GuildId`, `role_id: RoleId` | Guilds |
| `SoundCreated` | A sound entered the soundboard. | `sound: Sound` | GuildExpressions |
| `SoundUpdated` | A sound changed. | `sound: Sound` | GuildExpressions |
| `SoundDeleted` | A sound was deleted. | `sound_id: SoundId`, `guild_id: GuildId` | GuildExpressions |
| `SoundsChanged` | Several sounds changed at once. | `guild_id: GuildId`, `soundboard_sounds: Vec<Sound>` | GuildExpressions |
| `SoundsListed` | The sounds that the bot asked the gateway for. | `guild_id: GuildId`, `soundboard_sounds: Vec<Sound>` | none |
| `ScheduledEventCreated` | An event entered the calendar. | `event: ScheduledEvent` | GuildScheduledEvents |
| `ScheduledEventUpdated` | An event changed, began or ended. | `event: ScheduledEvent` | GuildScheduledEvents |
| `ScheduledEventDeleted` | An event was cancelled. | `event: ScheduledEvent` | GuildScheduledEvents |
| `ScheduledEventUserAdded` | Someone is interested in an event. | `guild_scheduled_event_id: ScheduledEventId`, `user_id: UserId`, `guild_id: GuildId` | GuildScheduledEvents |
| `ScheduledEventUserRemoved` | Someone isn't interested any more. | `guild_scheduled_event_id: ScheduledEventId`, `user_id: UserId`, `guild_id: GuildId` | GuildScheduledEvents |

## Channels and threads

| Type | When | Fields | Intents |
|---|---|---|---|
| `ChannelCreated` | A channel was created. | `channel: Channel` | Guilds |
| `ChannelUpdated` | A channel changed. | `channel: Channel` | Guilds |
| `ChannelDeleted` | A channel was deleted. | `channel: Channel` | Guilds |
| `PinsChanged` | A message was pinned or unpinned. | `guild_id: Option<GuildId>`, `channel_id: ChannelId`, `last_pin_timestamp: Option<Time>` | Guilds, DirectMessages |
| `ThreadCreated` | A thread began, or the bot was put in one. | `thread: Channel`, `newly_created: bool` | Guilds |
| `ThreadUpdated` | A thread changed. | `thread: Channel` | Guilds |
| `ThreadDeleted` | A thread was deleted. | `id: ChannelId`, `guild_id: Option<GuildId>`, `parent_id: Option<ChannelId>`, `r#type: ChannelType` | Guilds |
| `ThreadsSynced` | The bot gained access to a channel, and its threads came. | `guild_id: GuildId`, `channel_ids: Vec<ChannelId>`, `threads: Vec<Channel>`, `members: Vec<ThreadMember>` | Guilds |
| `OwnThreadMemberUpdated` | The place of the bot in a thread changed. | `member: ThreadMember`, `guild_id: GuildId` | Guilds |
| `ThreadMembersChanged` | People entered or left a thread. | `id: ChannelId`, `guild_id: GuildId`, `member_count: u64`, `added_members: Vec<ThreadMember>`, `removed_member_ids: Vec<UserId>` | Guilds, **GuildMembers** |
| `WebhooksChanged` | The webhooks of a channel changed. | `guild_id: GuildId`, `channel_id: ChannelId` | GuildWebhooks |
| `InviteCreated` | An invite was made. | `invite: Invite`, `channel_id: ChannelId`, `guild_id: Option<GuildId>` | GuildInvites |
| `InviteDeleted` | An invite was deleted. | `channel_id: ChannelId`, `guild_id: Option<GuildId>`, `code: str` | GuildInvites |
| `StageOpened` | A stage opened. | `stage: StageRoom` | Guilds |
| `StageUpdated` | The topic of a stage changed. | `stage: StageRoom` | Guilds |
| `StageClosed` | A stage closed. | `stage: StageRoom` | Guilds |

## AutoMod

| Type | When | Fields | Intents |
|---|---|---|---|
| `RuleCreated` | An AutoMod rule was created. | `rule: Rule` | AutoModerationConfiguration |
| `RuleUpdated` | An AutoMod rule changed. | `rule: Rule` | AutoModerationConfiguration |
| `RuleDeleted` | An AutoMod rule was deleted. | `rule: Rule` | AutoModerationConfiguration |
| `RuleTriggered` | AutoMod acted on someone. | `guild_id: GuildId`, `action: RuleAction`, `rule_id: RuleId`, `rule_trigger_type: RuleTrigger`, `user_id: UserId`, `channel_id: Option<ChannelId>`, `message_id: Option<MessageId>`, `alert_system_message_id: Option<MessageId>`, `content: str`, `matched_keyword: Option<str>`, `matched_content: Option<str>` | AutoModerationExecution |

## Voice

| Type | When | Fields | Intents |
|---|---|---|---|
| `VoiceStateChanged` | Someone entered, left, moved or muted in voice. | `state: VoiceState` | GuildVoiceStates |
| `VoiceServerChanged` | The address of the voice server of the bot changed. | `token: str`, `guild_id: GuildId`, `endpoint: Option<str>` | none |
| `VoiceEffectSent` | Someone sent an effect or a sound in a voice channel. | `channel_id: ChannelId`, `guild_id: GuildId`, `user_id: UserId`, `emoji: Option<Emoji>`, `animation_type: Option<u64>`, `animation_id: Option<u64>`, `sound_id: Option<Snowflake>`, `sound_volume: Option<f64>` | GuildVoiceStates |
| `VoiceStatusChanged` | The status line of a voice channel changed. | `id: ChannelId`, `guild_id: GuildId`, `status: Option<str>` | Guilds |
| `VoiceStartChanged` | A voice channel gained its first person or lost the last one. | `id: ChannelId`, `guild_id: GuildId`, `voice_start_time: Option<i64>` | Guilds |
| `ChannelsListed` | The voice details that the bot asked the gateway for. | `guild_id: GuildId`, `channels: Vec<VoiceInfo>` | Guilds |

## The application

| Type | When | Fields | Intents |
|---|---|---|---|
| `CommandPermissionsChanged` | Administrators changed who can use a command. | `permissions: CommandPermissions` | none |
| `EntitlementCreated` | Someone bought something from the bot. | `entitlement: Entitlement` | none |
| `EntitlementUpdated` | A purchase changed, such as a subscription that was renewed or ended. | `entitlement: Entitlement` | none |
| `EntitlementDeleted` | A purchase was refunded or taken away. | `entitlement: Entitlement` | none |
| `SubscriptionCreated` | A subscription began. | `subscription: Subscription` | none |
| `SubscriptionUpdated` | A subscription changed. | `subscription: Subscription` | none |
| `SubscriptionDeleted` | A subscription was deleted. | `subscription: Subscription` | none |
| `GatewayLimited` | The bot asked the gateway for something too often. | `opcode: u64`, `retry_after: f64` | none |
