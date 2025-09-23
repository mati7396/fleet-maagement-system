"use client";
import { useState, useEffect } from "react";

type VehicleOption = { id: string; model: string; plateNumber: string };

export default function DriverAddTripForm({ onSuccess }: { onSuccess?: () => void }) {
  const [origin, setOrigin] = useState("");
  const [destination, setDestination] = useState("");
  const [scheduledAt, setScheduledAt] = useState("");
  const [vehicleId, setVehicleId] = useState("");
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const [vehicles, setVehicles] = useState<VehicleOption[]>([]);
  useEffect(() => {
    async function fetchVehicles() {
      const res = await fetch("/api/vehicles?page=1&pageSize=100&status=available");
      if (res.ok) {
        const data = await res.json();
        setVehicles(data.data || []);
      }
    }
    fetchVehicles();
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess(false);
    const res = await fetch("/api/trips", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ origin, destination, scheduledAt, vehicleId, notes }),
    });
    setLoading(false);
    if (res.ok) {
      setSuccess(true);
      setOrigin("");
      setDestination("");
      setScheduledAt("");
      setVehicleId("");
      setNotes("");
      onSuccess?.();
    } else {
      const data = await res.json();
      setError(data?.error?.message || "Failed to add trip");
    }
  }

  return (
    <form className="flex flex-col gap-3 p-4 bg-white dark:bg-gray-900 rounded-xl shadow" onSubmit={handleSubmit}>
      <h2 className="text-lg font-bold mb-2">Request New Trip</h2>
      <input
        type="text"
        placeholder="Origin"
        className="input input-bordered"
        value={origin}
        onChange={e => setOrigin(e.target.value)}
        required
      />
      <input
        type="text"
        placeholder="Destination"
        className="input input-bordered"
        value={destination}
        onChange={e => setDestination(e.target.value)}
        required
      />
      <label className="text-sm font-medium" htmlFor="scheduledAt">Scheduled At</label>
      <input
        id="scheduledAt"
        type="datetime-local"
        className="input input-bordered"
        value={scheduledAt}
        onChange={e => setScheduledAt(e.target.value)}
        required
        placeholder="Select date and time"
      />
      <label className="text-sm font-medium" htmlFor="vehicleId">Vehicle</label>
      <select
        id="vehicleId"
        className="input input-bordered"
        value={vehicleId}
        onChange={e => setVehicleId(e.target.value)}
        required
        title="Select Vehicle"
      >
        <option value="">Select Vehicle</option>
        {vehicles.map((v) => (
          <option key={v.id} value={v.id}>{v.model} ({v.plateNumber})</option>
        ))}
      </select>
      <textarea
        className="input input-bordered"
        placeholder="Notes (optional)"
        value={notes}
        onChange={e => setNotes(e.target.value)}
      />
      {error && <div className="text-danger text-sm">{error}</div>}
      {success && <div className="text-success text-sm">Trip requested!</div>}
      <button type="submit" className="btn btn-primary mt-2" disabled={loading}>
        {loading ? "Requesting..." : "Request Trip"}
      </button>
    </form>
  );
}
