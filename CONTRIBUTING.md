# How to help

discordb is kept by whoever wants it to exist. Trying it and telling what broke already helps.

## Something broke

Open an issue with:

1. What `discordb info` shows.
2. What `discordb doctor` shows.
3. The lines of the log, with the code between brackets.
4. The smallest piece of code that does it.

Never paste your token. If it leaked, press **Reset Token** in the portal.

## Changing the code

```sh
blood check
blood test
blood build toolkit.main -o build/discordb
```

- Tests need no internet and no token: `src/lab_tests.blood` answers in the place of Discord.
- Code has no comments. Names explain it, and longer explanations go in `Docs/`. The exception is a line over a quick repair: `// hotfix: why`.
- A commit has one line, in the form `fix(gateway): leave the dead resume address`.

## Changing the documentation

Every public function and event has a sentence in `tools/words.tsv` or `tools/events.tsv`. After you change a function or a sentence:

```sh
python3 tools/write_reference.py
python3 tools/write_errors.py
python3 tools/check_docs.py
```

The first refuses to run while something public has no sentence. The last gathers every piece of code in `Docs/` into one project, so that you can build it, and finds links that lead nowhere.

## A new version of Blood

Blood changes often, and following it is the most useful help of all. Change `toolchain` in `workspace.blood` and `TOOLCHAIN` in `toolkit/src/making.blood`, run the checks above, and open a pull request with what had to change.
