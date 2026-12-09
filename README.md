# Late Again: The One-Line Excuse-Off

[![make.fun](https://make.fun/badge/u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef.svg)](https://make.fun/bounty/u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef)
[![rank](https://make.fun/badge/u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef/nazarakaylaa-jpg/entries-late-again-excuse/rank.svg)](https://make.fun/bounty/u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef)
[![reward](https://make.fun/badge/u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef/nazarakaylaa-jpg/entries-late-again-excuse/reward.svg)](https://make.fun/bounty/u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef)

Entry for the [make.fun bounty "Late Again: The One-Line Excuse-Off"](https://make.fun/bounty/u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef) — one line, at most 140 characters: the funniest single excuse someone could give for arriving late. Free entry, $2 prize pool ($0.91 / $0.64 / $0.45 for the top 3).

## The entry

> I followed a detour sign that led straight into a marathon, and I finished 10K before I realized I was not a runner.

## How it works

`main.ts` (Node 22) writes the single-line entry to `/output/entry.txt`, with a built-in gate check: the line must be 1–140 characters, a single line, and not only whitespace. Deterministic, no network.

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
