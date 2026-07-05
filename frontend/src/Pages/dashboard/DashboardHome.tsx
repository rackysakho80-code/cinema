import { useEffect, useState } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

import { Bar } from "react-chartjs-2";
import Navbar from "../../components/layout/Navbar";
import StatCard from "./components/StatCard";
import { AdminService } from "../../features/admin/AdminService";
import type { AdminStats } from "../../features/admin/AdminType";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function DashboardHome() {
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [statsError, setStatsError] = useState<string | null>(null);

  useEffect(() => {
    AdminService.getStats()
      .then(setStats)
      .catch(() => setStatsError("Statistiques indisponibles."));
  }, []);

  const topFilms = stats?.topFilms ?? [];

  const barData = {
    labels: topFilms.map((f) => f.title),
    datasets: [
      {
        label: "Billets vendus par film",
        data: topFilms.map((f) => f.count),
        backgroundColor: [
          "rgba(255, 99, 132, 0.7)",
          "rgba(54, 162, 235, 0.7)",
          "rgba(255, 206, 86, 0.7)",
          "rgba(75, 192, 192, 0.7)",
          "rgba(153, 102, 255, 0.7)",
        ],
      },
    ],
  };

  const barOptions = {
    responsive: true,
    animation: {
      duration: 1200,
      easing: "easeOutQuart" as const,
    },
    plugins: {
      legend: {
        labels: {
          color: "white",
        },
      },
    },
    scales: {
      x: {
        ticks: { color: "white" },
        grid: { color: "rgba(255,255,255,0.1)" },
      },
      y: {
        ticks: { color: "white" },
        grid: { color: "rgba(255,255,255,0.1)" },
      },
    },
  };

  return (
    <div className="bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#7f1d1d] min-h-screen text-white">
      <Navbar />

      <div className="pt-24 px-6 max-w-5xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">Dashboard</h1>

        {statsError && <p className="text-red-400 mb-6">{statsError}</p>}

        {/* 🔽 STATISTIQUES GLOBALES (backend /admin/stats) */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          <StatCard title="Films" value={stats?.totalFilms ?? "—"} />
          <StatCard title="Billets vendus" value={stats?.totalTickets ?? "—"} />
          <StatCard title="Utilisateurs" value={stats?.totalUsers ?? "—"} />
          <StatCard
            title="Revenu"
            value={stats ? `${stats.revenue} FCFA` : "—"}
          />
        </div>

        {/* 🔽 GRAPHIQUE : top films */}
        <div className="bg-gray-900 p-6 rounded-lg mb-10">
          <h2 className="text-2xl font-semibold mb-4">Films les plus vendus</h2>

          {topFilms.length > 0 ? (
            <Bar data={barData} options={barOptions} />
          ) : (
            <p className="text-gray-400">Pas encore assez de données de vente.</p>
          )}
        </div>
      </div>
    </div>
  );
}
