import React, { useState } from "react";
import api from "../../api/api";
import './component.css';

export default function ClientForm({ onSaved }) {
  const [form, setForm] = useState({
    name: "",
    telefon: "",
    address: ""
  });

  const [msg, setMsg] = useState(null);
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setMsg(null);

    if (!form.name || !form.telefon) {
      setMsg({ type: "error", text: "Name and Telefon is required." });
      return;
    }

    setLoading(true);
    try {
      const payload = {
        name: form.name,
        telefon: form.telefon,
        address: form.address
      };

      const res = await api.post("/api/client", payload);
      setMsg({ type: "success", text: "Client saved" });
      setForm({ name: "", telefon: "", address: "" });
      if (onSaved) onSaved(res.data);
    } catch (err) {
      console.error(err);
      setMsg({ type: "error", text: "error Saving." });
    } finally {
      setLoading(false);
      setTimeout(() => setMsg(null), 3000);
    }
  }

  return (
    <div className="clntf">
      <h3>Add Client</h3>

      <form onSubmit={handleSubmit}>
        <div className="clintinpt">
          <input name="name" value={form.name} onChange={handleChange} placeholder="Name" />
          <input name="telefon" value={form.telefon} onChange={handleChange} placeholder="Telefon" />
        </div>

        <input
          name="address"
          value={form.address}
          onChange={handleChange}
          placeholder="Adresse"
        className="adrin"
        />

        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? "Save..." : "Save"}
        </button>

        {msg && <p style={{ color: msg.type === "error" ? "red" : "green" }}>{msg.text}</p>}
      </form>
    </div>
  );
}
