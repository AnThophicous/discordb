# Servers

The server, its roles, emojis, stickers, sounds, calendar, AutoMod and templates.

## Guilds

**`guild.fetch() -> Guild`** †  
Reads the server.

**`guild.preview() -> GuildPreview`** †  
Reads the public card of a server, which works for discoverable ones too.

**`guild.edit(...) -> Guild`** †  
Changes what you name in the settings of the server.  
Can change: `name: str`, `verification_level: Verification`, `default_message_notifications: Notifications`, `explicit_content_filter: MediaFilter`, `afk_channel_id: ChannelId`, `afk_timeout: u64`, `icon: Image`, `splash: Image`, `discovery_splash: Image`, `banner: Image`, `system_channel_id: ChannelId`, `system_channel_flags: u64`, `rules_channel_id: ChannelId`, `public_updates_channel_id: ChannelId`, `safety_alerts_channel_id: ChannelId`, `preferred_locale: str`, `features: Vec<str>`, `description: str`, `premium_progress_bar_enabled: bool`. Labels: `reason: str = ""`.

**`guild.leave()`** †  
Takes the bot out of the server.

**`guild.channels() -> Vec<Channel>`** †  
Lists the channels, without the threads.

**`guild.create_channel(...) -> Channel`** †  
Creates a channel or a category.  
Labels: `name: str = ""`, `r#type: ChannelType = .Text`, `topic: Option<str> = .None`, `parent_id: Option<ChannelId> = .None`, `position: Option<u64> = .None`, `permission_overwrites: Vec<Overwrite> = []`, `nsfw: bool = false`, `rate_limit_per_user: Option<u64> = .None`, `bitrate: Option<u64> = .None`, `user_limit: Option<u64> = .None`, `rtc_region: Option<str> = .None`, `video_quality_mode: Option<VideoQuality> = .None`, `default_auto_archive_duration: Option<u64> = .None`, `default_reaction_emoji: Option<DefaultReaction> = .None`, `available_tags: Vec<Tag> = []`, `default_sort_order: Option<SortOrder> = .None`, `default_forum_layout: Option<ForumLayout> = .None`, `default_thread_rate_limit_per_user: Option<u64> = .None`, `flags: Option<u64> = .None`, `reason: str = ""`.

**`guild.move_channels(moves: Vec<ChannelMove>, reason: str = "")`** †  
Changes the order of channels, or the category they are in.

**`guild.invites() -> Vec<Invite>`** †  
Lists every invite of the server.

**`guild.webhooks() -> Vec<Webhook>`** †  
Lists every webhook of the server.

**`guild.integrations() -> Vec<Integration>`** †  
Lists the apps and accounts connected to the server.

**`guild.delete_integration(integration: IntegrationId, reason: str = "")`** †  
Disconnects one of them.

**`guild.voice_regions() -> Vec<VoiceRegion>`** †  
Lists the voice regions this server can use.

**`guild.vanity() -> Vanity`** †  
Reads the custom invite address of the server and how often it was used.

**`guild.widget() -> WidgetSettings`** †  
Reads the settings of the widget.

**`guild.edit_widget(how: WidgetSettings, reason: str = "") -> WidgetSettings`** †  
Turns the widget on or off, and picks its channel.

**`guild.welcome_screen() -> Option<WelcomeScreen>`** †  
Reads the welcome screen. `.None` when the server has none.

**`guild.edit_welcome_screen(...) -> WelcomeScreen`** †  
Changes the welcome screen.  
Can change: `enabled: bool`, `description: str`, `welcome_channels: Vec<WelcomeChannel>`. Labels: `reason: str = ""`.

**`guild.onboarding() -> Onboarding`** †  
Reads the questions that new members answer.

**`guild.edit_onboarding(...) -> Onboarding`** †  
Changes those questions.  
Can change: `prompts: Vec<OnboardingPrompt>`, `default_channel_ids: Vec<ChannelId>`, `enabled: bool`, `mode: OnboardingMode`. Labels: `reason: str = ""`.

**`guild.edit_incidents(...) -> Incidents`** †  
Pauses invites or direct messages for up to a day, against a raid.  
Can change: `invites_disabled_until: Time`, `dms_disabled_until: Time`.

**`guild.prune_count(...) -> u64`** †  
Says how many inactive members `prune` would take out.  
Labels: `days: u64 = 7`, `include_roles: Vec<RoleId> = []`, `count: bool = true`, `reason: str = ""`.

**`guild.prune(...) -> Option<u64>`** †  
Takes out members who were away for some days and have no role.  
Labels: `days: u64 = 7`, `include_roles: Vec<RoleId> = []`, `count: bool = true`, `reason: str = ""`.

