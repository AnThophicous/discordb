# The bot

Starting, stopping, the log, secrets and diagnosis.

## Run

**`discordb.run(routes: (mut Router) -> Result<(), Error>) -> u8`**  
Reads the settings and the token, connects, and answers until the bot is told to stop.

## Bot

**`discordb.health() -> Health`**  
How the bot is doing now: connection, latency, events, requests, warnings and problems.

**`discordb.log(text: str)`**  
Writes a line in the log.

**`discordb.warn(text: str)`**  
Writes a warning in the log.

**`discordb.debug(text: str)`**  
Writes a line that only shows with `level = "debug"`.

**`discordb.stop()`**  
Stops the bot after it finishes what it is doing.

**`discordb.appear(presence: Presence)`**  
Changes the status and the activity while the bot runs.

## Router

**`on.command(run: (C, Context) -> () fails E)`** †  
Answers a command with a function.

**`on.action(run: (A, Context) -> () fails E)`** †  
Answers a button or a menu.

**`on.form(run: (F, Context) -> () fails E)`** †  
Receives a form.

**`on.suggest(command: str, option: str, find: (str) -> Vec<Choice> fails E)`** †  
Suggests values while a person types an option.

**`on.event(run: (T) -> () fails E)`** †  
Hears something that happens on Discord.

**`on.every(span: std.time.Duration, run: () -> () fails E)`** †  
Runs a function again and again, every second at most.

**`on.start(run: () -> () fails E)`** †  
Runs a function once, when the bot is connected.

## Secrets

**`discordb.secret(name: str) -> str`** †  
Reads a value of yours from the environment or from `.env`.

**`discordb.write_secret(path: str, text: str)`** †  
Writes a file that only the user of the computer can read.

**`discordb.with_secret(env: str, name: str, value: str) -> str`**  
Puts a value in the text of a `.env`, in place of the older one.

## Health

**`health.is_online() -> bool`**  
Says whether every shard is connected.

**`health.latency_ms() -> u64`**  
The time a heartbeat takes to come back, in the slowest shard.

## Diagnose

**`discordb.BotPlan.read(json: str) -> BotPlan`** †  
Reads what a bot says about itself when it runs with `DISCORDB_TASK=describe`.

**`discordb.privileged_switches(flags: u64, intents: u64) -> Vec<PrivilegedSwitch>`**  
The three privileged intents: which are on and which the bot needs.

**`discordb.turn_on_switches(names: Vec<Intent>) -> Application`** †  
Turns privileged intents on in the portal, in bots of under 10,000 users.

**`discordb.invite_url(id: ApplicationId, permissions: Permissions) -> str`**  
The address that adds the bot to a server with these permissions.

**`discordb.Settings.parse(text: str) -> Settings`** †  
Reads the text of a discord.toml.

**`discordb.check_token(raw: str) -> str`** †  
Says whether a text has the shape of a token, and cleans what is around it.

**`discordb.use_token(token: str)`** †  
Signs the requests with this token. Only for programs that aren't a running bot.

**`discordb.saved_token(settings: Settings) -> str`** †  
Finds the token in the environment or in `.env`.

**`discordb.diagnose(plan: Option<BotPlan> = .None) -> Vec<Check>`**  
Runs the checks of `discordb doctor` and returns what it found.

## Error

**`discordb.sorry(text: str) -> Error`**  
An error whose text is shown to the person who used the command, and that the log leaves out.

**`discordb.because(doing: str, why: E) -> Error`**  
Puts what the bot was doing before an error, for the log.

**`error.code() -> str`**  
The code of the error, such as `D204`.

**`error.discord_code() -> u64`**  
The number Discord gave, such as 10008, or 0.

**`error.is_temporary() -> bool`**  
Says whether trying again later can work.

## Intents

**`intent.bit() -> u64`**  
The position of the intent in the number Discord uses.

## Types

