"use client";

import React, { useState } from "react";

const API_BASE = process.env.NEXT_PUBLIC_API_BASE;

export default function NewMerchantPage() {
  const [errors, setErrors] = useState<any>({});
  const [loading, setLoading] = useState(false);

  function validate(form: FormData) {
    const errs: any = {};

    const name = String(form.get("name") || "").trim();
    const email = String(form.get("email") || "").trim();
    const phone = String(form.get("phone") || "").trim();

    // Name validation
    if (!name) errs.name = "Name is required";
    else if (!/^[A-Za-z ]+$/.test(name))
      errs.name = "Name must contain only letters";

    // Email validation
    if (!email) errs.email = "Email is required";
    else if (!/^\S+@\S+\.\S+$/.test(email))
      errs.email = "Invalid email format";

    // Phone validation
    if (phone && !/^\d{10}$/.test(phone))
      errs.phone = "Phone must be a 10-digit number";

    return errs;
  }

  async function submit(e: any) {
    e.preventDefault();
    const form = new FormData(e.target);

    const validationErrors = validate(form);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return; // Stop if validation failed
    }

    setLoading(true);

    const res = await fetch(`${API_BASE}/merchants`, {
      method: "POST",
      body: JSON.stringify({
        name: form.get("name"),
        email: form.get("email"),
        phone: form.get("phone"),
      }),
      headers: { "Content-Type": "application/json" },
    });

    const data = await res.json();

    if (!res.ok) {
      // Backend error (e.g., email exists)
      setErrors({ backend: data.message || "Failed to create merchant" });
      setLoading(false);
      return;
    }

    alert("Merchant created successfully!");
    window.location.href = "/merchant";
  }

  return (
    <div className="card" style={{ maxWidth: 600, margin: "0 auto" }}>
      <h2>Create Merchant</h2>

      {/* Backend error message */}
      {errors.backend && (
        <p style={{ color: "red", marginBottom: 10 }}>
          ⚠ {errors.backend}
        </p>
      )}

      <form onSubmit={submit}>
        {/* NAME */}
        <label>Name</label>
        <input
          className="input"
          name="name"
          style={errors.name ? { borderColor: "red" } : {}}
        />
        {errors.name && (
          <p style={{ color: "red", marginTop: 4 }}>{errors.name}</p>
        )}

        <br />

        {/* EMAIL */}
        <label>Email</label>
        <input
          className="input"
          name="email"
          type="email"
          style={errors.email ? { borderColor: "red" } : {}}
        />
        {errors.email && (
          <p style={{ color: "red", marginTop: 4 }}>{errors.email}</p>
        )}

        <br />

        {/* PHONE */}
        <label>Phone</label>
        <input
          className="input"
          name="phone"
          maxLength={10}
          style={errors.phone ? { borderColor: "red" } : {}}
        />
        {errors.phone && (
          <p style={{ color: "red", marginTop: 4 }}>{errors.phone}</p>
        )}

        <br />

        <button
          className="button"
          type="submit"
          disabled={loading}
          style={{ opacity: loading ? 0.7 : 1, cursor: "pointer" }}
        >
          {loading ? "Creating..." : "Create Merchant"}
        </button>
      </form>
    </div>
  );
}
