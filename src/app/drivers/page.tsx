import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth-config";
import DriversTable from "../../components/drivers/DriversTable";

type SessionUser = { role: string };

export default async function DriversPage() {
  const session = await getServerSession(authOptions) as { user?: SessionUser } | null;
  if (!session || !session.user || session.user.role !== "admin") redirect("/");
  return <DriversTable />;
}
