"use client";
import { motion } from "framer-motion";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import StatsCards from "@/components/StatsCards";
import Charts from "@/components/Charts";
import DataTable from "@/components/DataTable";
import EmployeeCards from "@/components/EmployeeCards";
import CheckOutForm from "@/components/CheckOutForm";
import RepairLog from "@/components/RepairLog";

export default function Page() {
  return (
    <div className="flex min-h-screen bg-[#09090B]">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="flex-1 overflow-y-auto">
          <div className="max-w-[1800px] mx-auto p-6 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h1 className="text-3xl font-bold text-white mb-2">
                Asset Dashboard
              </h1>
              <p className="text-gray-400">
                Monitor and manage all IT assets across your organization
              </p>
            </motion.div>

            <StatsCards />
            <Charts />
            <DataTable />
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <EmployeeCards />
              </div>
              <div>
                <CheckOutForm />
              </div>
            </div>

            <RepairLog />
          </div>
        </main>
      </div>
    </div>
  );
}