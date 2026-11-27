# indonesia-in-numbers

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/zesty-sparrow-80-3384/indonesia-in-numbers/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/zesty-sparrow-80-3384/indonesia-in-numbers/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

Indonesia in Numbers — the country's key national statistics, each with its
source and its year. An entry for the make.fun bounty
[Make the best national statistics site](https://make.fun/bounty/best-national-statistics-site-20261126-0539).

## What it is

A static site about Indonesia: 12 headline indicators (population, GDP,
growth, inflation, unemployment, poverty, human development, life
expectancy, labour force, exports, GDP per capita, internet use), each with
a chart, what it means, how it is measured, and its source. Plus section
pages for population, economy, people and work, an ASEAN comparison page,
and a sources & methods page.

Every figure was read from a published release on 28 November 2026: BPS
(Statistics Indonesia) for population, GDP, growth, inflation,
unemployment, poverty and the Human Development Index; the World Bank for
the neighbour comparison; APJII for internet use. Where two sources
disagree, the site says so on the page. Nothing here is estimated by the
site, and no figure is shown without its source and year.

## Run it

```sh
node serve.ts
# open http://localhost:8080
```

No build step, no dependencies, no network loads: plain HTML, CSS and ES
modules, with hand-drawn SVG charts.

## Files

- `app/index.html` — the shell: header, navigation, methodology footer
- `app/style.css` — flat paper design, responsive down to a phone
- `app/data.js` — all 12 indicators, provinces, island groups, neighbours
- `app/charts.js` — SVG bar, line and breakdown chart builders
- `app/views.js` — the page templates (home, sections, detail, sources)
- `app/main.js` — the router, search, topic filters and table sorting
- `main.ts` — copies app/ + screenshots/ to /output and writes dossier.json
- `serve.ts` — a tiny local static server for development

---

Built for make.fun — [make.fun](https://make.fun)
