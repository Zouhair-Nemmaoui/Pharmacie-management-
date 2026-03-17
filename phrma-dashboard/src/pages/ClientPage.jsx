import React, { useEffect, useState } from "react";
import api from "../api/api";
import ClientForm from "../components/ClientForm";
import ClientTable from "../components/ClientTable";
export default function ClientPage() {
  const [client,setClient] = useState([]);

  useEffect(() => {
    ladeClient();
  }, []);

  async function ladeClient() {
    const res = await api.get("/api/client");
   setClient(res.data);
  }

  function newdata(client) {
   setClient(prev => [client, ...prev]);
  }

  function deletClient(id) {
   setClient(prev => prev.filter(k => k._id !== id));
  }

  return (
    <div style={{ padding: 40 }}>
      <h1>Client</h1>

      <ClientForm onSaved={newdata} />

      <h2>Client List</h2>
      <ClientTable daten={client} onDelete={deletClient} />
    </div>
  );
}