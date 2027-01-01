# The application

The portal, registered commands, emojis of the bot and sales.

## Store

**`discordb.application() -> Application`** †  
The application of the bot, as the portal has it.

**`discordb.edit_application(...) -> Application`** †  
Changes the description, the icon, the tags and other fields of the portal.  
Can change: `description: str`, `icon: Image`, `cover_image: Image`, `tags: Vec<str>`, `flags: u64`, `interactions_endpoint_url: str`, `custom_install_url: str`.

**`app_id.emojis() -> Vec<CustomEmoji>`** †  
Lists the emojis that belong to the bot and work in every server.

**`app_id.create_emoji(name: str, image: Image) -> CustomEmoji`** †  
Adds one, up to 2,000.

**`app_id.emoji(emoji: EmojiId) -> CustomEmoji`** †  
Reads one.

**`app_id.rename_emoji(emoji: EmojiId, name: str) -> CustomEmoji`** †  
Renames one.

**`app_id.delete_emoji(emoji: EmojiId)`** †  
Deletes one.

**`app_id.skus() -> Vec<Sku>`** †  
Lists what the bot sells.

**`app_id.entitlements(...) -> Vec<Entitlement>`** †  
Lists who bought what.  
Labels: `user: Option<UserId> = .None`, `guild: Option<GuildId> = .None`, `skus: Vec<SkuId> = []`, `before: Option<EntitlementId> = .None`, `after: Option<EntitlementId> = .None`, `limit: u64 = 100`, `skip_ended: bool = false`.

**`app_id.entitlement(entitlement: EntitlementId) -> Entitlement`** †  
Reads one purchase.

**`entitlement.consume()`** †  
Marks a one-time purchase as used.

**`app_id.grant_test(sku: SkuId, user: UserId) -> Entitlement`** †  
Gives a person a purchase that costs nothing, for testing.

**`app_id.grant_test_guild(sku: SkuId, guild: GuildId) -> Entitlement`** †  
The same for a server.

**`app_id.remove_test(entitlement: EntitlementId)`** †  
Takes a test purchase back.

**`sku_id.subscriptions(...) -> Vec<Subscription>`** †  
Lists the subscriptions of a person to something the bot sells.  
Labels: `user: Option<UserId> = .None`, `before: Option<SubscriptionId> = .None`, `after: Option<SubscriptionId> = .None`, `limit: u64 = 50`.

**`sku_id.subscription(subscription: SubscriptionId) -> Subscription`** †  
Reads one subscription.

## Registered

**`command.mention() -> str`**  
Text that becomes a link to the command in a message.

**`app_id.commands(guild: Option<GuildId> = .None) -> Vec<RegisteredCommand>`** †  
Lists the commands Discord has, for every server or for one.

**`app_id.command(command: CommandId, guild: Option<GuildId> = .None) -> RegisteredCommand`** †  
Reads one command.

**`app_id.delete_command(command: CommandId, guild: Option<GuildId> = .None)`** †  
Deletes one. With `sync` on, the bot registers it again when it starts.

**`app_id.commands_permissions(guild: GuildId) -> Vec<CommandPermissions>`** †  
Lists who can use each command in a server, as its administrators set it.

**`app_id.command_permissions(guild: GuildId, command: CommandId) -> Option<CommandPermissions>`** †  
The same for one command. `.None` when nobody changed it.

**`app_id.link_fields() -> Vec<LinkField>`** †  
Lists the fields of linked roles.

**`app_id.set_link_fields(fields: Vec<LinkField>) -> Vec<LinkField>`** †  
Replaces them, up to five.

**`app_id.activity(instance: str) -> Option<ActivityInstance>`** †  
Reads a running Activity. `.None` when it ended.

## Types

