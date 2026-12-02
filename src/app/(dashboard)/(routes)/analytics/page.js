import React from "react";
import AnalyticsPage from "@/components/AnalyticsPage";
import { getCurrentUser } from "@/utils/User";

async function analytics() {
  const userDb =await  getCurrentUser();

  const role=await userDb.role
  if (role == "admin") {
    return <AnalyticsPage />;
  }
}

export default analytics;
