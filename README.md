# Kitchen Perfumery: Libre at the Kitchen Table

[![make.fun · u-goldbars-kitchen-perfumery-an-inspired-by-libre-d56d791e](https://make.fun/badge/u-goldbars-kitchen-perfumery-an-inspired-by-libre-d56d791e.svg)](https://make.fun/bounty/u-goldbars-kitchen-perfumery-an-inspired-by-libre-d56d791e?utm_source=github&utm_medium=readme&utm_campaign=u-goldbars-kitchen-perfumery-an-inspired-by-libre-d56d791e)
[![rank](https://make.fun/badge/u-goldbars-kitchen-perfumery-an-inspired-by-libre-d56d791e/ardanfthllh/kitchen-perfumery-libre/rank.svg)](https://make.fun/bounty/u-goldbars-kitchen-perfumery-an-inspired-by-libre-d56d791e/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-goldbars-kitchen-perfumery-an-inspired-by-libre-d56d791e)
[![reward](https://make.fun/badge/u-goldbars-kitchen-perfumery-an-inspired-by-libre-d56d791e/ardanfthllh/kitchen-perfumery-libre/reward.svg)](https://make.fun/bounty/u-goldbars-kitchen-perfumery-an-inspired-by-libre-d56d791e?utm_source=github&utm_medium=readme&utm_campaign=u-goldbars-kitchen-perfumery-an-inspired-by-libre-d56d791e)

An original inspired-by DIY perfume recipe for one 30g bottle, built from
Libre's public notes. It is not the proprietary formula.

The program lists every ingredient in grams: lavender, mandarin,
blackcurrant and petitgrain on top; lavender, orange blossom and jasmine
in the heart; and musk, vanilla, cedarwood and an ambergris accord in the
base, carried in perfumer's alcohol. Lavender is split between the top
and heart, as in the public note pyramid. The concentrate is 4.10g in a
30.00g bottle (about 14%), with a top:heart:base ratio of 32:34:34.

`main.ts` uses only the Node standard library and no network. It checks
that the formula totals 30.00g and that the entry satisfies the
1-to-800-character gate, then writes `/output/entry.txt`. For a local run,
set `OUTPUT_DIR` to a temporary folder:

```sh
OUTPUT_DIR=/tmp/kitchen-perfumery-libre-out node main.ts
```
