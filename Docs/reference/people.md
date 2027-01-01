# People and permissions

Users, members, bans, timeouts and permissions.

## People

**`user_id.fetch() -> User`** †  
Reads a person.

**`user_id.open_direct() -> Channel`** †  
Opens the direct message channel with a person.

**`user_id.send(what: M) -> Message`** †  
Sends a direct message. It fails with D203 when the person doesn't accept them.

**`user.send(what: M) -> Message`** †  
The same, from a `User`.

**`discordb.me() -> User`** †  
The bot itself, as a user.

**`discordb.edit_me(...) -> User`** †  
Changes the name, the avatar or the banner of the bot everywhere.  
Can change: `username: str`, `avatar: Image`, `banner: Image`.

**`discordb.my_guilds(...) -> Vec<Guild>`** †  
Lists the servers the bot is in, up to 200 at a time.  
Labels: `limit: u64 = 200`, `before: Option<GuildId> = .None`, `after: Option<GuildId> = .None`.

**`discordb.voice_regions() -> Vec<VoiceRegion>`** †  
Lists every voice region.

**`discordb.invite(code: str) -> Invite`** †  
Reads an invite by its code.

**`discordb.delete_invite(code: str, reason: str = "")`** †  
Deletes an invite by its code.

**`invite.delete(reason: str = "")`** †  
Deletes the invite.

## Members

**`guild.member(user: UserId) -> Member`** †  
Reads one member.

**`guild.members(...) -> Vec<Member>`** †  
Lists members, up to 1,000 at a time. Needs the Server Members Intent.  
Labels: `limit: u64 = 1000`, `after: Option<UserId> = .None`.

**`guild.search_members(name: str, limit: u64 = 100) -> Vec<Member>`** †  
Finds members whose name or nickname begins with a text.

**`guild.permissions_of(who: P) -> Permissions`** †  
Says what a role or a member can do in the server, before the channels have their say.

**`guild.edit_member(user: UserId, ...) -> Member`** †  
Changes several things of a member in one request.  
Can change: `nick: str`, `roles: Vec<RoleId>`, `mute: bool`, `deaf: bool`, `channel_id: ChannelId`, `communication_disabled_until: Time`, `flags: u64`. Labels: `reason: str = ""`.

**`guild.edit_me(...) -> Member`** †  
Changes the nickname, avatar, banner or bio of the bot in this server.  
Can change: `nick: str`, `banner: Image`, `avatar: Image`, `bio: str`. Labels: `reason: str = ""`.

**`guild.rename_member(user: UserId, nick: str, reason: str = "")`** †  
Changes a nickname. An empty one goes back to the name of the person.

**`guild.timeout(user: UserId, span: std.time.Duration, reason: str = "")`** †  
Keeps a member from talking for a while, up to 28 days.

**`guild.end_timeout(user: UserId, reason: str = "")`** †  
Lets the member talk again.

**`guild.move_to_voice(user: UserId, channel: ChannelId, reason: str = "")`** †  
Moves a member to another voice channel.

**`guild.disconnect(user: UserId, reason: str = "")`** †  
Takes a member out of the voice channel.

**`guild.add_role(user: UserId, role: RoleId, reason: str = "")`** †  
Gives a role. The role of the bot has to be above it.

**`guild.remove_role(user: UserId, role: RoleId, reason: str = "")`** †  
Takes a role away.

**`guild.kick(user: UserId, reason: str = "")`** †  
Takes a member out. They can come back with an invite.

**`guild.ban(user: UserId, ...)`** †  
Bans a person, even one who isn't in the server.  
Labels: `reason: str = ""`, `delete_hours: u64 = 0`.

**`guild.ban_many(users: Vec<UserId>, ...) -> BulkBan`** †  
Bans up to 200 people in one request, and says who couldn't be banned.  
Labels: `reason: str = ""`, `delete_hours: u64 = 0`.

**`guild.unban(user: UserId, reason: str = "")`** †  
Lifts a ban.

**`guild.bans(...) -> Vec<Ban>`** †  
Lists the bans, up to 1,000 at a time.  
Labels: `limit: u64 = 1000`, `before: Option<UserId> = .None`, `after: Option<UserId> = .None`.

**`guild.ban_of(user: UserId) -> Option<Ban>`** †  
Reads the ban of a person. `.None` when there is none.

**`guild.voice_state(user: UserId) -> Option<VoiceState>`** †  
Says where in voice a member is. `.None` when nowhere.

**`guild.my_voice_state() -> Option<VoiceState>`** †  
The same for the bot.

**`guild.edit_my_voice_state(...)`** †  
On a stage, lets the bot speak or ask to speak.  
Can change: `channel_id: ChannelId`, `suppress: bool`, `request_to_speak_timestamp: Time`.

**`guild.edit_voice_state(user: UserId, ...)`** †  
On a stage, moves someone between the speakers and the audience.  
Can change: `channel_id: ChannelId`, `suppress: bool`, `request_to_speak_timestamp: Time`.

## People

**`user.name() -> str`**  
The name people see, or the username.

**`user.mention() -> str`**  
Text that becomes the name of the person in a message.

