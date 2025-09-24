"use client";
import { useSession } from "next-auth/react";
import Link from "next/link";
import LogoutButton from "@/components/auth/LogoutButton";
import Sidebar from "@/components/layout/Sidebar";


export default function LayoutWithSession({ children }: { children: React.ReactNode }) {
  const { data: session, status } = useSession();
  const role = session?.user?.role;
  const isAuthenticated = status === "authenticated";

  return (
    <div className="relative min-h-screen flex flex-col">
      <header className="w-full px-4 py-3 bg-white/70 dark:bg-gray-900/70 shadow-lg backdrop-blur-md border-b border-gray-200 dark:border-gray-800 flex items-center justify-between sticky top-0 z-30">
        <Link href="/" className="text-xl font-extrabold tracking-tight text-blue-700 dark:text-blue-300 drop-shadow-sm select-none flex items-center">
          Fleet<span className="text-primary">Pro</span>
        </Link>
        <div className="flex items-center">
          <div className="ml-2">
            <LogoutButton />
          </div>
        </div>
      </header>
      <div className="flex flex-1 w-full">
        {isAuthenticated && role && <Sidebar role={role} />}
        <main className="flex-1 flex flex-col items-center justify-center w-full px-2 sm:px-4 py-6">
          {children}
        </main>
      </div>
      <footer className="w-full py-4 px-4 text-center text-xs text-gray-500 dark:text-gray-400 bg-white/60 dark:bg-gray-900/60 border-t border-gray-200 dark:border-gray-800 mt-auto">
        &copy; {new Date().getFullYear()} FleetPro. All rights reserved.
      </footer>
    </div>
  );
}