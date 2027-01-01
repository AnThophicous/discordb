# Messages

Writing, sending, changing and finding messages.

## Sending

**`channel.send(what: M) -> Message`** †  
Sends a text, an embed, a draft, a panel or a poll.

**`message.reply(what: M) -> Message`** †  
Answers a message.

**`message.edit(what: M) -> Message`** †  
Changes a message of the bot.

**`message.delete(reason: str = "")`** †  
Deletes the message.

## Messages

**`channel.message(message: MessageId) -> Message`** †  
Reads one message.

**`channel.messages(...) -> Vec<Message>`** †  
Reads up to 100 messages, the newest first.  
Labels: `limit: u64 = 50`, `before: Option<MessageId> = .None`, `after: Option<MessageId> = .None`, `around: Option<MessageId> = .None`.

**`channel.edit_message(message: MessageId, what: M) -> Message`** †  
Changes a message of the bot, by its id.

**`channel.delete_message(message: MessageId, reason: str = "")`** †  
Deletes a message, by its id.

**`channel.delete_messages(messages: [MessageId], reason: str = "")`** †  
Deletes many messages. The ones older than 14 days go one by one, because Discord only takes recent ones together.

**`channel.publish(message: MessageId) -> Message`** †  
Publishes a message of an announcement channel to the servers that follow it.

**`channel.forward(message: MessageId, to: ChannelId) -> Message`** †  
Forwards a message to another channel.

**`channel.typing()`** †  
Shows that the bot is typing, for ten seconds or until it sends something.

**`channel.react(message: MessageId, emoji: str)`** †  
Adds a reaction: `"👍"`, or `"name:id"` for a custom emoji.

**`channel.unreact(message: MessageId, emoji: str)`** †  
Takes back a reaction of the bot.

**`channel.remove_reaction(message: MessageId, emoji: str, user: UserId)`** †  
Takes away the reaction of someone else.

**`channel.clear_reactions(message: MessageId, emoji: str = "")`** †  
Takes away every reaction, or only those with one emoji.

**`channel.reactions(message: MessageId, emoji: str, ...) -> Vec<User>`** †  
Lists who reacted with an emoji, up to 100 at a time.  
Labels: `limit: u64 = 25`, `after: Option<UserId> = .None`, `burst: bool = false`.

**`channel.pins(...) -> Pins`** †  
Lists the pinned messages, up to 50 at a time.  
Labels: `limit: u64 = 50`, `before: Option<Time> = .None`.

**`channel.pin(message: MessageId, reason: str = "")`** †  
Pins a message.

**`channel.unpin(message: MessageId, reason: str = "")`** †  
Unpins it.

**`channel.voters(message: MessageId, answer: u64, ...) -> Vec<User>`** †  
Lists who chose an answer of a poll.  
Labels: `limit: u64 = 25`, `after: Option<UserId> = .None`.

**`channel.end_poll(message: MessageId) -> Message`** †  
Closes a poll of the bot before its time.

**`message.fetch() -> Message`** †  
Reads the message again from Discord.

**`message.publish() -> Message`** †  
Publishes the message to the servers that follow the channel.

**`message.forward(to: ChannelId) -> Message`** †  
Forwards the message to another channel.

**`message.react(emoji: str)`** †  
Adds a reaction.

**`message.unreact(emoji: str)`** †  
Takes back a reaction of the bot.

**`message.remove_reaction(emoji: str, user: UserId)`** †  
Takes away the reaction of someone else.

**`message.clear_reactions(emoji: str = "")`** †  
Takes away every reaction, or only those with one emoji.

**`message.reactions(emoji: str, ...) -> Vec<User>`** †  
Lists who reacted with an emoji.  
Labels: `limit: u64 = 25`, `after: Option<UserId> = .None`, `burst: bool = false`.

**`message.pin(reason: str = "")`** †  
Pins the message.

**`message.unpin(reason: str = "")`** †  
Unpins it.

**`message.voters(answer: u64, ...) -> Vec<User>`** †  
Lists who chose an answer of the poll.  
Labels: `limit: u64 = 25`, `after: Option<UserId> = .None`.

**`message.end_poll() -> Message`** †  
Closes the poll before its time.

**`found.all() -> Vec<Message>`**  
The messages a search found, without the ones around them.

**`guild.search(...) -> Found`** †  
Searches the messages of the server by words, author, channel and more.  
Labels: `content: str = ""`, `authors: Vec<UserId> = []`, `channels: Vec<ChannelId> = []`, `mentions: Vec<UserId> = []`, `has: Vec<str> = []`, `pinned: Option<bool> = .None`, `before: Option<MessageId> = .None`, `after: Option<MessageId> = .None`, `limit: u64 = 25`, `offset: u64 = 0`, `oldest_first: bool = false`, `by_relevance: bool = false`.

