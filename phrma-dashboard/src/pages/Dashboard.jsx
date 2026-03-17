import React, { useEffect, useState } from "react";
import api from "../api/api";
import StatsCard from "../components/StatsCard";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid,
  PieChart, Pie, Cell, Legend
} from "recharts";
import './pages.css';

export default function Dashboard() {
  const [medikamente, setMedikamente] = useState([]);
  const [client, setClient] = useState([]);
  const [shopsDaten, setShopsDaten] = useState([]);
  const [month, setMonth] = useState([]);
  const [topMedikamente, setTopMedikamente] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => { ladeDaten(); }, []);

  async function ladeDaten() {
    setLoading(true);
    setError(null);
    try {
      const [m, k, v, um, top] = await Promise.all([
        api.get("/api/medikamente"),
        api.get("/api/client"),
        api.get("/api/shop"),
        api.get("/stats/month"),
        api.get("/stats/top-medikamente")
      ]);

      setMedikamente(m.data || []);
      setClient(k.data || []);
      setShopsDaten(v.data || []);

      const rawMonths = um.data || [];
      const normalizedMonths = rawMonths.map(item => {
        const monthLabel = item.month || (typeof item._id === "number" ? numberToMonth(item._id) : item._id);
        const sales = item.sales ?? item.umsatz ?? 0;
        return { month: monthLabel, sales };
      });
      setMonth(normalizedMonths);

      const rawTop = top.data || [];
      const normalizedTop = rawTop.map(item => ({
        name: item.name || String(item._id || "Unknown"),
        quantiy: item.quantiy ?? item.quantity ?? 0
      }));
      setTopMedikamente(normalizedTop);

    } catch (err) {
      console.error(err);
      setError("Error loading data.");
    } finally {
      setLoading(false);
    }
  }

  function numberToMonth(nr) {
    const months = [
      "Januar", "Februar", "März", "April", "Mai", "Juni",
      "Juli", "August", "September", "Oktober", "November", "Dezember"
    ];
    if (!nr || nr < 1 || nr > 12) return String(nr);
    return months[nr - 1];
  }

  const colors = ["#2e8b57", "#3cb371", "#66cdaa", "#20b2aa", "#008b8b"];

  if (loading) return <h2 className="loading"> <i class="fa-solid fa-hourglass-half"></i> Loading dashboard…</h2>;
  if (error) return <h2 className="error">{error}</h2>;

  return (
    <div className="dashboard-container">
      <h1><i class="fa-solid fa-chart-column"></i> <span> Pharma </span> Dashboard</h1>

      {/* Stat Cards */}
      <div className="stats-cards">
        <StatsCard title="Medikamente" value={medikamente.length} />
        <StatsCard title="Costomers" value={client.length} />
        <StatsCard
          title="Total revenue"
          value={(shopsDaten.reduce((sum, v) => sum + (v.totalpric || 0), 0)).toFixed(2) + " €"}
        />
      </div>

      {/* Charts */}
      <div className="charts-container">

        <div className="chart-card">
          <h3> <i class="fa-solid fa-chart-line"></i> Revenue <span>per month </span> </h3>
          <BarChart width={520} height={320} data={month}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip formatter={(value) => `${value} €`} />
            <Bar dataKey="sales" fill="#2e8b57" />
          </BarChart>
        </div>

        <div className="chart-card">
          <h3><i class="fa-solid fa-trophy"></i> Top 5 <span> Medikamente </span> </h3>
          <PieChart width={420} height={320}>
            <Pie
              data={topMedikamente}
              dataKey="quantiy"
              nameKey="name"
              outerRadius={100}
              label={(entry) => `${entry.name} (${entry.quantiy})`}
            >
              {topMedikamente.map((e, i) => (
                <Cell key={i} fill={colors[i % colors.length]} />
              ))}
            </Pie>
            <Tooltip formatter={(value, name, props) => [`${value}`, props.payload.name]} />
            <Legend />
          </PieChart>
        </div>

      </div>
    </div>
  );
}
