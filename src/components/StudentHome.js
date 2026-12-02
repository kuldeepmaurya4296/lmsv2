
import { getPurchaseCoursesByUserId } from "@/utils/Purchase";
import { getCurrentUser } from "@/utils/User";

import { getChaptersByCourseId } from "@/utils/Chapter";
// import CourseCarousel from './CourseCarousel'
import NotEnrolledInCourse from "@/components/students/home/NotEnrolledInCourse"
import EnrolledInCourse from "@/components/students/home/EnrolledInCourse"
import { fetchAllCoursesForUser, fetchChaptersAndAssignments } from "@/utils/Course";
import { Suspense } from "react";
import Loader from "./Loader/Loader";


export default async function StudentHome() {
return (<Suspense fallback={<div className="flex flex-col items-center justify-center h-screen">
  <Loader/>
        </div>}>
  <StudentHomePage/>
</Suspense>)
 
}


async function StudentHomePage(){
  const userDb = await getCurrentUser();
  const userId = await userDb._id;
  // const testData = await fetchChaptersAndAssignments(userId)
  // // console.log("tsets",testData)
  const userCourseEnrolledData = await getPurchaseCoursesByUserId(userId);

  const enrolledCourses = await fetchAllCoursesForUser(userId)
  if (enrolledCourses.length > 0) {

    return (
      <EnrolledInCourse enrolledCoursesData={enrolledCourses} />
    )
  } else {

    return (
      <NotEnrolledInCourse />
    );
  }
}
