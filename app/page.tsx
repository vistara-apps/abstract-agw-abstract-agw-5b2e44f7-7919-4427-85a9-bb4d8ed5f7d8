'use client';

import { useState } from 'react';
import { Header } from '@/components/Header';
import { BitcoinCorrelationMatrix } from '@/components/BitcoinCorrelationMatrix';
import { CustomTokenAnalysis } from '@/components/CustomTokenAnalysis';
import { DynamicCorrelationChart } from '@/components/DynamicCorrelationChart';

export default function Home() {
  const [activeTab, setActiveTab] = useState<'bitcoin' | 'custom' | 'dynamic'>('bitcoin');

  return (
    <div className="min-h-screen bg-gray-900">
      <Header />
      
      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-semibold text-white mb-4">
            Abstract Correlation Matrix
          </h1>
          <p className="text-gray-400 text-lg">
            Visualize crypto asset correlations to Bitcoin and custom tokens
          </p>
        </div>

        <div className="mb-8 border-b border-gray-700">
          <nav className="flex space-x-8">
            <button
              onClick={() => setActiveTab('bitcoin')}
              className={`pb-4 px-2 text-sm font-medium border-b-2 transition-colors ${
                activeTab === 'bitcoin'
                  ? 'border-blue-500 text-blue-500'
                  : 'border-transparent text-gray-400 hover:text-white hover:border-gray-500'
              }`}
            >
              Bitcoin Correlation
            </button>
            <button
              onClick={() => setActiveTab('custom')}
              className={`pb-4 px-2 text-sm font-medium border-b-2 transition-colors ${
                activeTab === 'custom'
                  ? 'border-blue-500 text-blue-500'
                  : 'border-transparent text-gray-400 hover:text-white hover:border-gray-500'
              }`}
            >
              Custom Analysis
            </button>
            <button
              onClick={() => setActiveTab('dynamic')}
              className={`pb-4 px-2 text-sm font-medium border-b-2 transition-colors ${
                activeTab === 'dynamic'
                  ? 'border-blue-500 text-blue-500'
                  : 'border-transparent text-gray-400 hover:text-white hover:border-gray-500'
              }`}
            >
              Dynamic Charts
            </button>
          </nav>
        </div>

        <div className="space-y-8">
          {activeTab === 'bitcoin' && <BitcoinCorrelationMatrix />}
          {activeTab === 'custom' && <CustomTokenAnalysis />}
          {activeTab === 'dynamic' && <DynamicCorrelationChart />}
        </div>
      </main>

      <footer className="mt-16 border-t border-gray-800 py-8">
        <div className="max-w-7xl mx-auto px-6 text-center text-gray-500 text-sm">
          <p>Built on Abstract L2 with AGW Integration</p>
          <p className="mt-2">Chain ID: 11124 | Testnet</p>
        </div>
      </footer>
    </div>
  );
}
