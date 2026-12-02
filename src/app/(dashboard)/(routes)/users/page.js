import AllUsersPage from "@/components/AllUsersPage";
import { getCurrentUser } from "@/utils/User";
import React from "react";

async function users({ searchParams }) {
  const userDb = await getCurrentUser();
  if (userDb?.role !== "admin") {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-red-500 font-semibold">Unauthorized: Admin access required.</p>
      </div>
    );
  }
  const resolvedSearchParams = await searchParams;
  return <AllUsersPage searchParams={resolvedSearchParams} />;
}

export default users;
