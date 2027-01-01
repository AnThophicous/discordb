# Diagnosis

Three ways to know how a bot is, from outside and from inside.

## `discordb doctor`

It looks at, in this order:

| Check | What can be wrong |
|---|---|
| Blood | It isn't installed |
| Code | The bot was never built, or the code changed after that |
| Settings | `discord.toml` has a wrong value or an unknown name |
| Token | It is missing, or it isn't the token of a bot |
| Secrets | Other users can read `.env`, or git would publish it |
| Discord | The token is refused, or Discord can't be reached |
| Commands | An Interactions Endpoint URL takes them away, they aren't registered yet, or they have no description |
| Invite | The portal doesn't let people add the bot |
| Servers | The bot is in none |
| Intents | One that the bot needs is off |
| Sessions | The bot started so many times today that few starts are left |

Each thing it finds comes with what to do. `--fix` repairs the files. `--json` is for other programs. It ends with 1 when something keeps the bot from working.

## `discordb status`

The running bot writes its health in `.discordb/health.json` every ten seconds, and `discordb status` shows it: servers, latency, events, requests, warnings, the last 20 problems. It ends with 1 when the bot isn't running, which makes it useful to whatever watches your computer.

## From the code

```blood
let h = discordb.health()
ctx.whisper("Online: ${h.is_online()}. ${h.events.handled} events, ${h.events.failed} failures, ${h.latency_ms()} ms.")?
```

The checks of the doctor are a function too, for programs of your own:

```blood
namespace my_checks

pub fn main() -> u8 {
    provide { tls.awslc.Sys, tls.awslc.Live, discordb.Live } {
        let checks = discordb.diagnose()
        for c in checks { if c.verdict != .Good { std.sys.Stdio.eprintln("${c.name}: ${c.found}. ${c.fix}") } }
        if checks.any({ c => c.verdict == .Bad }) { 1 } else { 0 }
    }
}
```
