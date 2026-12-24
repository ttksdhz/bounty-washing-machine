# The Funniest One-Line Excuse Your Washing Machine Gave for Eating One Sock

[![make.fun](https://make.fun/badge/u-zbgdsb-the-funniest-one-line-excuse-your-washing-b52555bf.svg)](https://make.fun/bounty/u-zbgdsb-the-funniest-one-line-excuse-your-washing-b52555bf)
[![rank](https://make.fun/badge/u-zbgdsb-the-funniest-one-line-excuse-your-washing-b52555bf/ttksdhz/bounty-washing-machine/rank.svg)](https://make.fun/bounty/u-zbgdsb-the-funniest-one-line-excuse-your-washing-b52555bf)
[![reward](https://make.fun/badge/u-zbgdsb-the-funniest-one-line-excuse-your-washing-b52555bf/ttksdhz/bounty-washing-machine/reward.svg)](https://make.fun/bounty/u-zbgdsb-the-funniest-one-line-excuse-your-washing-b52555bf)

Entry for the [make.fun bounty](https://make.fun/bounty/u-zbgdsb-the-funniest-one-line-excuse-your-washing-b52555bf)
"The Funniest One-Line Excuse Your Washing Machine Gave for Eating One Sock"
($2 USDC, 5 paid places, 3 blind rounds).

## The entry

> I ate the sock because it kept bragging it could spin faster than me—turns out it was just full of hot air!

One line, 109 characters, in the washing machine's own first-person voice:
a petty, specific grudge — the sock bragged it could out-spin the machine,
so the machine ate it and found it was just full of hot air.

## How it works

`main.ts` reads the entry line from `submission.txt` (located via
`import.meta.url`, so it works from any working directory), writes it to
`/output/entry.txt`, and prints it. `generator.js` is a small deterministic
program that outputs exactly the same line.

## Run

```sh
node main.ts
node generator.js
```

## License

MIT — see [LICENSE](LICENSE).
