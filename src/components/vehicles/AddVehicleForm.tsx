"use client";
import { useState } from "react";

export default function AddVehicleForm({ onSuccess }: { onSuccess?: () => void }) {
  const [model, setModel] = useState("");
  const [plateNumber, setPlateNumber] = useState("");
  const [make, setMake] = useState("");
  const [year, setYear] = useState(new Date().getFullYear());
  const [status, setStatus] = useState("available");
  const [vin, setVin] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess(false);
    const res = await fetch("/api/vehicles", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ model, plateNumber, make, year, status, vin }),
    });
    setLoading(false);
    if (res.ok) {
      setSuccess(true);
      setModel("");
      setPlateNumber("");
      setMake("");
      setYear(new Date().getFullYear());
      setStatus("available");
      setVin("");
      onSuccess?.();
    } else {
      const data = await res.json();
      setError(data?.error?.message || "Failed to add vehicle");
    }
  }

  return (
    <form className="flex flex-col gap-3 p-4 bg-white dark:bg-gray-900 rounded-xl shadow" onSubmit={handleSubmit}>
      <h2 className="text-lg font-bold mb-2">Add New Vehicle</h2>
      <input
        type="text"
        placeholder="Model"
        className="input input-bordered"
        value={model}
        onChange={e => setModel(e.target.value)}
        required
      />
      <input
        type="text"
        placeholder="Plate Number"
        className="input input-bordered"
        value={plateNumber}
        onChange={e => setPlateNumber(e.target.value)}
        required
      />
      <input
        type="text"
        placeholder="Make"
        className="input input-bordered"
        value={make}
        onChange={e => setMake(e.target.value)}
        required
      />
      <input
        type="number"
        placeholder="Year"
        className="input input-bordered"
        value={year}
        min={1980}
        max={new Date().getFullYear() + 1}
        onChange={e => setYear(Number(e.target.value))}
        required
      />
      <label htmlFor="vehicle-status" className="text-sm font-medium">Status</label>
      <select
        id="vehicle-status"
        className="input input-bordered"
        value={status}
        onChange={e => setStatus(e.target.value)}
        title="Vehicle Status"
      >
        <option value="available">Available</option>
        <option value="in_service">In Service</option>
        <option value="assigned">Assigned</option>
        <option value="inactive">Inactive</option>
      </select>
      <input
        type="text"
        placeholder="VIN (optional)"
        className="input input-bordered"
        value={vin}
        onChange={e => setVin(e.target.value)}
      />
      {error && <div className="text-danger text-sm">{error}</div>}
      {success && <div className="text-success text-sm">Vehicle added!</div>}
      <button type="submit" className="btn btn-primary mt-2" disabled={loading}>
        {loading ? "Adding..." : "Add Vehicle"}
      </button>
    </form>
  );
}
