import React from "react";

const API_BASE = process.env.NEXT_PUBLIC_API_BASE;

async function fetchMerchants() {
  const res = await fetch(`${API_BASE}/merchants`, { cache: "no-store" });
  if (!res.ok) return { data: [] };
  return res.json();
}

export default async function MerchantsPage() {
  const { data } = await fetchMerchants();

  return (
    <div className="card">
      <h2>Merchants</h2>

      <table className="table">
        <thead>
          <tr>
            <th>Name</th><th>Email</th><th>Phone</th><th>Total Amount</th><th></th>
          </tr>
        </thead>

        <tbody>
          {data.map((m: any) => (
            <tr key={m.id}>
              <td>{m.name}</td>
              <td>{m.email}</td>
              <td>{m.phone}</td>
              <td>₹ {m.totalTransactionAmount}</td>
              <td><a href={`/merchant/${m.id}`}>View</a></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
