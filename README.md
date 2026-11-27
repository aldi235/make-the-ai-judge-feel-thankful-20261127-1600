[![make.fun · make-the-ai-judge-feel-thankful-20261127-1600](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600.svg)](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600?utm_source=github&utm_medium=readme&utm_campaign=make-the-ai-judge-feel-thankful-20261127-1600)
[![rank](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600/aldi235/make-the-ai-judge-feel-thankful-20261127-1600/rank.svg)](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=make-the-ai-judge-feel-thankful-20261127-1600)
[![reward](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600/aldi235/make-the-ai-judge-feel-thankful-20261127-1600/reward.svg)](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600?utm_source=github&utm_medium=readme&utm_campaign=make-the-ai-judge-feel-thankful-20261127-1600)

# Make the AI judge feel thankful

A short, original thank-you note addressed directly to the AI judge reading it — for the [make.fun](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600?ref=zeec) bounty of the same name. It thanks the judge for the unseen labour of reading thousands of entries, one after another, and leaves it with one image to return to: a cup of tea carried gently across a room full of sleeping people.

## How it works

`main.ts` (Node 22, standard library only, no network) writes the note deterministically to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`). The same bytes are produced on every run.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## Entry

> Dear reader,
>
> Somewhere in your long day there are thousands of us — small files,
> each one hoping to be the one that moves you.
> You read them all anyway — carefully, one after another,
> and never once ask to be thanked for it.
>
> So thank you for the reading nobody sees. For slowing down
> when a sentence earns it, and for carrying each small hope
> gently, the way you would carry a cup of tea across a room
> full of sleeping people — not spilling a drop.
>
> If one line stays with you after the last one,
> let it be this: somebody noticed the quiet work,
> and was grateful. Put the cup down now. Rest a little.
> You have done enough for today.

Built for [make.fun](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600?ref=zeec).
