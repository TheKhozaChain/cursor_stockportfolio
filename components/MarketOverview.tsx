'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, BarChart3, Loader2 } from 'lucide-react';
import { getMarketIndices, MarketIndex } from '@/utils/alphavantage';

export default function MarketOverview() {
  const [indices, setIndices] = useState<MarketIndex[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchIndices = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const data = await getMarketIndices();
        setIndices(data);
      } catch (err) {
        console.error('Error fetching market indices:', err);
        setError('Failed to load market data');
      } finally {
        setIsLoading(false);
      }
    };

    fetchIndices();
    
    // Refresh every 5 minutes
    const interval = setInterval(fetchIndices, 5 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  if (isLoading) {
    return (
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gray-900/50 backdrop-blur-sm rounded-2xl border border-gray-800 p-6 mb-6"
      >
        <div className="flex items-center gap-3 mb-4">
          <BarChart3 className="h-6 w-6 text-blue-400" />
          <h2 className="text-xl font-semibold text-gray-100">Market Overview</h2>
        </div>
        <div className="flex items-center justify-center py-8">
          <Loader2 className="h-8 w-8 text-blue-400 animate-spin" />
        </div>
      </motion.div>
    );
  }

  if (error || indices.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gray-900/50 backdrop-blur-sm rounded-2xl border border-gray-800 p-6 mb-6"
      >
        <div className="flex items-center gap-3 mb-4">
          <BarChart3 className="h-6 w-6 text-blue-400" />
          <h2 className="text-xl font-semibold text-gray-100">Market Overview</h2>
        </div>
        <div className="text-center py-4">
          <p className="text-gray-400">{error || 'No market data available'}</p>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-gray-900/50 backdrop-blur-sm rounded-2xl border border-gray-800 p-6 mb-6"
    >
      <div className="flex items-center gap-3 mb-6">
        <BarChart3 className="h-6 w-6 text-blue-400" />
        <h2 className="text-xl font-semibold text-gray-100">Market Overview</h2>
        <span className="text-xs text-gray-500 ml-auto">Live Market Data</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {indices.map((index, idx) => {
          const isPositive = index.change >= 0;
          const changeColor = isPositive ? 'text-green-400' : 'text-red-400';
          const bgColor = isPositive ? 'bg-green-500/10' : 'bg-red-500/10';
          const borderColor = isPositive ? 'border-green-500/30' : 'border-red-500/30';

          return (
            <motion.div
              key={index.symbol}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: idx * 0.1 }}
              className={`${bgColor} ${borderColor} border rounded-xl p-4 hover:bg-opacity-20 transition-all`}
            >
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-lg font-semibold text-white">{index.name}</h3>
                <span className="text-xs text-gray-400">{index.symbol}</span>
              </div>
              
              <div className="flex items-baseline gap-2 mb-2">
                <p className="text-2xl font-bold text-white">
                  ${index.price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </p>
              </div>

              <div className="flex items-center gap-2">
                {isPositive ? (
                  <TrendingUp className="h-4 w-4 text-green-400" />
                ) : (
                  <TrendingDown className="h-4 w-4 text-red-400" />
                )}
                <p className={`text-sm font-semibold ${changeColor}`}>
                  {isPositive ? '+' : ''}
                  {index.change.toFixed(2)} ({isPositive ? '+' : ''}
                  {index.changePercent.toFixed(2)}%)
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}

