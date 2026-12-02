import DashboardNav from "@/components/NavBar/DashboardNav";
import { getCurrentUser } from "@/utils/User";
import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

export default async function DashboardLayout({ children }) {
  const userDb = await getCurrentUser();
  if (!userDb) {
    redirect("/sign-in");
  }

  return (
    <div className="min-h-screen h-full flex items-center justify-center">
      <DashboardNav>{children}</DashboardNav>
    </div>
  );
}
