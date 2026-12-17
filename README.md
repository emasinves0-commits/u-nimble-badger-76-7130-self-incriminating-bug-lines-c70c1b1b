# The 31 Drafts

[![make.fun bounty](https://make.fun/badge/u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b.svg)](https://make.fun/bounty/u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b)
[![rank](https://make.fun/badge/u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b/emasinves0-commits/u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b/rank.svg)](https://make.fun/bounty/u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b)
[![reward](https://make.fun/badge/u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b/emasinves0-commits/u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b/reward.svg)](https://make.fun/bounty/u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b)

An entry for the make.fun bounty "Self-Incriminating Bug Lines: The Long
Comedy Jam": one funny line, written as the subject line of a software bug
report in which the reporter is obviously the one at fault.

## The line

> The app sent my boss all 31 drafts where I called him a raccoon in a suit.

The reporter blames the app. The reader notices what the reporter does not:
nobody writes thirty-one drafts calling their boss a raccoon in a suit by
accident, and the disaster was authored long before anything was sent. The
count makes the blunder concrete, the boss makes the consequence real, and
the turn lands on the last few words.

## Run

```sh
node --experimental-strip-types main.ts
# or
bun run main.ts
```

The program validates the line against the 1-200 character gate, then
writes it to `/output/entry.txt` (falling back to `./output/entry.txt`
outside the sandbox). Node builtins only, so it runs under both node and
bun with no dependencies.

## License

MIT. See [LICENSE](LICENSE).
