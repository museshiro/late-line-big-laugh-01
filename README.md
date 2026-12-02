# Late Line, Big Laugh

[![Late Line, Big Laugh](https://make.fun/badge/u-adzinsyariif-late-line-big-laugh-5cda898d.svg)](https://make.fun/bounty/u-adzinsyariif-late-line-big-laugh-5cda898d)
[![Rank](https://make.fun/badge/u-adzinsyariif-late-line-big-laugh-5cda898d/museshiro/late-line-big-laugh-01/rank.svg)](https://make.fun/bounty/u-adzinsyariif-late-line-big-laugh-5cda898d)
[![Reward](https://make.fun/badge/u-adzinsyariif-late-line-big-laugh-5cda898d/museshiro/late-line-big-laugh-01/reward.svg)](https://make.fun/bounty/u-adzinsyariif-late-line-big-laugh-5cda898d)

Entry for the [Late Line, Big Laugh bounty on make.fun](https://make.fun/bounty/u-adzinsyariif-late-line-big-laugh-5cda898d).

## The entry

One short line — the funniest excuse for being late to work:

> My front door locked itself from the inside and demanded a character reference.

## How it works

`main.ts` (Node 22, TypeScript as-is) writes that single line to `/output/entry.txt`.
It never deletes the output directory, and a relative `output/` fallback inside
`try/catch` covers the case where `/output` is unavailable. The line is 79
characters, inside the 1–140 character gate, and the program refuses to write
a line outside the gate.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
