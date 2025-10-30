'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, DollarSign, BarChart3, Activity, Calendar, Percent, RefreshCw } from 'lucide-react';
import { Stock } from '@/types/stock';
import StockChart from './StockChart';
import { refreshStock } from '@/utils/watchlist';

interface StockDetailProps {
  stock: Stock;
}

export default function StockDetail({ stock: initialStock }: StockDetailProps) {
  const [stock, setStock] = useState(initialStock);
  const [isRefreshing, setIsRefreshing] = useState(false);

  useEffect(() => {
    setStock(initialStock);
  }, [initialStock]);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    try {
      const updated = await refreshStock(stock.symbol);
      setStock(updated);
    } catch (error) {
      console.error('Error refreshing stock:', error);
    } finally {
      setIsRefreshing(false);
    }
  };

  const isPositive = stock.change >= 0;

  const metrics = [
    {
      label: 'Market Cap',
      value: stock.marketCap
        ? `$${(stock.marketCap / 1e9).toFixed(2)}B`
        : 'N/A',
      icon: DollarSign,
      color: 'text-blue-400',
    },
    {
      label: 'P/E Ratio',
      value: stock.peRatio ? stock.peRatio.toFixed(2) : 'N/A',
      icon: BarChart3,
      color: 'text-purple-400',
    },
    {
      label: 'Volume',
      value: stock.volume ? (stock.volume / 1e6).toFixed(2) + 'M' : 'N/A',
      icon: Activity,
      color: 'text-green-400',
    },
    {
      label: '52W High',
      value: stock.high52Week ? `$${stock.high52Week.toFixed(2)}` : 'N/A',
      icon: TrendingUp,
      color: 'text-green-400',
    },
    {
      label: '52W Low',
      value: stock.low52Week ? `$${stock.low52Week.toFixed(2)}` : 'N/A',
      icon: TrendingDown,
      color: 'text-red-400',
    },
    {
      label: 'Dividend Yield',
      value: stock.dividendYield ? `${stock.dividendYield.toFixed(2)}%` : 'N/A',
      icon: Percent,
      color: 'text-yellow-400',
    },
    {
      label: 'EPS',
      value: stock.eps ? `$${stock.eps.toFixed(2)}` : 'N/A',
      icon: DollarSign,
      color: 'text-blue-400',
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-gray-900/50 backdrop-blur-sm rounded-2xl border border-gray-800 p-6 shadow-xl"
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <h2 className="text-3xl font-bold text-white">{stock.symbol}</h2>
            {isPositive ? (
              <TrendingUp className="h-6 w-6 text-green-400" />
            ) : (
              <TrendingDown className="h-6 w-6 text-red-400" />
            )}
          </div>
          <p className="text-gray-400 text-sm">{stock.name}</p>
        </div>
        <motion.button
          onClick={handleRefresh}
          disabled={isRefreshing}
          className="p-3 rounded-xl bg-gray-800/50 hover:bg-gray-800 border border-gray-700 text-gray-400 hover:text-white transition-colors"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <RefreshCw className={`h-5 w-5 ${isRefreshing ? 'animate-spin' : ''}`} />
        </motion.button>
      </div>

      {/* Price Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="mb-6"
      >
        <div className="flex items-baseline gap-4 mb-2">
          <span className="text-5xl font-bold text-white">${stock.price.toFixed(2)}</span>
          <span
            className={`text-2xl font-semibold flex items-center gap-1 ${
              isPositive ? 'text-green-400' : 'text-red-400'
            }`}
          >
            {isPositive ? '+' : ''}
            {stock.change.toFixed(2)} ({isPositive ? '+' : ''}
            {stock.changePercent.toFixed(2)}%)
          </span>
        </div>
      </motion.div>

      {/* Chart */}
      {stock.timeSeries && stock.timeSeries.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-6"
        >
          <StockChart data={stock.timeSeries} symbol={stock.symbol} />
        </motion.div>
      )}

      {/* Metrics Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="grid grid-cols-2 md:grid-cols-3 gap-4"
      >
        {metrics.map((metric, index) => {
          const Icon = metric.icon;
          return (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 + index * 0.05 }}
              className="bg-gray-800/30 rounded-xl p-4 border border-gray-700/50 hover:border-gray-600 transition-colors"
              whileHover={{ scale: 1.02, y: -2 }}
            >
              <div className="flex items-center gap-2 mb-2">
                <Icon className={`h-4 w-4 ${metric.color}`} />
                <span className="text-xs text-gray-400">{metric.label}</span>
              </div>
              <span className="text-lg font-semibold text-white">{metric.value}</span>
            </motion.div>
          );
        })}
      </motion.div>
    </motion.div>
  );
}

