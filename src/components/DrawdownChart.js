import React from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { formatYear } from '../utils/helpers';
import { DrawdownTooltip } from './Tooltip';

export default function DrawdownChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height={180}>
      <AreaChart data={data} margin={{ top: 0, right: 14, left: 28, bottom: 0 }}>
        <defs>
          <linearGradient id="ddFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f87171" stopOpacity={0.6} />
            <stop offset="100%" stopColor="#f87171" stopOpacity={0.2} />
          </linearGradient>
        </defs>
        <XAxis
          dataKey="date"
          tickFormatter={formatYear}
          tick={{ fontSize: 11, fill: '#9ca3af' }}
          minTickGap={32}
          tickMargin={6}
        />
        <YAxis
          tickFormatter={(v) => `${v}%`}
          tick={{ fontSize: 11, fill: '#9ca3af' }}
          axisLine={false}
          tickLine={false}
          domain={['dataMin', 5]}
          ticks={[-40, -20, 0]}
        />
        <Tooltip content={<DrawdownTooltip />} />
        <ReferenceLine y={0} stroke="#9ca3af" strokeDasharray="3 3" />
        <Area type="monotone" dataKey="drawdown" stroke="#ef4444" fill="url(#ddFill)" name="Drawdown" />
      </AreaChart>
    </ResponsiveContainer>
  );
}
