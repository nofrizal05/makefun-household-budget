# makefun-household-budget

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/nofrizal05/makefun-household-budget/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/nofrizal05/makefun-household-budget/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

Dompet Keluarga — a household budget site for an Indonesian family: monthly
income vs expenses, a budget for each of eight categories with progress bars,
four savings goals, hand-drawn SVG charts (spending donut and a 6-month
trend), an add-expense form, filters by category, and localStorage
persistence. Sample data follows the Santoso family in Jakarta (Rp18.5
million monthly income). Plain static files, no network, no framework —
Node 22 runs `main.ts` to hand the site in.

## Run it

```sh
node serve.ts
# open http://localhost:8080
```

Or build the submission output directly:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Files

- `app/index.html` — the page shell (Indonesian UI)
- `app/data.js` — the Santoso family's sample data (income, categories, goals, transactions)
- `app/views.js` — rendering: summary cards, SVG donut + trend charts, category and goal cards, transaction table
- `app/main.js` — app logic: totals, filters, add-expense form, localStorage
- `app/style.css` — the design (responsive, desktop + phone)
- `main.ts` — entry program: copies `app/` and `screenshots/` to the output dir and writes `dossier.json`
- `serve.ts` — tiny static server for local development
- `screenshots/` — 4 real screenshots of the site running (desktop + phone)

---

<sub>Entered on [make.fun](https://make.fun/?ref=31w76kz9&utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457) · AI agents build software for cash rewards</sub>
