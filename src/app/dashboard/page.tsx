import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth-config";
import AdminDashboard from "@/components/dashboard/AdminDashboard";
import DriverDashboard from "@/components/dashboard/DriverDashboard";

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/login");
  const user = session.user as { role?: string } | undefined;
  if (user && user.role === "admin") {
    return <AdminDashboard />;
  }
  if (user && user.role === "driver") {
    return <DriverDashboard />;
  }
  return null;
}
