'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import StockSearch from '@/components/StockSearch';
import Watchlist from '@/components/Watchlist';
import StockDetail from '@/components/StockDetail';
import PortfolioSummary from '@/components/PortfolioSummary';
import MultiStockChart from '@/components/MultiStockChart';
import MarketOverview from '@/components/MarketOverview';
import { Stock } from '@/types/stock';
import { getWatchlist, addToWatchlist, removeFromWatchlist, updateShares } from '@/utils/watchlist';

export default function Home() {
  const [watchlist, setWatchlist] = useState<Stock[]>([]);
  const [selectedStock, setSelectedStock] = useState<Stock | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setWatchlist(getWatchlist());
  }, []);

  const handleAddStock = async (ticker: string) => {
    setIsLoading(true);
    try {
      const stock = await addToWatchlist(ticker);
      setWatchlist(getWatchlist());
      setSelectedStock(stock);
    } catch (error) {
      console.error('Error adding stock:', error);
      const errorMessage =
        error instanceof Error ? error.message : 'Failed to add stock. Please check the ticker symbol.';
      alert(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const handleRemoveStock = (ticker: string) => {
    removeFromWatchlist(ticker);
    setWatchlist(getWatchlist());
    if (selectedStock?.symbol === ticker) {
      setSelectedStock(null);
    }
  };

  const handleSelectStock = (stock: Stock) => {
    setSelectedStock(stock);
  };

  const handleUpdateShares = (symbol: string, shares: number) => {
    updateShares(symbol, shares);
    setWatchlist(getWatchlist());
    // Update selected stock if it's the one being edited
    if (selectedStock?.symbol === symbol) {
      const updatedWatchlist = getWatchlist();
      const updatedStock = updatedWatchlist.find(s => s.symbol === symbol);
      if (updatedStock) {
        setSelectedStock(updatedStock);
      }
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-[#0a0a0a] via-[#1a1a1a] to-[#0a0a0a]">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">
            Stock Portfolio
          </h1>
          <p className="text-gray-400 text-lg">Track your investments with real-time data</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="mb-6"
        >
          <MarketOverview />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-6"
        >
          <PortfolioSummary stocks={watchlist} />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mb-6"
        >
          <MultiStockChart stocks={watchlist} />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-1 space-y-6"
          >
            <StockSearch onAddStock={handleAddStock} isLoading={isLoading} />
            <Watchlist
              stocks={watchlist}
              onSelectStock={handleSelectStock}
              onRemoveStock={handleRemoveStock}
              onUpdateShares={handleUpdateShares}
              selectedStock={selectedStock}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-2"
          >
            <AnimatePresence mode="wait">
              {selectedStock ? (
                <motion.div
                  key={selectedStock.symbol}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                >
                  <StockDetail stock={selectedStock} />
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="bg-gray-900/50 backdrop-blur-sm rounded-2xl border border-gray-800 p-12 text-center"
                >
                  <div className="flex flex-col items-center gap-4">
                    <div className="text-6xl mb-4">📈</div>
                    <div className="text-gray-400 text-lg font-medium">
                      Select a stock from your watchlist
                    </div>
                    <div className="text-gray-500 text-sm">
                      View detailed charts, metrics, and real-time data
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </main>
  );
}

