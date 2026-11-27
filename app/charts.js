// Charts for Indonesia in Numbers: plain SVG, drawn from the data, no
// library. A chart is a string of SVG; the views put it on the page.
// All three kinds share one scale rule: bars and lines start at zero unless
// the values are all far from it, in which case the axis says so.

const INK = '#1a2e22';
const MUTED = '#5c6b60';
const GREEN = '#166534';
const TEAL = '#0e7490';
const GOLD = '#b45309';
const GRID = '#dfe5dc';

function fmt(v) {
  if (Math.abs(v) >= 1000) return v.toLocaleString('en-US', { maximumFractionDigits: 0 });
  if (Math.abs(v) >= 100) return v.toLocaleString('en-US', { maximumFractionDigits: 1 });
  return String(Number(v.toFixed(2)));
}

function niceMax(values) {
  // Round the tallest value up to a "nice" axis top: 1, 1.5, 2, 2.5, 3, 4,
  // 5, 6, 8 or 10 times a power of ten. Keeps bars filling the plot without
  // inventing an axis that flatters the data.
  const top = Math.max(...values.map((v) => Math.abs(v)));
  if (top <= 0) return 1;
  const pow = 10 ** Math.floor(Math.log10(top));
  const n = top / pow;
  const step = [1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10].find((s) => s >= n) ?? 10;
  return step * pow;
}

// A vertical bar chart. `series` is [[label, value], ...]. Negative values
// draw below the zero line. Width is fixed in the SVG viewBox; the page
// scales it with CSS.
export function barChart(series, label, { height = 220, width = 640 } = {}) {
  const values = series.map(([, v]) => v);
  const max = niceMax(values);
  const min = Math.min(0, ...values);
  const padL = 56;
  const padB = 28;
  const padT = 26;
  const plotW = width - padL - 12;
  const plotH = height - padT - padB;
  const zeroY = padT + (max / (max - min)) * plotH;
  const slot = plotW / series.length;
  const barW = Math.min(56, slot * 0.62);
  let out = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${label}" class="chart">`;
  out += `<line x1="${padL}" y1="${zeroY}" x2="${width - 12}" y2="${zeroY}" stroke="${INK}" stroke-width="1.5"/>`;
  for (const frac of [0.5, 1]) {
    const y = padT + (1 - frac) * plotH * (max / (max - min));
    out += `<line x1="${padL}" y1="${y}" x2="${width - 12}" y2="${y}" stroke="${GRID}" stroke-width="1"/>`;
    out += `<text x="${padL - 8}" y="${y + 4}" text-anchor="end" class="axis">${fmt(max * frac)}</text>`;
  }
  if (min < 0) {
    out += `<text x="${padL - 8}" y="${padT + plotH + 4}" text-anchor="end" class="axis">${fmt(min)}</text>`;
  }
  series.forEach(([name, v], i) => {
    const x = padL + i * slot + (slot - barW) / 2;
    const h = (Math.abs(v) / (max - min)) * plotH;
    const y = v >= 0 ? zeroY - h : zeroY;
    const color = v < 0 ? GOLD : i === series.length - 1 ? TEAL : GREEN;
    out += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${Math.max(h, 1).toFixed(1)}" fill="${color}"><title>${name}: ${fmt(v)}</title></rect>`;
    out += `<text x="${(x + barW / 2).toFixed(1)}" y="${(v >= 0 ? y - 6 : y + h + 14).toFixed(1)}" text-anchor="middle" class="value">${fmt(v)}</text>`;
    out += `<text x="${(x + barW / 2).toFixed(1)}" y="${height - 8}" text-anchor="middle" class="axis">${name}</text>`;
  });
  out += `<text x="${padL}" y="14" class="axis-title">${label}</text></svg>`;
  return out;
}

// A line chart with dots. Same viewBox convention as barChart.
export function lineChart(series, label, { height = 220, width = 640 } = {}) {
  const values = series.map(([, v]) => v);
  const lo = Math.min(...values);
  const hi = Math.max(...values);
  const span = hi - lo || 1;
  const floor = lo - span * 0.15;
  const ceil = hi + span * 0.15;
  const padL = 56;
  const padB = 28;
  const padT = 26;
  const plotW = width - padL - 12;
  const plotH = height - padT - padB;
  const x = (i) => padL + (i / (series.length - 1)) * plotW;
  const y = (v) => padT + ((ceil - v) / (ceil - floor)) * plotH;
  let out = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${label}" class="chart">`;
  for (const frac of [0, 0.5, 1]) {
    const v = floor + frac * (ceil - floor);
    const yy = y(v);
    out += `<line x1="${padL}" y1="${yy}" x2="${width - 12}" y2="${yy}" stroke="${GRID}" stroke-width="1"/>`;
    out += `<text x="${padL - 8}" y="${yy + 4}" text-anchor="end" class="axis">${fmt(v)}</text>`;
  }
  const points = series.map(([n, v], i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  out += `<polyline points="${points}" fill="none" stroke="${TEAL}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`;
  series.forEach(([name, v], i) => {
    out += `<circle cx="${x(i).toFixed(1)}" cy="${y(v).toFixed(1)}" r="4" fill="${TEAL}"><title>${name}: ${fmt(v)}</title></circle>`;
    out += `<text x="${x(i).toFixed(1)}" y="${(y(v) - 10).toFixed(1)}" text-anchor="middle" class="value">${fmt(v)}</text>`;
    out += `<text x="${x(i).toFixed(1)}" y="${height - 8}" text-anchor="middle" class="axis">${name}</text>`;
  });
  out += `<text x="${padL}" y="14" class="axis-title">${label}</text></svg>`;
  return out;
}

// A horizontal breakdown: each row is [label, value]; the longest row fills
// the track. Used for parts of a whole, such as the labour force.
export function breakdownChart(rows, label, { width = 640 } = {}) {
  const top = Math.max(...rows.map(([, v]) => v));
  const rowH = 34;
  const height = rows.length * rowH + 30;
  const padL = 170;
  const padR = 64;
  const plotW = width - padL - padR;
  let out = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${label}" class="chart">`;
  out += `<text x="0" y="14" class="axis-title">${label}</text>`;
  rows.forEach(([name, v], i) => {
    const y = 26 + i * rowH;
    const w = Math.max((v / top) * plotW, 2);
    const color = i === 0 ? TEAL : i === 1 ? GREEN : GOLD;
    out += `<text x="0" y="${y + 13}" class="axis">${name}</text>`;
    out += `<rect x="${padL}" y="${y}" width="${w.toFixed(1)}" height="18" fill="${color}"><title>${name}: ${fmt(v)} million</title></rect>`;
    out += `<text x="${padL + w + 8}" y="${y + 13}" class="value">${fmt(v)}m</text>`;
  });
  out += '</svg>';
  return out;
}

// Pick the right chart for an indicator.
export function indicatorChart(ind) {
  if (ind.chart === 'line') return lineChart(ind.series, ind.seriesLabel);
  if (ind.chart === 'breakdown') return breakdownChart(ind.breakdown, ind.breakdownLabel);
  return barChart(ind.series, ind.seriesLabel);
}
