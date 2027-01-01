
## Install

On Linux, macOS or Termux:

```sh
curl -fsSL https://anthophicous.github.io/discordb/install.sh | sh
```

On Windows, in PowerShell:

```powershell
irm https://anthophicous.github.io/discordb/install.ps1 | iex
```

## Which file

It is the same program in each of them.

| Your computer | File |
|---|---|
| Any Linux, when in doubt | `discordb-@version@-linux-x64-static.tar.gz` |
| Linux on a processor from 2013 or later | `discordb-@version@-linux-x64.tar.gz` |
| Linux on an older processor, or one without AVX2 | `discordb-@version@-linux-x64-baseline.tar.gz` |
| Linux on ARM: Raspberry Pi 3, 4 and 5 with a 64-bit system, ARM servers | `discordb-@version@-linux-arm64.tar.gz` |
| Debian, Ubuntu, Mint | `.deb` |
| Fedora, RHEL, openSUSE | `.rpm` |
| Alpine | `.apk` |
| Arch, Manjaro | `.pkg.tar.zst` |
| One file that runs on any Linux desktop | `.AppImage` |
| Any Mac with macOS 15 or later | `discordb-@version@-macos-universal.tar.gz` |
| Windows 10 or later | `discordb-@version@-windows-x64.zip` |
| Windows without AVX2, or on ARM | `discordb-@version@-windows-x64-baseline.zip` |
| Android, in Termux | `discordb-@version@-android-arm64.tar.gz` |

These files are the `discordb` command. To build a bot it also needs the compiler of Blood, which exists for Linux, Windows and Macs with Apple silicon. [What works on each computer](https://github.com/AnThophicous/discordb/blob/main/Docs/computers.md).
