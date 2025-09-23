import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth-config";
import VehiclesTable from "../../components/vehicles/VehiclesTable";

type SessionUser = { role: string };

export default async function VehiclesPage() {
  const session = await getServerSession(authOptions) as { user?: SessionUser } | null;
  if (!session || !session.user || session.user.role !== "admin") redirect("/");
  return <VehiclesTable />;
}
