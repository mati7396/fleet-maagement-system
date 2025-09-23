import Link from "next/link";

const features = [
  {
    icon: "🚗",
    title: "Vehicle Management",
    desc: "Assign, monitor, and maintain your fleet with ease.",
  },
  {
    icon: "🧑‍✈️",
    title: "Driver Management",
    desc: "Onboard, track, and support your drivers efficiently.",
  },
  {
    icon: "🗺️",
    title: "Trip Tracking",
    desc: "Real-time trip status, scheduling, and route optimization.",
  },
  {
    icon: "📋",
    title: "Audit Logs",
    desc: "Full transparency and compliance with detailed logs.",
  },
];

export default function LandingPage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-2 py-8 bg-gradient-to-br from-blue-50 via-white to-blue-100 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950">
      <div className="w-full max-w-2xl mx-auto flex flex-col items-center gap-8">
        {/* Hero Section */}
        <div className="text-center">
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-4 tracking-tight text-blue-700 dark:text-blue-300 drop-shadow-lg">
            FleetPro
          </h1>
          <p className="mb-6 text-lg sm:text-xl text-muted-foreground font-medium">
            The modern, mobile-first platform for professional fleet management.
          </p>
          <Link href="/login" className="btn btn-primary text-lg px-8 py-3 shadow-lg">Sign In</Link>
        </div>
        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full">
          {features.map((f) => (
            <div key={f.title} className="glass rounded-xl shadow-lg p-6 flex flex-col items-center text-center gap-2">
              <span className="text-4xl mb-2" aria-hidden="true">{f.icon}</span>
              <span className="text-lg font-semibold mb-1">{f.title}</span>
              <span className="text-sm text-muted-foreground">{f.desc}</span>
            </div>
          ))}
        </div>
        {/* Footer CTA */}
        <div className="text-xs text-gray-500 dark:text-gray-400 mt-8">
          &copy; {new Date().getFullYear()} FleetPro. All rights reserved.
        </div>
      </div>
    </main>
  );
}
