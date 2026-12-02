import '@/utils/promise-polyfill';

import React, { Suspense } from "react";
import role from "../../tempVariable";
import ManageCourse from "@/components/course/ManageCourse";
import CoursePage from "@/components/course/CoursePage";
import { getCurrentUser } from "@/utils/User";
import { ClipLoader } from "react-spinners";

export const revalidate = 3600; // revalidate the data at most every hour

const ErrorFallback = ({ error }) => (
  <div role="alert">
    <p>Something went wrong:</p>
    <pre>{error.message}</pre>
  </div>
);

import { redirect } from "next/navigation";

export default async function courseId({ params, searchParams }) {
  const { courseId } = await params;
  const resolvedSearchParams = await searchParams;
  const userDb = await getCurrentUser();
  if (!userDb) redirect("/sign-in");
  const role = userDb.role;

  return (

    <CourseComponent courseId={courseId} role={role} searchParams={resolvedSearchParams} />
  );
}

const CourseComponent = ({ courseId, role, searchParams }) => {
  if (role === "admin") {
    return <ManageCourse courseId={courseId} />;
  } else if (role === "teacher") {
    return <ManageCourse courseId={courseId} />;
  } else {
    return <CoursePage searchParams={searchParams} courseId={courseId}/>;
  }
};

CourseComponent.whyDidYouRender = true;
