import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth-config";
import TripsTable from "../../components/trips/TripsTable";

type SessionUser = { role: string };

export default async function TripsPage() {
  const session = await getServerSession(authOptions) as { user?: SessionUser } | null;
  if (!session || !session.user) redirect("/login");
  return <TripsTable role={session.user.role} />;
}
