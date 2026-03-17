import React, { useEffect, useState } from "react";
import api from "../api/api";
import Modal from "../components/Modal";
import './pages.css';

export default function Medikamente() {
  const [meds, setMeds] = useState([]);
  const [form, setForm] = useState({
    name: "",
    preis: "",
    quantiy: "",
    maker: "",
    date: ""
  });
  const [warning, setWarning] = useState("");
  const [editData, setEditData] = useState(null);

  useEffect(() => { loadMedications(); }, []);

  async function loadMedications() {
    try {
      const res = await api.get("/api/medikamente");
      setMeds(res.data);
    } catch (error) {
      console.error("Error loading medications:", error);
      setWarning("Error loading medications!");
    }
  }

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
    setWarning("");
  }

  async function save() {
    if (!form.name || !form.preis || !form.quantiy) {
      setWarning("Please fill in Name, Price and Quantity!");
      return;
    }

    try {
      await api.post("/api/medikamente", {
        ...form,
        preis: Number(form.preis),
        quantiy: Number(form.quantiy)
      });
      setForm({ name: "", preis: "", quantiy: "", maker: "", date: "" });
      setWarning("Medication added successfully!");
      loadMedications();
    } catch (error) {
      console.error("Error saving:", error);
      setWarning("Error saving!");
    }
  }

  async function delet(id) {
    if (!window.confirm("Do you really want to delete this medication?")) return;
    try {
      await api.delete(`/api/medikamente/${id}`);
      setWarning("Medication deleted successfully!");
      loadMedications();
    } catch (error) {
      console.error("Error deleting:", error);
      setWarning("Error deleting!");
    }
  }

  async function update() {
    if (!editData.name || !editData.preis || !editData.quantiy) {
      setWarning("Please fill in Name, Price and Quantity!");
      return;
    }
    try {
      await api.put(`/api/medikamente/${editData._id}`, {
        ...editData,
        preis: Number(editData.preis),
        quantiy: Number(editData.quantiy)
      });
      setEditData(null);
      setWarning("Medication updated successfully!");
      loadMedications();
    } catch (error) {
      console.error("Error updating:", error);
      setWarning("Error updating!");
    }
  }

  return (
    <div className="med-container">
      <h1><i class="fa-solid fa-pills"></i> <span> Medications </span> </h1>

      {warning && <div className="med-warning">{warning}</div>}

      <div className="med-form">
        <h3> <i class="fa-solid fa-circle-plus"></i> <span> Add New Medication </span></h3>
        <input name="name" placeholder="Name" value={form.name} onChange={handleChange} />
        <input name="preis" placeholder="Price" type="number" value={form.preis} onChange={handleChange} />
        <input name="quantiy" placeholder="Quantity" type="number" value={form.quantiy} onChange={handleChange} />
        <input name="maker" placeholder="Manufacturer" value={form.maker} onChange={handleChange} />
        <input name="date" placeholder="Date" type="date" value={form.date} onChange={handleChange} />
        <button onClick={save}>Save</button>
      </div>

      <table className="med-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Price</th>
            <th>Quantity</th>
            <th>Manufacturer</th>
            <th>Date</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {meds.map((m) => (
            <tr key={m._id} className={m.quantiy < 10 ? "low-stock" : ""}>
              <td>{m.name}</td>
              <td>{m.preis} €</td>
              <td>{m.quantiy}</td>
              <td>{m.maker}</td>
              <td>{m.date ? m.date.substring(0, 10) : "-"}</td>
              <td>
                <button onClick={() => setEditData(m)} className="med-btn med-btn-edit">Edit</button>
                <button onClick={() => delet(m._id)} className="med-btn med-btn-delete">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {editData && (
        <Modal onClose={() => setEditData(null)}>
          <h2>✏ Edit Medication</h2>
          <input value={editData.name || ""} onChange={(e) => setEditData({ ...editData, name: e.target.value })} />
          <input type="number" value={editData.preis || ""} onChange={(e) => setEditData({ ...editData, preis: e.target.value })} />
          <input type="number" value={editData.quantiy || ""} onChange={(e) => setEditData({ ...editData, quantiy: e.target.value })} />
          <input value={editData.maker || ""} onChange={(e) => setEditData({ ...editData, maker: e.target.value })} />
          <input type="date" value={editData.date ? editData.date.substring(0, 10) : ""} onChange={(e) => setEditData({ ...editData, date: e.target.value })} />
          <button onClick={update} className="med-form-button">Save</button>
        </Modal>
      )}
    </div>
  );
}
