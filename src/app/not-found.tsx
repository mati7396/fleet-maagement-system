import Link from "next/link";

export default function NotFoundPage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-2 py-8 bg-gradient-to-br from-blue-50 via-white to-blue-100 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950">
      <div className="w-full max-w-md mx-auto flex flex-col items-center gap-8">
        <div className="glass rounded-xl shadow-lg p-8 w-full text-center">
          <h1 className="text-6xl font-extrabold text-blue-700 dark:text-blue-300 mb-2">404</h1>
          <h2 className="text-2xl font-bold mb-2">Page Not Found</h2>
          <p className="mb-6 text-muted-foreground">Sorry, the page you are looking for does not exist or has been moved.</p>
          <Link href="/" className="btn btn-primary px-6 py-2 text-lg">Go Home</Link>
        </div>
        <div className="text-xs text-gray-500 dark:text-gray-400 mt-4">&copy; {new Date().getFullYear()} FleetPro. All rights reserved.</div>
      </div>
    </main>
  );
}
