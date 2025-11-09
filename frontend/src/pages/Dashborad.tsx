import { useEffect, useState } from "react";
import { api } from "../services/api";
import type { DashboardStats } from "../types/ftypes";

export default function Dashboard() {
  const [stats, setStats] = useState<DashboardStats>({
    totalUsers: 0,
    totalProducts: 0,
    totalOrders: 0,
    totalRevenue: 0,
  });

  useEffect(() => {
    api.get<DashboardStats>("/dashboard").then((res) => setStats(res.data));
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-6">Dashboard</h1>

       <header className="mb-6 flex items-center justify-between">
        <h2 className="text-2xl font-semibold text-gray-700"></h2>
        <span className="text-sm text-gray-500">Admin Dashboard</span>
        
      </header>
      <div className="grid grid-cols-4 gap-4">
        {Object.entries(stats).map(([key, val]) => (
          <div key={key} className="bg-white shadow rounded-lg p-6 text-center">
            <h2 className="text-sm uppercase text-gray-500">{key}</h2>
            <p className="text-2xl font-bold mt-2">{val}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

