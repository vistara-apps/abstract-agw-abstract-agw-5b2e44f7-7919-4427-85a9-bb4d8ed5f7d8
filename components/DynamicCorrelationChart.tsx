'use client';

import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchDynamicCorrelation } from '@/lib/api';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { LoadingSpinner } from './LoadingSpinner';
import { ErrorMessage } from './ErrorMessage';

export function DynamicCorrelationChart() {
  const [asset1, setAsset1] = useState('bitcoin');
  const [asset2, setAsset2] = useState('ethereum');
  const [timeRange, setTimeRange] = useState<'30' | '90' | '180'>('90');

  const { data, isLoading, error } = useQuery({
    queryKey: ['dynamic-correlation', asset1, asset2, timeRange],
    queryFn: () => fetchDynamicCorrelation(asset1, asset2, timeRange),
    staleTime: 5 * 60 * 1000,
  });

  const popularAssets = [
    { id: 'bitcoin', name: 'Bitcoin' },
    { id: 'ethereum', name: 'Ethereum' },
    { id: 'binancecoin', name: 'BNB' },
    { id: 'cardano', name: 'Cardano' },
    { id: 'solana', name: 'Solana' },
    { id: 'ripple', name: 'XRP' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-white mb-4">
          Dynamic Correlation Explorer
        </h2>
        <p className="text-gray-400">
          Observe how correlations evolve over time with price movements
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-gray-400 text-sm mb-2">Asset 1</label>
          <select
            value={asset1}
            onChange={(e) => setAsset1(e.target.value)}
            className="w-full bg-gray-800 text-white border border-gray-700 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {popularAssets.map((asset) => (
              <option key={asset.id} value={asset.id}>
                {asset.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-gray-400 text-sm mb-2">Asset 2</label>
          <select
            value={asset2}
            onChange={(e) => setAsset2(e.target.value)}
            className="w-full bg-gray-800 text-white border border-gray-700 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {popularAssets.map((asset) => (
              <option key={asset.id} value={asset.id}>
                {asset.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-gray-400 text-sm mb-2">Time Range</label>
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value as '30' | '90' | '180')}
            className="w-full bg-gray-800 text-white border border-gray-700 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="30">30 Days</option>
            <option value="90">90 Days</option>
            <option value="180">180 Days</option>
          </select>
        </div>
      </div>

      {isLoading && <LoadingSpinner message="Loading correlation data..." />}

      {error && (
        <ErrorMessage message="Failed to load correlation data. Please try again." />
      )}

      {data && !isLoading && !error && (
        <div className="bg-gray-800 rounded-lg p-6 shadow-xl">
          <h3 className="text-lg font-semibold text-white mb-4">
            Price &amp; Correlation Over Time
          </h3>
          <ResponsiveContainer width="100%" height={400}>
            <LineChart data={data.chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="date" stroke="#9CA3AF" />
              <YAxis yAxisId="left" stroke="#9CA3AF" />
              <YAxis yAxisId="right" orientation="right" stroke="#9CA3AF" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1F2937',
                  border: '1px solid #374151',
                  borderRadius: '8px',
                }}
                labelStyle={{ color: '#9CA3AF' }}
              />
              <Legend />
              <Line
                yAxisId="left"
                type="monotone"
                dataKey="price1"
                stroke="#3B82F6"
                name={`${asset1} Price`}
                strokeWidth={2}
              />
              <Line
                yAxisId="left"
                type="monotone"
                dataKey="price2"
                stroke="#10B981"
                name={`${asset2} Price`}
                strokeWidth={2}
              />
              <Line
                yAxisId="right"
                type="monotone"
                dataKey="correlation"
                stroke="#F59E0B"
                name="Correlation"
                strokeWidth={2}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}
