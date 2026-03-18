"use client";
import { motion } from "framer-motion";
import { Package, CheckCircle, Clock, Wrench } from "lucide-react";

export default function StatsCards() {
  const stats = [
    {
      title: "Total Assets",
      value: "247",
      icon: Package,
      gradient: "from-blue-500 to-cyan-400",
      bgGradient: "from-blue-500/10 to-cyan-400/10",
    },
    {
      title: "Available Assets",
      value: "189",
      icon: CheckCircle,
      gradient: "from-emerald-500 to-teal-400",
      bgGradient: "from-emerald-500/10 to-teal-400/10",
    },
    {
      title: "Checked Out",
      value: "42",
      icon: Clock,
      gradient: "from-amber-500 to-orange-400",
      bgGradient: "from-amber-500/10 to-orange-400/10",
    },
    {
      title: "In Repair",
      value: "16",
      icon: Wrench,
      gradient: "from-rose-500 to-pink-400",
      bgGradient: "from-rose-500/10 to-pink-400/10",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  };

  return (
    <motion.div
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <motion.div
            key={index}
            variants={itemVariants}
            whileHover={{ scale: 1.02, y: -4 }}
            transition={{ duration: 0.2 }}
            className="relative group"
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${stat.bgGradient} rounded-2xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-300`}></div>
            <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:border-white/20 transition-all duration-300">
              <div className="flex items-start justify-between mb-4">
                <div className={`p-3 rounded-xl bg-gradient-to-br ${stat.gradient}`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3 + index * 0.1, duration: 0.5 }}
                  className={`px-3 py-1 rounded-full bg-gradient-to-r ${stat.gradient} text-xs font-semibold text-white`}
                >
                  Active
                </motion.div>
              </div>
              <div className="space-y-2">
                <h3 className="text-gray-400 text-sm font-medium">{stat.title}</h3>
                <motion.p
                  className={`text-4xl font-bold bg-gradient-to-r ${stat.gradient} bg-clip-text text-transparent`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 + index * 0.1, duration: 0.5 }}
                >
                  {stat.value}
                </motion.p>
              </div>
              <div className="mt-4 pt-4 border-t border-white/10">
                <div className="flex items-center gap-2 text-xs text-gray-400">
                  <div className="w-2 h-2 rounded-full bg-emerald-400"></div>
                  <span>Updated 2 min ago</span>
                </div>
              </div>
            </div>
          </motion.div>
        );
      })}
    </motion.div>
  );
}