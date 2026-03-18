"use client";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import StatsCards from "@/components/StatsCards";
import Charts from "@/components/Charts";
import DataTable from "@/components/DataTable";

export default function Home() {
  return (
    <div className="flex min-h-screen bg-[#09090B]">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="flex-1 p-8 overflow-y-auto">
          <StatsCards />
          <Charts />
          <DataTable />
        </main>
      </div>
    </div>
  );
}