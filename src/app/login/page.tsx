
"use client";

import LoginForm from "@/components/auth/LoginForm";



export default function LoginPage() {

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-2 py-8 bg-gradient-to-br from-blue-50 via-white to-blue-100 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950">
      <div className="w-full max-w-md mx-auto flex flex-col items-center gap-8">
        <div className="glass rounded-xl shadow-lg p-8 w-full">
          <h1 className="text-3xl font-bold mb-2 text-blue-700 dark:text-blue-300 text-center">Sign In</h1>
          <p className="mb-6 text-center text-muted-foreground text-base">Access your fleet dashboard</p>
          <LoginForm />
          <div className="mt-6 text-xs text-center text-muted-foreground">
            <span>Demo: Use <b>admin@fleetpro.com</b> or <b>driver@fleetpro.com</b></span>
          </div>
        </div>
        <div className="text-xs text-gray-500 dark:text-gray-400 mt-4">
          &copy; {new Date().getFullYear()} FleetPro. All rights reserved.
        </div>
      </div>
    </main>
  );
}