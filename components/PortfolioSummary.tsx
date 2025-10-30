'use client';

import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Wallet } from 'lucide-react';
import { Stock } from '@/types/stock';

interface PortfolioSummaryProps {
  stocks: Stock[];
}

export default function PortfolioSummary({ stocks }: PortfolioSummaryProps) {
  const totals = useMemo(() => {
    // Calculate portfolio value: sum of (shares * current price) for each stock
    const totalValue = stocks.reduce((sum, stock) => {
      const shares = stock.shares || 0;
      return sum + (shares * stock.price);
    }, 0);

    // Calculate total change: sum of (shares * change) for each stock
    const totalChange = stocks.reduce((sum, stock) => {
      const shares = stock.shares || 0;
      return sum + (shares * stock.change);
    }, 0);

    // Calculate weighted average change percent
    const totalShares = stocks.reduce((sum, stock) => sum + (stock.shares || 0), 0);
    const totalChangePercent =
      totalShares > 0
        ? stocks.reduce((sum, stock) => {
            const shares = stock.shares || 0;
            const weight = shares / totalShares;
            return sum + (stock.changePercent * weight);
          }, 0)
        : 0;

    return {
      totalValue,
      totalChange,
      totalChangePercent,
      totalShares,
      holdingsCount: stocks.filter(s => (s.shares || 0) > 0).length,
    };
  }, [stocks]);

  const isPositive = totals.totalChange >= 0;
  const hasHoldings = totals.holdingsCount > 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gradient-to-r from-blue-600/20 via-purple-600/20 to-pink-600/20 backdrop-blur-sm rounded-2xl border border-blue-500/30 p-6 mb-6"
    >
      <div className="flex items-center gap-3 mb-4">
        <Wallet className="h-6 w-6 text-blue-400" />
        <h2 className="text-xl font-semibold text-gray-100">Portfolio Summary</h2>
      </div>
      
      {hasHoldings ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          <div className="lg:col-span-2">
            <p className="text-sm text-gray-400 mb-1">Total Portfolio Value</p>
            <p className="text-3xl font-bold text-white">${totals.totalValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
            {totals.totalShares > 0 && (
              <p className="text-xs text-gray-500 mt-1">{totals.totalShares.toFixed(2)} total shares</p>
            )}
          </div>
          <div>
            <p className="text-sm text-gray-400 mb-1">Daily Change</p>
            <div className="flex items-center gap-2">
              {isPositive ? (
                <TrendingUp className="h-5 w-5 text-green-400" />
              ) : (
                <TrendingDown className="h-5 w-5 text-red-400" />
              )}
              <p
                className={`text-2xl font-bold ${
                  isPositive ? 'text-green-400' : 'text-red-400'
                }`}
              >
                {isPositive ? '+' : ''}
                ${totals.totalChange.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </p>
            </div>
            <p
              className={`text-sm mt-1 ${
                isPositive ? 'text-green-400' : 'text-red-400'
              }`}
            >
              {isPositive ? '+' : ''}
              {totals.totalChangePercent.toFixed(2)}%
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-400 mb-1">Holdings</p>
            <p className="text-2xl font-bold text-white">{totals.holdingsCount}</p>
            <p className="text-xs text-gray-500 mt-1">stocks owned</p>
          </div>
          <div>
            <p className="text-sm text-gray-400 mb-1">Stocks Tracked</p>
            <p className="text-2xl font-bold text-white">{stocks.length}</p>
            <p className="text-xs text-gray-500 mt-1">in watchlist</p>
          </div>
        </div>
      ) : (
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-400 mb-1">Total Portfolio Value</p>
            <p className="text-3xl font-bold text-gray-500">$0.00</p>
            <p className="text-xs text-gray-500 mt-1">No holdings yet</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm text-gray-400 mb-1">Stocks Tracked</p>
              <p className="text-2xl font-bold text-white">{stocks.length}</p>
              <p className="text-xs text-gray-500 mt-1">in watchlist</p>
            </div>
            {stocks.length === 0 && (
              <div className="ml-4 text-gray-500 text-sm">
                Add stocks to start tracking your portfolio
              </div>
            )}
          </div>
        </div>
      )}
    </motion.div>
  );
}

