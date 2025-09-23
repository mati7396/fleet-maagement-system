"use client";
import { useState, useEffect } from "react";
import AddVehicleForm from "./AddVehicleForm";
import EmptyState from "../ui/EmptyState";

type Vehicle = {
  id: string;
  model: string;
  plateNumber: string;
  status: string;
};

function StatusBadge({ status }: { status: Vehicle["status"] }) {
  const color =
    status === "active"
      ? "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300"
      : status === "maintenance"
      ? "bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300"
      : "bg-gray-200 text-gray-600 dark:bg-gray-800 dark:text-gray-400";
  return (
    <span className={`inline-block px-2 py-0.5 rounded text-xs font-semibold ${color}`}>{status.toUpperCase()}</span>
  );
}

function SkeletonRow() {
  return (
    <tr className="animate-pulse">
      <td className="py-2 px-2"><div className="h-4 w-32 bg-gray-200 dark:bg-gray-800 rounded" /></td>
      <td className="py-2 px-2"><div className="h-4 w-20 bg-gray-200 dark:bg-gray-800 rounded" /></td>
      <td className="py-2 px-2"><div className="h-4 w-16 bg-gray-200 dark:bg-gray-800 rounded" /></td>
    </tr>
  );
}

export default function VehiclesTable() {
  const [vehicles, setVehicles] = useState<Vehicle[] | null>(null);
  const [refresh, setRefresh] = useState(0);
  useEffect(() => {
    async function fetchVehicles() {
      const res = await fetch("/api/vehicles?page=1&pageSize=100");
      if (res.ok) {
        const data = await res.json();
        setVehicles(data.data || []);
      } else {
        setVehicles([]);
      }
    }
    fetchVehicles();
  }, [refresh]);

  return (
    <section aria-labelledby="vehicles-heading" className="w-full max-w-2xl mx-auto">
      <h1 id="vehicles-heading" className="text-2xl font-extrabold mb-4 tracking-tight">Manage Vehicles</h1>
      <div className="mb-6">
        <AddVehicleForm onSuccess={() => setRefresh(r => r + 1)} />
      </div>
      <div className="glass p-0 overflow-x-auto rounded-xl shadow-lg">
        {/* Desktop Table */}
        <table className="hidden md:table w-full text-sm">
          <thead>
            <tr className="bg-muted/60 dark:bg-gray-800">
              <th className="py-3 px-2 text-left font-semibold">Model</th>
              <th className="py-3 px-2 text-left font-semibold">Plate</th>
              <th className="py-3 px-2 text-left font-semibold">Status</th>
            </tr>
          </thead>
          <tbody>
            {vehicles
              ? vehicles.length > 0
                ? vehicles.map((vehicle) => (
                    <tr key={vehicle.id} className="border-b border-gray-100 dark:border-gray-800 hover:bg-blue-50/40 dark:hover:bg-blue-900/20 transition">
                      <td className="py-2 px-2 font-medium">{vehicle.model}</td>
                      <td className="py-2 px-2">{vehicle.plateNumber}</td>
                      <td className="py-2 px-2"><StatusBadge status={vehicle.status as Vehicle["status"]} /></td>
                    </tr>
                  ))
                : (
                    <tr>
                      <td colSpan={3} className="py-4">
                        <EmptyState
                          title="No Vehicles"
                          description="There are no vehicles to display yet."
                          icon={<span className="text-4xl" aria-hidden="true">🚗</span>}
                        />
                      </td>
                    </tr>
                  )
              : Array.from({ length: 3 }).map((_, i) => <SkeletonRow key={i} />)}
          </tbody>
        </table>
        {/* Mobile Cards */}
        <div className="md:hidden divide-y divide-gray-200 dark:divide-gray-800">
          {vehicles
            ? vehicles.length > 0
              ? vehicles.map((vehicle) => (
                  <div key={vehicle.id} className="flex flex-col gap-1 py-4 px-2">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-semibold text-base">{vehicle.model}</span>
                      <StatusBadge status={vehicle.status} />
                    </div>
                    <div className="text-xs text-muted-foreground mb-1">{vehicle.plateNumber}</div>
                  </div>
                ))
              : <EmptyState
                  title="No Vehicles"
                  description="There are no vehicles to display yet."
                  icon={<span className="text-4xl" aria-hidden="true">🚗</span>}
                />
            : Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="flex flex-col gap-2 py-4 px-2 animate-pulse">
                  <div className="h-4 w-32 bg-gray-200 dark:bg-gray-800 rounded mb-1" />
                  <div className="h-3 w-20 bg-gray-200 dark:bg-gray-800 rounded mb-1" />
                </div>
              ))}
        </div>
      </div>
    </section>
  );
}
