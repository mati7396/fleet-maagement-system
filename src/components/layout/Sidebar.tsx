import Link from "next/link";

const NAV_LINKS = {
  admin: [
    { href: "/dashboard", label: "Dashboard" },
    { href: "/drivers", label: "Drivers" },
    { href: "/vehicles", label: "Vehicles" },
    { href: "/trips", label: "Trips" },
    { href: "/logs", label: "Audit Logs" },
  ],
  driver: [
    { href: "/dashboard", label: "Dashboard" },
    { href: "/trips", label: "My Trips" },
    { href: "/profile", label: "Profile" },
    { href: "/vehicles", label: "Vehicle Info" },
  ],
};

export default function Sidebar({ role }: { role?: string }) {
  if (!role) return null;
  return (
    <aside className="w-56 bg-white dark:bg-gray-950 border-r border-muted hidden md:block">
      <nav className="flex flex-col gap-2 p-4">
        {NAV_LINKS[role as "admin" | "driver"].map((link) => (
          <Link key={link.href + link.label} href={link.href} className="btn btn-ghost w-full justify-start">
            {link.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
