import React, { useEffect, useState } from "react";
import { getAllMedikamente } from "../../api/medService";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";

export default function MedikamentChart() {
  const [daten, setDaten] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function load() {
      try {
        const res = await getAllMedikamente();
        const meds = Array.isArray(res.data) ? res.data : [];
        const map = {};
        meds.forEach(m => {
          map[m.name] = (map[m.name] || 0) + Number(m.quantiy || 0);
        });
        const arr = Object.entries(map).map(([name, quantiy]) => ({ name, quantiy }));
        arr.sort((a,b)=>b.quantiy - a.quantiy);
        setDaten(arr.slice(0,5));
      } catch (err) {
        console.error(err);
        setError("Data could not be loaded.");
      }
    }
    load();
  }, []);

  if (error) return <div style={{ padding:20, background:"#fee", borderRadius:8 }}>{error}</div>;

  return (
    <div style={{ background:"white", padding:20, borderRadius:8, marginTop:40 }}>
      <h3>🏆 Top 5 Medikamente</h3>
      {daten.length===0 ? <p>No data</p> :
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={daten}>
            <CartesianGrid stroke="#eee"/>
            <XAxis dataKey="name"/>
            <YAxis/>
            <Tooltip/>
            <Bar dataKey="quantiy" fill="#2e8b57"/>
          </BarChart>
        </ResponsiveContainer>
      }
    </div>
  );
}
