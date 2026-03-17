import React, { useEffect, useState } from "react";
import api from "../api/api";
import Modal from "../components/Modal";
import './pages.css';

export default function Client() {
    const [client, setClient] = useState([]);
    const [form, setForm] = useState({ name: "", telefon: "", adress: "", createdAt: "" });
    const [editData, setEditData] = useState(null);

    const [statusMsg, setStatusMsg] = useState("");
    const [statusColor, setStatusColor] = useState("#2e8b57");

    useEffect(() => {
        loadClients();
    }, []);

    async function loadClients() {
        try {
            const res = await api.get("/api/client");
            setClient(res.data);
        } catch (err) {
            console.error("Error loading customers:", err);
            setStatusMsg(" Error loading customers!");
            setStatusColor("red");
        }
    }

    function handleChange(e) {
        setForm({ ...form, [e.target.name]: e.target.value });
    }

    async function save() {
        try {
            const newClient = { ...form, createdAt: form.createdAt ? new Date(form.createdAt) : new Date() };
            await api.post("/api/client", newClient);
            setForm({ name: "", telefon: "", adress: "", createdAt: "" });
            loadClients();
            setStatusMsg(" Customer successfully saved!");
            setStatusColor("#2e8b57");
        } catch (err) {
            console.error("Error saving:", err);
            setStatusMsg(" Error saving customer!");
            setStatusColor("red");
        }
    }

    async function deleteCustomer(id) {
        if (window.confirm("Are you sure you want to delete this customer?")) {
            try {
                await api.delete(`/api/client/${id}`);
                loadClients();
                setStatusMsg(" Customer successfully deleted!");
                setStatusColor("#2e8b57");
            } catch (err) {
                console.error("Error deleting:", err);
                setStatusMsg(" Error deleting customer!");
                setStatusColor("red");
            }
        }
    }

    async function update() {
        try {
            const updatedClient = { ...editData, createdAt: editData.createdAt ? new Date(editData.createdAt) : new Date() };
            await api.put(`/api/client/${editData._id}`, updatedClient);
            setEditData(null);
            loadClients();
            setStatusMsg(" Customer successfully updated!");
            setStatusColor("#2e8b57");
        } catch (err) {
            console.error("Error updating:", err);
            setStatusMsg(" Error updating customer!");
            setStatusColor("red");
        }
    }

    return (
        <div className="customers-container">
            <h1><i class="fa-solid fa-users"></i> <span> Customers </span> </h1>

            {statusMsg && (
                <div className="status-msg" style={{ color: statusColor }}>
                    {statusMsg}
                </div>
            )}

            <div className="customer-form">
                <h3><i class="fa-solid fa-circle-plus"></i> <span> Add New Customer </span></h3>

                <input name="name" placeholder="Name" value={form.name} onChange={handleChange} />
                <input name="telefon" placeholder="Phone" value={form.telefon} onChange={handleChange} />
                <input name="adress" placeholder="Address" value={form.adress} onChange={handleChange} />
                <input type="date" name="createdAt" value={form.createdAt} onChange={handleChange} />

                <button onClick={save}>Save</button>
            </div>

            <table className="customer-table">
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Phone</th>
                        <th>Address</th>
                        <th>Created At</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {client.map(k => (
                        <tr key={k._id}>
                            <td>{k.name}</td>
                            <td>{k.telefon}</td>
                            <td>{k.adress}</td>
                            <td>{k.createdAt ? new Date(k.createdAt).toISOString().substring(0, 10) : "-"}</td>
                            <td>
                                <button onClick={() => setEditData(k)} className="edit-btn">Edit</button>
                                <button onClick={() => deleteCustomer(k._id)} className="delete-btn">Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            {editData && (
                <Modal onClose={() => setEditData(null)}>
                    <h2> Edit Customer</h2>

                    <input value={editData.name} onChange={(e) => setEditData({ ...editData, name: e.target.value })} />
                    <input value={editData.telefon} onChange={(e) => setEditData({ ...editData, telefon: e.target.value })} />
                    <input value={editData.adress} onChange={(e) => setEditData({ ...editData, adress: e.target.value })} />
                    <input type="date" value={editData.createdAt ? new Date(editData.createdAt).toISOString().substring(0, 10) : ""} onChange={(e) => setEditData({ ...editData, createdAt: e.target.value })} />

                    <button onClick={update}>Save</button>
                </Modal>
            )}
        </div>
    );
}
