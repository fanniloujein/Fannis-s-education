import { getServerSession } from "next-auth/next";
import { redirect } from "next/navigation";
import { authOptions, dashboardPathForRole } from "@/lib/auth";

export default async function DashboardRedirectPage() {
  const session = await getServerSession(authOptions);

  if (!session?.user) {
    redirect("/login");
  }

  redirect(dashboardPathForRole((session.user as any).role));
}
