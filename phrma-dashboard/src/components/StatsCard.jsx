import React from "react";
import './component.css';
export default function StatsCard({ title, value }) {
    return (
        <div className="card">
            <h2>{value}</h2>
            <p>{title}</p>
        </div>
    );
}