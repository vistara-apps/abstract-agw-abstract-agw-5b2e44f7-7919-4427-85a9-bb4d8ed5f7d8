'use client';

import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchMarketData, calculateCorrelation } from '@/lib/api';
import { LoadingSpinner } from './LoadingSpinner';
import { ErrorMessage } from './ErrorMessage';

type Timeframe = '7' | '30' | '90';

export function BitcoinCorrelationMatrix() {
  const [timeframe, setTimeframe] = useState<Timeframe>('30');

  const { data, isLoading, error } = useQuery({
    queryKey: ['bitcoin-correlation', timeframe],
    queryFn: () => fetchMarketData(timeframe),
    staleTime: 5 * 60 * 1000,
  });

  if (isLoading) {
    return <LoadingSpinner message="Loading correlation data..." />;
  }

  if (error) {
    return <ErrorMessage message="Failed to load correlation data. Please try again." />;
  }

  const correlations = data?.correlations || [];
  const assets = data?.assets || [];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold text-white">
          Bitcoin Correlation Matrix
        </h2>
        <div className="flex space-x-2">
          {(['7', '30', '90'] as Timeframe[]).map((days) => (
            <button
              key={days}
              onClick={() => setTimeframe(days)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                timeframe === days
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white'
              }`}
            >
              {days} Days
            </button>
          ))}
        </div>
      </div>

      <div className="bg-gray-800 rounded-lg p-6 shadow-xl overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr>
              <th className="text-left text-gray-400 text-sm font-medium pb-4">
                Asset
              </th>
              <th className="text-center text-gray-400 text-sm font-medium pb-4">
                Symbol
              </th>
              <th className="text-center text-gray-400 text-sm font-medium pb-4">
                Correlation to BTC
              </th>
              <th className="text-right text-gray-400 text-sm font-medium pb-4">
                Price
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-700">
            {correlations.map((item: any, index: number) => (
              <tr key={index} className="hover:bg-gray-700 transition-colors">
                <td className="py-4 text-white">{item.name}</td>
                <td className="py-4 text-center text-gray-300 font-mono">
                  {item.symbol.toUpperCase()}
                </td>
                <td className="py-4 text-center">
                  <span
                    className={`inline-block px-3 py-1 rounded-lg text-sm font-medium ${
                      item.correlation > 0.7
                        ? 'bg-green-500 text-white'
                        : item.correlation > 0.3
                        ? 'bg-blue-500 text-white'
                        : item.correlation > -0.3
                        ? 'bg-gray-600 text-white'
                        : 'bg-red-500 text-white'
                    }`}
                  >
                    {item.correlation.toFixed(3)}
                  </span>
                </td>
                <td className="py-4 text-right text-white">
                  ${item.price.toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="bg-gray-800 rounded-lg p-6 shadow-xl">
        <h3 className="text-lg font-semibold text-white mb-4">
          Correlation Legend
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="flex items-center space-x-3">
            <div className="w-4 h-4 bg-green-500 rounded"></div>
            <span className="text-gray-300 text-sm">Strong (0.7 to 1.0)</span>
          </div>
          <div className="flex items-center space-x-3">
            <div className="w-4 h-4 bg-blue-500 rounded"></div>
            <span className="text-gray-300 text-sm">Moderate (0.3 to 0.7)</span>
          </div>
          <div className="flex items-center space-x-3">
            <div className="w-4 h-4 bg-gray-600 rounded"></div>
            <span className="text-gray-300 text-sm">Weak (-0.3 to 0.3)</span>
          </div>
          <div className="flex items-center space-x-3">
            <div className="w-4 h-4 bg-red-500 rounded"></div>
            <span className="text-gray-300 text-sm">Negative (&lt; -0.3)</span>
          </div>
        </div>
      </div>
    </div>
  );
}
