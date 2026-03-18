"use client";
import { motion } from "framer-motion";
import { Package, CheckCircle, UserCheck, Wrench } from "lucide-react";

const stats = [
  {
    title: "Total Assets",
    value: "347",
    change: "+12 this month",
    icon: Package,
    color: "from-blue-500 to-blue-600",
  },
  {
    title: "Available",
    value: "142",
    change: "41% of total",
    icon: CheckCircle,
    color: "from-emerald-500 to-emerald-600",
  },
  {
    title: "Checked Out",
    value: "189",
    change: "54% of total",
    icon: UserCheck,
    color: "from-amber-500 to-amber-600",
  },
  {
    title: "In Repair",
    value: "16",
    change: "5% of total",
    icon: Wrench,
    color: "from-red-500 to-red-600",
  },
];

export default function StatsCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="bg-white/5 backdrop-blur border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all"
          >
            <div className="flex items-start justify-between mb-4">
              <div className={`p-3 rounded-xl bg-gradient-to-br ${stat.color}`}>
                <Icon className="w-6 h-6 text-white" />
              </div>
            </div>
            <h3 className="text-gray-400 text-sm font-medium mb-1">
              {stat.title}
            </h3>
            <p className="text-4xl font-bold text-white mb-2">{stat.value}</p>
            <p className="text-sm text-gray-500">{stat.change}</p>
          </motion.div>
        );
      })}
    </div>
  );
}