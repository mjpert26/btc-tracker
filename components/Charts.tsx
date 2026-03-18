"use client";
import { motion } from "framer-motion";
import { TrendingUp, TrendingDown, Activity, DollarSign } from "lucide-react";

export default function Charts() {
  const assetTrends = [
    { month: "Jan", total: 245, available: 180, checkedOut: 50, repair: 15 },
    { month: "Feb", total: 250, available: 175, checkedOut: 60, repair: 15 },
    { month: "Mar", total: 268, available: 190, checkedOut: 63, repair: 15 },
    { month: "Apr", total: 275, available: 185, checkedOut: 72, repair: 18 },
    { month: "May", total: 290, available: 195, checkedOut: 75, repair: 20 },
    { month: "Jun", total: 305, available: 205, checkedOut: 80, repair: 20 },
  ];

  const maxValue = Math.max(...assetTrends.map(d => d.total));

  const categoryBreakdown = [
    { category: "Laptops", count: 125, percentage: 41, color: "#3B82F6" },
    { category: "Monitors", count: 85, percentage: 28, color: "#1E40AF" },
    { category: "Keyboards", count: 45, percentage: 15, color: "#60A5FA" },
    { category: "Mice", count: 30, percentage: 10, color: "#93C5FD" },
    { category: "Other", count: 20, percentage: 6, color: "#DBEAFE" },
  ];

  const topAssets = [
    { model: "MacBook Pro M2", count: 45, value: "$135,000", trend: "up" },
    { model: "Dell XPS 15", count: 38, value: "$76,000", trend: "up" },
    { model: "Dell UltraSharp 27\"", count: 35, value: "$21,000", trend: "down" },
    { model: "Lenovo ThinkPad X1", count: 28, value: "$42,000", trend: "up" },
    { model: "LG 32\" 4K", count: 25, value: "$18,750", trend: "up" },
  ];

  return (
    <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="bg-white/5 backdrop-blur border border-white/10 rounded-2xl p-6"
      >
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-xl font-bold text-white">Asset Trends</h3>
            <p className="text-sm text-gray-400 mt-1">Last 6 months overview</p>
          </div>
          <Activity className="w-6 h-6 text-blue-400" />
        </div>

        <div className="space-y-4">
          <div className="flex items-center gap-6 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-blue-500"></div>
              <span className="text-gray-400">Total</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
              <span className="text-gray-400">Available</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-cyan-500"></div>
              <span className="text-gray-400">Checked Out</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-orange-500"></div>
              <span className="text-gray-400">Repair</span>
            </div>
          </div>

          <div className="relative h-64 flex items-end justify-between gap-2 pt-8">
            {assetTrends.map((data, index) => (
              <motion.div
                key={data.month}
                initial={{ height: 0 }}
                animate={{ height: "100%" }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="flex-1 relative flex flex-col justify-end gap-1"
              >
                <motion.div
                  initial={{ scaleY: 0 }}
                  animate={{ scaleY: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 + 0.2 }}
                  style={{ height: `${(data.total / maxValue) * 100}%` }}
                  className="bg-gradient-to-t from-blue-500 to-blue-400 rounded-t-lg relative group cursor-pointer"
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-transparent to-white/20 opacity-0 group-hover:opacity-100 transition-opacity rounded-t-lg"></div>
                </motion.div>
                <div className="text-center">
                  <span className="text-xs text-gray-400">{data.month}</span>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-4 gap-4 pt-4 border-t border-white/10">
            <div>
              <p className="text-xs text-gray-400">Growth</p>
              <p className="text-lg font-bold text-white flex items-center gap-1">
                +24% <TrendingUp className="w-4 h-4 text-green-400" />
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-400">Total Assets</p>
              <p className="text-lg font-bold text-white">305</p>
            </div>
            <div>
              <p className="text-xs text-gray-400">Utilization</p>
              <p className="text-lg font-bold text-white">67%</p>
            </div>
            <div>
              <p className="text-xs text-gray-400">Avg. Age</p>
              <p className="text-lg font-bold text-white">2.3y</p>
            </div>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="bg-white/5 backdrop-blur border border-white/10 rounded-2xl p-6"
      >
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-xl font-bold text-white">Category Breakdown</h3>
            <p className="text-sm text-gray-400 mt-1">Assets by type</p>
          </div>
          <DollarSign className="w-6 h-6 text-blue-400" />
        </div>

        <div className="space-y-6">
          <div className="flex items-center justify-center">
            <div className="relative w-48 h-48">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                {categoryBreakdown.map((item, index) => {
                  const prevPercentage = categoryBreakdown
                    .slice(0, index)
                    .reduce((sum, cat) => sum + cat.percentage, 0);
                  const circumference = 2 * Math.PI * 40;
                  const strokeDasharray = `${(item.percentage / 100) * circumference} ${circumference}`;
                  const strokeDashoffset = -((prevPercentage / 100) * circumference);

                  return (
                    <motion.circle
                      key={item.category}
                      initial={{ strokeDasharray: `0 ${circumference}` }}
                      animate={{ strokeDasharray }}
                      transition={{ duration: 1, delay: index * 0.1 }}
                      cx="50"
                      cy="50"
                      r="40"
                      fill="none"
                      stroke={item.color}
                      strokeWidth="12"
                      strokeDashoffset={strokeDashoffset}
                      className="transition-all hover:stroke-width-14"
                    />
                  );
                })}
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <p className="text-3xl font-bold text-white">305</p>
                <p className="text-sm text-gray-400">Total Assets</p>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            {categoryBreakdown.map((item, index) => (
              <motion.div
                key={item.category}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex items-center justify-between p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-4 h-4 rounded"
                    style={{ backgroundColor: item.color }}
                  ></div>
                  <span className="text-white font-medium">{item.category}</span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-gray-400">{item.count} items</span>
                  <span className="text-white font-bold">{item.percentage}%</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="bg-white/5 backdrop-blur border border-white/10 rounded-2xl p-6 lg:col-span-2"
      >
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-xl font-bold text-white">Top Assets by Value</h3>
            <p className="text-sm text-gray-400 mt-1">Most valuable asset models</p>
          </div>
          <TrendingUp className="w-6 h-6 text-blue-400" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {topAssets.map((asset, index) => (
            <motion.div
              key={asset.model}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur border border-white/10 rounded-xl p-4 hover:border-blue-500/50 transition-all cursor-pointer group"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
                  <span className="text-xl font-bold text-white">#{index + 1}</span>
                </div>
                {asset.trend === "up" ? (
                  <TrendingUp className="w-5 h-5 text-green-400" />
                ) : (
                  <TrendingDown className="w-5 h-5 text-red-400" />
                )}
              </div>
              <h4 className="text-white font-semibold mb-2 group-hover:text-blue-400 transition-colors">
                {asset.model}
              </h4>
              <div className="space-y-1">
                <p className="text-sm text-gray-400">
                  Quantity: <span className="text-white font-medium">{asset.count}</span>
                </p>
                <p className="text-sm text-gray-400">
                  Total Value: <span className="text-white font-medium">{asset.value}</span>
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}