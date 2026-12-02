import StudentHome from "@/components/StudentHome";
import TeacherHome from "@/components/TeacherHome";
// import role from "./tempVariable";
import AdminHome from "@/components/AdminHome";
import { auth, clerkClient } from "@clerk/nextjs/server";
import { createUser, getCurrentUser } from "@/utils/User";
import { createCourse, fetchAllCoursesCompletionForUser } from "@/utils/Course";
import { createChapter, rejectChapter } from "@/utils/Chapter";
import { rejectAssignment } from "@/utils/Assignment";
import role from "./tempVariable";
import dbConnect from "../../../lib/dbConnect";
import { testRequestsFunctions } from "@/utils/Requests";
import Loader from "@/components/Loader/Loader";
import { Suspense } from "react";

import { redirect } from "next/navigation";

async function Homepage({searchParams}) {
  const resolvedSearchParams = await searchParams;
  const userDb = await getCurrentUser();
  if (!userDb) redirect("/sign-in");

  const role = userDb.role;
  // // console.log(response);

  // const userId = 'user_2fOhB6AAIPOyWyR3ID5CXQDNOXh';

  // const response2 = await (await clerkClient()).users.getUser(userId);

  // // console.log("get user",response2);

  // const title = 'Introduction to React';
  // const description = {
  //   desc: 'Learn the basics of React, a popular JavaScript library for building user interfaces.',
  //   points: ['React Components', 'JSX', 'State Management'],
  // };
  // const videoUrl = 'https://example.com/videos/react-intro.mp4';
  // const sNo = 1;
  // const courseId = '662e21b1c85e637ee8c3704c'; // Replace with the actual courseId
  // const tierType = 'Beginner';

  // createChapter(title, description, videoUrl, sNo, courseId, tierType)
  //   .then(newChapter => {
  //     // console.log('New chapter created:', newChapter);
  //     // Perform any additional operations with the new chapter
  //   })
  // .catch(err => {
  //   console.error('Error creating chapter:', err);
  //   // Handle the error
  // });

  // const assignmentId = '662e2edac85e637ee8c3709c'; // Replace with the actual assignmentId
  // const review = 'The chapter submission does not meet the requirements.';

  // rejectChapter( assignmentId, review)
  //   .then(updatedChapter => {
  //     // console.log('Updated chapter:', updatedChapter);
  //     // Perform any additional operations with the updated assignment
  //   })
  //   .catch(err => {
  //     console.error('Error rejecting chapter:', err);
  //     // Handle the error
  //   });

  // await testRequestsFunctions(); //tested successfully

  // const progress = await fetchAllCoursesCompletionForUser(userDb._id)
  // // console.log(progress)
  if (role == "admin") {
    return <AdminHome  revenueTimeline={resolvedSearchParams?.revenueTimeline} coursePurchased={resolvedSearchParams?.coursePurchased}/>;
  } else if (role == "teacher") {
    return <TeacherHome />;
  } else {
    return <StudentHome />;
  }
}


const Home = ({searchParams}) => {
  return (
    <Suspense fallback={<div className="flex flex-col items-center justify-center h-screen">
      <Loader/>
            </div>}>
      <Homepage searchParams={searchParams}/>
    </Suspense>
  );
};

export default Home;