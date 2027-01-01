# Channels and threads

Channels, their permissions, threads, posts, stages and voice channels.

## Channels

**`channel.fetch() -> Channel`** †  
Reads the channel again from Discord.

**`channel.edit(...) -> Channel`** †  
Changes what you name and leaves the rest as it is. `.Clear` empties a field.  
Can change: `name: str`, `position: u64`, `topic: str`, `nsfw: bool`, `rate_limit_per_user: u64`, `bitrate: u64`, `user_limit: u64`, `permission_overwrites: Vec<Overwrite>`, `parent_id: ChannelId`, `rtc_region: str`, `video_quality_mode: VideoQuality`, `default_auto_archive_duration: u64`, `flags: u64`, `available_tags: Vec<Tag>`, `default_reaction_emoji: DefaultReaction`, `default_thread_rate_limit_per_user: u64`, `default_sort_order: SortOrder`, `default_forum_layout: ForumLayout`, `archived: bool`, `auto_archive_duration: u64`, `locked: bool`, `invitable: bool`, `applied_tags: Vec<TagId>`. Labels: `r#type: std.FieldPatch<ChannelType> = .Unchanged`, `reason: str = ""`.

**`channel.delete(reason: str = "")`** †  
Deletes the channel, or the thread. It doesn't come back.

**`discordb.overwrite(who: P, allow: [Permission] = [], deny: [Permission] = []) -> Overwrite`**  
Writes one line of channel permissions, for `NewChannel` and `ChannelEdit`.

**`channel.permit(who: P, allow: [Permission] = [], deny: [Permission] = [], reason: str = "")`** †  
Allows and denies things in this channel to one role or person.

**`channel.reset_permissions(who: P, reason: str = "")`** †  
Takes away what the channel allowed or denied to that role or person.

**`channel.permissions_of(who: P) -> Permissions`** †  
Says what a role or a person can do in this channel, with everything counted.

**`channel.create_invite(...) -> Invite`** †  
Makes an invite to this channel. Without options it lasts a day.  
Labels: `max_age: u64 = 86_400`, `max_uses: u64 = 0`, `temporary: bool = false`, `unique: bool = false`, `target_type: Option<InviteTarget> = .None`, `target_user_id: Option<UserId> = .None`, `target_application_id: Option<ApplicationId> = .None`, `role_ids: Vec<RoleId> = []`, `reason: str = ""`.

**`channel.invites() -> Vec<Invite>`** †  
Lists the invites of this channel.

**`channel.follow(into: ChannelId, reason: str = "") -> Followed`** †  
Sends what is published here to another channel, as following does in the app.

**`channel.set_voice_status(text: str, reason: str = "")`** †  
Writes the status line of a voice channel. An empty text takes it away.

**`channel.play_sound(sound: SoundId, from: Option<GuildId> = .None)`** †  
Plays a sound of the soundboard. The bot has to be in the voice channel.

**`channel.open_stage(topic: str, ...) -> StageRoom`** †  
Opens a stage channel with a topic.  
Labels: `notify_everyone: bool = false`, `event: Option<ScheduledEventId> = .None`, `reason: str = ""`.

**`channel.stage() -> StageRoom`** †  
Reads the open stage of this channel.

**`channel.set_stage_topic(topic: str, reason: str = "") -> StageRoom`** †  
Changes the topic of an open stage.

**`channel.close_stage(reason: str = "")`** †  
Closes the stage.

## Threads

**`channel.start_thread(name: str, ...) -> Channel`** †  
Starts a thread that hangs on no message.  
Labels: `auto_archive_duration: Option<u64> = .None`, `rate_limit_per_user: Option<u64> = .None`, `invitable: Option<bool> = .None`, `reason: str = ""`, `private: bool = false`.

**`channel.start_thread_from(message: MessageId, name: str, ...) -> Channel`** †  
Starts a thread on a message, by its id.  
Labels: `auto_archive_duration: Option<u64> = .None`, `rate_limit_per_user: Option<u64> = .None`, `invitable: Option<bool> = .None`, `reason: str = ""`, `private: bool = false`.

**`message.start_thread(name: str, ...) -> Channel`** †  
Starts a thread on the message.  
Labels: `auto_archive_duration: Option<u64> = .None`, `rate_limit_per_user: Option<u64> = .None`, `invitable: Option<bool> = .None`, `reason: str = ""`, `private: bool = false`.

**`channel.create_post(name: str, what: M, ...) -> Channel`** †  
Creates a post in a forum or media channel.  
Labels: `tags: Vec<TagId> = []`, `auto_archive_duration: Option<u64> = .None`, `rate_limit_per_user: Option<u64> = .None`, `reason: str = ""`.

**`channel.join_thread()`** †  
Puts the bot in the thread.

**`channel.leave_thread()`** †  
Takes the bot out of the thread.

**`channel.add_to_thread(user: UserId)`** †  
Puts someone in the thread.

**`channel.remove_from_thread(user: UserId)`** †  
Takes someone out of the thread.

**`channel.thread_member(user: UserId) -> ThreadMember`** †  
Reads one person of the thread.

**`channel.thread_members(...) -> Vec<ThreadMember>`** †  
Lists the people of the thread. Needs the Server Members Intent.  
Labels: `limit: u64 = 100`, `after: Option<UserId> = .None`.

**`channel.archived_threads(...) -> Threads`** †  
Lists the public threads that were archived.  
Labels: `limit: u64 = 50`, `before: Option<Time> = .None`.

**`channel.private_archived_threads(...) -> Threads`** †  
Lists the private ones. Needs Manage Threads.  
Labels: `limit: u64 = 50`, `before: Option<Time> = .None`.

**`channel.joined_archived_threads(...) -> Threads`** †  
Lists the private ones the bot was in.  
Labels: `limit: u64 = 50`, `before: Option<ChannelId> = .None`.

