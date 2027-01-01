# Forms

A form is a struct that derives `discordb.Form`. Each field is a question, and its type decides what the person sees.

```blood
@derive(Copy, Eq, discordb.Choices)
enum Mood { Happy, Fine, Sad }

@derive(discordb.Form)
@discordb.Form(title: "How was the event?")
struct Review {
    @discordb.Form(label: "In one line", max_length: 80, hint: "It was...")
    title: str,
    @discordb.Form(label: "Tell us more", long: true)
    details: Option<str>,
    @discordb.Form(label: "How do you feel?", radio: true)
    mood: Mood,
}

fn Review.run(r: Review, ctx: discordb.Context) needs { discordb.Tools } fails { discordb.Error } {
    ctx.whisper("Thank you for \"${r.title}\".")?
}

@derive(discordb.Command)
@discordb.Command(description: "Tell us how it was")
struct Feedback {}

fn Feedback.run(_: Feedback, ctx: discordb.Context) needs { discordb.Tools } fails { discordb.Error } {
    ctx.open(Review { title: "", details: .None, mood: .Fine })?
}
```

```blood
on.command(Feedback.run)?
on.form(Review.run)?
```

What you put in the struct when you open it is already filled in for the person. Opening has to be the first answer: a form can't come after `reply` or `defer`.

## Questions

| Type | What the person sees |
|---|---|
| `str` | A line, or a box with `long: true` |
| `u64` | A line that only takes a number |
| `bool` | A box to tick |
| An enum that derives `discordb.Choices` | A menu, or a list with `radio: true` |
| `Vec<discordb.UserId>`, `Vec<discordb.RoleId>`, `Vec<discordb.ChannelId>` | A menu of people, roles or channels |
| `Vec<discordb.Attachment>` | Files to send |
| `discordb.Color` | A color picker |

`Option<...>` makes a question optional. A form holds five questions.

| Attribute | What it does |
|---|---|
| `title:` | Over the struct: the title of the window, up to 45 characters |
| `label:` | The question, up to 45 characters |
| `description:` | A smaller text under the question |
| `hint:` | The grey text in an empty line |
| `long: true` | A box instead of a line |
| `min_length:`, `max_length:` | How short and how long a text can be |
| `most: 3` | How many people, roles, channels or files |
| `file_types: "image, .pdf"` | Which files |
| `kept: true` | Not a question: the value goes with the form and comes back |

## Carrying something along

A `kept` field remembers what the form is about.

```blood
@derive(discordb.Form)
@discordb.Form(title: "Why?")
struct Report {
    @discordb.Form(kept: true)
    about: discordb.UserId,
    @discordb.Form(label: "What happened?", long: true, max_length: 1000)
    words: str,
}

fn Report.run(r: Report, ctx: discordb.Context) needs { discordb.Tools } fails { discordb.Error } {
    discordb.log("a report about ${r.about}")
    ctx.whisper("A moderator will look at it.")?
}

@derive(discordb.Command)
@discordb.Command(name: "Report", menu: .User)
struct ReportSomeone { who: discordb.User }

fn ReportSomeone.run(c: ReportSomeone, ctx: discordb.Context) needs { discordb.Tools } fails { discordb.Error } {
    ctx.open(Report { about: c.who.id, words: "" })?
}
```
