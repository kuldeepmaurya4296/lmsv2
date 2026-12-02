import React from "react";
import StudentCoursePage from "./StudentCoursePage";
export default async function CoursePage({ courseId, searchParams }) {
  return (
    <main className="flex-1 overflow-auto  md:p-0 min-h-screen ">
      <StudentCoursePage courseId={courseId} searchParams={searchParams} />
    </main>
  );
}
