import Link from "next/link";

export default function UnauthorizedPage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-warning/10">
      <h1 className="text-3xl font-bold text-warning mb-4">401 Unauthorized</h1>
      <p className="mb-6">You must be signed in to access this page.</p>
      <Link href="/login" className="btn btn-primary">Sign In</Link>
    </main>
  );
}
