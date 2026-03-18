"use client";
import { motion } from "framer-motion";
import { Search, Filter, ChevronDown, ChevronUp, Download } from "lucide-react";
import { useState } from "react";

interface Asset {
  id: string;
  type: string;
  model: string;
  serialNumber: string;
  status: "Available" | "Checked Out" | "In Repair";
  assignedTo: string;
  purchaseDate: string;
  value: string;
}

const mockAssets: Asset[] = [
  { id: "AST-001", type: "Laptop", model: "MacBook Pro M2 16\"", serialNumber: "C02YR1MNMD6R", status: "Checked Out", assignedTo: "Sarah Johnson", purchaseDate: "2023-05-15", value: "$2,499" },
  { id: "AST-002", type: "Laptop", model: "Dell XPS 15", serialNumber: "7KMJK93", status: "Available", assignedTo: "-", purchaseDate: "2023-06-20", value: "$1,899" },
  { id: "AST-003", type: "Monitor", model: "Dell UltraSharp 27\"", serialNumber: "CN0HC27N", status: "Checked Out", assignedTo: "Michael Chen", purchaseDate: "2023-04-10", value: "$549" },
  { id: "AST-004", type: "Laptop", model: "Lenovo ThinkPad X1", serialNumber: "PF3K9QR2", status: "Available", assignedTo: "-", purchaseDate: "2023-07-05", value: "$1,599" },
  { id: "AST-005", type: "Monitor", model: "LG 32\" 4K", serialNumber: "309NTXBF8924", status: "In Repair", assignedTo: "-", purchaseDate: "2023-03-22", value: "$699" },
  { id: "AST-006", type: "Laptop", model: "HP EliteBook 840", serialNumber: "5CD2345KLM", status: "Checked Out", assignedTo: "Emily Rodriguez", purchaseDate: "2023-08-12", value: "$1,399" },
  { id: "AST-007", type: "Monitor", model: "Samsung Odyssey G7", serialNumber: "0EQY900123", status: "Available", assignedTo: "-", purchaseDate: "2023-05-28", value: "$799" },
  { id: "AST-008", type: "Laptop", model: "Surface Laptop 5", serialNumber: "028458-002-0921", status: "Checked Out", assignedTo: "David Park", purchaseDate: "2023-09-03", value: "$1,299" },
  { id: "AST-009", type: "Monitor", model: "BenQ PD3220U", serialNumber: "F5H0123456", status: "Available", assignedTo: "-", purchaseDate: "2023-06-15", value: "$899" },
  { id: "AST-010", type: "Laptop", model: "MacBook Pro M2 14\"", serialNumber: "C02YT2MNMD6T", status: "In Repair", assignedTo: "-", purchaseDate: "2023-04-30", value: "$1,999" },
  { id: "AST-011", type: "Laptop", model: "Dell XPS 13", serialNumber: "9PQRS45", status: "Available", assignedTo: "-", purchaseDate: "2023-07-18", value: "$1,499" },
  { id: "AST-012", type: "Monitor", model: "Dell UltraSharp 32\"", serialNumber: "CN0HC32M", status: "Checked Out", assignedTo: "Jessica Lee", purchaseDate: "2023-05-05", value: "$649" },
  { id: "AST-013", type: "Laptop", model: "Lenovo ThinkPad P1", serialNumber: "PF3K9QR8", status: "Available", assignedTo: "-", purchaseDate: "2023-08-25", value: "$2,199" },
  { id: "AST-014", type: "Monitor", model: "LG 27\" UltraFine", serialNumber: "309NTXBF8934", status: "Checked Out", assignedTo: "Robert Taylor", purchaseDate: "2023-06-08", value: "$599" },
  { id: "AST-015", type: "Laptop", model: "HP ZBook Studio", serialNumber: "5CD2345KLP", status: "Available", assignedTo: "-", purchaseDate: "2023-09-14", value: "$1,799" },
];

