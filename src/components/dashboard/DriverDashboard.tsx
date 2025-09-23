"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import ReportMaintenanceForm from "../vehicles/ReportMaintenanceForm";
import DriverAddTripForm from "../trips/DriverAddTripForm";

const nextTrip = {
  id: "TRIP-124",
  origin: "Warehouse A",
  destination: "Client HQ",
  scheduledAt: "2025-09-24 08:00",
  status: "scheduled",
};

const assignedVehicle = {
  id: "VEH-45",
  model: "Ford Transit 2023",
  plate: "XYZ-1234",
  status: "active",
};

const tripHistory = [
  { id: "TRIP-123", date: "2025-09-22", status: "completed" },
  { id: "TRIP-122", date: "2025-09-20", status: "completed" },
  { id: "TRIP-121", date: "2025-09-18", status: "cancelled" },
];

function StatusBadge({ status }: { status: string }) {
  const color =
    status === "completed"
      ? "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300"
      : status === "cancelled"
      ? "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300"
      : status === "active"
      ? "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300"
      : "bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300";
  return (
    <span className={`inline-block px-2 py-0.5 rounded text-xs font-semibold ${color}`}>{status.toUpperCase()}</span>
  );
}

export default function DriverDashboard() {
  const [showBar, setShowBar] = useState(false);
  useEffect(() => {
    // Show sticky bar on mobile
    setShowBar(window.innerWidth < 768);
    const handleResize = () => setShowBar(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <section className="w-full max-w-3xl mx-auto px-2 sm:px-4 py-4 md:py-8">
      <h1 className="text-3xl font-extrabold mb-6 tracking-tight">Driver Dashboard</h1>
      {/* Next Trip Card */}
      <div className="glass rounded-xl shadow-lg p-4 mb-6 flex flex-col gap-2">
        <div className="flex items-center justify-between mb-1">
          <span className="font-semibold text-lg">Next Trip</span>
          <StatusBadge status={nextTrip.status} />
        </div>
        <div className="text-sm text-muted-foreground">{nextTrip.scheduledAt}</div>
        <div className="text-base"><span className="font-medium">From:</span> {nextTrip.origin}</div>
        <div className="text-base"><span className="font-medium">To:</span> {nextTrip.destination}</div>
        <Link href="/trips" className="btn btn-primary mt-2 w-full sm:w-auto">View Trip Details</Link>
      </div>
      {/* Assigned Vehicle Card */}
      <div className="glass rounded-xl shadow-lg p-4 mb-6 flex flex-col gap-2">
        <div className="flex items-center justify-between mb-1">
          <span className="font-semibold text-lg">Assigned Vehicle</span>
          <StatusBadge status={assignedVehicle.status} />
        </div>
        <div className="text-base"><span className="font-medium">Model:</span> {assignedVehicle.model}</div>
        <div className="text-base"><span className="font-medium">Plate:</span> {assignedVehicle.plate}</div>
        <Link href="/vehicles" className="btn btn-primary mt-2 w-full sm:w-auto">Vehicle Info</Link>
      </div>
      {/* Report Maintenance Form */}
      <div className="mb-6">
        <ReportMaintenanceForm vehicleId={assignedVehicle.id} />
      </div>
      {/* Trip History Table */}
      <div className="glass rounded-xl shadow-lg p-4 mb-6">
        <h2 className="font-semibold mb-2 text-lg">Trip History</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-muted/60 dark:bg-gray-800">
                <th className="py-2 px-2 text-left font-semibold">Trip ID</th>
                <th className="py-2 px-2 text-left font-semibold">Date</th>
                <th className="py-2 px-2 text-left font-semibold">Status</th>
              </tr>
            </thead>
            <tbody>
              {tripHistory.map((trip) => (
                <tr key={trip.id} className="border-b border-gray-100 dark:border-gray-800 hover:bg-blue-50/40 dark:hover:bg-blue-900/20 transition">
                  <td className="py-2 px-2 font-medium">{trip.id}</td>
                  <td className="py-2 px-2">{trip.date}</td>
                  <td className="py-2 px-2"><StatusBadge status={trip.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      {/* Profile Summary */}
      <div className="glass rounded-xl shadow-lg p-4 mb-6">
        <h2 className="font-semibold mb-2 text-lg">Profile Summary</h2>
        <div className="flex flex-col gap-1 text-base">
          <div><span className="font-medium">Name:</span> John Doe</div>
          <div><span className="font-medium">Email:</span> driver@fleet.com</div>
          <div><span className="font-medium">Role:</span> Driver</div>
        </div>
        <Link href="/profile" className="btn btn-primary mt-2 w-full sm:w-auto">Edit Profile</Link>
      </div>
      {/* Driver Add Trip Form */}
      <div className="mb-6">
        <DriverAddTripForm />
      </div>
      {/* Sticky Action Bar for Mobile */}
      {showBar && (
        <div className="fixed bottom-0 left-0 w-full z-40 bg-white/90 dark:bg-gray-900/90 border-t border-gray-200 dark:border-gray-800 flex justify-around py-3 shadow-xl md:hidden">
          <Link href="/trips" className="btn btn-primary flex-1 mx-1">My Trips</Link>
          <Link href="/trips" className="btn btn-primary flex-1 mx-1">Update Status</Link>
          <Link href="/vehicles" className="btn btn-primary flex-1 mx-1">Vehicle</Link>
          <Link href="/profile" className="btn btn-primary flex-1 mx-1">Profile</Link>
        </div>
      )}
    </section>
  );
}