**`guild.audit_log(...) -> AuditLog`** †  
Reads who did what in the server.  
Labels: `limit: u64 = 50`, `user: Option<UserId> = .None`, `action: Option<AuditAction> = .None`, `before: Option<AuditEntryId> = .None`, `after: Option<AuditEntryId> = .None`.

## Roles

**`guild.roles() -> Vec<Role>`** †  
Lists the roles.

**`guild.role(role: RoleId) -> Role`** †  
Reads one role.

**`guild.role_member_counts() -> Map<str, u64>`** †  
Says how many members each role has, by the id of the role.

**`guild.create_role(...) -> Role`** †  
Creates a role, above `@everyone`.  
Labels: `name: str = ""`, `permissions: Option<Permissions> = .None`, `color: Option<u64> = .None`, `colors: Option<RoleColors> = .None`, `hoist: bool = false`, `icon: Option<Image> = .None`, `unicode_emoji: Option<str> = .None`, `mentionable: bool = false`, `reason: str = ""`.

**`guild.edit_role(role: RoleId, ...) -> Role`** †  
Changes what you name in a role.  
Can change: `name: str`, `permissions: Permissions`, `color: u64`, `colors: RoleColors`, `hoist: bool`, `icon: Image`, `unicode_emoji: str`, `mentionable: bool`. Labels: `reason: str = ""`.

**`guild.delete_role(role: RoleId, reason: str = "")`** †  
Deletes a role.

**`guild.move_roles(moves: Vec<RoleMove>, reason: str = "") -> Vec<Role>`** †  
Changes the order of roles.

## Expressions

**`guild.emojis() -> Vec<CustomEmoji>`** †  
Lists the emojis of the server.

**`guild.emoji(emoji: EmojiId) -> CustomEmoji`** †  
Reads one emoji.

**`guild.create_emoji(name: str, image: Image, ...) -> CustomEmoji`** †  
Adds an emoji, from an image of up to 256 KB.  
Labels: `roles: Vec<RoleId> = []`, `reason: str = ""`.

**`guild.edit_emoji(emoji: EmojiId, ...) -> CustomEmoji`** †  
Renames an emoji or changes which roles may use it.  
Can change: `name: str`, `roles: Vec<RoleId>`. Labels: `reason: str = ""`.

**`guild.delete_emoji(emoji: EmojiId, reason: str = "")`** †  
Deletes an emoji.

**`guild.stickers() -> Vec<Sticker>`** †  
Lists the stickers of the server.

**`guild.sticker(sticker: StickerId) -> Sticker`** †  
Reads one sticker of the server.

**`sticker_id.fetch() -> Sticker`** †  
Reads any sticker by its id.

**`discordb.sticker_packs() -> Vec<StickerPack>`** †  
Lists the sticker packs that everyone can use.

**`pack_id.fetch() -> StickerPack`** †  
Reads one sticker pack.

**`guild.create_sticker(name: str, tags: str, file: File, ...) -> Sticker`** †  
Adds a sticker, from a PNG, APNG, GIF or Lottie file of up to 512 KB.  
Labels: `description: str = ""`, `reason: str = ""`.

**`guild.edit_sticker(sticker: StickerId, ...) -> Sticker`** †  
Changes the name, the description or the tags of a sticker.  
Can change: `name: str`, `description: str`, `tags: str`. Labels: `reason: str = ""`.

**`guild.delete_sticker(sticker: StickerId, reason: str = "")`** †  
Deletes a sticker.

**`discordb.default_sounds() -> Vec<Sound>`** †  
Lists the soundboard sounds that every server has.

**`guild.sounds() -> Vec<Sound>`** †  
Lists the soundboard of the server.

**`guild.sound(sound: SoundId) -> Sound`** †  
Reads one sound.

**`guild.create_sound(name: str, sound: Image, ...) -> Sound`** †  
Adds a sound, from an MP3 or OGG of up to 512 KB and 5.2 seconds.  
Labels: `volume: f64 = 1.0`, `emoji: str = ""`, `reason: str = ""`.

**`guild.edit_sound(sound: SoundId, ...) -> Sound`** †  
Changes the name, the volume or the emoji of a sound.  
Can change: `name: str`, `volume: f64`, `emoji_id: EmojiId`, `emoji_name: str`. Labels: `reason: str = ""`.

**`guild.delete_sound(sound: SoundId, reason: str = "")`** †  
Deletes a sound.

## Rules

**`guild.rules() -> Vec<Rule>`** †  
Lists the AutoMod rules.

**`guild.rule(rule: RuleId) -> Rule`** †  
Reads one rule.

