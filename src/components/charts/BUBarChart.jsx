import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, LabelList } from 'recharts';

const BUBarChart = React.memo(function BUBarChart({ data, xKey = 'bu', valueKey = 'passRate', label = '% ผ่าน' }) {
  if (!data || data.length === 0) return <p className="text-center text-gray-400 py-10">ไม่มีข้อมูล</p>;

  return (
    <ResponsiveContainer width="100%" height={240}>
      <BarChart data={data} margin={{ top: 16, right: 16, left: 0, bottom: 4 }}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F3F4F6" />
        <XAxis dataKey={xKey} tick={{ fontSize: 13, fill: '#6B7280' }} axisLine={false} tickLine={false} />
        <YAxis domain={[0, 100]} tickFormatter={v => `${v}%`} tick={{ fontSize: 12, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
        <Tooltip formatter={(v) => [`${v}%`, label]} cursor={{ fill: '#F3F4F6' }} />
        <Bar dataKey={valueKey} radius={[4, 4, 0, 0]} maxBarSize={56}>
          {data.map((entry, i) => (
            <Cell key={i} fill={entry[valueKey] >= 80 ? '#10B981' : entry[valueKey] >= 50 ? '#F59E0B' : '#EF4444'} />
          ))}
          <LabelList dataKey={valueKey} position="top" formatter={v => `${v}%`} style={{ fontSize: 12, fill: '#374151', fontWeight: 600 }} />
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
});

export default BUBarChart;
