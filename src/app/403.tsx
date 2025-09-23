import Link from "next/link";

export default function ForbiddenPage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-danger/10">
      <h1 className="text-3xl font-bold text-danger mb-4">403 Forbidden</h1>
      <p className="mb-6">You do not have permission to access this page.</p>
      <Link href="/" className="btn btn-primary">Go Home</Link>
    </main>
  );
}
