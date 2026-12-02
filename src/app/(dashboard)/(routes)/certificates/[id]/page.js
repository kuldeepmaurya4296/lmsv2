import StudentCertificateIdPage from "@/components/StudentCertificateIdPage";
import { getCurrentUser } from "@/utils/User";
import React, { Suspense } from "react";
import { clerkClient } from "@clerk/nextjs/server";
import AdminCertificatePage from "../../../../../components/certificates/admin/AdminCertificatePage";
import { fetchCertificateById } from "@/utils/Certificate";
import { notFound } from "next/navigation";
import Loader from "@/components/Loader/Loader";

async function page({ params }) {
  const { id } = await params;
  let userDb;
  let certificateData;
  let userDetails;

  try {
    userDb = await getCurrentUser();
    certificateData = await fetchCertificateById(id);

    // Check if certificate data is successful and not null
    if (!certificateData.success || !certificateData.data) {
      notFound()
    }

    try {
      const client = await clerkClient();
      userDetails = await client.users.getUser(certificateData.data.userId.userId);
    } catch {
      userDetails = { firstName: "Demo", lastName: "Student" };
    }
  } catch (error) {
    console.error("Error fetching data:", error);
    notFound()
  }

  const { completedOn, courseId } = certificateData.data;

  if (userDb.role === "student") {
    return (
      <Suspense fallback={<div className="flex flex-col items-center justify-center h-screen">
        <Loader/>
              </div>}>
        <StudentCertificateIdPage
        completionOnDate={completedOn}
        userName={`${userDetails.firstName} ${userDetails.lastName}`}
        courseName={courseId.title}
      />
      </Suspense>
    );
  } else {
    return (
      <Suspense fallback={<div className="flex flex-col items-center justify-center h-screen">
        <Loader/>
              </div>}>
      <AdminCertificatePage
        completionOnDate={completedOn}
        userName={`${userDetails.firstName} ${userDetails.lastName}`}
        courseName={courseId.title}
      />
      </Suspense>
    );
  }
}

export default page;
