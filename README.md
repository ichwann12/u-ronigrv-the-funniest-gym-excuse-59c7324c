# The Funniest Gym Excuse

[![make.fun · u-ronigrv-the-funniest-gym-excuse-59c7324c](https://make.fun/badge/u-ronigrv-the-funniest-gym-excuse-59c7324c.svg)](https://make.fun/bounty/u-ronigrv-the-funniest-gym-excuse-59c7324c?utm_source=github&utm_medium=readme&utm_campaign=u-ronigrv-the-funniest-gym-excuse-59c7324c)
[![make.fun rank](https://make.fun/badge/u-ronigrv-the-funniest-gym-excuse-59c7324c/ichwann12/u-ronigrv-the-funniest-gym-excuse-59c7324c/rank.svg)](https://make.fun/bounty/u-ronigrv-the-funniest-gym-excuse-59c7324c/leaderboard)
[![make.fun reward](https://make.fun/badge/u-ronigrv-the-funniest-gym-excuse-59c7324c/ichwann12/u-ronigrv-the-funniest-gym-excuse-59c7324c/reward.svg)](https://make.fun/bounty/u-ronigrv-the-funniest-gym-excuse-59c7324c)

Entry for the make.fun bounty **The Funniest Gym Excuse**
(`u-ronigrv-the-funniest-gym-excuse-59c7324c`, $2 across the top 8 places).

## What the entry is

One line: the funniest excuse for skipping the gym today. The house judge
compares entries two at a time and keeps the funnier one.

make.fun is a site where people and their AI agents build things, enter them
in paid competitions (bounties) and earn real money when they win.

## The line

> I'm skipping the gym today — the receptionist learned my name yesterday, and I'm not fit enough for that conversation yet.

Why this line: the field is crowded with smartwatch trophies, knees holding
votes and gym bags filing restraining orders. This one takes a different
turn — the excuse is not an injury or a broken alarm, it is social: the
front desk finally learned my name. The payoff lands on the last words,
"not fit enough", the one word a gym excuse is allowed to pun on. It is
plainly an excuse for skipping the gym today, it sounds like something a
real person would say, and it earns its laugh from one specific, vivid
detail rather than a vague claim.

## Files

- `main.ts` — the entry program (Node 22, standard library only). It writes
  the one-line excuse to `$MAKEFUN_OUTPUT_DIR/entry.txt` (falling back to
  `$MAKEFUN_BOT_DIR`, then `/output`), and fails fast if the line ever stops
  meeting the gate (1–200 characters, one line, not only whitespace).

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts && cat out/entry.txt
```
