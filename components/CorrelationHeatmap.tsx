'use client';

interface CorrelationHeatmapProps {
  tokens: string[];
  correlationMatrix: number[][];
}

export function CorrelationHeatmap({ tokens, correlationMatrix }: CorrelationHeatmapProps) {
  const getColorForCorrelation = (value: number): string => {
    if (value > 0.7) return 'bg-green-500';
    if (value > 0.3) return 'bg-blue-500';
    if (value > -0.3) return 'bg-gray-600';
    return 'bg-red-500';
  };

  return (
    <div className="bg-gray-800 rounded-lg p-6 shadow-xl overflow-x-auto">
      <h3 className="text-lg font-semibold text-white mb-4">
        Correlation Heatmap
      </h3>
      <div className="inline-block min-w-full">
        <table className="border-collapse">
          <thead>
            <tr>
              <th className="p-2"></th>
              {tokens.map((token) => (
                <th key={token} className="p-2 text-gray-400 text-sm font-medium">
                  {token.slice(0, 3).toUpperCase()}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {tokens.map((token1, i) => (
              <tr key={token1}>
                <td className="p-2 text-gray-400 text-sm font-medium">
                  {token1.slice(0, 3).toUpperCase()}
                </td>
                {tokens.map((token2, j) => (
                  <td key={token2} className="p-1">
                    <div
                      className={`w-16 h-16 flex items-center justify-center rounded-lg ${getColorForCorrelation(
                        correlationMatrix[i][j]
                      )}`}
                    >
                      <span className="text-white text-sm font-medium">
                        {correlationMatrix[i][j].toFixed(2)}
                      </span>
                    </div>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
