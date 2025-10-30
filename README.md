# Stock Portfolio App

A beautiful, modern stock portfolio tracking application built with Next.js, TypeScript, and Tailwind CSS. Track your favorite stocks with real-time data, interactive charts, and smooth animations.

## Features

- 📈 **Real-time Stock Data** - Fetch live stock quotes using Alpha Vantage API
- 📊 **Interactive Charts** - Beautiful price charts with smooth animations
- 👀 **Watchlist Management** - Add, remove, and organize your favorite stocks
- 💼 **Key Metrics** - View P/E ratio, market cap, volume, 52-week highs/lows, and more
- 🎨 **Beautiful UI** - Modern design with smooth transitions and animations
- 🔄 **Auto-refresh** - Refresh stock data with a single click
- 💾 **Local Storage** - Your watchlist persists across sessions

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm

### Installation

1. Clone the repository or navigate to the project directory

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Create a `.env.local` file in the root directory:
```env
NEXT_PUBLIC_ALPHAVANTAGE_API_KEY=your_api_key_here
```

4. Get your Alpha Vantage API key:
   - Visit [Alpha Vantage](https://www.alphavantage.co/support/#api-key)
   - Sign up for a free API key
   - Add it to your `.env.local` file

5. Run the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser

## Usage

1. **Add Stocks**: Type a ticker symbol (e.g., AAPL, MSFT, GOOGL) in the search box and click "Add to Watchlist"
2. **View Details**: Click on any stock in your watchlist to see detailed information, charts, and metrics
3. **Refresh Data**: Click the refresh button on any stock card or detail view to update prices
4. **Remove Stocks**: Click the X button on any stock card to remove it from your watchlist

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Charts**: Recharts
- **Icons**: Lucide React
- **API**: Alpha Vantage Stock API

## Project Structure

```
├── app/
│   ├── globals.css       # Global styles
│   ├── layout.tsx        # Root layout
│   └── page.tsx          # Main page
├── components/
│   ├── StockSearch.tsx   # Stock search component
│   ├── Watchlist.tsx     # Watchlist display
│   ├── StockDetail.tsx   # Stock detail view
│   └── StockChart.tsx    # Price chart component
├── utils/
│   ├── alphavantage.ts   # Alpha Vantage API integration
│   └── watchlist.ts      # Watchlist management utilities
└── types/
    └── stock.ts          # TypeScript type definitions
```

## API Rate Limits

The free Alpha Vantage API has rate limits:
- 5 API calls per minute
- 500 API calls per day

Consider upgrading to a premium plan for higher limits.

## License

MIT

