import React from "react";
import { useShopForm } from "../../hooks/useShopForm";
import { useShopActions } from "../hooks/useShopActions";
import './component.css';

export default function ShopForm({ clients, medications, reload }) {
    const {
        form, setForm,
        warning, setWarning,
        medicationPrice,
        validate,
        reset
    } = useShopForm(medications);

    const { save } = useShopActions(medications, reload);

    async function handleSave() {
        const msg = validate();
        if (msg) {
            setWarning(msg);
            return;
        }

        await save(form);
        reset();
    }

    return (
        <div className="sale">
            <h3> New Sale</h3>

            {warning && (
                <div className="wrng" >{warning}</div>
            )}

            <select
                name="client"
                value={form.client}
                onChange={e => setForm({ ...form, client: e.target.value })}
                className="slct"
            >
                <option value="">Select Customer</option>
                {clients.map(c => (
                    <option key={c._id} value={c._id}>{c.name}</option>
                ))}
            </select>

            <select
                name="medication"
                value={form.medication}
                onChange={e => setForm({ ...form, medication: e.target.value })}
                 className="slct"
            >
                <option value="">Select Medication</option>
                {medications.map(m => (
                    <option key={m._id} value={m._id}>
                        {m.name} – {m.preis} € (Stock: {m.quantiy})
                    </option>
                ))}
            </select>

            <input
                type="number"
                min="1"
                value={form.quantiy}
                onChange={e => setForm({ ...form, quantiy: Number(e.target.value) })}
                className="slct"
            />

            <p>
                Price per unit: <b>{medicationPrice()} €</b><br />
                Total price: <b>{form.quantiy * medicationPrice()} €</b>
            </p>

            <button
                onClick={handleSave}
                className="btn"
            >
                Save
            </button>
        </div>
    );
}
