import React from "react";
import api from "../../api/api";
import './component.css';

export default function ClientTable({ daten, onDelete }) {

  async function delet(id) {
    if (!window.confirm("Client deleted ?")) return;
    await api.delete(`/api/client/${id}` );
    onDelete(id);
  }

  return (
    <table className="tablc">
      <thead className="tablh">
        <tr>
          <th>Name</th>
          <th>Telefon</th>
          <th>Adress</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {daten.map(k => (
          <tr key={k._id}>
            <td>{k.name}</td>
            <td>{k.telefon}</td>
            <td>{k.adress}</td>
            <td>
              <button
                className="btn"
                onClick={() => delet(k._id)}
              >
               Delet
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}