**`guild.create_rule(...) -> Rule`** †  
Creates a rule.  
Labels: `name: str = ""`, `event_type: RuleEvent = .MessageSent`, `trigger_type: RuleTrigger = .Keyword`, `trigger_metadata: RuleDetails = RuleDetails {}`, `actions: Vec<RuleAction> = []`, `enabled: bool = true`, `exempt_roles: Vec<RoleId> = []`, `exempt_channels: Vec<ChannelId> = []`, `reason: str = ""`.

**`guild.edit_rule(rule: RuleId, ...) -> Rule`** †  
Changes what you name in a rule.  
Can change: `name: str`, `event_type: RuleEvent`, `trigger_metadata: RuleDetails`, `actions: Vec<RuleAction>`, `enabled: bool`, `exempt_roles: Vec<RoleId>`, `exempt_channels: Vec<ChannelId>`. Labels: `reason: str = ""`.

**`guild.delete_rule(rule: RuleId, reason: str = "")`** †  
Deletes a rule.

## Schedule

**`guild.scheduled_events() -> Vec<ScheduledEvent>`** †  
Lists the events on the calendar of the server.

**`guild.scheduled_event(event: ScheduledEventId) -> ScheduledEvent`** †  
Reads one of them.

**`guild.schedule(name: str, starts: Time, venue: Venue, ...) -> ScheduledEvent`** †  
Puts an event on the calendar: in a voice channel, on a stage or somewhere else.  
Labels: `description: str = ""`, `ends: Option<Time> = .None`, `image: Option<Image> = .None`, `repeats: Option<Recurrence> = .None`, `reason: str = ""`.

**`guild.edit_scheduled_event(event: ScheduledEventId, ...) -> ScheduledEvent`** †  
Changes an event, and starts, ends or cancels it with `status`.  
Can change: `channel_id: ChannelId`, `entity_metadata: ScheduledPlaceDetails`, `name: str`, `scheduled_start_time: Time`, `scheduled_end_time: Time`, `description: str`, `entity_type: ScheduledPlace`, `status: ScheduledStatus`, `image: Image`, `recurrence_rule: Recurrence`. Labels: `reason: str = ""`.

**`guild.delete_scheduled_event(event: ScheduledEventId)`** †  
Takes an event off the calendar.

**`guild.attendees(event: ScheduledEventId, ...) -> Vec<Attendee>`** †  
Lists who is interested in an event.  
Labels: `limit: u64 = 100`, `before: Option<UserId> = .None`, `after: Option<UserId> = .None`.

## Templates

**`template.url() -> str`**  
The address that makes a server from the template.

**`discordb.template(code: str) -> Template`** †  
Reads a template by its code.

**`guild.templates() -> Vec<Template>`** †  
Lists the templates of the server.

**`guild.create_template(name: str, description: str = "") -> Template`** †  
Makes a template of the server as it is now.

**`guild.sync_template(code: str) -> Template`** †  
Brings the template up to date with the server.

**`guild.edit_template(code: str, ...) -> Template`** †  
Changes its name or description.  
Can change: `name: str`, `description: str`.

**`guild.delete_template(code: str)`** †  
Deletes it.

## Guild

**`guild.icon_url(size: u64 = 256) -> Option<str>`**  
The address of the icon. `.None` when there is none.

**`guild.banner_url(size: u64 = 1024) -> Option<str>`**  
The address of the banner.

**`guild.has_feature(name: str) -> bool`**  
Says whether the server has something like `"COMMUNITY"`.

**`guild.role(id: RoleId) -> Option<Role>`**  
Finds a role among the ones that came with the server.

## Expression

**`emoji.emoji() -> Emoji`**  
The emoji, ready for a button or a reaction.

**`emoji.url(size: u64 = 128) -> str`**  
The address of its image.

## Moderation

**`discordb.block_message(explain: str = "") -> RuleAction`**  
AutoMod action: block the message, with an explanation if you want.

**`discordb.alert_in(channel: ChannelId) -> RuleAction`**  
AutoMod action: tell a channel.

**`discordb.timeout_for(span: std.time.Duration) -> RuleAction`**  
AutoMod action: keep the person from talking for a while.

## Schedule

**`event.url() -> str`**  
The address that opens the event.

## Connection

**`invite.url() -> str`**  
The address of the invite.

## Invites

**`discordb.invite_guests(code: str) -> Vec<UserId>`** †  
Lists who an invite was made for.

**`discordb.add_invite_guests(code: str, users: Vec<UserId>)`** †  
Adds people to that list.

**`discordb.remove_invite_guests(code: str, users: Vec<UserId>)`** †  
Takes people off that list.

**`discordb.set_invite_guests(code: str, users: Vec<UserId>)`** †  
Replaces that list.

