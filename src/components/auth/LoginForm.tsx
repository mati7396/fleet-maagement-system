"use client";
"use client";
import { useState, useEffect } from "react";
import { signIn, useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { data: session } = useSession();

  useEffect(() => {
    if (session?.user) {
      router.push("/dashboard");
    }
  }, [session, router]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    const res = await signIn("credentials", {
      redirect: false,
      email,
      password,
    });
    setLoading(false);
    if (res?.error) {
      setError("Invalid email or password");
    } else {
      setTimeout(() => router.push("/dashboard"), 200);
    }
  }

  return (
    <form className="flex flex-col gap-4" aria-label="Login form" onSubmit={handleSubmit}>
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
          value={email}
          onChange={e => setEmail(e.target.value)}
          disabled={loading}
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
          value={password}
          onChange={e => setPassword(e.target.value)}
          disabled={loading}
        />
      </label>
      {error && <div className="text-danger text-sm text-center">{error}</div>}
      <button type="submit" className="btn btn-primary w-full mt-2 text-lg shadow" disabled={loading}>
        {loading ? "Signing In..." : "Sign In"}
      </button>
    </form>
  );
}
