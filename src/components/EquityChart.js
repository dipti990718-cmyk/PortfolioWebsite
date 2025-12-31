import React from 'react';
import { ResponsiveContainer, LineChart, Line, CartesianGrid, XAxis, YAxis, Tooltip } from 'recharts';
import { formatYear } from '../utils/helpers';
import { EquityTooltip } from './Tooltip';

export default function EquityChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height={400}>
      <LineChart data={data} margin={{ top: 4, right: 14, left: 28, bottom: 12 }}>
        <CartesianGrid stroke="#f2f4f6" vertical={false} />
        <XAxis
          dataKey="date"
          tickFormatter={formatYear}
          minTickGap={40}
          tickMargin={8}
          tick={{ fontSize: 11, fill: '#8a94a1' }}
        />
        <YAxis
          tick={{ fontSize: 11, fill: '#8a94a1' }}
          axisLine={false}
          tickLine={false}
          domain={[0, 'dataMax']}
          ticks={[0, 50, 100, 150, 200, 250, 300, 350]}
        />
        <Tooltip content={<EquityTooltip />} />
        <Line type="monotone" dataKey="focused" name="Focused" stroke="#1c9d73" strokeWidth={2} dot={false} activeDot={{ r: 4 }} />
        <Line type="monotone" dataKey="benchmark" name="NIFTY50 (synthetic)" stroke="#1f51ff" strokeWidth={1.6} dot={false} />
      </LineChart>
    </ResponsiveContainer>
  );
}
