# Abstract Correlation Matrix

A production-ready dApp built on Abstract L2 with Abstract Global Wallet (AGW) integration for visualizing crypto asset correlations.

## Features

- **Bitcoin Correlation Matrix**: View correlations of various assets against Bitcoin
- **Custom Token Analysis**: Select multiple tokens for detailed correlation analysis
- **Dynamic Correlation Charts**: Observe how correlations evolve over time
- **Abstract Global Wallet Integration**: Seamless wallet connection with social login support

## Tech Stack

- Next.js 15 with App Router
- React 19
- Abstract Global Wallet (AGW)
- Wagmi v2 & Viem v2
- TanStack React Query
- Recharts for data visualization
- Tailwind CSS

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000)

## Abstract L2 Integration

- Chain ID: 11124 (Abstract Testnet)
- RPC: https://api.testnet.abs.xyz
- Explorer: https://explorer.testnet.abs.xyz

## Scaling Considerations

This dApp is designed to scale to 100M+ users with:
- Efficient React Query caching
- Optimized bundle size
- Proper error boundaries
- SEO optimization
- CDN-ready static assets

## License

MIT
