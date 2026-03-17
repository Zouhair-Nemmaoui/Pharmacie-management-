import React, { useEffect, useState } from "react";
import api from "../api/api";
import ShopForm from "../components/ShopForm";

export default function ShopPage() {
  const [shop, setShop] = useState([]);

  useEffect(() => {
    ladeShop();
  }, []);

  async function ladeShop() {
    const res = await api.get("/api/shop");
    setShop(res.data);
  }

  return (
    <div style={{ padding: 40 }}>
      <h1>🧾 Sales</h1>

      <ShopForm onSaved={(neu) => setShop(prev => [neu, ...prev])} />

      <h2>Recent Sales</h2>

      <ul>
        {shop.map(v => (
          <li key={v._id}>
            {v.date?.substring(0, 10)} — {v.client?.name} bought {v.quantiy} × {v.medikament?.name}  
            = <b>{v.totalpric} €</b>
          </li>
        ))}
      </ul>
 </div>
);
}