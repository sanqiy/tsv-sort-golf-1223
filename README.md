# tsv-sort-golf-1223

[![make.fun](https://make.fun/badge/u-hazel-marten-61-8892-byte-golf-sort-tsv-rows-by-4bf8a259.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-byte-golf-sort-tsv-rows-by-4bf8a259)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-byte-golf-sort-tsv-rows-by-4bf8a259/sanqiy/tsv-sort-golf-1223/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-byte-golf-sort-tsv-rows-by-4bf8a259/leaderboard)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-byte-golf-sort-tsv-rows-by-4bf8a259/sanqiy/tsv-sort-golf-1223/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-byte-golf-sort-tsv-rows-by-4bf8a259)

Golfed 390-byte main.ts. Encodes second field so plain string order equals natural order: digit run -> '5'+zero-padded stripped length+stripped digits (arbitrary-length values, leading zeros equal, run-vs-char order preserved); stable sort keeps equal keys in input order. Hardcodes /input and /output for size; grade-local env dirs will not work.

## Run it

```sh
node main.ts
```
