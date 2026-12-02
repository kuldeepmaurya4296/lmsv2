import { getCurrentUser } from "@/utils/User";
import React, { Suspense } from "react";
import EnrollmentFormDataTable from "@/components/enrollmentForm/EnrollmentFormDataTable";
import { GetAllEnrollmentForm } from "@/utils/EnrollementForm";
import { format } from "date-fns";
import Container from "@/components/ui/container";
import Loader from "@/components/Loader/Loader";

import { redirect } from "next/navigation";

export default async function Page() {
  const userDb = await getCurrentUser();
  if (!userDb) redirect("/sign-in");
  const role = userDb.role;
  const enrollmentFormData = await GetAllEnrollmentForm();

  if (role !== "admin") {
    return null;
  }

  if (!enrollmentFormData.success || !enrollmentFormData.data.length) {
    return <div>No data available</div>;
  }

  const filteredData = enrollmentFormData.data.map(
    ({ _id, userId, __v, updatedAt, createdAt, ...rest }) => ({
      ...rest,
      createdAt: format(new Date(createdAt), "dd-MM-yyyy hh:mm a"),
    })
  );

  const headers = filteredData.length
    ? Object.keys(filteredData[0]).map((header) => header.replace(/_/g, " "))
    : [];

  return (
    <Container className="py-10">
      <Suspense fallback={<div className="flex flex-col items-center justify-center h-screen">
    <Loader/>
          </div>}>
      <div className="overflow-x-auto">
        <EnrollmentFormDataTable headers={headers} data={filteredData} />
      </div>
      </Suspense>
    </Container>
  );
}

