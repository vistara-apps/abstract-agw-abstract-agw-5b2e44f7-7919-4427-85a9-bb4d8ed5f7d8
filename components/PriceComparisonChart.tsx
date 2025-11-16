'use client';

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface PriceComparisonChartProps {
  tokens: string[];
  priceData: any[];
}

const CHART_COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899'];

export function PriceComparisonChart({ tokens, priceData }: PriceComparisonChartProps) {
  return (
    <div className="bg-gray-800 rounded-lg p-6 shadow-xl">
      <h3 className="text-lg font-semibold text-white mb-4">
        Price Comparison
      </h3>
      <ResponsiveContainer width="100%" height={400}>
        <LineChart data={priceData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
          <XAxis dataKey="date" stroke="#9CA3AF" />
          <YAxis stroke="#9CA3AF" />
          <Tooltip
            contentStyle={{
              backgroundColor: '#1F2937',
              border: '1px solid #374151',
              borderRadius: '8px',
            }}
            labelStyle={{ color: '#9CA3AF' }}
          />
          <Legend />
          {tokens.map((token, index) => (
            <Line
              key={token}
              type="monotone"
              dataKey={token}
              stroke={CHART_COLORS[index % CHART_COLORS.length]}
              name={token.toUpperCase()}
              strokeWidth={2}
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
