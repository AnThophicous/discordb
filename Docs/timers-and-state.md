# Timers and remembering things

## Timers

```blood
fn good_morning() needs { discordb.Tools } fails { discordb.Error } {
    let channel = discordb.ChannelId.new(1_234_567_890)
    let _ = channel.send("One more hour went by.")?
}
```

```blood
on.every(std.time.seconds(3600), good_morning)?
```

The first time is one period after the bot starts. When the function fails, the error goes to the log and the timer goes on. `discordb add task good-morning` writes both pieces.

`on.start` runs something [once](events.md#when-the-bot-starts).

## Remembering while the bot runs

`src/routes.blood` is a list that discordb reads again for each event, so a variable there doesn't last. What has to last goes in a service.

```blood
shareable service Score {
    fn add(who: discordb.UserId) -> u64;
}

layer Score.Live: Score {
    let points: std.sync.Mutex<Map<str, u64>> = std.sync.Mutex.new(Map.new())

    fn add(who: discordb.UserId) -> u64 {
        points.with { mut p => {
            let now = (p.get_cloned("$who") ?? 0) + 1
            p.insert("$who", now)
            now
        } }
    }
}

@derive(discordb.Command)
@discordb.Command(description: "Get a point")
struct Point {}

fn Point.run(_: Point, ctx: discordb.Context) needs { discordb.Tools, Score } fails { discordb.Error } {
    ctx.reply("You have ${Score.add(ctx.user.id)} points.")?
}
```

The command asks for `Score` after `discordb.Tools`. Ask for it in `routes` too, and hand it over in `src/main.blood`:

```blood
namespace my_bot

pub fn main() -> u8 {
    provide { tls.awslc.Sys, tls.awslc.Live, discordb.Live, Score.Live } {
        discordb.run { mut on => try routes(mut on) }
    }
}
```

`std.sync.Mutex` keeps two commands that run at the same time from stepping on each other.

## Remembering after it stops

Write a file, with `std.sys.Fs`, which `discordb.Tools` already has.

```blood
std.sys.Fs.write_atomic("notes.txt", "the last thing someone said") catch { e =>
    fail discordb.because("saving the notes", e.kind.message())
}
```

`write_atomic` never leaves half a file, even if the computer stops in the middle.