**`guild.active_threads() -> Threads`** †  
Lists every open thread of the server.

## Channel

**`kind.is_thread() -> bool`**  
Says whether the channel is a thread.

**`channel.mention() -> str`**  
Text that becomes a link to the channel.

## Types

- `ChannelEdit`: `name: str`, `r#type: ChannelType`, `position: u64`, `topic: str`, `nsfw: bool`, `rate_limit_per_user: u64`, `bitrate: u64`, `user_limit: u64`, `permission_overwrites: Vec<Overwrite>`, `parent_id: ChannelId`, `rtc_region: str`, `video_quality_mode: VideoQuality`, `default_auto_archive_duration: u64`, `flags: u64`, `available_tags: Vec<Tag>`, `default_reaction_emoji: DefaultReaction`, `default_thread_rate_limit_per_user: u64`, `default_sort_order: SortOrder`, `default_forum_layout: ForumLayout`, `archived: bool`, `auto_archive_duration: u64`, `locked: bool`, `invitable: bool`, `applied_tags: Vec<TagId>`, `reason: str = ""`
- `NewInvite`: `max_age: u64 = 86_400`, `max_uses: u64 = 0`, `temporary: bool = false`, `unique: bool = false`, `target_type: Option<InviteTarget> = .None`, `target_user_id: Option<UserId> = .None`, `target_application_id: Option<ApplicationId> = .None`, `role_ids: Vec<RoleId> = []`, `reason: str = ""`
- `Followed`: `channel_id: ChannelId`, `webhook_id: WebhookId`
- `StageOptions`: `notify_everyone: bool = false`, `event: Option<ScheduledEventId> = .None`, `reason: str = ""`
- `ThreadOptions`: `auto_archive_duration: Option<u64> = .None`, `rate_limit_per_user: Option<u64> = .None`, `invitable: Option<bool> = .None`, `reason: str = ""`, `private: bool = false`
- `PostOptions`: `tags: Vec<TagId> = []`, `auto_archive_duration: Option<u64> = .None`, `rate_limit_per_user: Option<u64> = .None`, `reason: str = ""`
- `ThreadMembersPage`: `limit: u64 = 100`, `after: Option<UserId> = .None`
- `Threads`: `threads: Vec<Channel> = []`, `members: Vec<ThreadMember> = []`, `has_more: bool = false`
- `ArchivedPage`: `limit: u64 = 50`, `before: Option<Time> = .None`
- `JoinedArchivedPage`: `limit: u64 = 50`, `before: Option<ChannelId> = .None`
- `ChannelType`: `Text`, `DirectMessage`, `Voice`, `GroupMessage`, `Category`, `Announcement`, `AnnouncementThread`, `PublicThread`, `PrivateThread`, `Stage`, `Directory`, `Forum`, `Media`, `Unknown(u64)`
- `VideoQuality`: `Auto`, `Full`, `Unknown(u64)`
- `SortOrder`: `LatestActivity`, `CreationDate`, `Unknown(u64)`
- `ForumLayout`: `NotSet`, `List`, `Gallery`, `Unknown(u64)`
- `OverwriteType`: `Role`, `Member`, `Unknown(u64)`
- `DefaultReaction`: `emoji_id: Option<EmojiId> = .None`, `emoji_name: Option<str> = .None`
- `ThreadMember`: `id: Option<ChannelId> = .None`, `user_id: Option<UserId> = .None`, `join_timestamp: Option<Time> = .None`, `flags: u64 = 0`, `member: Option<Member> = .None`
- `Overwrite`: `id: Snowflake`, `r#type: OverwriteType = .Role`, `allow: Permissions = Permissions {}`, `deny: Permissions = Permissions {}`
- `ThreadData`: `archived: bool = false`, `auto_archive_duration: u64 = 0`, `archive_timestamp: Option<Time> = .None`, `locked: bool = false`, `invitable: Option<bool> = .None`, `create_timestamp: Option<Time> = .None`
- `Tag`: `id: Option<TagId> = .None`, `name: str = ""`, `moderated: bool = false`, `emoji_id: Option<EmojiId> = .None`, `emoji_name: Option<str> = .None`
- `Channel`: `id: ChannelId`, `r#type: ChannelType = .Text`, `guild_id: Option<GuildId> = .None`, `name: Option<str> = .None`, `topic: Option<str> = .None`, `parent_id: Option<ChannelId> = .None`, `position: Option<i64> = .None`, `nsfw: bool = false`, `last_message_id: Option<MessageId> = .None`, `rate_limit_per_user: u64 = 0`, `bitrate: Option<u64> = .None`, `user_limit: Option<u64> = .None`, `permission_overwrites: Vec<Overwrite> = []`, `recipients: Vec<User> = []`, `owner_id: Option<UserId> = .None`, `thread_metadata: Option<ThreadData> = .None`, `member: Option<ThreadMember> = .None`, `message_count: Option<u64> = .None`, `total_message_sent: Option<u64> = .None`, `member_count: Option<u64> = .None`, `available_tags: Vec<Tag> = []`, `applied_tags: Vec<TagId> = []`, `default_reaction_emoji: Option<DefaultReaction> = .None`, `default_auto_archive_duration: Option<u64> = .None`, `default_thread_rate_limit_per_user: Option<u64> = .None`, `default_sort_order: Option<SortOrder> = .None`, `default_forum_layout: Option<ForumLayout> = .None`, `rtc_region: Option<str> = .None`, `video_quality_mode: Option<VideoQuality> = .None`, `last_pin_timestamp: Option<Time> = .None`, `permissions: Option<Permissions> = .None`, `app_permissions: Option<Permissions> = .None`, `flags: u64 = 0`
