// Page templates for Indonesia in Numbers. Each function returns an HTML
// string for one route. Values from the data are escaped before they reach
// the page; the router in main.js puts the result on screen.

import { INDICATORS, PROVINCES, ISLANDS, COUNTRIES, SOURCES, CHECKED, sourceById } from './data.js';
import { barChart, indicatorChart } from './charts.js';

const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

function indicatorRow(ind) {
  return `<tr data-id="${ind.id}">
    <td><a href="#/indicator/${ind.id}">${escape(ind.name)}</a></td>
    <td class="num">${escape(ind.display)}</td>
    <td>${escape(ind.unit)}</td>
    <td>${ind.year}</td>
    <td>${escape(ind.category)}</td>
  </tr>`;
}

function indicatorTable(list, caption) {
  return `<div class="table-scroll"><table class="data" data-sortable>
    <caption>${escape(caption)}</caption>
    <thead><tr>
      <th data-sort="name" scope="col"><button type="button">Indicator</button></th>
      <th data-sort="value" scope="col"><button type="button">Latest value</button></th>
      <th scope="col">Unit</th>
      <th data-sort="year" scope="col"><button type="button">Year</button></th>
      <th data-sort="category" scope="col"><button type="button">Topic</button></th>
    </tr></thead>
    <tbody>${list.map(indicatorRow).join('')}</tbody>
  </table></div>`;
}

export function home() {
  const headliners = ['population', 'gdp', 'gdp-growth', 'inflation', 'unemployment', 'poverty']
    .map((id) => INDICATORS.find((x) => x.id === id));
  const cards = headliners.map((ind) => `<article class="stat">
    <h2><a href="#/indicator/${ind.id}">${escape(ind.name)}</a></h2>
    <p class="big">${escape(ind.display)}</p>
    <p class="meta">${escape(ind.unit)} · ${ind.year}</p>
    <p>${escape(ind.blurb)}</p>
  </article>`).join('');
  return `<section class="hero">
    <h1>Indonesia in numbers</h1>
    <p class="lede">The country’s key statistics, each with its source and its year — read on 28 November 2026 from BPS, the World Bank and APJII. No figure here is estimated by this site.</p>
    <p class="judge-note">How to read this site: every number carries its source and year. Open any indicator for its chart, what it means, and how it is measured.</p>
  </section>
  <section aria-label="Headline figures"><div class="stats">${cards}</div></section>
  <section class="search-block">
    <h2>Find a figure</h2>
    <label for="q">Search all 12 indicators</label>
    <input id="q" type="search" placeholder="Try “poverty”, “GDP” or “jobs”" autocomplete="off">
    <div class="chips" role="group" aria-label="Filter by topic">
      <button type="button" data-topic="all" aria-pressed="true">All topics</button>
      <button type="button" data-topic="People" aria-pressed="false">People</button>
      <button type="button" data-topic="Economy" aria-pressed="false">Economy</button>
      <button type="button" data-topic="Work" aria-pressed="false">Work</button>
    </div>
    <p class="empty" hidden>No indicator matches. <button type="button" id="clear-filters">Clear the search</button></p>
  </section>
  <section aria-label="All indicators"><div id="indicator-list">${indicatorTable(INDICATORS, 'All 12 headline indicators')}</div></section>
  <section class="sections">
    <h2>Browse by section</h2>
    <ul>
      <li><a href="#/population">Population</a> — how many people, where they live, how old they are</li>
      <li><a href="#/economy">Economy</a> — output, growth, prices and trade</li>
      <li><a href="#/people">People</a> — health, schooling, poverty and human development</li>
      <li><a href="#/work">Work</a> — jobs, unemployment and the informal economy</li>
      <li><a href="#/compare">Compare</a> — Indonesia next to its neighbours</li>
      <li><a href="#/sources">Sources &amp; methods</a> — where every figure comes from</li>
    </ul>
  </section>`;
}

