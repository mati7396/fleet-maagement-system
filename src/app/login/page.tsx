// ...existing code...

export default function LoginPage() {
  // Placeholder for demo; replace with real form logic if needed
  // For SSR/Next, this would be a server action or API call
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-2 py-8 bg-gradient-to-br from-blue-50 via-white to-blue-100 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950">
      <div className="w-full max-w-md mx-auto flex flex-col items-center gap-8">
        <div className="glass rounded-xl shadow-lg p-8 w-full">
          <h1 className="text-3xl font-bold mb-2 text-blue-700 dark:text-blue-300 text-center">Sign In</h1>
          <p className="mb-6 text-center text-muted-foreground text-base">Access your fleet dashboard</p>
          <form className="flex flex-col gap-4" aria-label="Login form">
            <label className="flex flex-col gap-1">
              <span className="font-medium">Email</span>
              <input
                type="email"
                name="email"
                autoComplete="username"
                required
                className="input input-bordered"
                placeholder="you@email.com"
                aria-required="true"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-medium">Password</span>
              <input
                type="password"
                name="password"
                autoComplete="current-password"
                required
                className="input input-bordered"
                placeholder="••••••••"
                aria-required="true"
              />
            </label>
            <button type="submit" className="btn btn-primary w-full mt-2 text-lg shadow">
              Sign In
            </button>
          </form>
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