## Draft

**`discordb.text(content: str) -> Draft`**  
A draft that begins with a text.

**`discordb.draft(what: M) -> Draft`**  
Turns anything that can be sent into a draft, so that you can add to it.

**`draft.embed(e: Embed) -> Draft`**  
Adds an embed, up to 10.

**`draft.buttons(row: [Button], more: [Button] = []) -> Draft`**  
Adds a row of up to 5 buttons, and another with `more`.

**`draft.menu(m: Menu) -> Draft`**  
Adds a menu.

**`draft.file(f: File) -> Draft`**  
Adds a file, up to 10.

**`draft.sticker(id: StickerId) -> Draft`**  
Adds a sticker, up to 3.

**`draft.answer_to(id: MessageId) -> Draft`**  
Makes the message an answer to another one.

**`draft.ping(who: Pings) -> Draft`**  
Says who the message may notify. Without it, people are and roles and `@everyone` aren't.

**`draft.silent() -> Draft`**  
Sends without a notification.

**`draft.private() -> Draft`**  
In an answer to a command, shows the message only to who used it.

**`draft.without_previews() -> Draft`**  
Hides the previews of the links.

## Panel

**`discordb.picture(url: str, description: str = "") -> Picture`**  
A picture for a panel, by its address or `attachment://name.png`.

**`picture.hidden() -> Picture`**  
Covers the picture until someone clicks it.

**`discordb.panel(words: str = "") -> Panel`**  
A message made of blocks, in the order you add them.

**`panel.text(words: str) -> Panel`**  
Adds a text, with markdown.

**`panel.text_with_button(words: str, b: Button) -> Panel`**  
Adds a text with a button beside it.

**`panel.text_with_picture(words: str, pic: Picture) -> Panel`**  
Adds a text with a small picture beside it.

**`panel.line() -> Panel`**  
Adds a line between blocks.

**`panel.space(large: bool = false) -> Panel`**  
Adds space between blocks.

**`panel.pictures(list: [Picture]) -> Panel`**  
Adds a gallery of up to 10 pictures.

**`panel.file(f: File) -> Panel`**  
Adds a file that people can download.

**`panel.attach(f: File) -> Panel`**  
Sends a file with the panel without showing it, for `attachment://` pictures.

**`panel.buttons(row: [Button], more: [Button] = []) -> Panel`**  
Adds a row of up to 5 buttons, and another with `more`.

**`panel.menu(m: Menu) -> Panel`**  
Adds a menu.

**`panel.fold(label: str, inside: Panel, open: bool = false) -> Panel`**  
Adds a part that opens and closes.

**`panel.color(rgb: u64) -> Panel`**  
Puts the panel in a box with this color on its side.

**`panel.boxed() -> Panel`**  
Puts the panel in a box without a color.

**`panel.hidden() -> Panel`**  
Covers the panel until someone clicks it.

**`draft.panel(p: Panel) -> Draft`**  
Adds a panel to a draft. Such a message can't have a content, embeds or a poll.

## Parts

**`discordb.link(label: str, url: str) -> Button`**  
A button that opens an address.

**`button.label(text: str) -> Button`**  
Changes the text of the button.

**`button.emoji(emoji: str) -> Button`**  
Changes its emoji.

**`button.style(style: Style) -> Button`**  
Changes its color.

**`button.disabled(off: bool = true) -> Button`**  
Makes it impossible to press.

**`menu.hint(text: str) -> Menu`**  
The text the menu shows while nothing is picked.

**`menu.pick(least: u64, most: u64) -> Menu`**  
How few and how many choices a person picks.

**`menu.disabled(off: bool = true) -> Menu`**  
Makes it impossible to open.

**`discordb.choice(label: str, value: str = "") -> Choice`**  
One line of a menu or of the suggestions of an option.

**`choice.describe(text: str) -> Choice`**  
A second line, in small letters.

**`choice.emoji(emoji: str) -> Choice`**  
An emoji before the line.

**`choice.picked() -> Choice`**  
Leaves the line picked from the beginning.

## Poll

**`discordb.poll(question: str, answers: [str] = []) -> PollDraft`**  
A poll with a question and its answers. It lasts a day.

**`poll.answer(words: str, emoji: str = "") -> PollDraft`**  
Adds an answer, with an emoji if you want. Up to 10.

**`poll.hours(n: u64) -> PollDraft`**  
How many hours it lasts.

