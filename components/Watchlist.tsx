'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { TrendingUp, TrendingDown, X, RefreshCw, Edit2, Check } from 'lucide-react';
import { Stock } from '@/types/stock';
import { refreshStock } from '@/utils/watchlist';
import { useState } from 'react';

interface WatchlistProps {
  stocks: Stock[];
  onSelectStock: (stock: Stock) => void;
  onRemoveStock: (ticker: string) => void;
  onUpdateShares: (symbol: string, shares: number) => void;
  selectedStock: Stock | null;
}

export default function Watchlist({ stocks, onSelectStock, onRemoveStock, onUpdateShares, selectedStock }: WatchlistProps) {
  const [refreshing, setRefreshing] = useState<string | null>(null);
  const [editingShares, setEditingShares] = useState<string | null>(null);
  const [shareInput, setShareInput] = useState<string>('');

  const handleRefresh = async (stock: Stock, e: React.MouseEvent) => {
    e.stopPropagation();
    setRefreshing(stock.symbol);
    try {
      const updated = await refreshStock(stock.symbol);
      onSelectStock(updated);
    } catch (error) {
      console.error('Error refreshing stock:', error);
    } finally {
      setRefreshing(null);
    }
  };

  const handleEditShares = (stock: Stock, e: React.MouseEvent) => {
    e.stopPropagation();
    setEditingShares(stock.symbol);
    setShareInput((stock.shares || 0).toString());
  };

  const handleSaveShares = (symbol: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const shares = parseFloat(shareInput) || 0;
    onUpdateShares(symbol, shares);
    setEditingShares(null);
    setShareInput('');
  };

  const handleCancelEdit = (e: React.MouseEvent) => {
    e.stopPropagation();
    setEditingShares(null);
    setShareInput('');
  };

  if (stocks.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-gray-900/50 backdrop-blur-sm rounded-2xl border border-gray-800 p-6"
      >
        <h2 className="text-xl font-semibold mb-4 text-gray-100">Watchlist</h2>
        <div className="text-center py-8 text-gray-500">
          <p>No stocks in watchlist</p>
          <p className="text-sm mt-2">Add stocks to get started</p>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="bg-gray-900/50 backdrop-blur-sm rounded-2xl border border-gray-800 p-6 shadow-xl"
    >
      <h2 className="text-xl font-semibold mb-4 text-gray-100">Watchlist</h2>
      <div className="space-y-2 max-h-[600px] overflow-y-auto">
        <AnimatePresence>
          {stocks.map((stock, index) => {
            const isSelected = selectedStock?.symbol === stock.symbol;
            const isPositive = stock.change >= 0;

            return (
              <motion.div
                key={stock.symbol}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20, height: 0 }}
                transition={{ duration: 0.2, delay: index * 0.05 }}
                onClick={() => onSelectStock(stock)}
                className={`relative p-4 rounded-xl cursor-pointer transition-all duration-200 border ${
                  isSelected
                    ? 'bg-gradient-to-r from-blue-600/20 to-purple-600/20 border-blue-500 shadow-lg shadow-blue-500/20'
                    : 'bg-gray-800/30 border-gray-700 hover:bg-gray-800/50 hover:border-gray-600'
                }`}
                whileHover={{ scale: 1.02, x: 4 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold text-white truncate">{stock.symbol}</h3>
                      {isPositive ? (
                        <TrendingUp className="h-4 w-4 text-green-400 flex-shrink-0" />
                      ) : (
                        <TrendingDown className="h-4 w-4 text-red-400 flex-shrink-0" />
                      )}
                    </div>
                    <p className="text-xs text-gray-400 truncate mb-2">{stock.name}</p>
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-lg font-bold text-white">${stock.price.toFixed(2)}</span>
                      <span
                        className={`text-sm font-medium ${
                          isPositive ? 'text-green-400' : 'text-red-400'
                        }`}
                      >
                        {isPositive ? '+' : ''}
                        {stock.change.toFixed(2)} ({isPositive ? '+' : ''}
                        {stock.changePercent.toFixed(2)}%)
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      {editingShares === stock.symbol ? (
                        <div className="flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
                          <input
                            type="number"
                            min="0"
                            step="0.01"
                            value={shareInput}
                            onChange={(e) => setShareInput(e.target.value)}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') {
                                handleSaveShares(stock.symbol, e as any);
                              } else if (e.key === 'Escape') {
                                handleCancelEdit(e as any);
                              }
                            }}
                            className="w-20 px-2 py-1 text-sm bg-gray-700 border border-gray-600 rounded text-white focus:outline-none focus:border-blue-500"
                            autoFocus
                          />
                          <motion.button
                            onClick={(e) => handleSaveShares(stock.symbol, e)}
                            className="p-1 rounded bg-green-600/30 hover:bg-green-600/50 text-green-400 transition-colors"
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                          >
                            <Check className="h-3 w-3" />
                          </motion.button>
                          <motion.button
                            onClick={handleCancelEdit}
                            className="p-1 rounded bg-gray-700/50 hover:bg-gray-700 text-gray-400 transition-colors"
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                          >
                            <X className="h-3 w-3" />
                          </motion.button>
                        </div>
                      ) : (
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-gray-400">
                            Shares:{' '}
                            <span className="text-white font-medium">{stock.shares || 0}</span>
                          </span>
                          {(stock.shares || 0) > 0 && (
                            <span className="text-xs text-blue-400 font-medium">
                              Value: ${((stock.shares || 0) * stock.price).toFixed(2)}
                            </span>
                          )}
                          <motion.button
                            onClick={(e) => handleEditShares(stock, e)}
                            className="p-1 rounded bg-gray-700/30 hover:bg-gray-700/50 text-gray-400 hover:text-white transition-colors"
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                          >
                            <Edit2 className="h-3 w-3" />
                          </motion.button>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 ml-2">
                    <motion.button
                      onClick={(e) => handleRefresh(stock, e)}
                      disabled={refreshing === stock.symbol}
                      className="p-2 rounded-lg bg-gray-700/50 hover:bg-gray-700 text-gray-400 hover:text-white transition-colors"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <RefreshCw
                        className={`h-4 w-4 ${refreshing === stock.symbol ? 'animate-spin' : ''}`}
                      />
                    </motion.button>
                    <motion.button
                      onClick={(e) => {
                        e.stopPropagation();
                        onRemoveStock(stock.symbol);
                      }}
                      className="p-2 rounded-lg bg-red-900/30 hover:bg-red-900/50 text-red-400 hover:text-red-300 transition-colors"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <X className="h-4 w-4" />
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

