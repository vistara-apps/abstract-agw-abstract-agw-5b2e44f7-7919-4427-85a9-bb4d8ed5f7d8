'use client';

import { useState } from 'react';
import { MagnifyingGlassIcon, XMarkIcon } from '@heroicons/react/24/outline';

interface TokenSelectorProps {
  selectedTokens: string[];
  onTokensChange: (tokens: string[]) => void;
}

const AVAILABLE_TOKENS = [
  { id: 'bitcoin', name: 'Bitcoin', symbol: 'BTC' },
  { id: 'ethereum', name: 'Ethereum', symbol: 'ETH' },
  { id: 'binancecoin', name: 'BNB', symbol: 'BNB' },
  { id: 'cardano', name: 'Cardano', symbol: 'ADA' },
  { id: 'solana', name: 'Solana', symbol: 'SOL' },
  { id: 'ripple', name: 'XRP', symbol: 'XRP' },
  { id: 'polkadot', name: 'Polkadot', symbol: 'DOT' },
  { id: 'dogecoin', name: 'Dogecoin', symbol: 'DOGE' },
  { id: 'avalanche-2', name: 'Avalanche', symbol: 'AVAX' },
  { id: 'chainlink', name: 'Chainlink', symbol: 'LINK' },
];

export function TokenSelector({ selectedTokens, onTokensChange }: TokenSelectorProps) {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredTokens = AVAILABLE_TOKENS.filter(
    (token) =>
      token.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      token.symbol.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const toggleToken = (tokenId: string) => {
    if (selectedTokens.includes(tokenId)) {
      onTokensChange(selectedTokens.filter((id) => id !== tokenId));
    } else {
      onTokensChange([...selectedTokens, tokenId]);
    }
  };

  return (
    <div className="bg-gray-800 rounded-lg p-6 shadow-xl">
      <h3 className="text-lg font-semibold text-white mb-4">Select Tokens</h3>

      <div className="relative mb-4">
        <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
        <input
          type="text"
          placeholder="Search tokens..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full bg-gray-900 text-white border border-gray-700 rounded-lg pl-10 pr-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div className="mb-4 flex flex-wrap gap-2">
        {selectedTokens.map((tokenId) => {
          const token = AVAILABLE_TOKENS.find((t) => t.id === tokenId);
          return token ? (
            <div
              key={tokenId}
              className="flex items-center space-x-2 bg-blue-500 text-white px-3 py-1 rounded-lg"
            >
              <span className="text-sm">{token.symbol}</span>
              <button
                onClick={() => toggleToken(tokenId)}
                className="hover:bg-blue-600 rounded-full p-1"
              >
                <XMarkIcon className="w-4 h-4" />
              </button>
            </div>
          ) : null;
        })}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 max-h-64 overflow-y-auto">
        {filteredTokens.map((token) => (
          <button
            key={token.id}
            onClick={() => toggleToken(token.id)}
            className={`p-3 rounded-lg text-left transition-colors ${
              selectedTokens.includes(token.id)
                ? 'bg-blue-500 text-white'
                : 'bg-gray-900 text-gray-300 hover:bg-gray-700'
            }`}
          >
            <div className="font-medium">{token.symbol}</div>
            <div className="text-xs opacity-75">{token.name}</div>
          </button>
        ))}
      </div>
    </div>
  );
}
