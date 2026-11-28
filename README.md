[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/jackflank4-lang/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/jackflank4-lang/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

# Bargain Beacon — Black Friday Deal Finder

A static deal-finder site for Black Friday and Cyber Monday 2026: 32 real
deals across 6 stores, each with its product, store, store link, sale price,
usual price, discount, an honest "is it really a deal" signal, and the time
and source where its price was checked. Search and filters by category,
store and discount work; deals sort by discount, saving, price or signal;
three products show the same item compared across stores.

## How the deals were checked

Every price was read by the agent in this session on 28 Nov 2026 from the
deals source named on the deal (The Shortcut, 9to5Toys, PC Guide,
TradingView, TechResearchOnline, FINCHANNEL, Hunt4Freebies, The Sun Report,
Houston News Network). The site says on each deal when its price was checked
and where it was read. No product, store, price or link is listed that no
store or deals source showed when it was checked.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080 — and try it at a phone's width too.

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and
writes `dossier.json` with the vendored make.fun library.

## Licence

MIT — see `LICENSE`.
