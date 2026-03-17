import React, { useEffect, useState } from "react";
import api from "../api/api";
import '../css/component.css';

import {
  LineChart, Line, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer
} from "recharts";

export default function Chart() {
  const [daten, setDaten] = useState([]);

  useEffect(() => {
    async function load() {
      const res = await api.get("/api/shop");

      const map = {};

      res.data.forEach(v => {
        const monat = new Date(v.createdAt).toLocaleString("de-DE", { month: "short" });
        map[monat] = (map[monat] || 0) + v.totalpric;
      });

     
      const arr = Object.entries(map).map(([monat, takings]) => ({
        monat,
        takings
      }));

      setDaten(arr);
    }

    load();
  }, []);

  return (
    <div className="chrt">
      <h3> pro Monat</h3>

      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={daten}>
          <Line type="monotone" dataKey="takings" stroke="#2e8b57" strokeWidth={3} />
          <CartesianGrid stroke="#ccc" />
          <XAxis dataKey="monat" />
          <YAxis />
          <Tooltip />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}