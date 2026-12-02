import React from "react";
import SearchandNavigation from "@/components/course/StudentEnrolledCourses/SearchandNavigation";
import CoursesMap from "@/components/course/StudentEnrolledCourses/CoursesMap";

export default async function AllCoursesStudent({ searchParams }) {
  return (
    <main className="bg-[#f8fafc] flex flex-col min-h-screen px-4 md:px-8 pb-10">
      <SearchandNavigation />
      <section className="mt-5 rounded-xl bg-gradient-to-r from-[#047857] via-[#059669] to-[#4f46e5] p-6 md:p-8 text-white shadow-sm">
        <p className="text-xs font-semibold uppercase tracking-widest text-emerald-100">
          FETA LMS · Fakhri eCommerce Training Academy
        </p>
        <h1 className="mt-1 text-2xl md:text-3xl font-bold">
          My Enrolled Courses
        </h1>
        <p className="mt-1 text-sm text-emerald-50 max-w-2xl">
          Continue your cohorts, complete assignments, and earn verified FETA completion certificates.
        </p>
      </section>
      <div className="text-[24px] font-[500] text-[#0f172a] mt-6">Enrolled Courses</div>
      <CoursesMap searchParams={searchParams} />
    </main>
  );
}