**`user.avatar_url(size: u64 = 256) -> str`**  
The address of the avatar, or of the default one.

**`member.name() -> str`**  
The nickname in the server, or the name of the person.

**`member.has_role(role: RoleId) -> bool`**  
Says whether the member has the role.

**`role.mention() -> str`**  
Text that becomes the name of the role.

**`role.icon_url(size: u64 = 256) -> Option<str>`**  
The address of the icon of the role. `.None` when there is none.

## Permissions

**`permission.label() -> str`**  
The name of the permission as the app shows it.

**`discordb.Permissions.of(list: [Permission]) -> Permissions`**  
A set of permissions.

**`permissions.can(p: Permission) -> bool`**  
Says whether the set has the permission. Administrator has all of them.

**`permissions.missing(wanted: Permissions) -> Vec<Permission>`**  
The permissions of `wanted` that the set doesn't have.

**`permissions.list() -> Vec<Permission>`**  
The permissions in the set.

## Types

- `MyEdit`: `username: str`, `avatar: Image`, `banner: Image`
- `GuildsPage`: `limit: u64 = 200`, `before: Option<GuildId> = .None`, `after: Option<GuildId> = .None`
- `MembersPage`: `limit: u64 = 1000`, `after: Option<UserId> = .None`
- `MemberEdit`: `nick: str`, `roles: Vec<RoleId>`, `mute: bool`, `deaf: bool`, `channel_id: ChannelId`, `communication_disabled_until: Time`, `flags: u64`, `reason: str = ""`
- `OwnMemberEdit`: `nick: str`, `banner: Image`, `avatar: Image`, `bio: str`, `reason: str = ""`
- `BanOptions`: `reason: str = ""`, `delete_hours: u64 = 0`
- `BansPage`: `limit: u64 = 1000`, `before: Option<UserId> = .None`, `after: Option<UserId> = .None`
- `VoiceStateEdit`: `channel_id: ChannelId`, `suppress: bool`, `request_to_speak_timestamp: Time`
- `User`: `id: UserId`, `username: str = ""`, `global_name: Option<str> = .None`, `avatar: Option<str> = .None`, `banner: Option<str> = .None`, `accent_color: Option<u64> = .None`, `bot: bool = false`, `system: bool = false`, `public_flags: u64 = 0`
- `Member`: `user: Option<User> = .None`, `nick: Option<str> = .None`, `avatar: Option<str> = .None`, `banner: Option<str> = .None`, `roles: Vec<RoleId> = []`, `joined_at: Option<Time> = .None`, `premium_since: Option<Time> = .None`, `deaf: bool = false`, `mute: bool = false`, `pending: bool = false`, `communication_disabled_until: Option<Time> = .None`, `permissions: Option<Permissions> = .None`, `flags: u64 = 0`
- `Role`: `id: RoleId`, `name: str = ""`, `color: u64 = 0`, `hoist: bool = false`, `icon: Option<str> = .None`, `unicode_emoji: Option<str> = .None`, `position: i64 = 0`, `permissions: Permissions = Permissions {}`, `managed: bool = false`, `mentionable: bool = false`, `tags: Option<RoleTags> = .None`, `colors: Option<RoleColors> = .None`, `flags: u64 = 0`
- `RoleTags`: `bot_id: Option<UserId> = .None`, `integration_id: Option<IntegrationId> = .None`, `subscription_listing_id: Option<SkuId> = .None`
- `RoleColors`: `primary_color: u64 = 0`, `secondary_color: Option<u64> = .None`, `tertiary_color: Option<u64> = .None`
- `Permission`: `.CreateInstantInvite`, `.KickMembers`, `.BanMembers`, `.Administrator`, `.ManageChannels`, `.ManageGuild`, `.AddReactions`, `.ViewAuditLog`, `.PrioritySpeaker`, `.Stream`, `.ViewChannel`, `.SendMessages`, `.SendTtsMessages`, `.ManageMessages`, `.EmbedLinks`, `.AttachFiles`, `.ReadMessageHistory`, `.MentionEveryone`, `.UseExternalEmojis`, `.ViewGuildInsights`, `.Connect`, `.Speak`, `.MuteMembers`, `.DeafenMembers`, `.MoveMembers`, `.UseVad`, `.ChangeNickname`, `.ManageNicknames`, `.ManageRoles`, `.ManageWebhooks`, `.ManageGuildExpressions`, `.UseApplicationCommands`, `.RequestToSpeak`, `.ManageEvents`, `.ManageThreads`, `.CreatePublicThreads`, `.CreatePrivateThreads`, `.UseExternalStickers`, `.SendMessagesInThreads`, `.UseEmbeddedActivities`, `.ModerateMembers`, `.ViewCreatorMonetizationAnalytics`, `.UseSoundboard`, `.CreateGuildExpressions`, `.CreateEvents`, `.UseExternalSounds`, `.SendVoiceMessages`, `.SetVoiceChannelStatus`, `.SendPolls`, `.UseExternalApps`, `.PinMessages`, `.BypassSlowmode`
- `Permissions`: `bits: u64 = 0`