**`discordb.invite_guests_job(code: str) -> GuestsJob`** †  
Says how the last change of a long list is going.

## Types

- `GuildEdit`: `name: str`, `verification_level: Verification`, `default_message_notifications: Notifications`, `explicit_content_filter: MediaFilter`, `afk_channel_id: ChannelId`, `afk_timeout: u64`, `icon: Image`, `splash: Image`, `discovery_splash: Image`, `banner: Image`, `system_channel_id: ChannelId`, `system_channel_flags: u64`, `rules_channel_id: ChannelId`, `public_updates_channel_id: ChannelId`, `safety_alerts_channel_id: ChannelId`, `preferred_locale: str`, `features: Vec<str>`, `description: str`, `premium_progress_bar_enabled: bool`, `reason: str = ""`
- `NewChannel`: `name: str = ""`, `r#type: ChannelType = .Text`, `topic: Option<str> = .None`, `parent_id: Option<ChannelId> = .None`, `position: Option<u64> = .None`, `permission_overwrites: Vec<Overwrite> = []`, `nsfw: bool = false`, `rate_limit_per_user: Option<u64> = .None`, `bitrate: Option<u64> = .None`, `user_limit: Option<u64> = .None`, `rtc_region: Option<str> = .None`, `video_quality_mode: Option<VideoQuality> = .None`, `default_auto_archive_duration: Option<u64> = .None`, `default_reaction_emoji: Option<DefaultReaction> = .None`, `available_tags: Vec<Tag> = []`, `default_sort_order: Option<SortOrder> = .None`, `default_forum_layout: Option<ForumLayout> = .None`, `default_thread_rate_limit_per_user: Option<u64> = .None`, `flags: Option<u64> = .None`, `reason: str = ""`
- `ChannelMove`: `id: ChannelId`, `position: Option<u64> = .None`, `lock_permissions: Option<bool> = .None`, `parent_id: ChannelId`
- `Vanity`: `code: Option<str> = .None`, `uses: u64 = 0`
- `WelcomeScreenEdit`: `enabled: bool`, `description: str`, `welcome_channels: Vec<WelcomeChannel>`, `reason: str = ""`
- `OnboardingEdit`: `prompts: Vec<OnboardingPrompt>`, `default_channel_ids: Vec<ChannelId>`, `enabled: bool`, `mode: OnboardingMode`, `reason: str = ""`
- `IncidentsEdit`: `invites_disabled_until: Time`, `dms_disabled_until: Time`
- `Prune`: `days: u64 = 7`, `include_roles: Vec<RoleId> = []`, `count: bool = true`, `reason: str = ""`
- `AuditPage`: `limit: u64 = 50`, `user: Option<UserId> = .None`, `action: Option<AuditAction> = .None`, `before: Option<AuditEntryId> = .None`, `after: Option<AuditEntryId> = .None`
- `NewRole`: `name: str = ""`, `permissions: Option<Permissions> = .None`, `color: Option<u64> = .None`, `colors: Option<RoleColors> = .None`, `hoist: bool = false`, `icon: Option<Image> = .None`, `unicode_emoji: Option<str> = .None`, `mentionable: bool = false`, `reason: str = ""`
- `RoleEdit`: `name: str`, `permissions: Permissions`, `color: u64`, `colors: RoleColors`, `hoist: bool`, `icon: Image`, `unicode_emoji: str`, `mentionable: bool`, `reason: str = ""`
- `RoleMove`: `id: RoleId`, `position: u64`
- `EmojiOptions`: `roles: Vec<RoleId> = []`, `reason: str = ""`
- `EmojiEdit`: `name: str`, `roles: Vec<RoleId>`, `reason: str = ""`
- `StickerOptions`: `description: str = ""`, `reason: str = ""`
- `StickerEdit`: `name: str`, `description: str`, `tags: str`, `reason: str = ""`
- `SoundOptions`: `volume: f64 = 1.0`, `emoji: str = ""`, `reason: str = ""`
- `SoundEdit`: `name: str`, `volume: f64`, `emoji_id: EmojiId`, `emoji_name: str`, `reason: str = ""`
- `NewRule`: `name: str = ""`, `event_type: RuleEvent = .MessageSent`, `trigger_type: RuleTrigger = .Keyword`, `trigger_metadata: RuleDetails = RuleDetails {}`, `actions: Vec<RuleAction> = []`, `enabled: bool = true`, `exempt_roles: Vec<RoleId> = []`, `exempt_channels: Vec<ChannelId> = []`, `reason: str = ""`
- `RuleEdit`: `name: str`, `event_type: RuleEvent`, `trigger_metadata: RuleDetails`, `actions: Vec<RuleAction>`, `enabled: bool`, `exempt_roles: Vec<RoleId>`, `exempt_channels: Vec<ChannelId>`, `reason: str = ""`
- `Venue`: `Stage(ChannelId)`, `Voice(ChannelId)`, `Elsewhere { location: str, ends: Time }`
- `ScheduledOptions`: `description: str = ""`, `ends: Option<Time> = .None`, `image: Option<Image> = .None`, `repeats: Option<Recurrence> = .None`, `reason: str = ""`
- `ScheduledEventEdit`: `channel_id: ChannelId`, `entity_metadata: ScheduledPlaceDetails`, `name: str`, `scheduled_start_time: Time`, `scheduled_end_time: Time`, `description: str`, `entity_type: ScheduledPlace`, `status: ScheduledStatus`, `image: Image`, `recurrence_rule: Recurrence`, `reason: str = ""`
- `AttendeesPage`: `limit: u64 = 100`, `before: Option<UserId> = .None`, `after: Option<UserId> = .None`
- `Template`: `code: str`, `name: str = ""`, `description: Option<str> = .None`, `usage_count: u64 = 0`, `creator_id: Option<UserId> = .None`, `creator: Option<User> = .None`, `created_at: Option<Time> = .None`, `updated_at: Option<Time> = .None`, `source_guild_id: Option<GuildId> = .None`, `is_dirty: Option<bool> = .None`
- `TemplateEdit`: `name: str`, `description: str`
- `Notifications`: `AllMessages`, `OnlyMentions`, `Unknown(u64)`
- `MediaFilter`: `Off`, `MembersWithoutRoles`, `Everyone`, `Unknown(u64)`
- `Verification`: `Nothing`, `Low`, `Medium`, `High`, `VeryHigh`, `Unknown(u64)`
- `AgeLevel`: `Normal`, `Explicit`, `Safe`, `AgeRestricted`, `Unknown(u64)`
- `Guild`: `id: GuildId`, `name: str = ""`, `icon: Option<str> = .None`, `splash: Option<str> = .None`, `discovery_splash: Option<str> = .None`, `banner: Option<str> = .None`, `description: Option<str> = .None`, `owner: bool = false`, `owner_id: Option<UserId> = .None`, `permissions: Option<Permissions> = .None`, `afk_channel_id: Option<ChannelId> = .None`, `afk_timeout: u64 = 0`, `widget_enabled: bool = false`, `widget_channel_id: Option<ChannelId> = .None`, `verification_level: Verification = .Nothing`, `default_message_notifications: Notifications = .AllMessages`, `explicit_content_filter: MediaFilter = .Off`, `roles: Vec<Role> = []`, `emojis: Vec<CustomEmoji> = []`, `stickers: Vec<Sticker> = []`, `features: Vec<str> = []`, `mfa_level: u64 = 0`, `application_id: Option<ApplicationId> = .None`, `system_channel_id: Option<ChannelId> = .None`, `system_channel_flags: u64 = 0`, `rules_channel_id: Option<ChannelId> = .None`, `public_updates_channel_id: Option<ChannelId> = .None`, `safety_alerts_channel_id: Option<ChannelId> = .None`, `max_members: Option<u64> = .None`, `vanity_url_code: Option<str> = .None`, `premium_tier: u64 = 0`, `premium_subscription_count: Option<u64> = .None`, `premium_progress_bar_enabled: bool = false`, `preferred_locale: str = ""`, `approximate_member_count: Option<u64> = .None`, `approximate_presence_count: Option<u64> = .None`, `nsfw_level: AgeLevel = .Normal`, `incidents_data: Option<Incidents> = .None`
- `GuildPreview`: `id: GuildId`, `name: str = ""`, `icon: Option<str> = .None`, `description: Option<str> = .None`, `emojis: Vec<CustomEmoji> = []`, `stickers: Vec<Sticker> = []`, `features: Vec<str> = []`, `approximate_member_count: u64 = 0`, `approximate_presence_count: u64 = 0`
- `Incidents`: `invites_disabled_until: Option<Time> = .None`, `dms_disabled_until: Option<Time> = .None`, `dm_spam_detected_at: Option<Time> = .None`, `raid_detected_at: Option<Time> = .None`
- `Ban`: `user: User`, `reason: Option<str> = .None`
- `BulkBan`: `banned_users: Vec<UserId> = []`, `failed_users: Vec<UserId> = []`
- `WelcomeScreen`: `description: Option<str> = .None`, `welcome_channels: Vec<WelcomeChannel> = []`
- `WelcomeChannel`: `channel_id: ChannelId`, `description: str = ""`, `emoji_id: Option<EmojiId> = .None`, `emoji_name: Option<str> = .None`
- `OnboardingMode`: `DefaultChannels`, `ChannelsAndQuestions`, `Unknown(u64)`
- `PromptType`: `MultipleChoice`, `Dropdown`, `Unknown(u64)`
- `Onboarding`: `guild_id: Option<GuildId> = .None`, `prompts: Vec<OnboardingPrompt> = []`, `default_channel_ids: Vec<ChannelId> = []`, `enabled: bool = false`, `mode: OnboardingMode = .DefaultChannels`
- `OnboardingPrompt`: `id: PromptId`, `r#type: PromptType = .MultipleChoice`, `options: Vec<PromptOption> = []`, `title: str = ""`, `single_select: bool = false`, `required: bool = false`, `in_onboarding: bool = false`
- `PromptOption`: `id: Option<Snowflake> = .None`, `channel_ids: Vec<ChannelId> = []`, `role_ids: Vec<RoleId> = []`, `emoji: Option<Emoji> = .None`, `title: str = ""`, `description: Option<str> = .None`
- `WidgetSettings`: `enabled: bool = false`, `channel_id: Option<ChannelId> = .None`
- `ExpireBehavior`: `RemoveRole`, `Kick`, `Unknown(u64)`
- `Integration`: `id: IntegrationId`, `name: str = ""`, `r#type: str = ""`, `enabled: bool = false`, `syncing: bool = false`, `role_id: Option<RoleId> = .None`, `enable_emoticons: bool = false`, `expire_behavior: Option<ExpireBehavior> = .None`, `expire_grace_period: Option<u64> = .None`, `user: Option<User> = .None`, `account: IntegrationAccount = IntegrationAccount {}`, `synced_at: Option<Time> = .None`, `subscriber_count: Option<u64> = .None`, `revoked: bool = false`, `application: Option<IntegrationApp> = .None`, `scopes: Vec<str> = []`
- `IntegrationAccount`: `id: str = ""`, `name: str = ""`
- `IntegrationApp`: `id: ApplicationId`, `name: str = ""`, `icon: Option<str> = .None`, `description: str = ""`, `bot: Option<User> = .None`
- `CustomEmoji`: `id: EmojiId`, `name: str = ""`, `roles: Vec<RoleId> = []`, `user: Option<User> = .None`, `require_colons: bool = true`, `managed: bool = false`, `animated: bool = false`, `available: bool = true`
- `StickerType`: `Standard`, `Guild`, `Unknown(u64)`
- `StickerFormat`: `Png`, `Apng`, `Lottie`, `Gif`, `Unknown(u64)`
- `Sticker`: `id: StickerId`, `pack_id: Option<PackId> = .None`, `name: str = ""`, `description: Option<str> = .None`, `tags: str = ""`, `r#type: StickerType = .Guild`, `format_type: StickerFormat = .Png`, `available: bool = true`, `guild_id: Option<GuildId> = .None`, `user: Option<User> = .None`, `sort_value: Option<u64> = .None`
- `StickerItem`: `id: StickerId`, `name: str = ""`, `format_type: StickerFormat = .Png`
- `StickerPack`: `id: PackId`, `stickers: Vec<Sticker> = []`, `name: str = ""`, `sku_id: Option<SkuId> = .None`, `cover_sticker_id: Option<StickerId> = .None`, `description: str = ""`
- `Sound`: `sound_id: SoundId`, `name: str = ""`, `volume: f64 = 1.0`, `emoji_id: Option<EmojiId> = .None`, `emoji_name: Option<str> = .None`, `guild_id: Option<GuildId> = .None`, `available: bool = true`, `user: Option<User> = .None`
- `RuleTrigger`: `Keyword`, `Spam`, `KeywordPreset`, `MentionSpam`, `MemberProfile`, `Unknown(u64)`
- `RuleEvent`: `MessageSent`, `MemberUpdated`, `Unknown(u64)`
- `WordList`: `Profanity`, `SexualContent`, `Slurs`, `Unknown(u64)`
- `RuleActionType`: `BlockMessage`, `SendAlert`, `Timeout`, `BlockMember`, `Unknown(u64)`
- `RuleDetails`: `keyword_filter: Vec<str> = []`, `regex_patterns: Vec<str> = []`, `presets: Vec<WordList> = []`, `allow_list: Vec<str> = []`, `mention_total_limit: Option<u64> = .None`, `mention_raid_protection_enabled: Option<bool> = .None`
- `RuleAction`: `r#type: RuleActionType`, `metadata: RuleActionDetails = RuleActionDetails {}`
- `RuleActionDetails`: `channel_id: Option<ChannelId> = .None`, `duration_seconds: Option<u64> = .None`, `custom_message: Option<str> = .None`
- `Rule`: `id: RuleId`, `guild_id: GuildId`, `name: str = ""`, `creator_id: Option<UserId> = .None`, `event_type: RuleEvent = .MessageSent`, `trigger_type: RuleTrigger`, `trigger_metadata: RuleDetails = RuleDetails {}`, `actions: Vec<RuleAction> = []`, `enabled: bool = false`, `exempt_roles: Vec<RoleId> = []`, `exempt_channels: Vec<ChannelId> = []`
- `AuditAction`: `GuildUpdate`, `ChannelCreate`, `ChannelUpdate`, `ChannelDelete`, `OverwriteCreate`, `OverwriteUpdate`, `OverwriteDelete`, `ChannelPositionUpdate`, `MemberKick`, `MemberPrune`, `MemberBan`, `MemberUnban`, `MemberUpdate`, `MemberRoleUpdate`, `MemberMove`, `MemberDisconnect`, `BotAdd`, `RoleCreate`, `RoleUpdate`, `RoleDelete`, `RolePositionUpdate`, `InviteCreate`, `InviteUpdate`, `InviteDelete`, `WebhookCreate`, `WebhookUpdate`, `WebhookDelete`, `EmojiCreate`, `EmojiUpdate`, `EmojiDelete`, `MessageDelete`, `MessageBulkDelete`, `MessagePin`, `MessageUnpin`, `IntegrationCreate`, `IntegrationUpdate`, `IntegrationDelete`, `StageCreate`, `StageUpdate`, `StageDelete`, `StickerCreate`, `StickerUpdate`, `StickerDelete`, `ScheduledEventCreate`, `ScheduledEventUpdate`, `ScheduledEventDelete`, `ThreadCreate`, `ThreadUpdate`, `ThreadDelete`, `CommandPermissionUpdate`, `SoundCreate`, `SoundUpdate`, `SoundDelete`, `RuleCreate`, `RuleUpdate`, `RuleDelete`, `RuleBlockedMessage`, `RuleFlaggedMessage`, `RuleTimedOutMember`, `RuleQuarantinedMember`, `MonetizationRequestCreate`, `MonetizationTermsAccept`, `OnboardingPromptCreate`, `OnboardingPromptUpdate`, `OnboardingPromptDelete`, `OnboardingCreate`, `OnboardingUpdate`, `HomeSettingsCreate`, `HomeSettingsUpdate`, `VoiceStatusCreate`, `VoiceStatusDelete`, `Unknown(u64)`
- `AuditChange`: `key: str = ""`, `new_value: Option<std.json.Value> = .None`, `old_value: Option<std.json.Value> = .None`
- `AuditDetails`: `application_id: Option<ApplicationId> = .None`, `auto_moderation_rule_name: Option<str> = .None`, `auto_moderation_rule_trigger_type: Option<str> = .None`, `channel_id: Option<ChannelId> = .None`, `count: Option<str> = .None`, `delete_member_days: Option<str> = .None`, `id: Option<Snowflake> = .None`, `members_removed: Option<str> = .None`, `message_id: Option<MessageId> = .None`, `role_name: Option<str> = .None`, `r#type: Option<str> = .None`, `integration_type: Option<str> = .None`, `status: Option<str> = .None`
- `AuditEntry`: `id: AuditEntryId`, `action_type: AuditAction`, `target_id: Option<str> = .None`, `user_id: Option<UserId> = .None`, `changes: Vec<AuditChange> = []`, `options: Option<AuditDetails> = .None`, `reason: Option<str> = .None`
- `AuditLog`: `audit_log_entries: Vec<AuditEntry> = []`, `users: Vec<User> = []`, `webhooks: Vec<Webhook> = []`, `threads: Vec<Channel> = []`, `auto_moderation_rules: Vec<Rule> = []`, `guild_scheduled_events: Vec<ScheduledEvent> = []`
- `ScheduledPlace`: `Stage`, `Voice`, `Elsewhere`, `Unknown(u64)`
- `ScheduledStatus`: `Scheduled`, `Active`, `Completed`, `Canceled`, `Unknown(u64)`
- `Frequency`: `Yearly`, `Monthly`, `Weekly`, `Daily`, `Unknown(u64)`
- `Weekday`: `Monday`, `Tuesday`, `Wednesday`, `Thursday`, `Friday`, `Saturday`, `Sunday`, `Unknown(u64)`
- `NthWeekday`: `n: u64`, `day: Weekday`
- `Recurrence`: `start: Time`, `end: Option<Time> = .None`, `frequency: Frequency`, `interval: u64 = 1`, `by_weekday: Option<Vec<Weekday>> = .None`, `by_n_weekday: Option<Vec<NthWeekday>> = .None`, `by_month: Option<Vec<u64>> = .None`, `by_month_day: Option<Vec<u64>> = .None`
- `ScheduledPlaceDetails`: `location: Option<str> = .None`
- `ScheduledEvent`: `id: ScheduledEventId`, `guild_id: GuildId`, `channel_id: Option<ChannelId> = .None`, `creator_id: Option<UserId> = .None`, `name: str = ""`, `description: Option<str> = .None`, `scheduled_start_time: Option<Time> = .None`, `scheduled_end_time: Option<Time> = .None`, `status: ScheduledStatus = .Scheduled`, `entity_type: ScheduledPlace = .Voice`, `entity_id: Option<Snowflake> = .None`, `entity_metadata: Option<ScheduledPlaceDetails> = .None`, `creator: Option<User> = .None`, `user_count: Option<u64> = .None`, `image: Option<str> = .None`, `recurrence_rule: Option<Recurrence> = .None`
- `Attendee`: `guild_scheduled_event_id: ScheduledEventId`, `user: User`, `member: Option<Member> = .None`
- `VoiceState`: `guild_id: Option<GuildId> = .None`, `channel_id: Option<ChannelId> = .None`, `user_id: UserId`, `member: Option<Member> = .None`, `session_id: str = ""`, `deaf: bool = false`, `mute: bool = false`, `self_deaf: bool = false`, `self_mute: bool = false`, `self_stream: bool = false`, `self_video: bool = false`, `suppress: bool = false`, `request_to_speak_timestamp: Option<Time> = .None`
- `VoiceRegion`: `id: str`, `name: str = ""`, `optimal: bool = false`, `deprecated: bool = false`, `custom: bool = false`
- `StageRoom`: `id: StageId`, `guild_id: GuildId`, `channel_id: ChannelId`, `topic: str = ""`, `guild_scheduled_event_id: Option<ScheduledEventId> = .None`
- `InviteType`: `Guild`, `GroupMessage`, `Friend`, `Unknown(u64)`
- `InviteTarget`: `Stream`, `Activity`, `Unknown(u64)`
- `Invite`: `code: str`, `r#type: InviteType = .Guild`, `guild: Option<Guild> = .None`, `channel: Option<Channel> = .None`, `inviter: Option<User> = .None`, `target_type: Option<InviteTarget> = .None`, `target_user: Option<User> = .None`, `approximate_presence_count: Option<u64> = .None`, `approximate_member_count: Option<u64> = .None`, `expires_at: Option<Time> = .None`, `guild_scheduled_event: Option<ScheduledEvent> = .None`, `roles: Vec<Role> = []`, `uses: Option<u64> = .None`, `max_uses: Option<u64> = .None`, `max_age: Option<u64> = .None`, `temporary: bool = false`, `created_at: Option<Time> = .None`
- `WebhookType`: `Incoming`, `ChannelFollower`, `Application`, `Unknown(u64)`
- `Webhook`: `id: WebhookId`, `r#type: WebhookType = .Incoming`, `guild_id: Option<GuildId> = .None`, `channel_id: Option<ChannelId> = .None`, `user: Option<User> = .None`, `name: Option<str> = .None`, `avatar: Option<str> = .None`, `token: Option<str> = .None`, `application_id: Option<ApplicationId> = .None`
- `ActivityType`: `Playing`, `Streaming`, `Listening`, `Watching`, `Custom`, `Competing`, `Unknown(u64)`
- `ActivityTimes`: `start: Option<u64> = .None`, `end: Option<u64> = .None`
- `UserActivity`: `name: str = ""`, `r#type: ActivityType = .Playing`, `url: Option<str> = .None`, `created_at: Option<u64> = .None`, `timestamps: Option<ActivityTimes> = .None`, `application_id: Option<ApplicationId> = .None`, `details: Option<str> = .None`, `state: Option<str> = .None`, `emoji: Option<Emoji> = .None`, `flags: u64 = 0`
- `Devices`: `desktop: Option<str> = .None`, `mobile: Option<str> = .None`, `web: Option<str> = .None`, `vr: Option<str> = .None`
- `UserPresence`: `user: User`, `guild_id: Option<GuildId> = .None`, `status: str = "offline"`, `activities: Vec<UserActivity> = []`, `client_status: Devices = Devices {}`
- `GuestsState`: `NotStarted`, `Working`, `Done`, `Failed`, `Unknown(u64)`
- `GuestsJob`: `status: GuestsState = .NotStarted`, `total_users: u64 = 0`, `processed_users: u64 = 0`, `created_at: Option<Time> = .None`, `completed_at: Option<Time> = .None`, `error_message: Option<str> = .None`
