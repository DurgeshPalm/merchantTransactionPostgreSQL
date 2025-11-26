"use server";

const API_BASE = process.env.NEXT_PUBLIC_API_BASE;

export async function createTransaction(formData: FormData) {
  const body = {
    merchantId: formData.get("merchantId"),
    amount: Number(formData.get("amount")),
    currency: formData.get("currency"),
    status: formData.get("status"),
    description: formData.get("description"),
  };

  const res = await fetch(`${API_BASE}/transactions`, {
    method: "POST",
    body: JSON.stringify(body),
    headers: { "Content-Type": "application/json" },
  });

  const data = await res.json();
  if (!res.ok) return { error: data.message };

  return { success: true };
}
