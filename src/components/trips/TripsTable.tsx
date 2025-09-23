"use client";
import { useState, useEffect } from "react";
import AddTripForm from "./AddTripForm";
import EmptyState from "../ui/EmptyState";

type Trip = {
  id: string;
  origin: string;
  destination: string;
  status: string;
  scheduledAt: string;
};

function StatusBadge({ status }: { status: Trip["status"] }) {
  const color =
    status === "completed"
      ? "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300"
      : status === "in_progress"
      ? "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300"
      : status === "scheduled"
      ? "bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300"
      : "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300";
  return (
    <span className={`inline-block px-2 py-0.5 rounded text-xs font-semibold ${color}`}>{status.replace("_", " ").toUpperCase()}</span>
  );
}

function SkeletonRow() {
  return (
    <tr className="animate-pulse">
      <td className="py-2 px-2"><div className="h-4 w-24 bg-gray-200 dark:bg-gray-800 rounded" /></td>
      <td className="py-2 px-2"><div className="h-4 w-24 bg-gray-200 dark:bg-gray-800 rounded" /></td>
      <td className="py-2 px-2"><div className="h-4 w-20 bg-gray-200 dark:bg-gray-800 rounded" /></td>
      <td className="py-2 px-2"><div className="h-4 w-20 bg-gray-200 dark:bg-gray-800 rounded" /></td>
    </tr>
  );
}

export default function TripsTable({ role }: { role: string }) {
  const [trips, setTrips] = useState<Trip[] | null>(null);
  const [refresh, setRefresh] = useState(0);
  useEffect(() => {
    async function fetchTrips() {
      const res = await fetch("/api/trips?page=1&pageSize=100");
      if (res.ok) {
        const data = await res.json();
        setTrips(data.data || []);
      } else {
        setTrips([]);
      }
    }
    fetchTrips();
  }, [refresh]);

  return (
    <section aria-labelledby="trips-heading" className="w-full max-w-3xl mx-auto">
      <h1 id="trips-heading" className="text-2xl font-extrabold mb-4 tracking-tight">{role === 'admin' ? 'All Trips' : 'My Trips'}</h1>
      {role === 'admin' && (
        <div className="mb-6">
          <AddTripForm onSuccess={() => setRefresh(r => r + 1)} />
        </div>
      )}
      <div className="glass p-0 overflow-x-auto rounded-xl shadow-lg">
        {/* Desktop Table */}
        <table className="hidden md:table w-full text-sm">
          <thead>
            <tr className="bg-muted/60 dark:bg-gray-800">
              <th className="py-3 px-2 text-left font-semibold">Origin</th>
              <th className="py-3 px-2 text-left font-semibold">Destination</th>
              <th className="py-3 px-2 text-left font-semibold">Date</th>
              <th className="py-3 px-2 text-left font-semibold">Status</th>
            </tr>
          </thead>
          <tbody>
            {trips
              ? trips.length > 0
                ? trips.map((trip) => (
                    <tr key={trip.id} className="border-b border-gray-100 dark:border-gray-800 hover:bg-blue-50/40 dark:hover:bg-blue-900/20 transition">
                      <td className="py-2 px-2 font-medium">{trip.origin}</td>
                      <td className="py-2 px-2">{trip.destination}</td>
                      <td className="py-2 px-2 whitespace-nowrap">{new Date(trip.scheduledAt).toLocaleDateString()}</td>
                      <td className="py-2 px-2"><StatusBadge status={trip.status as Trip["status"]} /></td>
                    </tr>
                  ))
                : (
                    <tr>
                      <td colSpan={4} className="py-4">
                        <EmptyState
                          title="No Trips"
                          description="There are no trips to display yet."
                          icon={<span className="text-4xl" aria-hidden="true">🗺️</span>}
                        />
                      </td>
                    </tr>
                  )
              : Array.from({ length: 3 }).map((_, i) => <SkeletonRow key={i} />)}
          </tbody>
        </table>
        {/* Mobile Cards */}
        <div className="md:hidden divide-y divide-gray-200 dark:divide-gray-800">
          {trips
            ? trips.length > 0
              ? trips.map((trip) => (
                  <div key={trip.id} className="flex flex-col gap-1 py-4 px-2">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-semibold text-base">{trip.origin} → {trip.destination}</span>
                      <StatusBadge status={trip.status} />
                    </div>
                    <div className="text-xs text-muted-foreground mb-1">{new Date(trip.scheduledAt).toLocaleDateString()}</div>
                  </div>
                ))
              : <EmptyState
                  title="No Trips"
                  description="There are no trips to display yet."
                  icon={<span className="text-4xl" aria-hidden="true">🗺️</span>}
                />
            : Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="flex flex-col gap-2 py-4 px-2 animate-pulse">
                  <div className="h-4 w-32 bg-gray-200 dark:bg-gray-800 rounded mb-1" />
                  <div className="h-3 w-32 bg-gray-200 dark:bg-gray-800 rounded mb-1" />
                </div>
              ))}
        </div>
      </div>
    </section>
  );
}
