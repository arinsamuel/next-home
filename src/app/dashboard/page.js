import { redirect } from "next/navigation";
import { getUserSession } from "@/lib/core/session";

export default async function DashboardPage() {
  const user = await getUserSession();

  if (!user) {
    redirect("/login");
  }

  if (["admin", "owner", "tenant"].includes(user.role)) {
    redirect(`/dashboard/${user.role}`);
  }

  redirect("/unauthorized");
}
