"use client";
import { motion } from "framer-motion";
import { TrendingUp, TrendingDown, Activity, DollarSign } from "lucide-react";

export default function Charts() {
  const chartData = [
    { month: "Jan", available: 45, checkedOut: 32, repair: 8 },
    { month: "Feb", available: 42, checkedOut: 35, repair: 10 },
    { month: "Mar", available: 48, checkedOut: 30, repair: 7 },
    { month: "Apr", available: 50, checkedOut: 28, repair: 9 },
    { month: "May", available: 47, checkedOut: 31, repair: 11 },
    { month: "Jun", available: 52, checkedOut: 29, repair: 6 },
  ];

  const maxValue = Math.max(
    ...chartData.flatMap((d) => [d.available, d.checkedOut, d.repair])
  );

  const metrics = [
    {
      label: "Asset Utilization",
      value: "76%",
      change: "+4.3%",
      trend: "up",
      icon: Activity,
      color: "text-blue-400",
    },
    {
      label: "Avg. Asset Age",
      value: "2.4 years",
      change: "+0.2",
      trend: "neutral",
      icon: TrendingUp,
      color: "text-cyan-400",
    },
    {
      label: "Monthly Repairs",
      value: "9",
      change: "-2",
      trend: "down",
      icon: TrendingDown,
      color: "text-emerald-400",
    },
    {
      label: "Total Asset Value",
      value: "$284K",
      change: "+$12K",
      trend: "up",
      icon: DollarSign,
      color: "text-purple-400",
    },
  ];

  return (
    <section className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
      >
        {metrics.map((metric, index) => {
          const Icon = metric.icon;
          return (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white/5 backdrop-blur border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-4">
                <Icon className={`w-5 h-5 ${metric.color}`} />
                <span
                  className={`text-xs font-medium px-2 py-1 rounded-full ${
                    metric.trend === "up"
                      ? "bg-emerald-500/10 text-emerald-400"
                      : metric.trend === "down"
                      ? "bg-blue-500/10 text-blue-400"
                      : "bg-gray-500/10 text-gray-400"
                  }`}
                >
                  {metric.change}
                </span>
              </div>
              <div className="space-y-1">
                <p className="text-2xl font-bold text-white">{metric.value}</p>
                <p className="text-sm text-gray-400">{metric.label}</p>
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="bg-white/5 backdrop-blur border border-white/10 rounded-xl p-6"
      >
        <div className="flex items-center justify-between mb-8">
          <div>
            <h3 className="text-xl font-bold text-white mb-1">
              Asset Status Trends
            </h3>
            <p className="text-sm text-gray-400">Last 6 months overview</p>
          </div>
          <div className="flex gap-4 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-[#3B82F6]"></div>
              <span className="text-gray-400">Available</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-cyan-400"></div>
              <span className="text-gray-400">Checked Out</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-purple-400"></div>
              <span className="text-gray-400">In Repair</span>
            </div>
          </div>
        </div>

        <div className="h-64 flex items-end justify-between gap-4">
          {chartData.map((data, index) => (
            <motion.div
              key={data.month}
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ duration: 0.8, delay: 0.5 + index * 0.1 }}
              className="flex-1 flex flex-col gap-2 origin-bottom"
            >
              <div className="flex flex-col gap-1 flex-1 justify-end">
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: `${(data.available / maxValue) * 100}%` }}
                  transition={{ duration: 0.8, delay: 0.5 + index * 0.1 }}
                  className="bg-[#3B82F6] rounded-t-lg hover:bg-[#1E40AF] transition-colors duration-300 cursor-pointer group relative"
                  style={{ minHeight: "20px" }}
                >
                  <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-gray-900 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
                    {data.available}
                  </div>
                </motion.div>
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: `${(data.checkedOut / maxValue) * 100}%` }}
                  transition={{ duration: 0.8, delay: 0.6 + index * 0.1 }}
                  className="bg-cyan-400 hover:bg-cyan-500 transition-colors duration-300 cursor-pointer group relative"
                  style={{ minHeight: "20px" }}
                >
                  <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-gray-900 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
                    {data.checkedOut}
                  </div>
                </motion.div>
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: `${(data.repair / maxValue) * 100}%` }}
                  transition={{ duration: 0.8, delay: 0.7 + index * 0.1 }}
                  className="bg-purple-400 hover:bg-purple-500 transition-colors duration-300 cursor-pointer group relative"
                  style={{ minHeight: "20px" }}
                >
                  <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-gray-900 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
                    {data.repair}
                  </div>
                </motion.div>
              </div>
              <div className="text-center text-sm text-gray-400 mt-2">
                {data.month}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="bg-white/5 backdrop-blur border border-white/10 rounded-xl p-6"
        >
          <h3 className="text-lg font-bold text-white mb-4">
            Asset Type Distribution
          </h3>
          <div className="space-y-4">
            {[
              { type: "Laptops", count: 48, total: 85, color: "bg-[#3B82F6]" },
              { type: "Monitors", count: 37, total: 85, color: "bg-cyan-400" },
            ].map((item) => (
              <div key={item.type}>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-400">{item.type}</span>
                  <span className="text-white font-medium">{item.count}</span>
                </div>
                <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${(item.count / item.total) * 100}%` }}
                    transition={{ duration: 1, delay: 0.9 }}
                    className={`h-full ${item.color}`}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="bg-white/5 backdrop-blur border border-white/10 rounded-xl p-6"
        >
          <h3 className="text-lg font-bold text-white mb-4">Recent Activity</h3>
          <div className="space-y-4">
            {[
              {
                action: "Asset checked out",
                asset: "Dell Latitude 5520",
                user: "Sarah Johnson",
                time: "2 hours ago",
              },
              {
                action: "Repair completed",
                asset: "HP EliteBook 840",
                user: "IT Support",
                time: "5 hours ago",
              },
              {
                action: "New asset added",
                asset: "LG UltraWide 34WN80C",
                user: "Admin",
                time: "1 day ago",
              },
              {
                action: "Asset returned",
                asset: "Lenovo ThinkPad X1",
                user: "Michael Chen",
                time: "2 days ago",
              },
            ].map((activity, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.9 + index * 0.1 }}
                className="flex items-start gap-3 pb-4 border-b border-white/5 last:border-0"
              >
                <div className="w-2 h-2 rounded-full bg-[#3B82F6] mt-1.5 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-white font-medium">
                    {activity.action}
                  </p>
                  <p className="text-xs text-gray-400 mt-0.5">
                    {activity.asset} - {activity.user}
                  </p>
                  <p className="text-xs text-gray-500 mt-0.5">
                    {activity.time}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}