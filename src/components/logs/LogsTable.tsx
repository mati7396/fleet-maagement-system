"use client";
import { useState, useEffect } from "react";
import EmptyState from "../ui/EmptyState";

type Log = {
  id: string;
  user: string;
  action: string;
  entity: string;
  timestamp: string;
  status: "success" | "error" | "info";
};

const mockLogs: Log[] = [
  { id: "1", user: "admin@fleet.com", action: "CREATE_TRIP", entity: "Trip #123", timestamp: "2025-09-23 09:12", status: "success" },
  { id: "2", user: "driver@fleet.com", action: "UPDATE_STATUS", entity: "Trip #122", timestamp: "2025-09-23 08:55", status: "info" },
  { id: "3", user: "admin@fleet.com", action: "ASSIGN_VEHICLE", entity: "Vehicle #45", timestamp: "2025-09-22 17:40", status: "success" },
  { id: "4", user: "driver@fleet.com", action: "LOGIN", entity: "", timestamp: "2025-09-22 16:10", status: "success" },
  { id: "5", user: "admin@fleet.com", action: "DELETE_DRIVER", entity: "Driver #7", timestamp: "2025-09-22 15:00", status: "error" },
];

function StatusBadge({ status }: { status: Log["status"] }) {
  const color =
    status === "success"
      ? "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300"
      : status === "error"
      ? "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300"
      : "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300";
  return (
    <span className={`inline-block px-2 py-0.5 rounded text-xs font-semibold ${color}`}>{status.toUpperCase()}</span>
  );
}

function SkeletonRow() {
  return (
    <tr className="animate-pulse">
      <td className="py-2 px-2"><div className="h-4 w-20 bg-gray-200 dark:bg-gray-800 rounded" /></td>
      <td className="py-2 px-2"><div className="h-4 w-24 bg-gray-200 dark:bg-gray-800 rounded" /></td>
      <td className="py-2 px-2"><div className="h-4 w-16 bg-gray-200 dark:bg-gray-800 rounded" /></td>
      <td className="py-2 px-2"><div className="h-4 w-28 bg-gray-200 dark:bg-gray-800 rounded" /></td>
      <td className="py-2 px-2"><div className="h-4 w-16 bg-gray-200 dark:bg-gray-800 rounded" /></td>
    </tr>
  );
}

export default function LogsTable() {
  const [logs, setLogs] = useState<Log[] | null>(null);
  useEffect(() => {
    // Simulate loading
    setTimeout(() => setLogs(mockLogs), 900);
  }, []);

  // Empty state
  if (logs && logs.length === 0) {
    return (
      <EmptyState
        title="No Logs"
        description="There are no logs to display yet."
        icon={<span className="text-4xl" aria-hidden="true">📋</span>}
      />
    );
  }

  return (
    <section aria-labelledby="logs-heading" className="w-full max-w-3xl mx-auto">
      <h1 id="logs-heading" className="text-2xl font-extrabold mb-4 tracking-tight">Audit Logs</h1>
      <div className="glass p-0 overflow-x-auto rounded-xl shadow-lg">
        {/* Desktop Table */}
        <table className="hidden md:table w-full text-sm">
          <thead>
            <tr className="bg-muted/60 dark:bg-gray-800">
              <th className="py-3 px-2 text-left font-semibold">User</th>
              <th className="py-3 px-2 text-left font-semibold">Action</th>
              <th className="py-3 px-2 text-left font-semibold">Entity</th>
              <th className="py-3 px-2 text-left font-semibold">Timestamp</th>
              <th className="py-3 px-2 text-left font-semibold">Status</th>
            </tr>
          </thead>
          <tbody>
            {logs
              ? logs.map((log) => (
                  <tr key={log.id} className="border-b border-gray-100 dark:border-gray-800 hover:bg-blue-50/40 dark:hover:bg-blue-900/20 transition">
                    <td className="py-2 px-2 font-medium">{log.user}</td>
                    <td className="py-2 px-2">{log.action}</td>
                    <td className="py-2 px-2">{log.entity || <span className="text-gray-400">—</span>}</td>
                    <td className="py-2 px-2 whitespace-nowrap">{log.timestamp}</td>
                    <td className="py-2 px-2"><StatusBadge status={log.status} /></td>
                  </tr>
                ))
              : Array.from({ length: 5 }).map((_, i) => <SkeletonRow key={i} />)}
          </tbody>
        </table>
        {/* Mobile Cards */}
        <div className="md:hidden divide-y divide-gray-200 dark:divide-gray-800">
          {logs
            ? logs.map((log) => (
                <div key={log.id} className="flex flex-col gap-1 py-4 px-2">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-semibold text-base">{log.action}</span>
                    <StatusBadge status={log.status} />
                  </div>
                  <div className="text-xs text-muted-foreground mb-1">{log.timestamp}</div>
                  <div className="text-sm"><span className="font-medium">User:</span> {log.user}</div>
                  {log.entity && <div className="text-sm"><span className="font-medium">Entity:</span> {log.entity}</div>}
                </div>
              ))
            : Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="flex flex-col gap-2 py-4 px-2 animate-pulse">
                  <div className="h-4 w-24 bg-gray-200 dark:bg-gray-800 rounded mb-1" />
                  <div className="h-3 w-20 bg-gray-200 dark:bg-gray-800 rounded mb-1" />
                  <div className="h-3 w-28 bg-gray-200 dark:bg-gray-800 rounded mb-1" />
                </div>
              ))}
        </div>
      </div>
    </section>
  );
}
