import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "../../lib/auth";
import LogsTable from "../../components/logs/LogsTable";

type SessionUser = { role: string };

export default async function LogsPage() {
  const session = await getServerSession(authOptions) as { user?: SessionUser } | null;
  if (!session || !session.user || session.user.role !== "admin") redirect("/");
  return <LogsTable />;
}
