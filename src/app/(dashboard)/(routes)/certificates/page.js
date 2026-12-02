import React, { Suspense } from "react";
import role from "../tempVariable";
import StudentCertificatePage from "@/components/StudentCertificatePage";
import AdminCertificatePage from "@/components/AdminCertificatePage";
import { getCurrentUser } from "@/utils/User";
import Loader from "@/components/Loader/Loader";

import { redirect } from "next/navigation";

async function CertificatesPage({ searchParams }) {
  const resolvedSearchParams = await searchParams;
  const userDb = await getCurrentUser();
  if (!userDb) redirect("/sign-in");
  const role = userDb.role
  if (role == "admin") {
    return <AdminCertificatePage searchParams={resolvedSearchParams} />;
  } else if (role == "student") {
    return <StudentCertificatePage />;
  } else {
    return <div>404</div>;
  }
}

const certificates = ({ searchParams }) => {
  return (
    <Suspense fallback={<div className="flex flex-col items-center justify-center h-screen">
      <Loader/>
            </div>}>
      <CertificatesPage searchParams={searchParams} />
    </Suspense>
  );
};


export default certificates;
