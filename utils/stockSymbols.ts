// Popular stock symbols database for autocomplete
export interface StockSymbol {
  symbol: string;
  name: string;
}

export const POPULAR_STOCKS: StockSymbol[] = [
  // A
  { symbol: 'AAPL', name: 'Apple Inc.' },
  { symbol: 'AMZN', name: 'Amazon.com Inc.' },
  { symbol: 'AMD', name: 'Advanced Micro Devices' },
  { symbol: 'ADBE', name: 'Adobe Inc.' },
  { symbol: 'ABBV', name: 'AbbVie Inc.' },
  { symbol: 'AAL', name: 'American Airlines Group' },
  { symbol: 'ACN', name: 'Accenture plc' },
  { symbol: 'ADP', name: 'Automatic Data Processing' },
  { symbol: 'AI', name: 'C3.ai Inc.' },
  { symbol: 'ANET', name: 'Arista Networks' },
  
  // B
  { symbol: 'BA', name: 'Boeing Company' },
  { symbol: 'BAC', name: 'Bank of America' },
  { symbol: 'BRK.B', name: 'Berkshire Hathaway' },
  { symbol: 'BMY', name: 'Bristol-Myers Squibb' },
  { symbol: 'BLK', name: 'BlackRock Inc.' },
  
  // C
  { symbol: 'CRM', name: 'Salesforce.com Inc.' },
  { symbol: 'COST', name: 'Costco Wholesale' },
  { symbol: 'CSCO', name: 'Cisco Systems' },
  { symbol: 'CVX', name: 'Chevron Corporation' },
  { symbol: 'C', name: 'Citigroup Inc.' },
  
  // D
  { symbol: 'DIS', name: 'Walt Disney Company' },
  { symbol: 'DOW', name: 'Dow Inc.' },
  { symbol: 'DPZ', name: "Domino's Pizza" },
  
  // E
  { symbol: 'EBAY', name: 'eBay Inc.' },
  { symbol: 'EXPE', name: 'Expedia Group' },
  
  // F
  { symbol: 'FB', name: 'Meta Platforms Inc.' },
  { symbol: 'FDX', name: 'FedEx Corporation' },
  { symbol: 'F', name: 'Ford Motor Company' },
  
  // G
  { symbol: 'GOOGL', name: 'Alphabet Inc. (Class A)' },
  { symbol: 'GOOG', name: 'Alphabet Inc. (Class C)' },
  { symbol: 'GS', name: 'Goldman Sachs Group' },
  { symbol: 'GME', name: 'GameStop Corp.' },
  
  // H
  { symbol: 'HD', name: 'Home Depot Inc.' },
  { symbol: 'HON', name: 'Honeywell International' },
  { symbol: 'HPQ', name: 'HP Inc.' },
  
  // I
  { symbol: 'IBM', name: 'International Business Machines' },
  { symbol: 'INTC', name: 'Intel Corporation' },
  { symbol: 'INTU', name: 'Intuit Inc.' },
  
  // J
  { symbol: 'JNJ', name: 'Johnson & Johnson' },
  { symbol: 'JPM', name: 'JPMorgan Chase & Co.' },
  
  // K
  { symbol: 'KO', name: 'Coca-Cola Company' },
  
  // L
  { symbol: 'LMT', name: 'Lockheed Martin' },
  { symbol: 'LYFT', name: 'Lyft Inc.' },
  
  // M
  { symbol: 'MA', name: 'Mastercard Inc.' },
  { symbol: 'MCD', name: "McDonald's Corporation" },
  { symbol: 'MDT', name: 'Medtronic plc' },
  { symbol: 'MSFT', name: 'Microsoft Corporation' },
  { symbol: 'MU', name: 'Micron Technology' },
  
  // N
  { symbol: 'NFLX', name: 'Netflix Inc.' },
  { symbol: 'NKE', name: 'Nike Inc.' },
  { symbol: 'NOC', name: 'Northrop Grumman' },
  { symbol: 'NVDA', name: 'NVIDIA Corporation' },
  
  // O
  { symbol: 'ORCL', name: 'Oracle Corporation' },
  
  // P
  { symbol: 'PFE', name: 'Pfizer Inc.' },
  { symbol: 'PG', name: 'Procter & Gamble' },
  { symbol: 'PYPL', name: 'PayPal Holdings' },
  
  // Q
  { symbol: 'QCOM', name: 'Qualcomm Inc.' },
  
  // R
  { symbol: 'RTX', name: 'Raytheon Technologies' },
  
  // S
  { symbol: 'SBUX', name: 'Starbucks Corporation' },
  { symbol: 'SHOP', name: 'Shopify Inc.' },
  { symbol: 'SPOT', name: 'Spotify Technology' },
  { symbol: 'SPY', name: 'SPDR S&P 500 ETF' },
  
  // T
  { symbol: 'T', name: 'AT&T Inc.' },
  { symbol: 'TGT', name: 'Target Corporation' },
  { symbol: 'TSLA', name: 'Tesla Inc.' },
  { symbol: 'TXN', name: 'Texas Instruments' },
  { symbol: 'TWTR', name: 'Twitter Inc.' },
  
  // U
  { symbol: 'UBER', name: 'Uber Technologies' },
  { symbol: 'UNH', name: 'UnitedHealth Group' },
  
  // V
  { symbol: 'V', name: 'Visa Inc.' },
  { symbol: 'VZ', name: 'Verizon Communications' },
  
  // W
  { symbol: 'WMT', name: 'Walmart Inc.' },
  { symbol: 'WFC', name: 'Wells Fargo & Company' },
  
  // X
  { symbol: 'XOM', name: 'Exxon Mobil Corporation' },
  
  // Z
  { symbol: 'ZM', name: 'Zoom Video Communications' },
  { symbol: 'Z', name: 'Zillow Group' },
];

export function searchStocks(query: string, limit: number = 10): StockSymbol[] {
  if (!query || query.length === 0) {
    return POPULAR_STOCKS.slice(0, limit);
  }

  const upperQuery = query.toUpperCase();
  
  // Exact symbol matches first
  const exactMatches = POPULAR_STOCKS.filter(
    (stock) => stock.symbol === upperQuery
  );

  // Symbol starts with query
  const symbolStartsWith = POPULAR_STOCKS.filter(
    (stock) =>
      stock.symbol.startsWith(upperQuery) && stock.symbol !== upperQuery
  );

  // Name contains query
  const nameContains = POPULAR_STOCKS.filter(
    (stock) =>
      stock.name.toUpperCase().includes(upperQuery) &&
      !stock.symbol.startsWith(upperQuery) &&
      stock.symbol !== upperQuery
  );

  // Combine and deduplicate
  const results = [
    ...exactMatches,
    ...symbolStartsWith,
    ...nameContains,
  ].slice(0, limit);

  return results;
}

