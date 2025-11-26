const API_BASE = process.env.NEXT_PUBLIC_API_BASE;

async function fetchTxns(id: string) {
  const res = await fetch(`${API_BASE}/transactions/merchant/${id}`, { cache: "no-store" });

  if (!res.ok) {
    return { data: [] };
  }

  return res.json();
}

export default async function MerchantDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  // FIX #1 — await params because it's a Promise
  const { id } = await params;

  const result = await fetchTxns(id);

  // FIX #2 — guard undefined data to prevent `map` crash
  const txns = Array.isArray(result.data) ? result.data : [];

  return (
    <div className="card">
      <h2>Merchant Transactions</h2>

      {txns.length === 0 ? (
        <p>No transactions found.</p>
      ) : (
        <table className="table">
          <thead>
            <tr>
              <th>Amount</th>
              <th>Status</th>
              <th>Currency</th>
              <th>Description</th>
              <th>Date</th>
            </tr>
          </thead>

          <tbody>
            {txns.map((t: any) => (
              <tr key={t.id}>
                <td>₹ {t.amount}</td>
                <td>{t.status}</td>
                <td>{t.currency}</td>
                <td>{t.description}</td>
                <td>{new Date(t.createdAt).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
