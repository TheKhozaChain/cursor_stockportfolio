'use client';

import { useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { Stock } from '@/types/stock';

interface MultiStockChartProps {
  stocks: Stock[];
}

// Color palette for different stocks
const COLORS = [
  '#3b82f6', // blue
  '#10b981', // green
  '#f59e0b', // amber
  '#ef4444', // red
  '#8b5cf6', // purple
  '#ec4899', // pink
  '#06b6d4', // cyan
  '#f97316', // orange
  '#84cc16', // lime
  '#6366f1', // indigo
];

interface ChartDataPoint {
  time: string;
  [symbol: string]: string | number;
}

export default function MultiStockChart({ stocks }: MultiStockChartProps) {
  const chartData = useMemo(() => {
    if (stocks.length === 0) return [];

    // Filter stocks that have time series data
    const stocksWithData = stocks.filter(s => s.timeSeries && s.timeSeries.length > 0);
    if (stocksWithData.length === 0) return [];

    // Get all unique timestamps across all stocks
    const allTimestamps = new Set<string>();
    stocksWithData.forEach(stock => {
      stock.timeSeries?.forEach(point => {
        allTimestamps.add(point.date);
      });
    });

    // Sort timestamps
    const sortedTimestamps = Array.from(allTimestamps).sort();

    // Create data points for each timestamp
    const dataPoints: ChartDataPoint[] = [];

    // Calculate base prices (first price for each stock) for percentage calculation
    const basePrices: Record<string, number> = {};
    stocksWithData.forEach(stock => {
      if (stock.timeSeries && stock.timeSeries.length > 0) {
        // Find the earliest available price for this stock
        const firstPoint = stock.timeSeries[0];
        basePrices[stock.symbol] = firstPoint.close;
      }
    });

    sortedTimestamps.forEach(timestamp => {
      const dataPoint: ChartDataPoint = {
        time: new Date(timestamp).toLocaleTimeString('en-US', {
          hour: 'numeric',
          minute: '2-digit',
          hour12: true,
        }),
      };

      // For each stock, find the closest data point or use the last known value
      stocksWithData.forEach(stock => {
        const stockData = stock.timeSeries || [];
        
        // Find exact match or closest earlier timestamp
        let closestPoint = stockData.find(p => p.date === timestamp);
        
        // If no exact match, find the latest point before this timestamp
        if (!closestPoint) {
          const earlierPoints = stockData.filter(p => p.date <= timestamp);
          if (earlierPoints.length > 0) {
            closestPoint = earlierPoints[earlierPoints.length - 1];
          }
        }

        if (closestPoint && basePrices[stock.symbol]) {
          // Calculate percentage change from base price
          const percentChange = ((closestPoint.close - basePrices[stock.symbol]) / basePrices[stock.symbol]) * 100;
          dataPoint[stock.symbol] = parseFloat(percentChange.toFixed(2));
        }
        // If no data point found, don't add the key - recharts will handle missing values
      });

      dataPoints.push(dataPoint);
    });

    return dataPoints;
  }, [stocks]);

  const stocksWithData = useMemo(() => {
    return stocks.filter(s => s.timeSeries && s.timeSeries.length > 0);
  }, [stocks]);

  if (stocksWithData.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-gray-900/50 backdrop-blur-sm rounded-2xl border border-gray-800 p-6"
      >
        <h3 className="text-lg font-semibold text-gray-200 mb-4">Portfolio Chart</h3>
        <div className="flex items-center justify-center h-[400px] text-gray-500">
          <div className="text-center">
            <p className="text-lg mb-2">No chart data available</p>
            <p className="text-sm">Add stocks to your watchlist to see them on the chart</p>
          </div>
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
      <h3 className="text-lg font-semibold text-gray-200 mb-4">Portfolio Performance Chart</h3>
      <p className="text-sm text-gray-400 mb-4">
        Showing percentage change from first data point for each stock
      </p>
      <ResponsiveContainer width="100%" height={400}>
        <LineChart data={chartData} margin={{ top: 5, right: 30, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
          <XAxis
            dataKey="time"
            stroke="#9ca3af"
            fontSize={12}
            tick={{ fill: '#9ca3af' }}
            angle={-45}
            textAnchor="end"
            height={80}
          />
          <YAxis
            stroke="#9ca3af"
            fontSize={12}
            tick={{ fill: '#9ca3af' }}
            label={{ value: '% Change', angle: -90, position: 'insideLeft', fill: '#9ca3af' }}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: '#1f2937',
              border: '1px solid #374151',
              borderRadius: '8px',
              color: '#f3f4f6',
            }}
            labelStyle={{ color: '#9ca3af' }}
            formatter={(value: number, name: string) => {
              if (value === null || value === undefined) return ['N/A', name];
              return [`${value > 0 ? '+' : ''}${value.toFixed(2)}%`, name];
            }}
          />
          <Legend
            wrapperStyle={{ paddingTop: '20px' }}
            iconType="line"
            formatter={(value) => {
              const stock = stocksWithData.find(s => s.symbol === value);
              return stock ? `${value} (${stock.name})` : value;
            }}
          />
          {stocksWithData.map((stock, index) => (
            <Line
              key={stock.symbol}
              type="monotone"
              dataKey={stock.symbol}
              stroke={COLORS[index % COLORS.length]}
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 4 }}
              connectNulls={false}
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </motion.div>
  );
}