- `Status`: `.Online`, `.Idle`, `.Dnd`, `.Invisible`
- `Activity`: `Playing(str)`, `Listening(str)`, `Watching(str)`, `Competing(str)`, `Streaming { what: str, url: str }`, `Custom(str)`
- `Presence`: `status: Status = .Online`, `activity: Option<Activity> = .None`
- `Settings`: `bot: Identity = Identity {}`, `token_env: str = "DISCORD_TOKEN"`, `presence: Presence = Presence {}`, `commands: CommandSettings = CommandSettings {}`, `extra_intents: Vec<str> = []`, `show_warnings: bool = false`, `logs: LogSettings = LogSettings {}`, `replies: ReplySettings = ReplySettings {}`, `limits: Limits = Limits {}`, `health_file: str = ".discordb/health.json"`
- `Identity`: `name: str = "bot"`, `version: str = "0.1.0"`, `license: str = ""`, `description: str = ""`, `authors: Vec<str> = []`, `repository: str = ""`
- `CommandSettings`: `sync: bool = true`, `guild: Option<GuildId> = .None`
- `LogSettings`: `level: Level = .Info`, `console: bool = true`, `file: str = ""`, `max_mb: u64 = 10`, `keep: u64 = 5`
- `ReplySettings`: `auto_defer: bool = true`, `error: str = "Something went wrong."`, `done: str = "Done."`, `gone: str = "This isn't available any more."`, `cooldown: str = "Try again in {seconds} seconds."`
- `Limits`: `workers: u64 = 16`, `queue: u64 = 10_000`, `patience_ms: u64 = 60_000`, `closing_ms: u64 = 10_000`, `shards: u64 = 0`
- `Level`: `.Debug`, `.Info`, `.Warn`, `.Error`
- `Warning`: `code: str`, `text: str`, `fix: str`
- `ShardState`: `.Waiting`, `.Connecting`, `.Online`, `.Returning`, `.Closed`
- `ShardHealth`: `id: u64`, `state: ShardState = .Waiting`, `latency_ms: u64 = 0`, `breaks: u64 = 0`
- `EventCounts`: `received: u64 = 0`, `wanted: u64 = 0`, `handled: u64 = 0`, `failed: u64 = 0`, `dropped: u64 = 0`, `slowest_ms: u64 = 0`
- `Health`: `name: str = ""`, `version: str = ""`, `started_ms: u64 = 0`, `written_ms: u64 = 0`, `stopped: bool = false`, `servers: u64 = 0`, `shards: Vec<ShardHealth> = []`, `events: EventCounts = EventCounts {}`, `requests: RequestCounts = RequestCounts {}`, `warnings: Vec<Warning> = []`, `problems: Vec<str> = []`
- `Verdict`: `.Good`, `.Careful`, `.Bad`
- `Check`: `name: str`, `verdict: Verdict`, `found: str`, `fix: str = ""`
- `PlannedCommand`: `name: str`, `description: str = ""`, `r#type: CommandType = .Slash`
- `BotPlan`: `version: str = ""`, `commands: Vec<PlannedCommand> = []`, `actions: Vec<str> = []`, `forms: Vec<str> = []`, `events: Vec<str> = []`, `intents: u64 = 0`, `permissions: Permissions = Permissions {}`, `timers: u64 = 0`
- `PrivilegedSwitch`: `intent: Intent`, `name: str`, `on: bool`, `needed: bool`
- `Error`: `NoToken`, `BadToken`, `Settings(str)`, `Invalid(str)`, `Refused {, status: u16,, code: u64,, message: str,, request: str,, }`, `Limited { wait_ms: u64, request: str }`, `Network(str)`, `Unavailable { status: u16, request: str }`, `Unexpected(str)`, `Gateway { code: u16 }`, `StartsUsedUp { reset_ms: u64 }`, `Commands(str)`, `Because { doing: str, why: str }`, `Sorry(str)`
- `Intent`: `.Guilds`, `.GuildMembers`, `.GuildModeration`, `.GuildExpressions`, `.GuildIntegrations`, `.GuildWebhooks`, `.GuildInvites`, `.GuildVoiceStates`, `.GuildPresences`, `.GuildMessages`, `.GuildMessageReactions`, `.GuildMessageTyping`, `.DirectMessages`, `.DirectMessageReactions`, `.DirectMessageTyping`, `.MessageContent`, `.GuildScheduledEvents`, `.AutoModerationConfiguration`, `.AutoModerationExecution`, `.GuildMessagePolls`, `.DirectMessagePolls`
