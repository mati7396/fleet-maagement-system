"use client";
import { useState } from "react";


export default function AddDriverForm({ onSuccess }: { onSuccess?: () => void }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [licenseNumber, setLicenseNumber] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [licenseExpiry, setLicenseExpiry] = useState("");
  const [avatarUrl, setAvatarUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess(false);
    const res = await fetch("/api/drivers", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name,
        email,
        password,
        licenseNumber,
        phone,
        address,
        licenseExpiry,
        avatarUrl: avatarUrl || undefined,
      }),
    });
    setLoading(false);
    if (res.ok) {
      setSuccess(true);
      setName("");
      setEmail("");
      setPassword("");
      setLicenseNumber("");
      setPhone("");
      setAddress("");
      setLicenseExpiry("");
      setAvatarUrl("");
      onSuccess?.();
    } else {
      const data = await res.json();
      setError(data?.error?.message || "Failed to add driver");
    }
  }

  return (
    <form className="flex flex-col gap-3 p-4 bg-white dark:bg-gray-900 rounded-xl shadow" onSubmit={handleSubmit}>
      <h2 className="text-lg font-bold mb-2">Add New Driver</h2>
      <input
        type="text"
        placeholder="Name"
        className="input input-bordered"
        value={name}
        onChange={e => setName(e.target.value)}
        required
      />
      <input
        type="email"
        placeholder="Email"
        className="input input-bordered"
        value={email}
        onChange={e => setEmail(e.target.value)}
        required
      />
      <input
        type="password"
        placeholder="Password (min 8 chars)"
        className="input input-bordered"
        value={password}
        onChange={e => setPassword(e.target.value)}
        required
        minLength={8}
      />
      <input
        type="text"
        placeholder="License Number"
        className="input input-bordered"
        value={licenseNumber}
        onChange={e => setLicenseNumber(e.target.value)}
        required
      />
      <input
        type="text"
        placeholder="Phone"
        className="input input-bordered"
        value={phone}
        onChange={e => setPhone(e.target.value)}
        required
      />
      <input
        type="text"
        placeholder="Address"
        className="input input-bordered"
        value={address}
        onChange={e => setAddress(e.target.value)}
        required
      />
      <input
        type="date"
        placeholder="License Expiry"
        className="input input-bordered"
        value={licenseExpiry}
        onChange={e => setLicenseExpiry(e.target.value)}
        required
      />
      <input
        type="url"
        placeholder="Avatar URL (optional)"
        className="input input-bordered"
        value={avatarUrl}
        onChange={e => setAvatarUrl(e.target.value)}
      />
      {error && <div className="text-danger text-sm">{error}</div>}
      {success && <div className="text-success text-sm">Driver added!</div>}
      <button type="submit" className="btn btn-primary mt-2" disabled={loading}>
        {loading ? "Adding..." : "Add Driver"}
      </button>
    </form>
  );
}
