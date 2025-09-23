import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Fleet Management System | Modern Fleet Operations Platform",
  description: "A professional, mobile-first fleet management platform for real-time trip tracking, vehicle assignment, and driver management.",
  icons: [{ rel: "icon", url: "/favicon.ico" }],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body
        className={
          `${geistSans.variable} ${geistMono.variable} antialiased min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950 text-gray-900 dark:text-gray-100 transition-colors duration-300`
        }
      >
        <div className="relative min-h-screen flex flex-col">
          {/* Glassmorphism header bar */}
          <header className="w-full px-4 py-3 bg-white/70 dark:bg-gray-900/70 shadow-lg backdrop-blur-md border-b border-gray-200 dark:border-gray-800 flex items-center justify-between sticky top-0 z-30">
            <span className="text-xl font-extrabold tracking-tight text-blue-700 dark:text-blue-300 drop-shadow-sm select-none">Fleet<span className="text-primary">Pro</span></span>
            <div className="flex items-center">
              <nav className="hidden md:flex gap-6 text-base font-medium">
                <a href="/dashboard" className="hover:text-primary transition-colors">Dashboard</a>
                <a href="/drivers" className="hover:text-primary transition-colors">Drivers</a>
                <a href="/vehicles" className="hover:text-primary transition-colors">Vehicles</a>
                <a href="/trips" className="hover:text-primary transition-colors">Trips</a>
                <a href="/logs" className="hover:text-primary transition-colors">Logs</a>
              </nav>
              {/* Logout button only appears if logged in */}
              <div className="ml-2">
                <Providers>
                  {/* @ts-expect-error Server Component import */}
                  <import src="@/components/auth/LogoutButton" />
                </Providers>
              </div>
            </div>
          </header>
          <main className="flex-1 flex flex-col items-center justify-center w-full px-2 sm:px-4 py-6">
            <Providers>
              {children}
            </Providers>
          </main>
          <footer className="w-full py-4 px-4 text-center text-xs text-gray-500 dark:text-gray-400 bg-white/60 dark:bg-gray-900/60 border-t border-gray-200 dark:border-gray-800 mt-auto">
            &copy; {new Date().getFullYear()} FleetPro. All rights reserved.
          </footer>
        </div>
      </body>
    </html>
  );
}
