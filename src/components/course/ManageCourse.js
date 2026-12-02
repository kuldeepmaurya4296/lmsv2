import { getChaptersByCourseId } from "@/utils/Chapter";
import { getClerkUserSafe } from "@/lib/clerkSafe";
import { getAllCategories } from "@/utils/Category";
import { getCourseById, getCurrentCourseVisibility } from "@/utils/Course";
import { getAllTeachers, getCurrentUser } from "@/utils/User";
import { clerkClient } from "@clerk/nextjs/server";
import {
  BulkStudentEnrollment,
} from "./index";
import RequestManagement from "./RequestManagement";
import {
  ManageChaptersCard,
  ManageCourseThumbnailCard,
  ManageCourseDescriptionCard,
  ManagePricingCard,
} from "../cards";
import ToggleCourseVisiblity from "../switch/ToggleCourseVisiblity";
import StudentProgressCard from "./StudentProgressCard";
import { Suspense } from "react";
import Loader from "../Loader/Loader";

export const revalidate = 3600; // revalidate the data at most every hour

export default async function ManageCourse({ courseId }) {
  // Use Promise.all to fetch user and course data concurrently
  const [userDb, courseData, allTeachers, categories, courseVisibility] = await Promise.all([
    getCurrentUser(),
    getCourseById(courseId),
    getAllTeachers(),
    getAllCategories(),
    getCurrentCourseVisibility(courseId)
  ]);

  const role = userDb.role;

  // Fetch teacher data concurrently
  const allTeacherData = await Promise.all(
    allTeachers.map(async (teacher) => {
      try {
        const userData = await getClerkUserSafe(teacher.userId);
        return {
          _id: teacher._id,
          role: teacher.role,
          createdAt: teacher.createdAt,
          updatedAt: teacher.updatedAt,
          name: `${userData.firstName} ${userData.lastName}`,
          email: userData.emailAddresses[0].emailAddress,
          profilePicture: userData.imageUrl,
        };
      } catch (error) {
        console.error(`Error fetching user data for teacher ID ${teacher.userId}:`, error);
        return null; // Return null in case of error
      }
    })
  );

  // Filter out null values (failed fetches)
  const filteredTeacherData = allTeacherData.filter(teacher => teacher !== null);

  return (
    <>
    <Suspense
      fallback={
        <div className="flex flex-col items-center justify-center h-screen">
          <Loader />
        </div>
      }
    >
      <div className="min-h-screen bg-[#f8fafc] w-full">
        <main className="bg-[#f8fafc]">
          {role === "admin" && (
            <ToggleCourseVisiblity courseId={courseId} courseVisiblity={courseVisibility.isPublished} />
          )}
          <div className="px-4">
            <ManageChaptersCard courseName={courseData.course.title} courseId={courseId} role={role} />
          </div>
          <div className="px-4">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-5 w-full lg:w-[97%] my-10">
              <ManageCourseThumbnailCard courseData={courseData.course} />
              <ManageCourseDescriptionCard
                description={courseData?.course.description[0]}
                courseId={courseData?.course._id}
              />
              {role === "teacher" && <StudentProgressCard courseId={courseId} />}
              {role === "admin" && (
                <ManagePricingCard
                  pricing={courseData?.course.price}
                  courseId={courseData?.course._id}
                />
              )}
            </div>
          </div>
        </main>
        {role === "admin" && (
          <BulkStudentEnrollment
            courseId={courseId}
            categories={categories}
            defaultCategory={courseData?.course.category}
            allTeacherData={filteredTeacherData} // Use filtered data here
          />
        )}
        <RequestManagement courseId={courseId} role={role} />
      </div>
      </Suspense>
    </>
  );
}
