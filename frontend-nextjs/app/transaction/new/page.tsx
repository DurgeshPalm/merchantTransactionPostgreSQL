"use client";

import { useEffect, useState } from "react";
import { createTransaction } from "./action";

const API_BASE = process.env.NEXT_PUBLIC_API_BASE;

export default function TransactionPage() {
  const [merchants, setMerchants] = useState([]);

  // FIX: Add page & limit parameters
  useEffect(() => {
    fetch(`${API_BASE}/merchants?page=1&limit=100`)
      .then((res) => res.json())
      .then((d) => {
        setMerchants(d.data || []);
      })
      .catch((err) => console.error("Merchant fetch error:", err));
  }, []);

  return (
    <div className="card">
      <h2>Create Transaction</h2>

      <form
        action={async (formData) => {
          const result = await createTransaction(formData);
          if (result.error) return alert(result.error);
          alert("Transaction created!");
          window.location.href = "/merchant";
        }}
      >
        <label>Merchant</label>
        <select name="merchantId" className="input" required>
          <option value="">Select merchant</option>

          {/* FIX: merchants list is now populated */}
          {Array.isArray(merchants) &&
            merchants.map((m: any) => (
              <option key={m.id} value={m.id}>
                {m.name} ({m.email})
              </option>
            ))}
        </select>

        <label>Amount</label>
        <input className="input" name="amount" type="number" step="0.01" required />

        <label>Status</label>
        <select className="input" name="status" required>
          <option value="SUCCESS">SUCCESS</option>
          <option value="FAILED">FAILED</option>
          <option value="PENDING">PENDING</option>
        </select>

        <label>Currency</label>
        <input className="input" name="currency" defaultValue="INR" />

        <label>Description</label>
        <textarea className="input" name="description" />

        <button className="button" type="submit">Create Transaction</button>
      </form>
    </div>
  );
}
