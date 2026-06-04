import React, { Suspense } from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const COLORS = ['#10B981', '#F59E0B', '#EF4444', '#6B7280'];
const LABELS = ['Completed', 'In Progress', 'Overdue', 'Not Started'];

const StatusPieChart = React.memo(function StatusPieChart({ stats, donut = false }) {
  const chartData = [
    { name: 'เรียนจบแล้ว', value: stats.completed, color: COLORS[0] },
    { name: 'กำลังเรียน', value: stats.inProgress, color: COLORS[1] },
    { name: 'เกินกำหนด', value: stats.overdue, color: COLORS[2] },
    { name: 'ยังไม่เริ่ม', value: stats.notStarted, color: COLORS[3] },
  ].filter(d => d.value > 0);

  const total = chartData.reduce((s, d) => s + d.value, 0);

  if (total === 0) return <p className="text-center text-gray-400 py-10">ไม่มีข้อมูล</p>;

  return (
    <ResponsiveContainer width="100%" height={260}>
      <PieChart>
        <Pie
          data={chartData}
          cx="50%"
          cy="50%"
          innerRadius={donut ? 60 : 0}
          outerRadius={donut ? 90 : 90}
          paddingAngle={2}
          dataKey="value"
          label={donut ? false : ({ name, percent }) => `${(percent * 100).toFixed(0)}%`}
        >
          {chartData.map((entry, index) => (
            <Cell key={index} fill={entry.color} />
          ))}
        </Pie>
        {donut && (
          <text x="50%" y="50%" textAnchor="middle" dominantBaseline="middle" className="text-lg font-bold" fill="#111827">
            <tspan x="50%" dy="-0.5em" fontSize="22" fontWeight="700">{stats.passRate ?? Math.round((stats.completed / total) * 100)}%</tspan>
            <tspan x="50%" dy="1.4em" fontSize="12" fill="#6B7280">ผ่านแล้ว</tspan>
          </text>
        )}
        <Tooltip formatter={(value, name) => [`${value} คน (${Math.round((value / total) * 100)}%)`, name]} />
        <Legend />
      </PieChart>
    </ResponsiveContainer>
  );
});

export default StatusPieChart;