- `Application`: `id: ApplicationId`, `name: str = ""`, `icon: Option<str> = .None`, `description: str = ""`, `bot_public: bool = true`, `bot_require_code_grant: bool = false`, `terms_of_service_url: Option<str> = .None`, `privacy_policy_url: Option<str> = .None`, `owner: Option<User> = .None`, `flags: u64 = 0`, `tags: Vec<str> = []`, `approximate_guild_count: Option<u64> = .None`, `approximate_user_install_count: Option<u64> = .None`, `interactions_endpoint_url: Option<str> = .None`
- `ApplicationEdit`: `description: str`, `icon: Image`, `cover_image: Image`, `tags: Vec<str>`, `flags: u64`, `interactions_endpoint_url: str`, `custom_install_url: str`
- `EntitlementsPage`: `user: Option<UserId> = .None`, `guild: Option<GuildId> = .None`, `skus: Vec<SkuId> = []`, `before: Option<EntitlementId> = .None`, `after: Option<EntitlementId> = .None`, `limit: u64 = 100`, `skip_ended: bool = false`
- `SubscriptionsPage`: `user: Option<UserId> = .None`, `before: Option<SubscriptionId> = .None`, `after: Option<SubscriptionId> = .None`, `limit: u64 = 50`
- `CommandType`: `Slash`, `User`, `Message`, `EntryPoint`, `Unknown(u64)`
- `RegisteredCommand`: `id: CommandId`, `application_id: Option<ApplicationId> = .None`, `guild_id: Option<GuildId> = .None`, `r#type: CommandType = .Slash`, `name: str = ""`, `description: str = ""`, `default_member_permissions: Option<Permissions> = .None`, `nsfw: bool = false`, `version: Option<Snowflake> = .None`
- `LinkKind`: `NumberAtMost`, `NumberAtLeast`, `NumberIs`, `NumberIsNot`, `DateAtMost`, `DateAtLeast`, `FlagIs`, `FlagIsNot`, `Unknown(u64)`
- `LinkField`: `key: str`, `name: str`, `description: str`, `r#type: LinkKind = .NumberAtLeast`, `name_localizations: Map<str, str> = Map.new()`, `description_localizations: Map<str, str> = Map.new()`
- `ActivityPlace`: `id: str = ""`, `kind: str = ""`, `channel_id: Option<ChannelId> = .None`, `guild_id: Option<GuildId> = .None`
- `ActivityInstance`: `application_id: ApplicationId`, `instance_id: str`, `launch_id: Option<Snowflake> = .None`, `location: ActivityPlace = ActivityPlace {}`, `users: Vec<UserId> = []`
- `EntitlementType`: `Purchase`, `Nitro`, `DeveloperGift`, `TestPurchase`, `FreePurchase`, `UserGift`, `PremiumPurchase`, `Subscription`, `Unknown(u64)`
- `Entitlement`: `id: EntitlementId`, `sku_id: SkuId`, `application_id: ApplicationId`, `user_id: Option<UserId> = .None`, `r#type: EntitlementType = .Subscription`, `deleted: bool = false`, `starts_at: Option<Time> = .None`, `ends_at: Option<Time> = .None`, `guild_id: Option<GuildId> = .None`, `consumed: bool = false`
- `SkuType`: `Durable`, `Consumable`, `Subscription`, `SubscriptionGroup`, `Unknown(u64)`
- `Sku`: `id: SkuId`, `r#type: SkuType`, `application_id: ApplicationId`, `name: str = ""`, `slug: str = ""`, `flags: u64 = 0`
- `SubscriptionStatus`: `Active`, `Inactive`, `Ending`, `Unknown(u64)`
- `Subscription`: `id: SubscriptionId`, `user_id: UserId`, `sku_ids: Vec<SkuId> = []`, `entitlement_ids: Vec<EntitlementId> = []`, `renewal_sku_ids: Option<Vec<SkuId>> = .None`, `current_period_start: Option<Time> = .None`, `current_period_end: Option<Time> = .None`, `status: SubscriptionStatus = .Inactive`, `canceled_at: Option<Time> = .None`, `country: Option<str> = .None`
