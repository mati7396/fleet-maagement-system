"use client";
import { signOut, useSession } from "next-auth/react";

export default function LogoutButton() {
  const { status } = useSession();
  if (status !== "authenticated") return null;
  return (
    <button
      onClick={() => signOut({ callbackUrl: "/login" })}
      className="btn btn-outline btn-sm text-red-600 border-red-400 hover:bg-red-50 dark:hover:bg-gray-800 ml-4"
      aria-label="Logout"
    >
      Logout
    </button>
  );
}
