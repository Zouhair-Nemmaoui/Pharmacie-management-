import React, { useEffect, useState } from "react";
import api from "../api/api";
import * as XLSX from "xlsx";
import './pages.css';

export default function Shop() {
    const [clients, setClients] = useState([]);
    const [medications, setMedications] = useState([]);
    const [sales, setSales] = useState([]);
    const [warning, setWarning] = useState("");

    const [form, setForm] = useState({
        client: "",
        medication: "",
        quantiy: 1
    });

    useEffect(() => {
        loadData();
    }, []);

    async function loadData() {
        const c = await api.get("/api/client");
        const m = await api.get("/api/medikamente");
        const s = await api.get("/api/shop");

        setClients(c.data);
        setMedications(m.data);
        setSales(s.data);
    }

    function handleChange(e) {
        setForm({ ...form, [e.target.name]: e.target.value });
        setWarning("");
    }

    function medicationPrice() {
        const x = medications.find(m => m._id === form.medication);
        return x ? x.preis : 0;
    }

    const totalPrice = form.quantiy * medicationPrice();

    async function saveSale() {
        if (!form.client || !form.medication) {
            setWarning("Please select a customer and a medication!");
            return;
        }

        const med = medications.find(m => m._id === form.medication);
        if (!med) return;

        if (form.quantiy < 1) {
            setWarning("Quantity must be at least 1!");
            return;
        }
        if (form.quantiy > med.quantiy) {
            setWarning("Not enough stock available!");
            return;
        }

        await api.post("/api/shop", {
            client: form.client,
            produkte: [
                {
                    medikament: form.medication,
                    quantiy: form.quantiy,
                    unitpric: med.preis
                }
            ]
        });

        await api.put(`/api/medikamente/${med._id}`, {
            quantiy: med.quantiy - form.quantiy
        });

        setForm({ client: "", medication: "", quantiy: 1 });
        loadData();
    }

    function exportExcel() {
        const ws = XLSX.utils.json_to_sheet(
            sales.map(v => ({
                Customer: v.client?.name,
                Medication: v.produkte[0]?.medikament?.name,
                Quantity: v.produkte[0]?.quantiy,
                Unit_Price: v.produkte[0]?.unitpric,
                Total: v.totalpric,
                Date: v.date?.substring(0, 10)
            }))
        );
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, "Sales");
        XLSX.writeFile(wb, "sales.xlsx");
    }

    return (
        <div className="shop-container">
            <h1><i class="fa-solid fa-sack-dollar"></i> <span>  Sales </span></h1>

            {warning && <div className="shop-warning">{warning}</div>}

            <div className="shop-form">
                <h3><i class="fa-solid fa-circle-plus"></i> <span> New Sale </span> </h3>

                <select name="client" value={form.client} onChange={handleChange}>
                    <option value="">Select Customer</option>
                    {clients.map(k => (
                        <option value={k._id} key={k._id}>{k.name}</option>
                    ))}
                </select>

                <select name="medication" value={form.medication} onChange={handleChange}>
                    <option value="">Select Medication</option>
                    {medications.map(m => (
                        <option value={m._id} key={m._id}>
                            {m.name} – {m.preis} € (Stock: {m.quantiy})
                        </option>
                    ))}
                </select>

                <input type="number" name="quantiy" value={form.quantiy} min="1" onChange={handleChange} />

                <p>
                    Price per unit: <b>{medicationPrice()} €</b><br />
                    Total price: <b>{totalPrice} €</b>
                </p>

                <button onClick={saveSale} className="shop-btn">Save</button>
            </div>

            <button onClick={exportExcel} className="shop-export-btn">Export to Excel</button>

            <h2><i class="fa-solid fa-clipboard-list"></i> <span>  Sales List </span></h2>
            <table className="shop-table">
                <thead>
                    <tr>
                        <th>Customer</th>
                        <th>Medication</th>
                        <th>Quantity</th>
                        <th>Unit Price</th>
                        <th>Total</th>
                        <th>Date</th>
                    </tr>
                </thead>
                <tbody>
                    {sales.map(v => (
                        <tr key={v._id}>
                            <td>{v.client?.name}</td>
                            <td>{v.produkte[0]?.medikament?.name}</td>
                            <td>{v.produkte[0]?.quantiy}</td>
                            <td>{v.produkte[0]?.unitpric} €</td>
                            <td><b>{v.totalpric} €</b></td>
                            <td>{v.date?.substring(0, 10)}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
