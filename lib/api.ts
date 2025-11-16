// Mock data generation for demonstration
// In production, replace with actual CoinGecko API calls

function generateMockPriceData(days: number): number[] {
  const data: number[] = [];
  let price = 40000 + Math.random() * 10000;
  
  for (let i = 0; i < days; i++) {
    price = price * (1 + (Math.random() - 0.5) * 0.05);
    data.push(price);
  }
  
  return data;
}

function calculatePearsonCorrelation(x: number[], y: number[]): number {
  const n = x.length;
  const sumX = x.reduce((a, b) => a + b, 0);
  const sumY = y.reduce((a, b) => a + b, 0);
  const sumXY = x.reduce((sum, xi, i) => sum + xi * y[i], 0);
  const sumX2 = x.reduce((sum, xi) => sum + xi * xi, 0);
  const sumY2 = y.reduce((sum, yi) => sum + yi * yi, 0);

  const numerator = n * sumXY - sumX * sumY;
  const denominator = Math.sqrt((n * sumX2 - sumX * sumX) * (n * sumY2 - sumY * sumY));

  return denominator === 0 ? 0 : numerator / denominator;
}

export async function fetchMarketData(timeframe: string) {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 1000));

  const days = parseInt(timeframe);
  const btcPrices = generateMockPriceData(days);

  const assets = [
    { id: 'ethereum', name: 'Ethereum', symbol: 'eth' },
    { id: 'binancecoin', name: 'BNB', symbol: 'bnb' },
    { id: 'cardano', name: 'Cardano', symbol: 'ada' },
    { id: 'solana', name: 'Solana', symbol: 'sol' },
    { id: 'ripple', name: 'XRP', symbol: 'xrp' },
    { id: 'polkadot', name: 'Polkadot', symbol: 'dot' },
  ];

  const correlations = assets.map((asset) => {
    const assetPrices = generateMockPriceData(days);
    const correlation = calculatePearsonCorrelation(btcPrices, assetPrices);

    return {
      ...asset,
      correlation,
      price: assetPrices[assetPrices.length - 1],
    };
  });

  return {
    assets,
    correlations,
  };
}

export async function fetchCustomTokenData(tokens: string[], timeframe: string) {
  await new Promise((resolve) => setTimeout(resolve, 1000));

  const days = parseInt(timeframe);
  const priceDataByToken: { [key: string]: number[] } = {};

  tokens.forEach((token) => {
    priceDataByToken[token] = generateMockPriceData(days);
  });

  const correlationMatrix: number[][] = [];
  tokens.forEach((token1, i) => {
    correlationMatrix[i] = [];
    tokens.forEach((token2, j) => {
      if (i === j) {
        correlationMatrix[i][j] = 1;
      } else {
        correlationMatrix[i][j] = calculatePearsonCorrelation(
          priceDataByToken[token1],
          priceDataByToken[token2]
        );
      }
    });
  });

  const priceData = Array.from({ length: days }, (_, i) => {
    const dataPoint: any = {
      date: new Date(Date.now() - (days - i) * 24 * 60 * 60 * 1000).toLocaleDateString(),
    };
    tokens.forEach((token) => {
      dataPoint[token] = priceDataByToken[token][i];
    });
    return dataPoint;
  });

  return {
    correlationMatrix,
    priceData,
  };
}

export async function fetchDynamicCorrelation(
  asset1: string,
  asset2: string,
  timeRange: string
) {
  await new Promise((resolve) => setTimeout(resolve, 1000));

  const days = parseInt(timeRange);
  const prices1 = generateMockPriceData(days);
  const prices2 = generateMockPriceData(days);

  const chartData = Array.from({ length: days }, (_, i) => {
    const windowSize = Math.min(30, i + 1);
    const window1 = prices1.slice(Math.max(0, i - windowSize + 1), i + 1);
    const window2 = prices2.slice(Math.max(0, i - windowSize + 1), i + 1);
    const correlation = calculatePearsonCorrelation(window1, window2);

    return {
      date: new Date(Date.now() - (days - i) * 24 * 60 * 60 * 1000).toLocaleDateString(),
      price1: prices1[i],
      price2: prices2[i],
      correlation,
    };
  });

  return { chartData };
}

export { calculatePearsonCorrelation as calculateCorrelation };
