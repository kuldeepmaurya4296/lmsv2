import React, { Suspense } from "react";
import AllCoursesAdmin from "@/components/course/AllCoursesAdmin";
import AllCoursesStudent from "@/components/course/AllCoursesStudent";
import AllCourseTeacher from "@/components/course/AllCourseTeacher";
import { getCurrentUser } from "@/utils/User";
import Loader from '@/components/Loader/Loader'

import { redirect } from "next/navigation";

const CourseContent = async ({ searchParams }) => {
  const resolvedSearchParams = await searchParams;
  const userDb = await getCurrentUser();
  if (!userDb) redirect("/sign-in");
  const role = userDb.role;

  if (role === "admin") {
    return <AllCoursesAdmin />;
  } else if (role === "teacher") {
    return <AllCourseTeacher />;
  } else {
    return <AllCoursesStudent searchParams={resolvedSearchParams} />;
  }
};

const course = ({ searchParams }) => {
  return <>
  <Suspense fallback={<div className="flex flex-col items-center justify-center h-screen">
    <Loader/>
          </div>}>
          <CourseContent searchParams={searchParams} />
  </Suspense>
  </>
};

export default course;
