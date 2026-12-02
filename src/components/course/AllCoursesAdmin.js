import React, { Suspense } from "react";
import { getClerkUserSafe } from "@/lib/clerkSafe";
import AllCoursesTable from "../tables/AllCoursesTable";
import CreateCourseDialouge from "../dialogs/CreateCourseDialouge";
import { getAllTeachers } from "@/utils/User";
import { clerkClient } from "@clerk/nextjs/server";
import { getAllCategories } from "@/utils/Category";

function SkeletonLoader() {
  return (
    <div className="flex items-center justify-between mb-6">
      <div className="h-8 w-32 bg-gray-200 rounded-md animate-pulse"></div>
    </div>
  );
}

export const revalidate = 3600; // revalidate the data at most every hour

export default async function AllCoursesAdmin() {
  const allTeachers = await getAllTeachers();
  const allTeacherCompleteData = await Promise.all(
    allTeachers.map(async (teacher) => {
      try {
        const userData = await getClerkUserSafe(teacher.userId);
        return {
          _id: teacher._id,
          role: teacher.role,
          createdAt: teacher.createdAt,
          updatedAt: teacher.updatedAt,
          name: userData.firstName + " " + userData.lastName,
          email: userData.emailAddresses[0].emailAddress,
          profilePicture: userData.imageUrl,
        };
      } catch (error) {
        console.error(`Error fetching user data for teacher ID ${teacher.userId}:`, error);
        // Return placeholder data in case of error
        return {
          _id: teacher._id,
          role: teacher.role,
          createdAt: teacher.createdAt,
          updatedAt: teacher.updatedAt,
          name: "Unknown User",
          email: "unknown@example.com",
          profilePicture: null,
        };
      }
    })
  );

  const category = await getAllCategories();

  return (
    <main className="flex-1 p-6 md:p-8 bg-[#f8fafc]">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold"> Courses</h1>
        <Suspense fallback={<SkeletonLoader />}>
          <CreateCourseDialouge
            category={category}
            teachersData={allTeacherCompleteData}
          />
        </Suspense>
      </div>
      <div className="border rounded-lg w-full">
        <div className="relative w-full overflow-auto">
          <AllCoursesTable />
        </div>
      </div>
    </main>
  );
}
