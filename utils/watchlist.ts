import { Stock } from '@/types/stock';
import { getStockData } from './alphavantage';

const WATCHLIST_KEY = 'stock-watchlist';

export function getWatchlist(): Stock[] {
  if (typeof window === 'undefined') return [];
  
  const stored = localStorage.getItem(WATCHLIST_KEY);
  if (!stored) return [];
  
  try {
    return JSON.parse(stored);
  } catch {
    return [];
  }
}

export function saveWatchlist(stocks: Stock[]): void {
  if (typeof window === 'undefined') return;
  
  localStorage.setItem(WATCHLIST_KEY, JSON.stringify(stocks));
}

export async function addToWatchlist(ticker: string): Promise<Stock> {
  const tickerUpper = ticker.toUpperCase().trim();
  const watchlist = getWatchlist();
  
  // Check if already in watchlist
  const existing = watchlist.find(s => s.symbol === tickerUpper);
  if (existing) {
    return existing;
  }
  
  // Fetch stock data
  const stock = await getStockData(tickerUpper);
  // Initialize shares to 0 if not set
  stock.shares = stock.shares || 0;
  
  // Add to watchlist
  const updated = [...watchlist, stock];
  saveWatchlist(updated);
  
  return stock;
}

export function removeFromWatchlist(ticker: string): void {
  const watchlist = getWatchlist();
  const updated = watchlist.filter(s => s.symbol !== ticker.toUpperCase());
  saveWatchlist(updated);
}

export async function refreshStock(symbol: string): Promise<Stock> {
  const stock = await getStockData(symbol);
  const watchlist = getWatchlist();
  // Preserve shares when refreshing
  const existing = watchlist.find(s => s.symbol === symbol);
  if (existing && existing.shares !== undefined) {
    stock.shares = existing.shares;
  }
  const updated = watchlist.map(s => s.symbol === symbol ? stock : s);
  saveWatchlist(updated);
  return stock;
}

export function updateShares(symbol: string, shares: number): void {
  const watchlist = getWatchlist();
  const updated = watchlist.map(s => 
    s.symbol === symbol.toUpperCase() ? { ...s, shares: Math.max(0, shares) } : s
  );
  saveWatchlist(updated);
}

