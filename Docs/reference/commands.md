# Commands, buttons and forms

What arrives when a person uses the bot, and how to answer.

## Context

**`ctx.can(p: Permission) -> bool`**  
Says whether the person has a permission in this channel.

**`ctx.bot_can(p: Permission) -> bool`**  
Says whether the bot has it.

**`ctx.guild() -> GuildId`** †  
The server. Outside of one, tells the person that the command needs it.

**`ctx.channel() -> ChannelId`** †  
The channel.

**`ctx.picked_users() -> Vec<User>`**  
The people picked in a menu.

**`ctx.picked_roles() -> Vec<Role>`**  
The roles picked in a menu.

**`ctx.picked_channels() -> Vec<Channel>`**  
The channels picked in a menu.

**`ctx.reply(what: M)`** †  
Answers, for everyone to see. Used again, sends another message.

**`ctx.whisper(what: M)`** †  
Answers only to who used the command.

**`ctx.edit(what: M)`** †  
Changes the answer that was already given.

**`ctx.update(what: M)`** †  
After a button or a menu, changes the message it is in.

**`ctx.defer()`** †  
Shows that the bot is thinking. It happens by itself after two seconds.

**`ctx.defer_private()`** †  
The same, for an answer only the person will see.

**`ctx.open(form: F)`** †  
Opens a form.

**`ctx.suggest(choices: [Choice])`** †  
Answers to what a person is typing, up to 25 choices.

## Action

**`discordb.button(action: A) -> Button`**  
Makes a button out of an action. The values of the struct travel inside it.

**`discordb.menu(action: A, choices: [Choice]) -> Menu`**  
Makes a menu out of an action and a list of choices.

**`discordb.user_menu(action: A) -> Menu`**  
A menu to pick people.

**`discordb.role_menu(action: A) -> Menu`**  
A menu to pick roles.

**`discordb.people_menu(action: A) -> Menu`**  
A menu to pick people and roles.

**`discordb.channel_menu(action: A, types: [ChannelType]) -> Menu`**  
A menu to pick channels, all of them or only some types.

## Argument

**`given.picked() -> Picked`**  
What the person picked in the options, as Discord described it.

## Choices

**`discordb.choices_menu(action: A, _of: Option<C> = .None) -> Menu`**  
Makes a menu out of an enum that derives `Choices`.

**`ctx.picked_choices() -> Vec<C>`**  
What was picked in a `choices_menu`, as values of your enum.

## Types

- `Context`: `user: User`, `member: Option<Member> = .None`, `guild_id: Option<GuildId> = .None`, `channel_id: Option<ChannelId> = .None`, `message: Option<Message> = .None`, `locale: str = ""`, `picked: Vec<str> = []`, `resolved: Picked = Picked {}`, `bot_permissions: Permissions = Permissions {}`
- `FormSpec`: `title: str`, `id: str`, `parts: Vec<str> = []`
- `FormPart`: `name: str`, `label: str`, `description: str = ""`, `hint: str = ""`, `long: bool = false`, `min_length: u64 = 0`, `max_length: u64 = 0`, `most: u64 = 1`, `required: bool = true`, `radio: bool = false`, `file_types: str = ""`
- `Color`: `rgb: u64`
- `MenuPlace`: `.User`, `.Message`
- `Place`: `.Anywhere`, `.Servers`, `.DirectMessages`
- `OptionKind`: `.Text`, `.Integer`, `.Flag`, `.User`, `.Channel`, `.Role`, `.Mentionable`, `.Number`, `.File`
- `OptionSpec`: `name: str`, `description: str = ""`, `kind: OptionKind = .Text`, `required: bool = false`, `choices: Vec<Choice> = []`, `min: Option<f64> = .None`, `max: Option<f64> = .None`, `min_length: Option<u64> = .None`, `max_length: Option<u64> = .None`, `channel_types: Vec<ChannelType> = []`, `file_types: Vec<str> = []`, `suggests: bool = false`
- `CommandSpec`: `name: str`, `description: str = ""`, `menu: Option<MenuPlace> = .None`, `options: Vec<OptionSpec> = []`, `subcommands: Vec<CommandSpec> = []`, `permissions: Permissions = Permissions {}`, `bot_permissions: Permissions = Permissions {}`, `place: Place = .Anywhere`, `nsfw: bool = false`, `user_install: bool = false`, `owner_only: bool = false`, `private: bool = false`, `cooldown_s: u64 = 0`
- `Picked`: `users: Map<str, User> = Map.new()`, `members: Map<str, Member> = Map.new()`, `roles: Map<str, Role> = Map.new()`, `channels: Map<str, Channel> = Map.new()`, `messages: Map<str, Message> = Map.new()`, `attachments: Map<str, Attachment> = Map.new()`
