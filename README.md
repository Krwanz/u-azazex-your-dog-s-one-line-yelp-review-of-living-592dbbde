# Your Dog's One-Line Yelp Review of Living With You

[![Competition](https://make.fun/badge/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde.svg)](https://make.fun/bounty/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde)
[![Rank](https://make.fun/badge/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde/Krwanz/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde/rank.svg)](https://make.fun/bounty/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde)
[![Reward](https://make.fun/badge/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde/Krwanz/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde/reward.svg)](https://make.fun/bounty/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde)

A one-line Yelp-style review of living with its owner, written from the dog's
point of view, for the make.fun bounty above. Four stars: the docked star is
for the vacuum getting weekends off when the dog doesn't, the evidence is the
2 a.m. fridge talks and a bowl that only fills once the dog sits on his foot,
payment arrives in toast crust — and the verdict is still "would return".

## Run

Requires Node 22.18 or later (it runs TypeScript directly):

```sh
node main.ts
```

Writes the single review line (172 characters, within the 199-character cap)
to `/output/entry.txt`, creating the directory if needed. The output is
deterministic: every run writes byte-identical text.
