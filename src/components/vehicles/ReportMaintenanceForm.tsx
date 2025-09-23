"use client";
import { useState } from "react";

export default function ReportMaintenanceForm({ vehicleId, onSuccess }: { vehicleId?: string, onSuccess?: () => void }) {
  const [description, setDescription] = useState("");
  const [date, setDate] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess(false);
    const res = await fetch("/api/maintenance", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ vehicleId, description, date }),
    });
    setLoading(false);
    if (res.ok) {
      setSuccess(true);
      setDescription("");
      setDate("");
      onSuccess?.();
    } else {
      const data = await res.json();
      setError(data?.error?.message || "Failed to report maintenance");
    }
  }

  return (
    <form className="flex flex-col gap-3 p-4 bg-white dark:bg-gray-900 rounded-xl shadow" onSubmit={handleSubmit}>
      <h2 className="text-lg font-bold mb-2">Report Maintenance</h2>
      <label className="text-sm font-medium" htmlFor="maintenance-date">Date</label>
      <input
        id="maintenance-date"
        type="date"
        className="input input-bordered"
        value={date}
        onChange={e => setDate(e.target.value)}
        required
        placeholder="Select date"
      />
      <textarea
        className="input input-bordered"
        placeholder="Describe the issue..."
        value={description}
        onChange={e => setDescription(e.target.value)}
        required
      />
      {error && <div className="text-danger text-sm">{error}</div>}
      {success && <div className="text-success text-sm">Maintenance reported!</div>}
      <button type="submit" className="btn btn-primary mt-2" disabled={loading}>
        {loading ? "Reporting..." : "Report Maintenance"}
      </button>
    </form>
  );
}
