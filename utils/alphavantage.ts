import { Stock, AlphaVantageQuote, AlphaVantageTimeSeries, AlphaVantageOverview, TimeSeriesData } from '@/types/stock';

const API_KEY = process.env.NEXT_PUBLIC_ALPHAVANTAGE_API_KEY || 'demo';
const BASE_URL = 'https://www.alphavantage.co/query';

async function fetchAPI(functionName: string, symbol: string, params: Record<string, string> = {}) {
  const url = new URL(BASE_URL);
  url.searchParams.set('function', functionName);
  url.searchParams.set('symbol', symbol);
  url.searchParams.set('apikey', API_KEY);
  
  Object.entries(params).forEach(([key, value]) => {
    url.searchParams.set(key, value);
  });

  const response = await fetch(url.toString());
  if (!response.ok) {
    throw new Error(`API request failed: ${response.statusText}`);
  }

  const data = await response.json();
  
  // Check for API error messages
  if (data['Error Message'] || data['Note']) {
    throw new Error(data['Error Message'] || data['Note'] || 'API error');
  }

  return data;
}

export async function getStockQuote(symbol: string): Promise<AlphaVantageQuote> {
  const data = await fetchAPI('GLOBAL_QUOTE', symbol);
  const quote = data['Global Quote'];
  if (!quote) {
    throw new Error(`Invalid API response for GLOBAL_QUOTE: ${JSON.stringify(data)}`);
  }
  return quote;
}

export async function getStockOverview(symbol: string): Promise<AlphaVantageOverview> {
  const data = await fetchAPI('OVERVIEW', symbol);
  return data;
}

export async function getIntradayData(symbol: string): Promise<TimeSeriesData[]> {
  const data = await fetchAPI('TIME_SERIES_INTRADAY', symbol, {
    interval: '5min',
    outputsize: 'compact'
  }) as AlphaVantageTimeSeries;

  const timeSeries = data['Time Series (5min)'];
  if (!timeSeries) {
    return [];
  }

  return Object.entries(timeSeries)
    .slice(0, 100) // Limit to last 100 data points
    .map(([date, values]) => ({
      date,
      open: parseFloat(values['1. open']),
      high: parseFloat(values['2. high']),
      low: parseFloat(values['3. low']),
      close: parseFloat(values['4. close']),
      volume: parseInt(values['5. volume']),
    }))
    .reverse(); // Oldest to newest
}

export async function getStockData(symbol: string): Promise<Stock> {
  try {
    const [quote, overview, timeSeries] = await Promise.all([
      getStockQuote(symbol),
      getStockOverview(symbol),
      getIntradayData(symbol).catch(() => []), // Don't fail if intraday fails
    ]);

    if (!quote || !quote['05. price']) {
      throw new Error(`Invalid quote data for ${symbol}`);
    }

    const price = parseFloat(quote['05. price']);
    const previousClose = parseFloat(quote['08. previous close'] || '0');
    const change = parseFloat(quote['09. change'] || '0');
    const changePercent = parseFloat((quote['10. change percent'] || '0%').replace('%', ''));

    return {
      symbol: quote['01. symbol'] || symbol,
      name: overview?.Name || symbol,
      price,
      change,
      changePercent,
      volume: parseInt(quote['06. volume'] || '0'),
      marketCap: overview?.MarketCapitalization ? parseFloat(overview.MarketCapitalization) : undefined,
      peRatio: overview?.PERatio ? parseFloat(overview.PERatio) : undefined,
      high52Week: overview?.['52WeekHigh'] ? parseFloat(overview['52WeekHigh']) : undefined,
      low52Week: overview?.['52WeekLow'] ? parseFloat(overview['52WeekLow']) : undefined,
      dividendYield: overview?.DividendYield ? parseFloat(overview.DividendYield) : undefined,
      eps: overview?.EPS ? parseFloat(overview.EPS) : undefined,
      timeSeries,
    };
  } catch (error) {
    console.error('Error fetching stock data:', error);
    throw error;
  }
}

export interface MarketIndex {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
}

export async function getMarketIndices(): Promise<MarketIndex[]> {
  // Major market indices - using ETF symbols that are more reliable
  const indices = [
    { symbol: 'SPY', name: 'S&P 500' },
    { symbol: 'DIA', name: 'Dow Jones' },
    { symbol: 'QQQ', name: 'NASDAQ' },
  ];

  try {
    const results = await Promise.allSettled(
      indices.map(async ({ symbol, name }) => {
        try {
          const quote = await getStockQuote(symbol);
          if (!quote || !quote['05. price']) {
            throw new Error(`Invalid quote data for ${symbol}`);
          }
          const price = parseFloat(quote['05. price'] || '0');
          const change = parseFloat(quote['09. change'] || '0');
          const changePercent = parseFloat((quote['10. change percent'] || '0%').replace('%', ''));
          
          return {
            symbol,
            name,
            price,
            change,
            changePercent,
          };
        } catch (error) {
          console.error(`Error fetching ${symbol}:`, error);
          throw error;
        }
      })
    );

    return results
      .filter((result): result is PromiseFulfilledResult<MarketIndex> => result.status === 'fulfilled')
      .map(result => result.value);
  } catch (error) {
    console.error('Error fetching market indices:', error);
    return [];
  }
}

