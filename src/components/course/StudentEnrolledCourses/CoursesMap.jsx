import { getPurchaseCoursesByUserId } from "@/utils/Purchase";
import { getCurrentUser } from "@/utils/User";
import Image from "next/image";
import Link from "next/link";
import React, { Suspense } from "react";
import roboto from "../../../../font";
import Loader from "@/components/Loader/Loader";

async function CoursesMapContent({ searchParams }) {
  const userDb = await getCurrentUser();
  const userId = await userDb._id;
  const userCourseEnrolledData = await getPurchaseCoursesByUserId(
    userId,
   searchParams.search
  );
  return (
    <div className=" grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 mx-8 md:mx-0 md:w-[96%] gap-3 sm:gap-6 md:gap-12 lg:gap-6 mt-6 mb-12">
      {userCourseEnrolledData?.success ? (
        userCourseEnrolledData.purchases.map((course, index) => (
          <Link
            href={`/courses/${course.courseId._id}`}
            key={index}
            className="relative rounded-[8px] pt-4 lg:pl-4 lg:pr-4 pb-2 justify-center items-center flex flex-col bg-gradient-to-r from-[#d1fae5] to-[#FFFFFF]"
          >
            <Image
              src={course.courseId.imageUrl}
              width={279}
              height={180}
              alt={course.courseId.title}
              layout="responsive"
              className="w-full h-full max-w-[279px] max-h-[180px] rounded-[10px]"
            />
            <span
              className={`${roboto.className} font-[500] mt-1 text-center text-[14.85px]`}
            >
              {course.courseId.title}
            </span>
            <div className="absolute w-[95%] mt-2 bottom-0 bg-gray-400 rounded-full h-1 dark:bg-gray-700">
              <div
                className="bg-[#F09439] w-[95%] h-1 rounded-full"
                style={{ width: `${course.progress || 0}%` }}
              ></div>
            </div>
            {/* <span className={`${roboto.className} text-xs mt-1`}>{course.progress || 0}% Complete</span> */}
          </Link>
        ))
      ) : (
        <div className="text-[24px] font-[500] ml-8 md:ml-0 mt-6">
          You are not enrolled in any courses.
        </div>
      )}
    </div>
  );
}

const CoursesMap = ({ searchParams }) => {
  return (
    <Suspense fallback={<div className="flex flex-col items-center justify-center h-screen">
      <Loader/>
            </div>}>
      <CoursesMapContent searchParams={searchParams} />
    </Suspense>
  );
};
export default CoursesMap;