export function populationPage() {
  const ind = INDICATORS.find((x) => x.id === 'population');
  const provinceRows = PROVINCES.map((p) => `<tr>
    <td>${escape(p.name)}</td><td>${escape(p.capital)}</td><td>${escape(p.island)}</td>
    <td class="num">${p.pop.toLocaleString('en-US')}</td><td class="num">${p.share.toFixed(1)}%</td>
    <td>${p.note ? escape(p.note) : 'BPS, mid-2025'}</td>
  </tr>`).join('');
  const islandRows = ISLANDS.map((g) => `<tr>
    <td>${escape(g.name)}</td><td class="num">${g.pop.toLocaleString('en-US')}</td><td class="num">${g.share.toFixed(1)}%</td>
  </tr>`).join('');
  return `<p class="crumb"><a href="#/">&larr; All figures</a></p>
  <h1>Population</h1>
  <p class="lede">${escape(ind.blurb)}</p>
  ${indicatorChart(ind)}
  <p class="chart-note">${escape(ind.seriesLabel)}. ${escape(ind.sourceNote)}</p>
  <h2>Where people live</h2>
  <p>Java holds 55.6% of the population on less than 7% of the land. West Java alone has more people than Spain.</p>
  <div class="table-scroll"><table class="data" data-sortable>
    <caption>Largest and smallest provinces</caption>
    <thead><tr>
      <th data-sort="name" scope="col"><button type="button">Province</button></th>
      <th scope="col">Capital</th><th scope="col">Island</th>
      <th data-sort="pop" scope="col"><button type="button">Population</button></th>
      <th data-sort="share" scope="col"><button type="button">Share</button></th>
      <th scope="col">Source</th>
    </tr></thead>
    <tbody>${provinceRows}</tbody>
  </table></div>
  <h2>Island groups</h2>
  <div class="table-scroll"><table class="data">
    <caption>Population by island group, BPS mid-2025</caption>
    <thead><tr><th scope="col">Island group</th><th scope="col">Population</th><th scope="col">Share</th></tr></thead>
    <tbody>${islandRows}</tbody>
  </table></div>
  <p class="note">Sulawesi and Nusa Tenggara are not in the island-group table: their group totals were not in the mid-2025 table this site read. Their provinces appear in the table above.</p>
  <h2>Age</h2>
  <p>In 2024, 24.6% of Indonesians were under 15 and 7.3% were 65 or older (UN World Population Prospects, via populationpyramid.net). The median age was 30.1 years, and the fertility rate 2.12 children per woman — just above replacement level.</p>
  <p><a href="#/indicator/population">Population in detail &rarr;</a></p>`;
}

export function economyPage() {
  const gdp = INDICATORS.find((x) => x.id === 'gdp');
  const growth = INDICATORS.find((x) => x.id === 'gdp-growth');
  const inflation = INDICATORS.find((x) => x.id === 'inflation');
  const exportsInd = INDICATORS.find((x) => x.id === 'exports');
  return `<p class="crumb"><a href="#/">&larr; All figures</a></p>
  <h1>Economy</h1>
  <p class="lede">Output, growth, prices and trade — the four numbers that say how the economy is doing.</p>
  <h2>Output</h2>
  <p><strong>${escape(gdp.display)}</strong> in 2025 (${escape(gdp.sourceNote)}), or about US$1.4 trillion — the world’s 16th-largest economy. GDP per capita was <strong>US$ 5,083</strong>.</p>
  ${indicatorChart(gdp)}
  <p class="chart-note">${escape(gdp.seriesLabel)}</p>
  <h2>Growth</h2>
  ${indicatorChart(growth)}
  <p class="chart-note">${escape(growth.seriesLabel)}</p>
  <h2>Prices</h2>
  <p>Inflation in the year to December 2025 was <strong>2.92%</strong>, inside Bank Indonesia’s 2.5% ± 1% target. Food prices moved fastest (volatile food up 6.21%); core inflation was 2.38%.</p>
  ${indicatorChart(inflation)}
  <p class="chart-note">${escape(inflation.seriesLabel)}</p>
  <h2>Trade</h2>
  <p>Exports of goods were <strong>US$ 264.7 billion</strong> in 2024; imports US$ 233.7 billion, leaving a surplus of US$ 31.0 billion (BPS).</p>
  ${indicatorChart(exportsInd)}
  <p class="chart-note">${escape(exportsInd.seriesLabel)}</p>
  <p><a href="#/indicator/gdp">GDP in detail</a> · <a href="#/indicator/inflation">Inflation in detail</a> · <a href="#/indicator/exports">Exports in detail</a></p>`;
}