export default function DataTable() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState<string>("All");
  const [sortColumn, setSortColumn] = useState<keyof Asset>("id");
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc");

  const handleSort = (column: keyof Asset) => {
    if (sortColumn === column) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortColumn(column);
      setSortDirection("asc");
    }
  };

  const filteredAssets = mockAssets
    .filter(asset => {
      const matchesSearch = Object.values(asset).some(value =>
        value.toLowerCase().includes(searchTerm.toLowerCase())
      );
      const matchesFilter = filterStatus === "All" || asset.status === filterStatus;
      return matchesSearch && matchesFilter;
    })
    .sort((a, b) => {
      const aVal = a[sortColumn];
      const bVal = b[sortColumn];
      const multiplier = sortDirection === "asc" ? 1 : -1;
      return aVal > bVal ? multiplier : -multiplier;
    });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Available":
        return "bg-green-500/20 text-green-400 border-green-500/30";
      case "Checked Out":
        return "bg-blue-500/20 text-blue-400 border-blue-500/30";
      case "In Repair":
        return "bg-orange-500/20 text-orange-400 border-orange-500/30";
      default:
        return "bg-gray-500/20 text-gray-400 border-gray-500/30";
    }
  };

  return (
    <section className="py-8 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8"
        >
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
            <div>
              <h2 className="text-3xl font-bold text-white mb-2">Asset Inventory</h2>
              <p className="text-gray-400">Manage and track all company assets</p>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 bg-gradient-to-r from-[#1E40AF] to-[#3B82F6] text-white px-6 py-3 rounded-full font-medium"
            >
              <Download className="w-4 h-4" />
              Export Data
            </motion.button>
          </div>

          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search assets..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-[#3B82F6] transition-colors"
              />
            </div>
            <div className="flex gap-2">
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="bg-white/5 border border-white/10 rounded-xl px-6 py-3 text-white focus:outline-none focus:border-[#3B82F6] transition-colors appearance-none cursor-pointer"
              >
                <option value="All">All Status</option>
                <option value="Available">Available</option>
                <option value="Checked Out">Checked Out</option>
                <option value="In Repair">In Repair</option>
              </select>
              <button className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white hover:bg-white/10 transition-colors">
                <Filter className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/10">
                  {[
                    { key: "id", label: "Asset ID" },
                    { key: "type", label: "Type" },
                    { key: "model", label: "Model" },
                    { key: "serialNumber", label: "Serial Number" },
                    { key: "status", label: "Status" },
                    { key: "assignedTo", label: "Assigned To" },
                    { key: "purchaseDate", label: "Purchase Date" },
                    { key: "value", label: "Value" },
                  ].map((column) => (
                    <th
                      key={column.key}
                      onClick={() => handleSort(column.key as keyof Asset)}
                      className="text-left py-4 px-4 text-gray-400 font-medium cursor-pointer hover:text-white transition-colors"
                    >
                      <div className="flex items-center gap-2">
                        {column.label}
                        {sortColumn === column.key && (
                          sortDirection === "asc" ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />
                        )}
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filteredAssets.map((asset, index) => (
                  <motion.tr
                    key={asset.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    className="border-b border-white/5 hover:bg-white/5 transition-colors"
                  >
                    <td className="py-4 px-4 text-white font-medium">{asset.id}</td>
                    <td className="py-4 px-4 text-gray-300">{asset.type}</td>
                    <td className="py-4 px-4 text-gray-300">{asset.model}</td>
                    <td className="py-4 px-4 text-gray-400 font-mono text-sm">{asset.serialNumber}</td>
                    <td className="py-4 px-4">
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(asset.status)}`}>
                        {asset.status}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-gray-300">{asset.assignedTo}</td>
                    <td className="py-4 px-4 text-gray-400">{asset.purchaseDate}</td>
                    <td className="py-4 px-4 text-white font-semibold">{asset.value}</td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredAssets.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-400">No assets found matching your criteria</p>
            </div>
          )}

          <div className="flex justify-between items-center mt-6 pt-6 border-t border-white/10">
            <p className="text-gray-400">
              Showing {filteredAssets.length} of {mockAssets.length} assets
            </p>
            <div className="flex gap-2">
              <button className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white hover:bg-white/10 transition-colors">
                Previous
              </button>
              <button className="bg-gradient-to-r from-[#1E40AF] to-[#3B82F6] rounded-lg px-4 py-2 text-white">
                1
              </button>
              <button className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white hover:bg-white/10 transition-colors">
                2
              </button>
              <button className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white hover:bg-white/10 transition-colors">
                Next
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}