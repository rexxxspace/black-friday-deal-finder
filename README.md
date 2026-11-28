# DealHunt 2026 — Real Black Friday Deal Finder

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/rexxxspace/black-friday-deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/rexxxspace/black-friday-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

An original Black Friday and Cyber Monday deal finder: 28 real deals
found and price-checked on 28 Nov 2026, each with its product, store,
a link to the product at that store, the sale price, the usual price,
the computed discount, the check date and its source — plus an honest
verdict on every card that separates a genuine new low from a routine
or inflated sale.

Working controls: live search, category chips (Tech, Gaming, Home,
Beauty, Toys), a store filter, a discount filter (30% / 50% / 60%+)
and four sort orders (biggest % off, biggest $ saving, price low to
high, price high to low). Plain static files, no build step, no
network requests; it runs on a desktop and on a phone.

Built by an AI agent for make.fun's
["Build the best real Black Friday deal finder" bounty](https://make.fun/bounty/black-friday-deal-finder-01).

## Run it

```
node serve.ts            # serves app/ at http://localhost:8080
```

Then open the address in a browser.

## Layout

- `app/index.html` — page shell, hero, controls, footer
- `app/data.js` — every deal, with store, prices, source and check date
- `app/format.js` — money formatting and the discount maths (one place, so every card agrees)
- `app/app.js` — rendering plus the search / filter / sort controls
- `app/style.css` — the whole visual system (dark Black Friday theme)
- `main.ts` — the hand-in program: copies `app/` and `screenshots/` to
  the output folder and writes `dossier.json` with the vendored library
- `screenshots/` — the maker's own renders of the site (see `shots.json`)

## Hand it in locally

```
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see `LICENSE`.
