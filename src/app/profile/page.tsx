import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth-config";
import ProfileForm from "../../components/profile/ProfileForm";

type SessionUser = { role: string };

export default async function ProfilePage() {
  const session = await getServerSession(authOptions) as { user?: SessionUser } | null;
  if (!session || !session.user || session.user.role !== "driver") redirect("/");
  return <ProfileForm />;
}
