'use client';

import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchCustomTokenData } from '@/lib/api';
import { TokenSelector } from './TokenSelector';
import { CorrelationHeatmap } from './CorrelationHeatmap';
import { PriceComparisonChart } from './PriceComparisonChart';
import { LoadingSpinner } from './LoadingSpinner';
import { ErrorMessage } from './ErrorMessage';

export function CustomTokenAnalysis() {
  const [selectedTokens, setSelectedTokens] = useState<string[]>(['bitcoin', 'ethereum']);
  const [timeframe, setTimeframe] = useState<'7' | '30' | '90'>('30');

  const { data, isLoading, error } = useQuery({
    queryKey: ['custom-tokens', selectedTokens, timeframe],
    queryFn: () => fetchCustomTokenData(selectedTokens, timeframe),
    enabled: selectedTokens.length >= 2,
    staleTime: 5 * 60 * 1000,
  });

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-white mb-4">
          Custom Token Analysis
        </h2>
        <p className="text-gray-400">
          Select multiple tokens to analyze their correlations and price movements
        </p>
      </div>

      <TokenSelector
        selectedTokens={selectedTokens}
        onTokensChange={setSelectedTokens}
      />

      <div className="flex space-x-2">
        {(['7', '30', '90'] as const).map((days) => (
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

      {isLoading && <LoadingSpinner message="Analyzing token correlations..." />}

      {error && (
        <ErrorMessage message="Failed to analyze tokens. Please try again." />
      )}

      {data && !isLoading && !error && (
        <>
          <CorrelationHeatmap
            tokens={selectedTokens}
            correlationMatrix={data.correlationMatrix}
          />
          <PriceComparisonChart
            tokens={selectedTokens}
            priceData={data.priceData}
          />
        </>
      )}
    </div>
  );
}
