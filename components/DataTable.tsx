"use client";
import { motion } from "framer-motion";
import { Search, Filter, Download, ChevronDown, Laptop, Monitor, CheckCircle, XCircle, AlertCircle } from "lucide-react";
import { useState } from "react";

const mockAssets = [
  { id: "BTC-L-001", type: "Laptop", brand: "Dell", model: "Latitude 7420", serial: "DL7420-8K2J9", status: "Checked Out", assignedTo: "Sarah Johnson", purchaseDate: "2023-01-15" },
  { id: "BTC-L-002", type: "Laptop", brand: "HP", model: "EliteBook 840 G8", serial: "HP840-9M3K1", status: "Available", assignedTo: "Unassigned", purchaseDate: "2023-02-20" },
  { id: "BTC-M-001", type: "Monitor", brand: "LG", model: "27UK850-W", serial: "LG27-4N7P2", status: "Checked Out", assignedTo: "Michael Chen", purchaseDate: "2023-01-10" },
  { id: "BTC-L-003", type: "Laptop", brand: "Lenovo", model: "ThinkPad X1 Carbon", serial: "LN-X1C-5R8T3", status: "In Repair", assignedTo: "Unassigned", purchaseDate: "2022-11-05" },
  { id: "BTC-M-002", type: "Monitor", brand: "Samsung", model: "34" Curved S34J55", serial: "SM34-6Q9W4", status: "Available", assignedTo: "Unassigned", purchaseDate: "2023-03-12" },
  { id: "BTC-L-004", type: "Laptop", brand: "Dell", model: "XPS 13 9310", serial: "DL9310-7L5M8", status: "Checked Out", assignedTo: "Emily Rodriguez", purchaseDate: "2023-04-18" },
  { id: "BTC-L-005", type: "Laptop", brand: "HP", model: "ZBook Studio G8", serial: "HPZ-8H4J6", status: "Available", assignedTo: "Unassigned", purchaseDate: "2023-02-28" },
  { id: "BTC-M-003", type: "Monitor", brand: "Dell", model: "UltraSharp U2720Q", serial: "DLU27-3K8N7", status: "Checked Out", assignedTo: "David Park", purchaseDate: "2023-01-25" },
  { id: "BTC-L-006", type: "Laptop", brand: "Lenovo", model: "ThinkPad T14s", serial: "LNT14-9P2L1", status: "Checked Out", assignedTo: "Jessica Martinez", purchaseDate: "2022-12-10" },
  { id: "BTC-M-004", type: "Monitor", brand: "LG", model: "32UN880-B", serial: "LG32-5M9K3", status: "Available", assignedTo: "Unassigned", purchaseDate: "2023-03-05" },
  { id: "BTC-L-007", type: "Laptop", brand: "Dell", model: "Precision 5560", serial: "DLP55-4R7N2", status: "In Repair", assignedTo: "Unassigned", purchaseDate: "2022-10-15" },
  { id: "BTC-L-008", type: "Laptop", brand: "HP", model: "ProBook 450 G8", serial: "HPP45-2W8Q5", status: "Checked Out", assignedTo: "Alex Thompson", purchaseDate: "2023-05-08" },
  { id: "BTC-M-005", type: "Monitor", brand: "Samsung", model: "27" M7 Smart", serial: "SMM7-8T3R6", status: "Checked Out", assignedTo: "Rachel Kim", purchaseDate: "2023-02-14" },
  { id: "BTC-L-009", type: "Laptop", brand: "Lenovo", model: "Yoga 9i", serial: "LNY9-6D9H4", status: "Available", assignedTo: "Unassigned", purchaseDate: "2023-04-22" },
  { id: "BTC-M-006", type: "Monitor", brand: "Dell", model: "P2722H", serial: "DLP27-1S5K8", status: "Available", assignedTo: "Unassigned", purchaseDate: "2023-03-30" },
];

export default function DataTable() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [typeFilter, setTypeFilter] = useState("All");

  const filteredAssets = mockAssets.filter(asset => {
    const matchesSearch = 
      asset.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      asset.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
      asset.model.toLowerCase().includes(searchTerm.toLowerCase()) ||
      asset.serial.toLowerCase().includes(searchTerm.toLowerCase()) ||
      asset.assignedTo.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === "All" || asset.status === statusFilter;
    const matchesType = typeFilter === "All" || asset.type === typeFilter;

    return matchesSearch && matchesStatus && matchesType;
  });

  const getStatusIcon = (status: string) => {
    switch(status) {
      case "Available":
        return <CheckCircle className="w-4 h-4 text-green-400" />;
      case "Checked Out":
        return <AlertCircle className="w-4 h-4 text-blue-400" />;
      case "In Repair":
        return <XCircle className="w-4 h-4 text-red-400" />;
      default:
        return null;
    }
  };

  const getStatusColor = (status: string) => {
    switch(status) {
      case "Available":
        return "bg-green-500/10 text-green-400 border-green-500/20";
      case "Checked Out":
        return "bg-blue-500/10 text-blue-400 border-blue-500/20";
      case "In Repair":
        return "bg-red-500/10 text-red-400 border-red-500/20";
      default:
        return "bg-gray-500/10 text-gray-400 border-gray-500/20";
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6"
    >
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-white">Asset Inventory</h2>
        <button className="flex items-center gap-2 px-4 py-2 bg-[#3B82F6] hover:bg-[#1E40AF] text-white rounded-lg transition-colors">
          <Download className="w-4 h-4" />
          Export
        </button>
      </div>

      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search assets by ID, brand, model, serial, or employee..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-11 pr-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-[#3B82F6] transition-colors"
          />
        </div>

        <div className="flex gap-3">
          <div className="relative">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="appearance-none px-4 py-3 pr-10 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:border-[#3B82F6] transition-colors cursor-pointer"
            >
              <option value="All" className="bg-[#09090B]">All Status</option>
              <option value="Available" className="bg-[#09090B]">Available</option>
              <option value="Checked Out" className="bg-[#09090B]">Checked Out</option>
              <option value="In Repair" className="bg-[#09090B]">In Repair</option>
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
          </div>

          <div className="relative">
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="appearance-none px-4 py-3 pr-10 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:border-[#3B82F6] transition-colors cursor-pointer"
            >
              <option value="All" className="bg-[#09090B]">All Types</option>
              <option value="Laptop" className="bg-[#09090B]">Laptop</option>
              <option value="Monitor" className="bg-[#09090B]">Monitor</option>
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-white/10">
              <th className="text-left py-4 px-4 text-sm font-semibold text-gray-400">Asset ID</th>
              <th className="text-left py-4 px-4 text-sm font-semibold text-gray-400">Type</th>
              <th className="text-left py-4 px-4 text-sm font-semibold text-gray-400">Brand</th>
              <th className="text-left py-4 px-4 text-sm font-semibold text-gray-400">Model</th>
              <th className="text-left py-4 px-4 text-sm font-semibold text-gray-400">Serial Number</th>
              <th className="text-left py-4 px-4 text-sm font-semibold text-gray-400">Status</th>
              <th className="text-left py-4 px-4 text-sm font-semibold text-gray-400">Assigned To</th>
              <th className="text-left py-4 px-4 text-sm font-semibold text-gray-400">Purchase Date</th>
            </tr>
          </thead>
          <tbody>
            {filteredAssets.map((asset, index) => (
              <motion.tr
                key={asset.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.03 }}
                className="border-b border-white/5 hover:bg-white/5 transition-colors"
              >
                <td className="py-4 px-4 text-sm font-medium text-white">{asset.id}</td>
                <td className="py-4 px-4">
                  <div className="flex items-center gap-2">
                    {asset.type === "Laptop" ? (
                      <Laptop className="w-4 h-4 text-[#3B82F6]" />
                    ) : (
                      <Monitor className="w-4 h-4 text-[#3B82F6]" />
                    )}
                    <span className="text-sm text-gray-300">{asset.type}</span>
                  </div>
                </td>
                <td className="py-4 px-4 text-sm text-gray-300">{asset.brand}</td>
                <td className="py-4 px-4 text-sm text-gray-300">{asset.model}</td>
                <td className="py-4 px-4 text-sm text-gray-400 font-mono text-xs">{asset.serial}</td>
                <td className="py-4 px-4">
                  <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(asset.status)}`}>
                    {getStatusIcon(asset.status)}
                    {asset.status}
                  </span>
                </td>
                <td className="py-4 px-4 text-sm text-gray-300">
                  {asset.assignedTo === "Unassigned" ? (
                    <span className="text-gray-500 italic">{asset.assignedTo}</span>
                  ) : (
                    asset.assignedTo
                  )}
                </td>
                <td className="py-4 px-4 text-sm text-gray-400">{asset.purchaseDate}</td>
              </motion.tr>
            ))}
          </tbody>
        </table>

        {filteredAssets.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-400">No assets found matching your search criteria.</p>
          </div>
        )}
      </div>

      <div className="mt-6 flex items-center justify-between">
        <p className="text-sm text-gray-400">
          Showing {filteredAssets.length} of {mockAssets.length} assets
        </p>
        <div className="flex gap-2">
          <button className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-gray-400 hover:bg-white/10 transition-colors">
            Previous
          </button>
          <button className="px-4 py-2 bg-[#3B82F6] text-white rounded-lg hover:bg-[#1E40AF] transition-colors">
            Next
          </button>
        </div>
      </div>
    </motion.div>
  );
}