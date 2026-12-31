# Rotas do Discord

As 250 operações abaixo vêm da [especificação v10](https://github.com/discord/discord-api-spec/blob/860a27080be053cf05dc1a7f810eec5e0631ef43/specs/openapi.json).
O arquivo é gerado por `python3 tools/generate_routes.py`.

Use `discord_bot.Routes` para montar a requisição. Adicione parâmetros de consulta com `.param("limit", "10")`.
As operações OAuth2 exigem autorização de usuário e ficam bloqueadas pelo cliente de bot.
Cada operação continua sujeita às permissões, aos escopos e aos limites impostos pelo Discord.

| Método | Endpoint | Função | Autorização | Corpo |
| --- | --- | --- | --- | --- |
| GET | `/applications/@me` | `get_my_application()` | Bot | — |
| PATCH | `/applications/@me` | `update_my_application(body: str)` | Bot | JSON |
| GET | `/applications/{application_id}` | `get_application(application_id: str)` | Bot | — |
| PATCH | `/applications/{application_id}` | `update_application(application_id: str, body: str)` | Bot | JSON |
| GET | `/applications/{application_id}/activity-instances/{instance_id}` | `applications_get_activity_instance(application_id: str, instance_id: str)` | Bot | — |
| POST | `/applications/{application_id}/attachment` | `upload_application_attachment(application_id: str, move file: Upload)` | Bot | multipart |
| GET | `/applications/{application_id}/commands` | `list_application_commands(application_id: str)` | Bot | — |
| PUT | `/applications/{application_id}/commands` | `bulk_set_application_commands(application_id: str, body: str)` | Bot | JSON |
| POST | `/applications/{application_id}/commands` | `create_application_command(application_id: str, body: str)` | Bot | JSON |
| GET | `/applications/{application_id}/commands/{command_id}` | `get_application_command(application_id: str, command_id: str)` | Bot | — |
| DELETE | `/applications/{application_id}/commands/{command_id}` | `delete_application_command(application_id: str, command_id: str)` | Bot | — |
| PATCH | `/applications/{application_id}/commands/{command_id}` | `update_application_command(application_id: str, command_id: str, body: str)` | Bot | JSON |
| GET | `/applications/{application_id}/emojis` | `list_application_emojis(application_id: str)` | Bot | — |
| POST | `/applications/{application_id}/emojis` | `create_application_emoji(application_id: str, body: str)` | Bot | JSON |
| GET | `/applications/{application_id}/emojis/{emoji_id}` | `get_application_emoji(application_id: str, emoji_id: str)` | Bot | — |
| DELETE | `/applications/{application_id}/emojis/{emoji_id}` | `delete_application_emoji(application_id: str, emoji_id: str)` | Bot | — |
| PATCH | `/applications/{application_id}/emojis/{emoji_id}` | `update_application_emoji(application_id: str, emoji_id: str, body: str)` | Bot | JSON |
| GET | `/applications/{application_id}/entitlements` | `get_entitlements(application_id: str)` | Bot | — |
| POST | `/applications/{application_id}/entitlements` | `create_entitlement(application_id: str, body: str)` | Bot | JSON |
| GET | `/applications/{application_id}/entitlements/{entitlement_id}` | `get_entitlement(application_id: str, entitlement_id: str)` | Bot | — |
| DELETE | `/applications/{application_id}/entitlements/{entitlement_id}` | `delete_entitlement(application_id: str, entitlement_id: str)` | Bot | — |
| POST | `/applications/{application_id}/entitlements/{entitlement_id}/consume` | `consume_entitlement(application_id: str, entitlement_id: str)` | Bot | — |
| GET | `/applications/{application_id}/guilds/{guild_id}/commands` | `list_guild_application_commands(application_id: str, guild_id: str)` | Bot | — |
| PUT | `/applications/{application_id}/guilds/{guild_id}/commands` | `bulk_set_guild_application_commands(application_id: str, guild_id: str, body: str)` | Bot | JSON |
| POST | `/applications/{application_id}/guilds/{guild_id}/commands` | `create_guild_application_command(application_id: str, guild_id: str, body: str)` | Bot | JSON |
| GET | `/applications/{application_id}/guilds/{guild_id}/commands/permissions` | `list_guild_application_command_permissions(application_id: str, guild_id: str)` | Bot | — |
| GET | `/applications/{application_id}/guilds/{guild_id}/commands/{command_id}` | `get_guild_application_command(application_id: str, guild_id: str, command_id: str)` | Bot | — |
| DELETE | `/applications/{application_id}/guilds/{guild_id}/commands/{command_id}` | `delete_guild_application_command(application_id: str, guild_id: str, command_id: str)` | Bot | — |
| PATCH | `/applications/{application_id}/guilds/{guild_id}/commands/{command_id}` | `update_guild_application_command(path: GuildCommandPath, body: str)` | Bot | JSON |
| GET | `/applications/{application_id}/guilds/{guild_id}/commands/{command_id}/permissions` | `get_guild_application_command_permissions(application_id: str, guild_id: str, command_id: str)` | Bot | — |
| PUT | `/applications/{application_id}/guilds/{guild_id}/commands/{command_id}/permissions` | `set_guild_application_command_permissions(path: GuildCommandPath, body: str)` | Bot | JSON |
| GET | `/applications/{application_id}/role-connections/metadata` | `get_application_role_connections_metadata(application_id: str)` | Bot | — |
| PUT | `/applications/{application_id}/role-connections/metadata` | `update_application_role_connections_metadata(application_id: str, body: str)` | Bot | JSON |
| GET | `/channels/{channel_id}` | `get_channel(channel_id: str)` | Bot | — |
| DELETE | `/channels/{channel_id}` | `delete_channel(channel_id: str)` | Bot | — |
| PATCH | `/channels/{channel_id}` | `update_channel(channel_id: str, body: str)` | Bot | JSON |
| POST | `/channels/{channel_id}/followers` | `follow_channel(channel_id: str, body: str)` | Bot | JSON |
| GET | `/channels/{channel_id}/invites` | `list_channel_invites(channel_id: str)` | Bot | — |
| POST | `/channels/{channel_id}/invites` | `create_channel_invite(channel_id: str, body: str)` | Bot | JSON ou multipart |
| GET | `/channels/{channel_id}/messages` | `list_messages(channel_id: str)` | Bot | — |
| POST | `/channels/{channel_id}/messages` | `create_message(channel_id: str, body: str)` | Bot | JSON ou multipart |
| POST | `/channels/{channel_id}/messages/bulk-delete` | `bulk_delete_messages(channel_id: str, body: str)` | Bot | JSON |
| GET | `/channels/{channel_id}/messages/pins` | `list_pins(channel_id: str)` | Bot | — |
| PUT | `/channels/{channel_id}/messages/pins/{message_id}` | `create_pin(channel_id: str, message_id: str)` | Bot | — |
| DELETE | `/channels/{channel_id}/messages/pins/{message_id}` | `delete_pin(channel_id: str, message_id: str)` | Bot | — |
| GET | `/channels/{channel_id}/messages/{message_id}` | `get_message(channel_id: str, message_id: str)` | Bot | — |
| DELETE | `/channels/{channel_id}/messages/{message_id}` | `delete_message(channel_id: str, message_id: str)` | Bot | — |
| PATCH | `/channels/{channel_id}/messages/{message_id}` | `update_message(channel_id: str, message_id: str, body: str)` | Bot | JSON ou multipart |
| POST | `/channels/{channel_id}/messages/{message_id}/crosspost` | `crosspost_message(channel_id: str, message_id: str)` | Bot | — |
| DELETE | `/channels/{channel_id}/messages/{message_id}/reactions` | `delete_all_message_reactions(channel_id: str, message_id: str)` | Bot | — |
| GET | `/channels/{channel_id}/messages/{message_id}/reactions/{emoji_name}` | `list_message_reactions_by_emoji(channel_id: str, message_id: str, emoji_name: str)` | Bot | — |
| DELETE | `/channels/{channel_id}/messages/{message_id}/reactions/{emoji_name}` | `delete_all_message_reactions_by_emoji(channel_id: str, message_id: str, emoji_name: str)` | Bot | — |
| PUT | `/channels/{channel_id}/messages/{message_id}/reactions/{emoji_name}/@me` | `add_my_message_reaction(channel_id: str, message_id: str, emoji_name: str)` | Bot | — |
| DELETE | `/channels/{channel_id}/messages/{message_id}/reactions/{emoji_name}/@me` | `delete_my_message_reaction(channel_id: str, message_id: str, emoji_name: str)` | Bot | — |
| DELETE | `/channels/{channel_id}/messages/{message_id}/reactions/{emoji_name}/{user_id}` | `delete_user_message_reaction(path: ReactionPath)` | Bot | — |
| POST | `/channels/{channel_id}/messages/{message_id}/threads` | `create_thread_from_message(channel_id: str, message_id: str, body: str)` | Bot | JSON |
| GET | `/channels/{channel_id}/permissions/member/{user_id}` | `get_channel_member_permissions(channel_id: str, user_id: str)` | Bot | — |
| GET | `/channels/{channel_id}/permissions/role/{role_id}` | `get_channel_role_permissions(channel_id: str, role_id: str)` | Bot | — |
| PUT | `/channels/{channel_id}/permissions/{overwrite_id}` | `set_channel_permission_overwrite(channel_id: str, overwrite_id: str, body: str)` | Bot | JSON |
| DELETE | `/channels/{channel_id}/permissions/{overwrite_id}` | `delete_channel_permission_overwrite(channel_id: str, overwrite_id: str)` | Bot | — |
| GET | `/channels/{channel_id}/pins` | `deprecated_list_pins(channel_id: str)` | Bot | — |
| PUT | `/channels/{channel_id}/pins/{message_id}` | `deprecated_create_pin(channel_id: str, message_id: str)` | Bot | — |
| DELETE | `/channels/{channel_id}/pins/{message_id}` | `deprecated_delete_pin(channel_id: str, message_id: str)` | Bot | — |
| GET | `/channels/{channel_id}/polls/{message_id}/answers/{answer_id}` | `get_answer_voters(channel_id: str, message_id: str, answer_id: str)` | Bot | — |
| POST | `/channels/{channel_id}/polls/{message_id}/expire` | `poll_expire(channel_id: str, message_id: str)` | Bot | — |
| PUT | `/channels/{channel_id}/recipients/{user_id}` | `add_group_dm_user(channel_id: str, user_id: str, body: str)` | Bot | JSON |
| DELETE | `/channels/{channel_id}/recipients/{user_id}` | `delete_group_dm_user(channel_id: str, user_id: str)` | Bot | — |
| POST | `/channels/{channel_id}/send-soundboard-sound` | `send_soundboard_sound(channel_id: str, body: str)` | Bot | JSON |
| GET | `/channels/{channel_id}/thread-members` | `list_thread_members(channel_id: str)` | Bot | — |
| PUT | `/channels/{channel_id}/thread-members/@me` | `join_thread(channel_id: str)` | Bot | — |
| DELETE | `/channels/{channel_id}/thread-members/@me` | `leave_thread(channel_id: str)` | Bot | — |
| GET | `/channels/{channel_id}/thread-members/{user_id}` | `get_thread_member(channel_id: str, user_id: str)` | Bot | — |
| PUT | `/channels/{channel_id}/thread-members/{user_id}` | `add_thread_member(channel_id: str, user_id: str)` | Bot | — |
| DELETE | `/channels/{channel_id}/thread-members/{user_id}` | `delete_thread_member(channel_id: str, user_id: str)` | Bot | — |
| POST | `/channels/{channel_id}/threads` | `create_thread(channel_id: str, body: str)` | Bot | JSON ou multipart |
| GET | `/channels/{channel_id}/threads/archived/private` | `list_private_archived_threads(channel_id: str)` | Bot | — |
| GET | `/channels/{channel_id}/threads/archived/public` | `list_public_archived_threads(channel_id: str)` | Bot | — |
| GET | `/channels/{channel_id}/threads/search` | `thread_search(channel_id: str)` | Bot | — |
| POST | `/channels/{channel_id}/typing` | `trigger_typing_indicator(channel_id: str)` | Bot | — |
| GET | `/channels/{channel_id}/users/@me/threads/archived/private` | `list_my_private_archived_threads(channel_id: str)` | Bot | — |
| PUT | `/channels/{channel_id}/voice-status` | `update_voice_channel_status(channel_id: str, body: str)` | Bot | JSON |
| GET | `/channels/{channel_id}/webhooks` | `list_channel_webhooks(channel_id: str)` | Bot | — |
| POST | `/channels/{channel_id}/webhooks` | `create_webhook(channel_id: str, body: str)` | Bot | JSON |
| GET | `/gateway` | `get_gateway()` | Public | — |
| GET | `/gateway/bot` | `get_bot_gateway()` | Bot | — |
| GET | `/guilds/templates/{code}` | `get_guild_template(code: str)` | Public | — |
| GET | `/guilds/{guild_id}` | `get_guild(guild_id: str)` | Bot | — |
| PATCH | `/guilds/{guild_id}` | `update_guild(guild_id: str, body: str)` | Bot | JSON |
| GET | `/guilds/{guild_id}/audit-logs` | `list_guild_audit_log_entries(guild_id: str)` | Bot | — |
| GET | `/guilds/{guild_id}/auto-moderation/rules` | `list_auto_moderation_rules(guild_id: str)` | Bot | — |
| POST | `/guilds/{guild_id}/auto-moderation/rules` | `create_auto_moderation_rule(guild_id: str, body: str)` | Bot | JSON |
| GET | `/guilds/{guild_id}/auto-moderation/rules/{rule_id}` | `get_auto_moderation_rule(guild_id: str, rule_id: str)` | Bot | — |
| DELETE | `/guilds/{guild_id}/auto-moderation/rules/{rule_id}` | `delete_auto_moderation_rule(guild_id: str, rule_id: str)` | Bot | — |
| PATCH | `/guilds/{guild_id}/auto-moderation/rules/{rule_id}` | `update_auto_moderation_rule(guild_id: str, rule_id: str, body: str)` | Bot | JSON |
| GET | `/guilds/{guild_id}/bans` | `list_guild_bans(guild_id: str)` | Bot | — |
| GET | `/guilds/{guild_id}/bans/{user_id}` | `get_guild_ban(guild_id: str, user_id: str)` | Bot | — |
| PUT | `/guilds/{guild_id}/bans/{user_id}` | `ban_user_from_guild(guild_id: str, user_id: str, body: str)` | Bot | JSON |
| DELETE | `/guilds/{guild_id}/bans/{user_id}` | `unban_user_from_guild(guild_id: str, user_id: str, body: str)` | Bot | JSON |
| POST | `/guilds/{guild_id}/bulk-ban` | `bulk_ban_users_from_guild(guild_id: str, body: str)` | Bot | JSON |
| GET | `/guilds/{guild_id}/channels` | `list_guild_channels(guild_id: str)` | Bot | — |
| POST | `/guilds/{guild_id}/channels` | `create_guild_channel(guild_id: str, body: str)` | Bot | JSON |
| PATCH | `/guilds/{guild_id}/channels` | `bulk_update_guild_channels(guild_id: str, body: str)` | Bot | JSON |
| GET | `/guilds/{guild_id}/emojis` | `list_guild_emojis(guild_id: str)` | Bot | — |
| POST | `/guilds/{guild_id}/emojis` | `create_guild_emoji(guild_id: str, body: str)` | Bot | JSON |
| GET | `/guilds/{guild_id}/emojis/{emoji_id}` | `get_guild_emoji(guild_id: str, emoji_id: str)` | Bot | — |
| DELETE | `/guilds/{guild_id}/emojis/{emoji_id}` | `delete_guild_emoji(guild_id: str, emoji_id: str)` | Bot | — |
| PATCH | `/guilds/{guild_id}/emojis/{emoji_id}` | `update_guild_emoji(guild_id: str, emoji_id: str, body: str)` | Bot | JSON |
| PUT | `/guilds/{guild_id}/incident-actions` | `update_guild_incident_actions(guild_id: str, body: str)` | Bot | JSON |
| GET | `/guilds/{guild_id}/integrations` | `list_guild_integrations(guild_id: str)` | Bot | — |
| DELETE | `/guilds/{guild_id}/integrations/{integration_id}` | `delete_guild_integration(guild_id: str, integration_id: str)` | Bot | — |
| GET | `/guilds/{guild_id}/invites` | `list_guild_invites(guild_id: str)` | Bot | — |
| GET | `/guilds/{guild_id}/members` | `list_guild_members(guild_id: str)` | Bot | — |
| PATCH | `/guilds/{guild_id}/members/@me` | `update_my_guild_member(guild_id: str, body: str)` | Bot | JSON |
| GET | `/guilds/{guild_id}/members/search` | `search_guild_members(guild_id: str, query: str)` | Bot | — |
| GET | `/guilds/{guild_id}/members/{user_id}` | `get_guild_member(guild_id: str, user_id: str)` | Bot | — |
| PUT | `/guilds/{guild_id}/members/{user_id}` | `add_guild_member(guild_id: str, user_id: str, body: str)` | Bot | JSON |
| DELETE | `/guilds/{guild_id}/members/{user_id}` | `delete_guild_member(guild_id: str, user_id: str)` | Bot | — |
| PATCH | `/guilds/{guild_id}/members/{user_id}` | `update_guild_member(guild_id: str, user_id: str, body: str)` | Bot | JSON |
| PUT | `/guilds/{guild_id}/members/{user_id}/roles/{role_id}` | `add_guild_member_role(guild_id: str, user_id: str, role_id: str)` | Bot | — |
| DELETE | `/guilds/{guild_id}/members/{user_id}/roles/{role_id}` | `delete_guild_member_role(guild_id: str, user_id: str, role_id: str)` | Bot | — |
| GET | `/guilds/{guild_id}/messages/search` | `guild_search(guild_id: str)` | Bot | — |
| GET | `/guilds/{guild_id}/new-member-welcome` | `get_guild_new_member_welcome(guild_id: str)` | Bot | — |
| GET | `/guilds/{guild_id}/onboarding` | `get_guilds_onboarding(guild_id: str)` | Bot | — |
| PUT | `/guilds/{guild_id}/onboarding` | `put_guilds_onboarding(guild_id: str, body: str)` | Bot | JSON |
| GET | `/guilds/{guild_id}/permissions/member/{user_id}` | `get_guild_member_permissions(guild_id: str, user_id: str)` | Bot | — |
| GET | `/guilds/{guild_id}/permissions/role/{role_id}` | `get_guild_role_permissions(guild_id: str, role_id: str)` | Bot | — |
| GET | `/guilds/{guild_id}/preview` | `get_guild_preview(guild_id: str)` | Bot | — |
| GET | `/guilds/{guild_id}/prune` | `preview_prune_guild(guild_id: str)` | Bot | — |
| POST | `/guilds/{guild_id}/prune` | `prune_guild(guild_id: str, body: str)` | Bot | JSON |
| GET | `/guilds/{guild_id}/regions` | `list_guild_voice_regions(guild_id: str)` | Bot | — |
| GET | `/guilds/{guild_id}/requests` | `get_guild_join_requests(guild_id: str)` | Bot | — |
| PATCH | `/guilds/{guild_id}/requests/{request_id}` | `action_guild_join_request(guild_id: str, request_id: str, body: str)` | Bot | JSON |
| GET | `/guilds/{guild_id}/roles` | `list_guild_roles(guild_id: str)` | Bot | — |
| POST | `/guilds/{guild_id}/roles` | `create_guild_role(guild_id: str, body: str)` | Bot | JSON |
| PATCH | `/guilds/{guild_id}/roles` | `bulk_update_guild_roles(guild_id: str, body: str)` | Bot | JSON |
| GET | `/guilds/{guild_id}/roles/member-counts` | `guild_role_member_counts(guild_id: str)` | Bot | — |
| GET | `/guilds/{guild_id}/roles/{role_id}` | `get_guild_role(guild_id: str, role_id: str)` | Bot | — |
| DELETE | `/guilds/{guild_id}/roles/{role_id}` | `delete_guild_role(guild_id: str, role_id: str)` | Bot | — |
| PATCH | `/guilds/{guild_id}/roles/{role_id}` | `update_guild_role(guild_id: str, role_id: str, body: str)` | Bot | JSON |
| GET | `/guilds/{guild_id}/scheduled-events` | `list_guild_scheduled_events(guild_id: str)` | Bot | — |
| POST | `/guilds/{guild_id}/scheduled-events` | `create_guild_scheduled_event(guild_id: str, body: str)` | Bot | JSON |
| GET | `/guilds/{guild_id}/scheduled-events/{guild_scheduled_event_id}` | `get_guild_scheduled_event(guild_id: str, guild_scheduled_event_id: str)` | Bot | — |
| DELETE | `/guilds/{guild_id}/scheduled-events/{guild_scheduled_event_id}` | `delete_guild_scheduled_event(guild_id: str, guild_scheduled_event_id: str)` | Bot | — |
| PATCH | `/guilds/{guild_id}/scheduled-events/{guild_scheduled_event_id}` | `update_guild_scheduled_event(guild_id: str, guild_scheduled_event_id: str, body: str)` | Bot | JSON |
| POST | `/guilds/{guild_id}/scheduled-events/{guild_scheduled_event_id}/exceptions` | `create_guild_scheduled_event_exception(guild_id: str, guild_scheduled_event_id: str, body: str)` | Bot | JSON |
| DELETE | `/guilds/{guild_id}/scheduled-events/{guild_scheduled_event_id}/exceptions/{exception_id}` | `delete_guild_scheduled_event_exception(guild_id: str, guild_scheduled_event_id: str, exception_id: str)` | Bot | — |
| PATCH | `/guilds/{guild_id}/scheduled-events/{guild_scheduled_event_id}/exceptions/{exception_id}` | `update_guild_scheduled_event_exception(path: EventExceptionPath, body: str)` | Bot | JSON |
| GET | `/guilds/{guild_id}/scheduled-events/{guild_scheduled_event_id}/users` | `list_guild_scheduled_event_users(guild_id: str, guild_scheduled_event_id: str)` | Bot | — |
| GET | `/guilds/{guild_id}/scheduled-events/{guild_scheduled_event_id}/users/counts` | `count_guild_scheduled_event_users(guild_id: str, guild_scheduled_event_id: str)` | Bot | — |
| GET | `/guilds/{guild_id}/scheduled-events/{guild_scheduled_event_id}/{guild_scheduled_event_exception_id}/users` | `list_guild_scheduled_event_exception_users(guild_id: str, guild_scheduled_event_id: str, guild_scheduled_event_exception_id: str)` | Bot | — |
| GET | `/guilds/{guild_id}/soundboard-sounds` | `list_guild_soundboard_sounds(guild_id: str)` | Bot | — |
| POST | `/guilds/{guild_id}/soundboard-sounds` | `create_guild_soundboard_sound(guild_id: str, body: str)` | Bot | JSON |
| GET | `/guilds/{guild_id}/soundboard-sounds/{sound_id}` | `get_guild_soundboard_sound(guild_id: str, sound_id: str)` | Bot | — |
| DELETE | `/guilds/{guild_id}/soundboard-sounds/{sound_id}` | `delete_guild_soundboard_sound(guild_id: str, sound_id: str)` | Bot | — |
| PATCH | `/guilds/{guild_id}/soundboard-sounds/{sound_id}` | `update_guild_soundboard_sound(guild_id: str, sound_id: str, body: str)` | Bot | JSON |
| GET | `/guilds/{guild_id}/stickers` | `list_guild_stickers(guild_id: str)` | Bot | — |
| POST | `/guilds/{guild_id}/stickers` | `create_guild_sticker(guild_id: str, move file: Upload, name: str, tags: str, description: str)` | Bot | multipart |
| GET | `/guilds/{guild_id}/stickers/{sticker_id}` | `get_guild_sticker(guild_id: str, sticker_id: str)` | Bot | — |
| DELETE | `/guilds/{guild_id}/stickers/{sticker_id}` | `delete_guild_sticker(guild_id: str, sticker_id: str)` | Bot | — |
| PATCH | `/guilds/{guild_id}/stickers/{sticker_id}` | `update_guild_sticker(guild_id: str, sticker_id: str, body: str)` | Bot | JSON |
| GET | `/guilds/{guild_id}/templates` | `list_guild_templates(guild_id: str)` | Bot | — |
| POST | `/guilds/{guild_id}/templates` | `create_guild_template(guild_id: str, body: str)` | Bot | JSON |
| PUT | `/guilds/{guild_id}/templates/{code}` | `sync_guild_template(guild_id: str, code: str)` | Bot | — |
| DELETE | `/guilds/{guild_id}/templates/{code}` | `delete_guild_template(guild_id: str, code: str)` | Bot | — |
| PATCH | `/guilds/{guild_id}/templates/{code}` | `update_guild_template(guild_id: str, code: str, body: str)` | Bot | JSON |
| GET | `/guilds/{guild_id}/threads/active` | `get_active_guild_threads(guild_id: str)` | Bot | — |
| GET | `/guilds/{guild_id}/vanity-url` | `get_guild_vanity_url(guild_id: str)` | Bot | — |
| GET | `/guilds/{guild_id}/voice-states/@me` | `get_self_voice_state(guild_id: str)` | Bot | — |
| PATCH | `/guilds/{guild_id}/voice-states/@me` | `update_self_voice_state(guild_id: str, body: str)` | Bot | JSON |
| GET | `/guilds/{guild_id}/voice-states/{user_id}` | `get_voice_state(guild_id: str, user_id: str)` | Bot | — |
| PATCH | `/guilds/{guild_id}/voice-states/{user_id}` | `update_voice_state(guild_id: str, user_id: str, body: str)` | Bot | JSON |
| GET | `/guilds/{guild_id}/webhooks` | `get_guild_webhooks(guild_id: str)` | Bot | — |
| GET | `/guilds/{guild_id}/welcome-screen` | `get_guild_welcome_screen(guild_id: str)` | Bot | — |
| PATCH | `/guilds/{guild_id}/welcome-screen` | `update_guild_welcome_screen(guild_id: str, body: str)` | Bot | JSON |
| GET | `/guilds/{guild_id}/widget` | `get_guild_widget_settings(guild_id: str)` | Bot | — |
| PATCH | `/guilds/{guild_id}/widget` | `update_guild_widget_settings(guild_id: str, body: str)` | Bot | JSON |
| GET | `/guilds/{guild_id}/widget.json` | `get_guild_widget(guild_id: str)` | Public | — |
| GET | `/guilds/{guild_id}/widget.png` | `get_guild_widget_png(guild_id: str)` | Public | — |
| POST | `/interactions/{interaction_id}/{interaction_token}/callback` | `create_interaction_response(interaction_id: str, interaction_token: str, body: str)` | Public | JSON ou multipart |
| GET | `/invites/{code}` | `invite_resolve(code: str)` | Public | — |
| DELETE | `/invites/{code}` | `invite_revoke(code: str)` | Bot | — |
| GET | `/invites/{code}/target-users` | `get_invite_target_users(code: str)` | Bot | — |
| PUT | `/invites/{code}/target-users` | `update_invite_target_users(code: str, move file: Upload)` | Bot | multipart |
| POST | `/invites/{code}/target-users/bulk-add` | `bulk_add_invite_target_users(code: str, body: str)` | Bot | JSON |
| POST | `/invites/{code}/target-users/bulk-delete` | `bulk_remove_invite_target_users(code: str, body: str)` | Bot | JSON |
| GET | `/invites/{code}/target-users/job-status` | `get_invite_target_users_job_status(code: str)` | Bot | — |
| PUT | `/invites/{code}/target-users/{user_id}` | `add_invite_target_user(code: str, user_id: str)` | Bot | — |
| DELETE | `/invites/{code}/target-users/{user_id}` | `remove_invite_target_user(code: str, user_id: str)` | Bot | — |
| PUT | `/lobbies` | `create_or_join_lobby(body: str)` | Bot | JSON |
| POST | `/lobbies` | `create_lobby(body: str)` | Bot | JSON |
| GET | `/lobbies/{lobby_id}` | `get_lobby(lobby_id: str)` | Bot | — |
| DELETE | `/lobbies/{lobby_id}` | `delete_lobby(lobby_id: str)` | Bot | — |
| PATCH | `/lobbies/{lobby_id}` | `edit_lobby(lobby_id: str, body: str)` | Bot | JSON |
| PATCH | `/lobbies/{lobby_id}/channel-linking` | `edit_lobby_channel_link(lobby_id: str, body: str)` | Bot | JSON |
| DELETE | `/lobbies/{lobby_id}/members/@me` | `leave_lobby(lobby_id: str)` | Bot | — |
| POST | `/lobbies/{lobby_id}/members/@me/invites` | `create_linked_lobby_guild_invite_for_self(lobby_id: str)` | Bot | — |
| POST | `/lobbies/{lobby_id}/members/bulk` | `bulk_update_lobby_members(lobby_id: str, body: str)` | Bot | JSON |
| PUT | `/lobbies/{lobby_id}/members/{user_id}` | `add_lobby_member(lobby_id: str, user_id: str, body: str)` | Bot | JSON |
| DELETE | `/lobbies/{lobby_id}/members/{user_id}` | `delete_lobby_member(lobby_id: str, user_id: str)` | Bot | — |
| POST | `/lobbies/{lobby_id}/members/{user_id}/invites` | `create_linked_lobby_guild_invite_for_user(lobby_id: str, user_id: str)` | Bot | — |
| GET | `/lobbies/{lobby_id}/messages` | `get_lobby_messages(lobby_id: str)` | Bot | — |
| POST | `/lobbies/{lobby_id}/messages` | `create_lobby_message(lobby_id: str, body: str)` | Bot | JSON ou multipart |
| PUT | `/lobbies/{lobby_id}/messages/{message_id}/moderation-metadata` | `update_lobby_message_external_moderation_metadata(lobby_id: str, message_id: str, body: str)` | Bot | JSON ou multipart |
| GET | `/oauth2/@me` | `get_my_oauth2_authorization()` | Bot | — |
| GET | `/oauth2/applications/@me` | `get_my_oauth2_application()` | Bot | — |
| GET | `/oauth2/keys` | `get_public_keys()` | Public | — |
| GET | `/oauth2/userinfo` | `get_openid_connect_userinfo()` | Bot | — |
| PUT | `/partner-sdk/dms/{user_id_1}/{user_id_2}/messages/{message_id}/moderation-metadata` | `update_user_message_external_moderation_metadata(path: UserMessagePath, body: str)` | Bot | JSON ou multipart |
| POST | `/partner-sdk/provisional-accounts/unmerge` | `partner_sdk_unmerge_provisional_account(body: str)` | Public | JSON |
| POST | `/partner-sdk/provisional-accounts/unmerge/bot` | `bot_partner_sdk_unmerge_provisional_account(body: str)` | Bot | JSON |
| POST | `/partner-sdk/token` | `partner_sdk_token(body: str)` | Public | JSON |
| POST | `/partner-sdk/token/bot` | `bot_partner_sdk_token(body: str)` | Bot | JSON |
| GET | `/skus/{sku_id}/subscriptions` | `get_sku_subscriptions(sku_id: str)` | Bot | — |
| GET | `/skus/{sku_id}/subscriptions/{subscription_id}` | `get_sku_subscription(sku_id: str, subscription_id: str)` | Bot | — |
| GET | `/soundboard-default-sounds` | `get_soundboard_default_sounds()` | Bot | — |
| POST | `/stage-instances` | `create_stage_instance(body: str)` | Bot | JSON |
| GET | `/stage-instances/{channel_id}` | `get_stage_instance(channel_id: str)` | Bot | — |
| DELETE | `/stage-instances/{channel_id}` | `delete_stage_instance(channel_id: str)` | Bot | — |
| PATCH | `/stage-instances/{channel_id}` | `update_stage_instance(channel_id: str, body: str)` | Bot | JSON |
| GET | `/sticker-packs` | `list_sticker_packs()` | Public | — |
| GET | `/sticker-packs/{pack_id}` | `get_sticker_pack(pack_id: str)` | Bot | — |
| GET | `/stickers/{sticker_id}` | `get_sticker(sticker_id: str)` | Bot | — |
| GET | `/users/@me` | `get_my_user()` | Bot | — |
| PATCH | `/users/@me` | `update_my_user(body: str)` | Bot | JSON |
| GET | `/users/@me/applications/{application_id}/entitlements` | `get_current_user_application_entitlements(application_id: str)` | OAuth2 | — |
| GET | `/users/@me/applications/{application_id}/role-connection` | `get_application_user_role_connection(application_id: str)` | OAuth2 | — |
| PUT | `/users/@me/applications/{application_id}/role-connection` | `update_application_user_role_connection(application_id: str, body: str)` | OAuth2 | JSON |
| DELETE | `/users/@me/applications/{application_id}/role-connection` | `delete_application_user_role_connection(application_id: str)` | OAuth2 | — |
| POST | `/users/@me/channels` | `create_dm(body: str)` | Bot | JSON |
| GET | `/users/@me/connections` | `list_my_connections()` | Bot | — |
| GET | `/users/@me/guilds` | `list_my_guilds()` | Bot | — |
| DELETE | `/users/@me/guilds/{guild_id}` | `leave_guild(guild_id: str)` | Bot | — |
| GET | `/users/@me/guilds/{guild_id}/member` | `get_my_guild_member(guild_id: str)` | OAuth2 | — |
| GET | `/users/{user_id}` | `get_user(user_id: str)` | Bot | — |
| GET | `/voice/regions` | `list_voice_regions()` | Bot | — |
| GET | `/webhooks/{webhook_id}` | `get_webhook(webhook_id: str)` | Bot | — |
| DELETE | `/webhooks/{webhook_id}` | `delete_webhook(webhook_id: str)` | Bot | — |
| PATCH | `/webhooks/{webhook_id}` | `update_webhook(webhook_id: str, body: str)` | Bot | JSON |
| GET | `/webhooks/{webhook_id}/{webhook_token}` | `get_webhook_by_token(webhook_id: str, webhook_token: str)` | Public | — |
| POST | `/webhooks/{webhook_id}/{webhook_token}` | `execute_webhook(webhook_id: str, webhook_token: str, body: str)` | Public | JSON ou multipart |
| DELETE | `/webhooks/{webhook_id}/{webhook_token}` | `delete_webhook_by_token(webhook_id: str, webhook_token: str)` | Public | — |
| PATCH | `/webhooks/{webhook_id}/{webhook_token}` | `update_webhook_by_token(webhook_id: str, webhook_token: str, body: str)` | Public | JSON |
| POST | `/webhooks/{webhook_id}/{webhook_token}/github` | `execute_github_compatible_webhook(webhook_id: str, webhook_token: str, body: str)` | Public | JSON |
| GET | `/webhooks/{webhook_id}/{webhook_token}/messages/@original` | `get_original_webhook_message(webhook_id: str, webhook_token: str)` | Public | — |
| DELETE | `/webhooks/{webhook_id}/{webhook_token}/messages/@original` | `delete_original_webhook_message(webhook_id: str, webhook_token: str)` | Public | — |
| PATCH | `/webhooks/{webhook_id}/{webhook_token}/messages/@original` | `update_original_webhook_message(webhook_id: str, webhook_token: str, body: str)` | Public | JSON ou multipart |
| GET | `/webhooks/{webhook_id}/{webhook_token}/messages/{message_id}` | `get_webhook_message(webhook_id: str, webhook_token: str, message_id: str)` | Public | — |
| DELETE | `/webhooks/{webhook_id}/{webhook_token}/messages/{message_id}` | `delete_webhook_message(webhook_id: str, webhook_token: str, message_id: str)` | Public | — |
| PATCH | `/webhooks/{webhook_id}/{webhook_token}/messages/{message_id}` | `update_webhook_message(path: WebhookMessagePath, body: str)` | Public | JSON ou multipart |
| POST | `/webhooks/{webhook_id}/{webhook_token}/slack` | `execute_slack_compatible_webhook(webhook_id: str, webhook_token: str, body: str)` | Public | JSON ou multipart |

## Parâmetros agrupados

- `GuildCommandPath { application_id, guild_id, command_id }`
- `ReactionPath { channel_id, message_id, emoji_name, user_id }`
- `EventExceptionPath { guild_id, guild_scheduled_event_id, exception_id }`
- `UserMessagePath { user_id_1, user_id_2, message_id }`
- `WebhookMessagePath { webhook_id, webhook_token, message_id }`
