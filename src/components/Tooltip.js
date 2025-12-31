import React from 'react';
import { formatFullDate, formatPercent } from '../utils/helpers';

export function EquityTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  const date = formatFullDate(label);
  const focused = payload.find((p) => p.dataKey === 'focused');
  const benchmark = payload.find((p) => p.dataKey === 'benchmark');

  return (
    <div className="tooltip">
      <div className="tooltip-date">{date}</div>
      {focused && <div className="tooltip-row"><span className="dot dot-focused" />Focused: <strong>{focused.value.toFixed(2)}</strong></div>}
      {benchmark && <div className="tooltip-row"><span className="dot dot-benchmark" />NIFTY50 (synthetic): <strong>{benchmark.value.toFixed(2)}</strong></div>}
    </div>
  );
}

export function DrawdownTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="tooltip">
      <div className="tooltip-date">{formatFullDate(label)}</div>
      <div className="tooltip-row drawdown-cell"><span className="dot dot-drawdown" />Drawdown: <strong>{formatPercent(payload[0].value)}</strong></div>
    </div>
  );
}
