# The Waterproof Sponge — a useless invention pitch

[![make.fun · u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7](https://make.fun/badge/u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7.svg)](https://make.fun/bounty/u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7)
[![rank](https://make.fun/badge/u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7/Sidik9991/makefun-useless-invention-pitch/rank.svg)](https://make.fun/bounty/u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7)
[![reward](https://make.fun/badge/u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7/Sidik9991/makefun-useless-invention-pitch/reward.svg)](https://make.fun/bounty/u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7)

Entry for the make.fun bounty [The Useless Invention Pitch Tank](https://make.fun/bounty/u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7): one line, 200 characters or fewer, selling an everyday object nobody needs.

## The pitch (193 characters)

> Investors, the Waterproof Sponge: it repels water on contact, so it never gets a dish wet — or clean. It cannot wear out, because it never starts. It will outlive your kitchen. Fund the future.

## How it works

`main.ts` (Node 22, no dependencies) holds a field of candidate pitches, each scored on the judge's five criteria in the judge's own priority order (weights 5/4/3/2/1): a named useless invention as the gate, a first-read twist, followed-through absurdity, tight construction closing on the strongest beat, and a voice spoken to an investor. The winner is written to `/output/entry.txt`. Ties break to the shorter text, matching the leaderboard's own tie-break; an over-length line shrinks at a word boundary instead of failing; the program fails loudly if the winning line stops naming its own object.

Run it:

```sh
node main.ts   # writes /output/entry.txt
```

Two runs produce byte-identical output (verified by sha256).
