# Webhooks

Sending messages without being a bot.

**`channel.create_webhook(name: str, ...) -> Webhook`** †  
Creates a webhook in the channel.  
Labels: `avatar: Option<Image> = .None`, `reason: str = ""`.

**`channel.webhooks() -> Vec<Webhook>`** †  
Lists the webhooks of the channel.

**`webhook_id.fetch() -> Webhook`** †  
Reads a webhook.

**`webhook_id.edit(...) -> Webhook`** †  
Changes the name, the avatar or the channel of a webhook.  
Can change: `name: str`, `avatar: Image`, `channel_id: ChannelId`. Labels: `reason: str = ""`.

**`webhook_id.delete(reason: str = "")`** †  
Deletes a webhook.

**`discordb.webhook_from(url: str) -> Webhook`** †  
Makes a webhook from its address. It works without the token of the bot.

**`webhook.send(what: M, ...) -> Message`** †  
Sends a message through the webhook, with another name and avatar if you want.  
Labels: `username: str = ""`, `avatar_url: str = ""`, `thread: Option<ChannelId> = .None`, `new_thread: str = ""`.

**`webhook.message(message: MessageId, thread: Option<ChannelId> = .None) -> Message`** †  
Reads a message that the webhook sent.

**`webhook.edit_message(message: MessageId, what: M, thread: Option<ChannelId> = .None) -> Message`** †  
Changes it.

**`webhook.delete_message(message: MessageId, thread: Option<ChannelId> = .None)`** †  
Deletes it.

**`webhook.fetch() -> Webhook`** †  
Reads the webhook with its own token.

**`webhook.edit(...) -> Webhook`** †  
Changes the webhook with its own token.  
Can change: `name: str`, `avatar: Image`, `channel_id: ChannelId`. Labels: `reason: str = ""`.

**`webhook.delete(reason: str = "")`** †  
Deletes the webhook with its own token.

## Types

- `WebhookOptions`: `avatar: Option<Image> = .None`, `reason: str = ""`
- `WebhookEdit`: `name: str`, `avatar: Image`, `channel_id: ChannelId`, `reason: str = ""`
- `As`: `username: str = ""`, `avatar_url: str = ""`, `thread: Option<ChannelId> = .None`, `new_thread: str = ""`
