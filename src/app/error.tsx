"use client";
import Link from "next/link";

export default function Error({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-danger/10">
      <h1 className="text-3xl font-bold text-danger mb-4">Something went wrong</h1>
      <p className="mb-6">{error.message || "An unexpected error occurred."}</p>
      <button className="btn btn-primary mb-2" onClick={() => reset()}>Try again</button>
      <Link href="/" className="text-primary underline">Go Home</Link>
    </main>
  );
}
