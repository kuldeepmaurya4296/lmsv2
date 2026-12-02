import React from "react";
import AnalyticsPage from "@/components/AnalyticsPage";
import { getCurrentUser } from "@/utils/User";
import { redirect } from "next/navigation";

async function analytics() {
  const userDb = await getCurrentUser();
  if (!userDb) redirect("/sign-in");

  if (userDb.role === "admin") {
    return <AnalyticsPage />;
  }

  return (
    <div className="flex items-center justify-center min-h-screen">
      <p className="text-red-500 font-semibold">Unauthorized: Admin access required.</p>
    </div>
  );
}

export default analytics;