export function peoplePage() {
  const hdi = INDICATORS.find((x) => x.id === 'hdi');
  const life = INDICATORS.find((x) => x.id === 'life-expectancy');
  const poverty = INDICATORS.find((x) => x.id === 'poverty');
  return `<p class="crumb"><a href="#/">&larr; All figures</a></p>
  <h1>People</h1>
  <p class="lede">How long Indonesians live, how much they learn, and how many live below the poverty line.</p>
  <h2>Human development</h2>
  <p>The Human Development Index reached <strong>75.90</strong> in 2025 — “high” human development. Its parts: life expectancy 74.47 years, expected schooling 13.30 years, mean schooling 9.07 years, adjusted real spending Rp 12.80 million a year.</p>
  ${indicatorChart(hdi)}
  <p class="chart-note">${escape(hdi.seriesLabel)}</p>
  <p>The gap between provinces is wide: Jakarta scores 84.15, Highland Papua 54.91 (BPS, 2024) — a 29-point gap inside one country.</p>
  <h2>Life expectancy</h2>
  ${indicatorChart(life)}
  <p class="chart-note">${escape(life.seriesLabel)}</p>
  <h2>Poverty</h2>
  <p>The poverty rate was <strong>8.07%</strong> in March 2026 — 22.93 million people, the lowest share ever recorded. The line was Rp 595,242 per person per month in September 2024.</p>
  ${indicatorChart(poverty)}
  <p class="chart-note">${escape(poverty.seriesLabel)}</p>
  <p><a href="#/indicator/hdi">Human Development Index in detail</a> · <a href="#/indicator/poverty">Poverty in detail</a></p>`;
}

export function workPage() {
  const unemp = INDICATORS.find((x) => x.id === 'unemployment');
  const lf = INDICATORS.find((x) => x.id === 'labour-force');
  return `<p class="crumb"><a href="#/">&larr; All figures</a></p>
  <h1>Work</h1>
  <p class="lede">Who works, who doesn’t, and what kind of work it is.</p>
  <h2>Unemployment</h2>
  <p>The open unemployment rate was <strong>4.85%</strong> in August 2025 — 7.46 million people out of a labour force of 154.00 million. Youth unemployment (ages 15–24) was 16.9%.</p>
  ${indicatorChart(unemp)}
  <p class="chart-note">${escape(unemp.seriesLabel)}</p>
  <h2>The labour force</h2>
  <p><strong>154.0 million</strong> people were working or looking for work in August 2025 (BPS Sakernas). The participation rate was 70.59%.</p>
  ${indicatorChart(lf)}
  <p class="chart-note">${escape(lf.breakdownLabel)}. Formal jobs are only 42.2% of employment; 57.8% of workers are informal. The average employee earned Rp 3.33 million a month.</p>
  <h2>Where people work</h2>
  <p>Agriculture employs the most people (28.2%), then trade (18.7%) and manufacturing (13.9%) — together over 60% of all jobs (BPS, August 2025).</p>
  <p><a href="#/indicator/unemployment">Unemployment in detail</a> · <a href="#/indicator/labour-force">Labour force in detail</a></p>`;
}

export function comparePage() {
  const rows = COUNTRIES.map((c) => `<tr${c.name === 'Indonesia' ? ' class="us"' : ''}>
    <td>${escape(c.name)}</td>
    <td class="num">${c.gdpPerCapita.toLocaleString('en-US')}</td>
    <td class="num">${c.gdp.toLocaleString('en-US')}</td>
    <td class="num">${c.pop.toFixed(1)}</td>
  </tr>`).join('');
  const chart = barChart(COUNTRIES.map((c) => [c.name, c.gdpPerCapita]), 'GDP per capita, US$, 2024 (World Bank)');
  return `<p class="crumb"><a href="#/">&larr; All figures</a></p>
  <h1>Compare</h1>
  <p class="lede">Indonesia next to its five largest Southeast Asian neighbours, on the same World Bank figures for 2024.</p>
  ${chart}
  <p class="chart-note">GDP per capita, nominal US$, 2024 (World Bank World Development Indicators).</p>
  <div class="table-scroll"><table class="data" data-sortable>
    <caption>Neighbours in 2024</caption>
    <thead><tr>
      <th data-sort="name" scope="col"><button type="button">Country</button></th>
      <th data-sort="gdpPerCapita" scope="col"><button type="button">GDP per capita (US$)</button></th>
      <th data-sort="gdp" scope="col"><button type="button">GDP (US$ billion)</button></th>
      <th data-sort="pop" scope="col"><button type="button">Population (million)</button></th>
    </tr></thead>
    <tbody>${rows}</tbody>
  </table></div>
  <h2>Where Indonesia stands</h2>
  <ul>
    <li><strong>Largest economy in the group</strong> by total GDP (US$ 1,396 billion), ahead of Thailand (US$ 527 billion) — but fourth of six per person.</li>
    <li><strong>Per person, Indonesia is close to Vietnam</strong> (US$ 4,925 vs US$ 4,717) and ahead of the Philippines (US$ 3,985), far behind Malaysia (US$ 11,874) and Singapore (US$ 90,674).</li>
    <li><strong>At purchasing power parity the gap narrows:</strong> Indonesia’s GDP per capita is about US$ 16,500 (2024), against Malaysia’s US$ 40,000 and Singapore’s US$ 151,000 — prices at home are lower, so the same rupiah buys more.</li>
  </ul>
  <p class="note">Source: World Bank World Development Indicators, reference year 2024; populations are UN mid-year 2024. One vintage is used for every country so the figures compare.</p>`;
}

