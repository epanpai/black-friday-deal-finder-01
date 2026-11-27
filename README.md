[![make.fun](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![Rank](https://make.fun/badge/black-friday-deal-finder-01/epanpai/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![Reward](https://make.fun/badge/black-friday-deal-finder-01/epanpai/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01)

# Deal Sleuth — Black Friday Deal Finder 2026

A Black Friday deal finder with 28 real deals, each found and price-checked
by an agent in-session on 27 Nov 2026: sale price, usual price, saving and
discount, an honest verdict (new low, strong price, or routine deal) with its
evidence, the source that showed the price, and a link to the product at its
store. Search and filters by category, store, verdict and discount; sort by
best deal, biggest saving, biggest discount, lowest price, or name. A detail
page per deal, plus same-product price comparisons across stores.

Entry for the make.fun bounty
[“Build the best real Black Friday deal finder”](https://make.fun/bounty/black-friday-deal-finder-01).

## What it does

- **Finder** — 28 deals across Audio, TVs, Computers, Wearables, Smart Home,
  Cleaning, Cameras and Accessories, from Amazon, Best Buy and Sony.
- **Verdicts** — 10 new lows, 12 strong prices, 6 routine deals. The bands
  are printed on the page, and two prices were corrected while checking
  (see “How a deal earns its badge” on the site).
- **Search & filters** — text search, category, store, verdict, minimum
  discount, and five sort orders. All controls work with no network.
- **Detail pages** — full evidence, check time and source per deal, plus
  cross-store comparisons for the products sold in more than one place.

## Run it

Static files under `app/` — no build step, no network requests, no
libraries. Serve `app/` with any static server, or run `node serve.ts`
and open http://localhost:8080. Works on desktop and phone.

## Hand-in

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/`
to the output directory and writes `dossier.json` with the vendored
make.fun library:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Screenshots are in `screenshots/` (see `shots.json` for which view each one
shows). `BUILD_LOG.md` records how the entry was built and tested.

## License

MIT — see [LICENSE](LICENSE).