**`poll.days(n: u64) -> PollDraft`**  
How many days it lasts, up to 32.

**`poll.several() -> PollDraft`**  
Lets people choose more than one answer.

**`draft.poll(p: PollDraft) -> Draft`**  
Adds a poll to a draft.

## Checks

**`discordb.in_parts(words: str, most: u64 = 2000) -> Vec<str>`**  
Splits a long text into parts that fit in messages, between lines or words.

## Message

**`discordb.Emoji.from_str(text: str) -> Emoji`**  
Reads `"👍"`, `"name:id"` or `"<:name:id>"`.

**`discordb.embed(title: str) -> Embed`**  
A card with a title.

**`embed.description(text: str) -> Embed`**  
The text of the card, up to 4,096 characters.

**`embed.url(url: str) -> Embed`**  
Makes the title a link.

**`embed.color(rgb: u64) -> Embed`**  
The color of the side, as `0x5865F2`.

**`embed.field(name: str, value: str) -> Embed`**  
Adds a field that takes the whole width, up to 25.

**`embed.short_field(name: str, value: str) -> Embed`**  
Adds a field that shares the line with the next ones.

**`embed.footer(text: str, icon_url: str = "") -> Embed`**  
The small text at the bottom.

**`embed.author(name: str, url: str = "", icon_url: str = "") -> Embed`**  
The small line at the top.

**`embed.image(url: str) -> Embed`**  
A large picture.

**`embed.thumbnail(url: str) -> Embed`**  
A small picture in the corner.

**`embed.timestamp(at: Time) -> Embed`**  
A time beside the footer, shown in the time zone of each person.

**`message.url() -> str`**  
The address that opens the message.

## Component

**`message.all_text() -> str`**  
The content and every text inside the panels of the message.

## Poll

**`poll.votes(answer: u64) -> u64`**  
How many votes an answer has.

## Types

