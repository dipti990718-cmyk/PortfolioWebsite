import React, { useState, useMemo, useEffect } from 'react';
import useNavData from '../hooks/useNavData';
import { computeStats, buildBenchmarkSeries, buildEquityChartData, buildDrawdownData, formatPercent } from '../utils/helpers';
import EquityChart from './EquityChart';
import DrawdownChart from './DrawdownChart';

export default function PortfolioPage() {
  const { series, loading, error } = useNavData();
  const [fromDate, setFromDate] = useState(null);
  const [toDate, setToDate] = useState(null);

  useEffect(() => {
    if (series.length) {
      setFromDate(series[0].date);
      setToDate(series.at(-1).date);
    }
  }, [series]);

  const filteredSeries = useMemo(() => {
    if (!series.length) return [];
    return series.filter((s) => (!fromDate || s.date >= fromDate) && (!toDate || s.date <= toDate));
  }, [series, fromDate, toDate]);

  const benchmarkSeries = useMemo(() => buildBenchmarkSeries(filteredSeries), [filteredSeries]);
  const focusedStats = useMemo(() => computeStats(filteredSeries), [filteredSeries]);
  const benchmarkStats = useMemo(() => computeStats(benchmarkSeries), [benchmarkSeries]);
  const trailingRows = useMemo(() =>
    [
      { name: 'Focused', stats: focusedStats },
      { name: 'NIFTY50 (synthetic)', stats: benchmarkStats },
    ].filter(r => r.stats),
  [focusedStats, benchmarkStats]);

  const equityData = useMemo(() => buildEquityChartData(filteredSeries, benchmarkSeries), [filteredSeries, benchmarkSeries]);
  const drawdownData = useMemo(() => buildDrawdownData(filteredSeries), [filteredSeries]);

  const handleReset = (e) => {
    e.preventDefault();
    if (series.length) {
      setFromDate(series[0].date);
      setToDate(series.at(-1).date);
    }
  };

  return (
    <div className="page">
      <header className="page-header">
        <h1>Trailing Returns</h1>
      </header>

      {loading && <div className="notice">Loading NAV data…</div>}
      {error && <div className="notice error">{error}</div>}

      {!loading && !error && (
        <>
          <div className="table-card">
            <table className="trail-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>YTD</th>
                  <th>1D</th>
                  <th>1W</th>
                  <th>1M</th>
                  <th>3M</th>
                  <th>6M</th>
                  <th>1Y</th>
                  <th>3Y</th>
                  <th>SI</th>
                  <th>DD</th>
                  <th>MAXDD</th>
                </tr>
              </thead>
              <tbody>
                {trailingRows.map(({ name, stats }) => (
                  <tr key={name}>
                    <td className="name-cell">{name === 'NIFTY50 (synthetic)' ? 'NIFTY50' : name}</td>
                    <td className={stats.returns.ytd < 0 ? 'drawdown-cell' : ''}>{formatPercent(stats.returns.ytd)}</td>
                    <td>{formatPercent(stats.returns.d1)}</td>
                    <td>{formatPercent(stats.returns.w1)}</td>
                    <td>{formatPercent(stats.returns.m1)}</td>
                    <td>{formatPercent(stats.returns.m3)}</td>
                    <td>{formatPercent(stats.returns.m6)}</td>
                    <td>{formatPercent(stats.returns.y1)}</td>
                    <td>{formatPercent(stats.returns.y3)}</td>
                    <td>{formatPercent(stats.returns.si)}</td>
                    <td className="drawdown-cell">{formatPercent(stats.currentDD)}</td>
                    <td className="drawdown-cell">{formatPercent(stats.maxDD)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="table-note">Note: Returns above 1 year are annualised.</div>

          <section className="chart-card">
            <div className="chart-header">
              <div>
                <div className="chart-title">Equity curve</div>
                <div className="chart-meta">
                  <span>Live since 2019-01-01</span>
                  <a className="reset-link" href="#reset" onClick={handleReset}>↻ Reset</a>
                </div>
              </div>
              <div className="date-range">
                <div className="date-box">
                  <div className="date-label">From date</div>
                  <input
                    type="date"
                    className="date-picker"
                    value={fromDate ? fromDate.toISOString().slice(0, 10) : ''}
                    onChange={(e) => setFromDate(new Date(e.target.value))}
                  />
                </div>
                <div className="date-box">
                  <div className="date-label">To date</div>
                  <input
                    type="date"
                    className="date-picker"
                    value={toDate ? toDate.toISOString().slice(0, 10) : ''}
                    onChange={(e) => setToDate(new Date(e.target.value))}
                  />
                </div>
              </div>
            </div>

            <div className="chart-wrapper">
              <EquityChart data={equityData} />
            </div>

            <div className="chart-wrapper drawdown-chart">
              <DrawdownChart data={drawdownData} />
            </div>
          </section>
        </>
      )}
    </div>
  );
}
