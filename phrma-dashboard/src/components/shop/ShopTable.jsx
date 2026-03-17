import React from "react";
import './component.css';

export default function ShopTable({ sales }) {
    return (
        <>
            <h2> Sales List</h2>

            <table className="tabl">
                <thead className="thead">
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
                        <tr key={v._id} className="tabltr" >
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
        </>
    );
}
