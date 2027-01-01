# What works on each computer

There are two programs. `discordb` makes and examines bots. The compiler of Blood builds them, and [the Blood project](https://github.com/anomalyco/blood) makes it for fewer systems.

| Computer | `discordb` | Build a bot there |
|---|---|---|
| Linux, x64 from 2013 or later | Yes | Yes |
| Linux, x64 without AVX2 | Yes, the `baseline` or `static` file | [With a way around](#older-processors) |
| Linux, ARM of 64 bits | Yes | Yes, with glibc |
| Alpine, Void with musl | Yes, the `static` file | No: the compiler needs glibc |
| macOS 26 or later, Apple silicon | Yes | Yes |
| macOS 26 or later, Intel | Yes | No |
| Windows 10 or later, x64 | Yes | Yes. The Windows compiler is experimental |
| Windows on ARM | Yes, the `baseline` file | Not tried |
| macOS 15 or earlier | No | No |
| Android | No. In Termux, install a Linux with `proot-distro` and use it there | No |
| 32 bits, RISC-V, FreeBSD | No: Blood doesn't build for them | No |

Before a version is published, its files are started on 22 Linux images, on macOS 26, on Windows Server 2022 and 2025 and on Windows 11 for ARM. There they make a project, ask Discord a question over the internet and have to get the answer. Windows 10 and a Linux inside Termux aren't tried.

Where a bot can't be built, `discordb new`, `add`, `explain`, `token`, `intents`, `invite` and `doctor` work. Build the bot on another computer and copy the file.

## Which file to take

The [releases page](https://github.com/AnThophicous/discordb/releases) has them all.

- `linux-x64-static` and `linux-arm64-static` need nothing from the system and run on any distribution.
- `linux-x64` and `linux-arm64` use the glibc of the system, 2.28 or later.
- `linux-x64-baseline` and `windows-x64-baseline` run on processors without AVX2.
- `macos-universal` runs on both kinds of Mac.
- `.deb`, `.rpm` and `.pkg.tar.zst` install with the package manager and bring the completions of the shell. They aren't signed.

`SHA256SUMS.txt` has the sum of each file.

On a Mac, a file that came through the browser may be stopped by the system. This lets it run:

```sh
xattr -d com.apple.quarantine discordb
```

## Older processors

Blood builds for processors with AVX2, which Intel has had since 2013 in its Core line, and much later in Celeron and Pentium. On one without it, a program built the usual way ends with `Illegal instruction`.

discordb notices this on Linux. It tells Blood to build for any processor, so the bot runs on that computer. The same happens on ARM processors such as the one in the Raspberry Pi 4.

The compiler itself also needs AVX2, and there `discordb doctor` says so. Two ways around:

**Build on another computer.** Ask for a program that runs on any processor, then copy `.discordb/bot`, `discord.toml` and `.env`:

```sh
BLOOD_CPU=generic discordb build --release
```

**Run the compiler through QEMU.** Slower, but it works: a bot takes about a minute instead of some seconds. Install `qemu-user`, download the Linux archive of Blood, extract it to `~/.blood/default`, and put this in a file called `blood`, in a folder of your `PATH`:

```sh
#!/bin/sh
export BLOOD_CPU=generic BLOOD_TOOLCHAIN=local
exec qemu-x86_64 -cpu max "$HOME/.blood/default/blood" "$@"
```

## Building for another computer

`BLOOD_CPU=generic` is what matters when the bot will run on a server older than your computer. It costs a little speed and avoids the surprise.

See also: [hosting](hosting.md), [the `discordb` command](toolkit.md).
