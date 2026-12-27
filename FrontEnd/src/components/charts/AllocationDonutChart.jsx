import React from 'react';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from 'recharts';
import { formatCurrency } from '../../utils/formatters';

const COLORS = ['#10B981', '#3B82F6', '#F59E0B', '#8B5CF6', '#EC4899', '#06B6D4'];

const CustomPieTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    const data = payload[0];
    return (
      <div className="bg-[#111827] border border-slate-700 p-2.5 rounded-xl shadow-xl">
        <p className="text-xs font-bold text-slate-100">{data.name}</p>
        <p className="text-xs text-emerald-400 font-semibold">{formatCurrency(data.value)}</p>
      </div>
    );
  }
  return null;
};

export const AllocationDonutChart = ({ holdings = [], height = 240 }) => {
  const chartData = holdings.map((h) => ({
    name: `${h.name} (${h.symbol})`,
    value: h.totalValue,
  }));

  return (
    <div style={{ width: '100%', height }} className="relative flex items-center justify-center">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={85}
            paddingAngle={4}
            dataKey="value"
          >
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} stroke="#111827" strokeWidth={2} />
            ))}
          </Pie>
          <Tooltip content={<CustomPieTooltip />} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};
