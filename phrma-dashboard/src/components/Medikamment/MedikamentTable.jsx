import React, { useMemo, useState } from "react";
import * as XLSX from "xlsx";

export default function MedikamentTable({ daten }) {
  const [search, setSearch] = useState("");
  const [sortField, setSortField] = useState(null);
  const [sortDir, setSortDir] = useState("asc");

  const filtered = useMemo(() => {
    let arr = daten || [];

    if (search.trim() !== "") {
      const q = search.toLowerCase();
      arr = arr.filter(
        (m) => m.name?.toLowerCase().includes(q) || m.maker?.toLowerCase().includes(q)
      );
    }

    if (sortField) {
      arr = [...arr].sort((a, b) => {
        let x = a[sortField];
        let y = b[sortField];

        if (!isNaN(Number(x)) && !isNaN(Number(y))) {
          x = Number(x); y = Number(y);
        } else {
          x = (x || "").toString().toLowerCase();
          y = (y || "").toString().toLowerCase();
        }

        if (x < y) return sortDir === "asc" ? -1 : 1;
        if (x > y) return sortDir === "asc" ? 1 : -1;
        return 0;
      });
    }

    return arr;
  }, [daten, search, sortField, sortDir]);

  const lowStock = filtered.filter((m) => Number(m.quantiy) < 10);

  function toggleSort(field) {
    if (sortField === field) setSortDir(sortDir === "asc" ? "desc" : "asc");
    else { setSortField(field); setSortDir("asc"); }
  }

  function exportExcel() {
    const ws = XLSX.utils.json_to_sheet(
      filtered.map((m) => ({
        Name: m.name,
        Price: m.preis,
        Quantity: m.quantiy,
        Manufacturer: m.maker,
        Expiration_Date: m.date?.substring(0,10)
      }))
    );
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Medications");
    XLSX.writeFile(wb, "medications.xlsx");
  }

  return (
 <div className="container">
  <div className="top-bar">
    <input
      placeholder="search..."
      value={search}
      onChange={e => setSearch(e.target.value)}
    />
    <button onClick={exportExcel}>Export Excel</button>
  </div>

  {lowStock.length > 0 && (
    <div className="low-stock-notice">
      <strong>⚠ Low stock:</strong>{" "}
      {lowStock.map(m => `${m.name} (${m.quantiy})`).join(", ")}
    </div>
  )}

  <table className="med-table">
    <thead>
      <tr>
        <th onClick={() => toggleSort("name")}>Name</th>
        <th onClick={() => toggleSort("preis")}>Price</th>
        <th onClick={() => toggleSort("quantiy")}>Quantity</th>
        <th>Manufacturer</th>
        <th>Date</th>
      </tr>
    </thead>
    <tbody>
      {filtered.length === 0 && (
        <tr>
          <td colSpan={5} style={{ textAlign: "center", padding: 20 }}>
            No medications found
          </td>
        </tr>
      )}
      {filtered.map(m => (
        <tr key={m._id} className={`med-row ${m.quantiy < 10 ? "low-stock" : ""}`}>
          <td>{m.name}</td>
          <td>{m.preis} €</td>
          <td className={m.quantiy < 10 ? "low-stock-qty" : ""}>{m.quantiy}</td>
          <td>{m.maker || "-"}</td>
          <td>{m.date ? m.date.substring(0, 10) : "-"}</td>
        </tr>
      ))}
    </tbody>
  </table>
</div>

  );
}
