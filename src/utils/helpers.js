import * as XLSX from 'xlsx';

// ---------------- Date & NAV helpers ----------------
export function parseDateValue(raw) {
  if (!raw) return null;
  if (typeof raw === 'number') {
    const parsed = XLSX.SSF.parse_date_code(raw);
    return new Date(Date.UTC(parsed.y, parsed.m - 1, parsed.d));
  }
  const parts = String(raw).split('-');
  if (parts.length === 3) {
    const [dd, mm, yyyy] = parts;
    return new Date(Number(yyyy), Number(mm) - 1, Number(dd));
  }
  const asDate = new Date(raw);
  return Number.isNaN(asDate.getTime()) ? null : asDate;
}

export function formatPercent(value) {
  if (value == null || Number.isNaN(value)) return '—';
  return `${value.toFixed(1)}%`;
}

export function formatDate(date) {
  if (!date) return '—';
  return date.toLocaleDateString('en-GB');
}

export function formatYear(value) {
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? '' : d.getFullYear();
}

export function formatFullDate(value) {
  const d = new Date(value);
  return Number.isNaN(d.getTime())
    ? ''
    : d.toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' });
}

export function addDays(date, days) {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next;
}

export function getNavOnOrBefore(series, targetDate) {
  for (let i = series.length - 1; i >= 0; i -= 1) {
    if (series[i].date <= targetDate) return series[i].nav;
  }
  return null;
}

export function pctChange(base, current) {
  if (!base || !current) return null;
  return ((current / base - 1) * 100);
}

// ---------------- Stats ----------------
export function computeReturns(series) {
  if (!series.length) return null;
  const latest = series.at(-1);
  const first = series[0];
  const ytdStart = new Date(latest.date.getFullYear(), 0, 1);

  return {
    ytd: pctChange(getNavOnOrBefore(series, ytdStart), latest.nav),
    d1: pctChange(getNavOnOrBefore(series, addDays(latest.date, -1)), latest.nav),
    w1: pctChange(getNavOnOrBefore(series, addDays(latest.date, -7)), latest.nav),
    m1: pctChange(getNavOnOrBefore(series, addDays(latest.date, -30)), latest.nav),
    m3: pctChange(getNavOnOrBefore(series, addDays(latest.date, -90)), latest.nav),
    m6: pctChange(getNavOnOrBefore(series, addDays(latest.date, -180)), latest.nav),
    y1: pctChange(getNavOnOrBefore(series, addDays(latest.date, -365)), latest.nav),
    y3: pctChange(getNavOnOrBefore(series, addDays(latest.date, -365 * 3)), latest.nav),
    si: pctChange(first.nav, latest.nav),
  };
}

export function computeDrawdowns(series) {
  const drawdowns = [];
  let peak = series[0]?.nav || 0;
  let maxDD = 0;

  series.forEach((point) => {
    peak = Math.max(peak, point.nav);
    const dd = ((point.nav / peak) - 1) * 100;
    drawdowns.push({ ...point, drawdown: dd });
    if (dd < maxDD) maxDD = dd;
  });

  return { drawdowns, maxDD, currentDD: drawdowns.at(-1)?.drawdown ?? null };
}

export function computeStats(series) {
  if (!series.length) return null;
  const returns = computeReturns(series);
  const { drawdowns, maxDD, currentDD } = computeDrawdowns(series);
  return { returns, drawdowns, maxDD, currentDD };
}

export function buildEquityChartData(series, benchmarkSeries) {
  if (!series.length) return [];
  const startNav = series[0].nav;
  const benchStart = benchmarkSeries[0]?.nav || startNav;

  return series.map((point, idx) => ({
    date: point.date.toISOString(),
    focused: (point.nav / startNav) * 100,
    benchmark: benchmarkSeries[idx] ? (benchmarkSeries[idx].nav / benchStart) * 100 : null,
  }));
}

export function buildDrawdownData(series) {
  const { drawdowns } = computeDrawdowns(series);
  return drawdowns.map((d) => ({ date: d.date.toISOString(), drawdown: Number(d.drawdown.toFixed(2)) }));
}

export function buildBenchmarkSeries(series) {
  if (!series.length) return [];
  const base = series[0].nav;
  return series.map((pt) => {
    const ratio = pt.nav / base;
    const benchmarkGrowth = 1 + (ratio - 1) * 0.75;
    return { date: pt.date, nav: base * benchmarkGrowth };
  });
}
