import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; 
import api from "../../api/api";
import './component.css';
export default function MedikamenteForm({ onSaved }) {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    preis: "",
    quantiy: "",
    maker: "",
    date: ""
  });
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState(null);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setMsg(null);

    if (!form.name || form.preis === "" || form.quantiy === "") {
      setMsg({ type: "error", text: "Please enter name, price and quantity." });
      return;
    }
    if (Number(form.preis) < 0 || Number(form.quantiy) < 0) {
      setMsg({ type: "error", text: "Price and quantity must be >= 0." });
      return;
    }

    setLoading(true);
    try {
      const payload = {
        name: form.name,
        preis: Number(form.preis),
        quantiy: Number(form.quantiy),
        maker: form.maker || undefined,
        date: form.date || undefined
      };
      const res = await api.post("/api/medikamente", payload);
      setMsg({ type: "success", text: "Medication saved." });
      setForm({ name: "", preis: "", quantiy: "", maker: "", date: "" });
      if (onSaved) onSaved(res.data);

      navigate("/");

    } catch (err) {
      console.error(err);
      const text = err?.response?.data?.message || err?.message || "Error saving.";
      setMsg({ type: "error", text });
    } finally {
      setLoading(false);
      setTimeout(() => setMsg(null), 3500);
    }
  }

  return (
    <div className="mdkf">
      <h3>Add Medication</h3>

      <form onSubmit={handleSubmit}>
        <div className="inm">
          <input name="name" value={form.name} onChange={handleChange} placeholder="Name" style={{flex:2}} />
          <input name="preis" value={form.preis} onChange={handleChange} placeholder="Price" type="number" step="0.01" style={{width:120}} />
          <input name="quantiy" value={form.quantiy} onChange={handleChange} placeholder="Quantity" type="number" style={{width:120}} />
        </div>

        <div className="inm">
          <input name="maker" value={form.maker} onChange={handleChange} placeholder="Manufacturer" />
          <input name="date" value={form.date} onChange={handleChange} type="date" />
        </div>

        <div className="btn">
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? "Saving..." : "Save"}
          </button>
          {msg && (
            <span style={{ color: msg.type === "error" ? "#e14" : "#2e8b57" }}>
              {msg.text}
            </span>
          )}
        </div>
      </form>
    </div>
  );
}
