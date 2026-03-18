"use client";
import { motion } from "framer-motion";
import { LayoutDashboard, Package, Users, ArrowRightLeft, Wrench, ChevronRight } from "lucide-react";
import { useState } from "react";

export default function Sidebar() {
  const [activeSection, setActiveSection] = useState("dashboard");

  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "assets", label: "Assets", icon: Package },
    { id: "employees", label: "Employees", icon: Users },
    { id: "checkout", label: "Check-Out", icon: ArrowRightLeft },
    { id: "repairs", label: "Repairs", icon: Wrench },
  ];

  return (
    <motion.aside
      initial={{ x: -300, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="fixed left-0 top-0 h-screen w-72 bg-[#0A0A0F] border-r border-white/10 flex flex-col z-50"
    >
      <div className="p-6 border-b border-white/10">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.4 }}
          className="flex items-center gap-3"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#3B82F6] to-[#1E40AF] flex items-center justify-center">
            <Package className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-white font-bold text-lg">Big Think Capital</h1>
            <p className="text-gray-500 text-xs">IT Asset Manager</p>
          </div>
        </motion.div>
      </div>

      <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
        {navItems.map((item, index) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;
          
          return (
            <motion.button
              key={item.id}
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.1 * index, duration: 0.3 }}
              onClick={() => setActiveSection(item.id)}
              className={`w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-200 group ${
                isActive
                  ? "bg-gradient-to-r from-[#3B82F6] to-[#1E40AF] text-white shadow-lg shadow-blue-500/20"
                  : "text-gray-400 hover:text-white hover:bg-white/5"
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon className={`w-5 h-5 ${isActive ? "text-white" : "text-gray-400 group-hover:text-white"}`} />
                <span className="font-medium">{item.label}</span>
              </div>
              <ChevronRight className={`w-4 h-4 transition-transform ${isActive ? "opacity-100" : "opacity-0 group-hover:opacity-50"}`} />
            </motion.button>
          );
        })}
      </nav>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.4 }}
        className="p-4 border-t border-white/10"
      >
        <div className="bg-gradient-to-br from-[#1E40AF]/20 to-[#3B82F6]/20 rounded-xl p-4 border border-[#3B82F6]/30">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#3B82F6] to-[#1E40AF] flex items-center justify-center text-white font-bold text-sm">
              JD
            </div>
            <div>
              <p className="text-white font-medium text-sm">John Davis</p>
              <p className="text-gray-400 text-xs">IT Administrator</p>
            </div>
          </div>
          <button className="w-full px-3 py-2 text-xs text-gray-400 hover:text-white bg-white/5 hover:bg-white/10 rounded-lg transition-all duration-200 border border-white/10">
            Account Settings
          </button>
        </div>
      </motion.div>
    </motion.aside>
  );
}