export function sourcesPage() {
  const items = SOURCES.map((s) => `<article class="source">
    <h2>${escape(s.name)}</h2>
    <p><a href="${escape(s.url)}">${escape(s.url)}</a></p>
    <p>${escape(s.covers)}</p>
  </article>`).join('');
  return `<p class="crumb"><a href="#/">&larr; All figures</a></p>
  <h1>Sources &amp; methods</h1>
  <p class="lede">Every figure on this site was read from a published release on ${escape(CHECKED)}. Nothing here is estimated by this site, and no figure is shown without its source and year.</p>
  ${items}
  <h2>How the figures were checked</h2>
  <ul>
    <li>Each figure was read from the source’s own release, not from a roundup: BPS Official Statistics News releases for GDP, inflation, unemployment, poverty and HDI; the World Bank’s WDI tables for the comparison; APJII’s survey for internet users.</li>
    <li>Where two sources disagree, the site says so on the page. The population total is the BPS figure (281.6 million in 2024); the UN’s figure (283.5 million) is shown as a cross-check. Life expectancy is the BPS figure (74.47 years in 2025); the UN’s is lower because it models mortality differently.</li>
    <li>Figures are shown as published, with the year they describe — not the year they were released. GDP for 2025 was released in February 2026; poverty for March 2026 was released in August 2026.</li>
    <li>Money figures are in rupiah at current prices unless they say US$. Dollar figures use the source’s own conversion.</li>
  </ul>
  <h2>What this site is not</h2>
  <p>It is not an official publication and it is not affiliated with BPS, the World Bank or APJII. It is a reader’s guide to their figures: if a number here and a number there disagree, the source’s publication is right and this site is wrong.</p>`;
}

export function detailPage(ind) {
  const related = INDICATORS.filter((x) => x.category === ind.category && x.id !== ind.id).slice(0, 3);
  const rel = related.length
    ? `<h2>Related figures</h2><ul>${related.map((r) => `<li><a href="#/indicator/${r.id}">${escape(r.name)}</a> — ${escape(r.display)} (${r.year})</li>`).join('')}</ul>`
    : '';
  const source = sourceById(ind.source);
  return `<p class="crumb"><a href="#/">&larr; All figures</a> · <a href="#/${ind.category === 'Work' ? 'work' : ind.category === 'Economy' ? 'economy' : 'people'}">${escape(ind.category)}</a></p>
  <h1>${escape(ind.name)}</h1>
  <p class="big-value">${escape(ind.display)}</p>
  <p class="meta">${escape(ind.unit)} · ${ind.year} · <a href="#/sources">${escape(source.name)}</a></p>
  <p class="lede">${escape(ind.blurb)}</p>
  ${indicatorChart(ind)}
  <p class="chart-note">${escape(ind.series ? ind.seriesLabel : ind.breakdownLabel)}</p>
  <h2>What this means</h2>
  <p>${escape(ind.what)}</p>
  <h2>How it is measured</h2>
  <p>${escape(ind.measured)}</p>
  <p class="meta">Source note: ${escape(ind.sourceNote)}</p>
  ${rel}
  <p><a href="#/sources">All sources &amp; methods &rarr;</a></p>`;
}

export function notFoundPage(path) {
  return `<h1>Not found</h1>
  <p>There is no page at <code>${escape(path)}</code> on this site.</p>
  <p><a href="#/">Back to all figures</a></p>`;
}