- `MessagesPage`: `limit: u64 = 50`, `before: Option<MessageId> = .None`, `after: Option<MessageId> = .None`, `around: Option<MessageId> = .None`
- `ReactionsPage`: `limit: u64 = 25`, `after: Option<UserId> = .None`, `burst: bool = false`
- `Pin`: `pinned_at: Option<Time> = .None`, `message: Message`
- `Pins`: `items: Vec<Pin> = []`, `has_more: bool = false`
- `PinsPage`: `limit: u64 = 50`, `before: Option<Time> = .None`
- `VotersPage`: `limit: u64 = 25`, `after: Option<UserId> = .None`
- `Search`: `content: str = ""`, `authors: Vec<UserId> = []`, `channels: Vec<ChannelId> = []`, `mentions: Vec<UserId> = []`, `has: Vec<str> = []`, `pinned: Option<bool> = .None`, `before: Option<MessageId> = .None`, `after: Option<MessageId> = .None`, `limit: u64 = 25`, `offset: u64 = 0`, `oldest_first: bool = false`, `by_relevance: bool = false`
- `Found`: `total_results: u64 = 0`, `messages: Vec<Vec<Message>> = []`, `threads: Vec<Channel> = []`
- `Draft`: `content: str = ""`, `embeds: Vec<Embed> = []`, `files: Vec<File> = []`
- `Pings`: `roles: bool = false`, `everyone: bool = false`, `author: bool = true`
- `Style`: `.Primary`, `.Secondary`, `.Success`, `.Danger`
- `Choice`: `label: str`, `value: str`, `description: str = ""`, `emoji: Option<Emoji> = .None`, `r#default: bool = false`
- `Emoji`: `id: Option<EmojiId> = .None`, `name: Option<str> = .None`, `animated: bool = false`
- `Attachment`: `id: AttachmentId`, `filename: str = ""`, `description: Option<str> = .None`, `content_type: Option<str> = .None`, `size: u64 = 0`, `url: str = ""`, `proxy_url: str = ""`, `height: Option<u64> = .None`, `width: Option<u64> = .None`, `ephemeral: bool = false`, `duration_secs: Option<f64> = .None`
- `EmbedFooter`: `text: str = ""`, `icon_url: str = ""`
- `EmbedAuthor`: `name: str = ""`, `url: str = ""`, `icon_url: str = ""`
- `EmbedImage`: `url: str = ""`
- `EmbedField`: `name: str = ""`, `value: str = ""`, `inline: bool = false`
- `Embed`: `title: str = ""`, `description: str = ""`, `url: str = ""`, `timestamp: Option<Time> = .None`, `color: Option<u64> = .None`, `footer: Option<EmbedFooter> = .None`, `image: Option<EmbedImage> = .None`, `thumbnail: Option<EmbedImage> = .None`, `author: Option<EmbedAuthor> = .None`, `fields: Vec<EmbedField> = []`
- `Reaction`: `count: u64 = 0`, `me: bool = false`, `emoji: Emoji = Emoji {}`
- `MessageReference`: `r#type: u64 = 0`, `message_id: Option<MessageId> = .None`, `channel_id: Option<ChannelId> = .None`, `guild_id: Option<GuildId> = .None`
- `MessageType`: `Normal`, `RecipientAdded`, `RecipientRemoved`, `Call`, `ChannelRenamed`, `ChannelIconChanged`, `MessagePinned`, `MemberJoined`, `Boost`, `BoostTier1`, `BoostTier2`, `BoostTier3`, `ChannelFollowed`, `DiscoveryDisqualified`, `DiscoveryRequalified`, `DiscoveryFirstWarning`, `DiscoveryFinalWarning`, `ThreadCreated`, `Reply`, `Command`, `ThreadStarter`, `InviteReminder`, `MenuCommand`, `AutoModeration`, `RoleSubscription`, `PremiumUpsell`, `StageStarted`, `StageEnded`, `StageSpeaker`, `StageTopic`, `ApplicationSubscription`, `IncidentAlertsOn`, `IncidentAlertsOff`, `RaidReported`, `FalseAlarmReported`, `Purchase`, `PollResult`, `Unknown(u64)`
- `Message`: `id: MessageId`, `channel_id: ChannelId`, `guild_id: Option<GuildId> = .None`, `author: User`, `member: Option<Member> = .None`, `content: str = ""`, `timestamp: Option<Time> = .None`, `edited_timestamp: Option<Time> = .None`, `tts: bool = false`, `mention_everyone: bool = false`, `mentions: Vec<User> = []`, `mention_roles: Vec<RoleId> = []`, `attachments: Vec<Attachment> = []`, `embeds: Vec<Embed> = []`, `reactions: Vec<Reaction> = []`, `pinned: bool = false`, `webhook_id: Option<WebhookId> = .None`, `r#type: MessageType = .Normal`, `application_id: Option<ApplicationId> = .None`, `message_reference: Option<MessageReference> = .None`, `message_snapshots: Vec<Snapshot> = []`, `components: Vec<Component> = []`, `referenced_message: Option<QuotedMessage> = .None`, `thread: Option<Channel> = .None`, `sticker_items: Vec<StickerItem> = []`, `poll: Option<Poll> = .None`, `position: Option<u64> = .None`, `channel_type: Option<ChannelType> = .None`, `flags: u64 = 0`
- `QuotedMessage`: `id: MessageId`, `channel_id: ChannelId`, `author: User`, `content: str = ""`, `timestamp: Option<Time> = .None`, `attachments: Vec<Attachment> = []`, `embeds: Vec<Embed> = []`
- `Snapshot`: `message: SnapshotMessage`
- `SnapshotMessage`: `content: str = ""`, `timestamp: Option<Time> = .None`, `edited_timestamp: Option<Time> = .None`, `attachments: Vec<Attachment> = []`, `embeds: Vec<Embed> = []`, `sticker_items: Vec<StickerItem> = []`, `flags: u64 = 0`
- `ComponentType`: `Row`, `Button`, `TextMenu`, `TextInput`, `UserMenu`, `RoleMenu`, `PeopleMenu`, `ChannelMenu`, `Section`, `Text`, `Thumbnail`, `Gallery`, `File`, `Separator`, `Box`, `Label`, `Upload`, `Radio`, `Checkboxes`, `Checkbox`, `Fold`, `More`, `MoreItem`, `Color`, `Unknown(u64)`
- `Component`: `r#type: ComponentType`, `id: u64 = 0`, `custom_id: str = ""`, `label: str = ""`, `content: str = ""`, `url: str = ""`, `style: u64 = 0`, `disabled: bool = false`, `components: Vec<Component> = []`
- `PollText`: `text: Option<str> = .None`, `emoji: Option<Emoji> = .None`
- `PollAnswer`: `answer_id: u64 = 0`, `poll_media: PollText = PollText {}`
- `AnswerCount`: `id: u64`, `count: u64 = 0`, `me_voted: bool = false`
- `PollResults`: `is_finalized: bool = false`, `answer_counts: Vec<AnswerCount> = []`
- `Poll`: `question: PollText = PollText {}`, `answers: Vec<PollAnswer> = []`, `expiry: Option<Time> = .None`, `allow_multiselect: bool = false`, `results: Option<PollResults> = .None`
