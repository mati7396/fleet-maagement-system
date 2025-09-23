"use client";
import Link from "next/link";
import { useState, useEffect } from "react";

const kpiData = [
  {
    label: "Drivers",
    value: 5,
    icon: (
      <svg className="w-7 h-7 text-blue-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 12c2.7 0 4.5-1.8 4.5-4.5S14.7 3 12 3 7.5 4.8 7.5 7.5 9.3 12 12 12zm0 2c-3 0-9 1.5-9 4.5V21h18v-2.5c0-3-6-4.5-9-4.5z" /></svg>
    ),
    delta: "+2.1%",
    deltaType: "up",
  },
  {
    label: "Vehicles",
    value: 5,
    icon: (
      <svg className="w-7 h-7 text-yellow-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M3 13l2-5a2 2 0 0 1 2-1h10a2 2 0 0 1 2 1l2 5M5 13v4a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-4M7 17v2m10-2v2" /></svg>
    ),
    delta: "+1.4%",
    deltaType: "up",
  },
  {
    label: "Active Trips",
    value: 2,
    icon: (
      <svg className="w-7 h-7 text-green-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 8v4l3 3m6-3a9 9 0 1 1-18 0 9 9 0 0 1 18 0z" /></svg>
    ),
    delta: "-0.7%",
    deltaType: "down",
  },
  {
    label: "Today's Trips",
    value: 3,
    icon: (
      <svg className="w-7 h-7 text-purple-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2z" /></svg>
    ),
    delta: "+0.3%",
    deltaType: "up",
  },
];

function AnimatedCounter({ value }: { value: number }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
  const start = 0;
    const end = value;
    if (start === end) return;
  const increment = end / 30;
    let current = start;
    const timer = setInterval(() => {
      current += increment;
      if (current >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.round(current));
      }
    }, 18);
    return () => clearInterval(timer);
  }, [value]);
  return <span>{count}</span>;
}

function Delta({ delta, type }: { delta: string; type: "up" | "down" }) {
  return (
    <span className={`ml-2 text-xs font-semibold flex items-center ${type === "up" ? "text-green-600" : "text-red-600"}`}>
      {type === "up" ? (
        <svg className="w-3 h-3 mr-0.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M5 15l7-7 7 7" /></svg>
      ) : (
        <svg className="w-3 h-3 mr-0.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M19 9l-7 7-7-7" /></svg>
      )}
      {delta}
    </span>
  );
}

const quickActions = [
  { href: "/drivers", label: "Manage Drivers", icon: "👤" },
  { href: "/vehicles", label: "Manage Vehicles", icon: "🚗" },
  { href: "/trips", label: "Trips", icon: "🗺️" },
  { href: "/logs", label: "Audit Logs", icon: "📋" },
];

const recentLogs = [
  { id: 1, action: "CREATE_TRIP", user: "admin@fleet.com", time: "2m ago", status: "success" },
  { id: 2, action: "ASSIGN_VEHICLE", user: "admin@fleet.com", time: "10m ago", status: "success" },
  { id: 3, action: "DELETE_DRIVER", user: "admin@fleet.com", time: "1h ago", status: "error" },
];

function StatusBadge({ status }: { status: string }) {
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

export default function AdminDashboard() {
  return (
    <section className="w-full max-w-5xl mx-auto px-2 sm:px-4 py-4 md:py-8">
      <h1 className="text-3xl font-extrabold mb-6 tracking-tight">Admin Dashboard</h1>
      {/* KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
        {kpiData.map((kpi) => (
          <div key={kpi.label} className="glass flex flex-col items-center justify-center p-4 rounded-xl shadow-lg min-h-[120px]">
            <div className="mb-2">{kpi.icon}</div>
            <div className="text-3xl font-bold text-primary flex items-center">
              <AnimatedCounter value={kpi.value} />
              <Delta delta={kpi.delta} type={kpi.deltaType as "up" | "down"} />
            </div>
            <div className="text-sm text-muted-foreground font-medium mt-1">{kpi.label}</div>
          </div>
        ))}
      </div>
      {/* Quick Actions */}
      <nav className="mb-8 flex flex-wrap gap-3 justify-center">
        {quickActions.map((a) => (
          <Link key={a.href} href={a.href} className="btn btn-primary flex items-center gap-2 text-base px-4 py-2">
            <span>{a.icon}</span> {a.label}
          </Link>
        ))}
      </nav>
      {/* Recent Logs */}
      <div className="glass rounded-xl shadow-lg p-4">
        <h2 className="font-semibold mb-2 text-lg">Recent Activity Logs</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-muted/60 dark:bg-gray-800">
                <th className="py-2 px-2 text-left font-semibold">Action</th>
                <th className="py-2 px-2 text-left font-semibold">User</th>
                <th className="py-2 px-2 text-left font-semibold">Time</th>
                <th className="py-2 px-2 text-left font-semibold">Status</th>
              </tr>
            </thead>
            <tbody>
              {recentLogs.map((log) => (
                <tr key={log.id} className="border-b border-gray-100 dark:border-gray-800 hover:bg-blue-50/40 dark:hover:bg-blue-900/20 transition">
                  <td className="py-2 px-2 font-medium">{log.action}</td>
                  <td className="py-2 px-2">{log.user}</td>
                  <td className="py-2 px-2 whitespace-nowrap">{log.time}</td>
                  <td className="py-2 px-2"><StatusBadge status={log.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
