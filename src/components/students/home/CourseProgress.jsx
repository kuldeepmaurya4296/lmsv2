import React, { Suspense } from "react";
import CoursesProgressChart from "../../graphs/CoursesProgressChart.js";
import roboto from "../../../../font.js";
import { getPurchasesByUserId } from "@/utils/Purchase.js";
import { completionProgress } from "@/utils/Course.js";
import Loader from "@/components/Loader/Loader.jsx";

async function CourseProgress({ userId }) {
  // Fetch purchased courses
  const purchasedCourse = await getPurchasesByUserId(userId);

  // Extract course IDs
  const courseIds = purchasedCourse.purchases.map(
    (course) => course.courseId._id
  );

  // Fetch completion data for each course
  const completionData = await Promise.all(
    courseIds.map((courseId) => completionProgress(userId, courseId))
  );
  return (
    <div
      className="bg-white flex flex-col p-5 rounded-[8px]"
      style={{ boxShadow: "0 2px 2px rgba(104, 104, 104, 0.25)" }}
    >
      <div className={`${roboto.className} text-[16px] font-normal`}>
        Courses Progress
      </div>
      <div>
        <Suspense fallback={<div className="flex flex-col items-center justify-center h-screen">
    <Loader/>
          </div>}>
        <CoursesProgressChart data={completionData} />
        </Suspense>
      </div>
      <div className="flex flex-row justify-between items-center mt-2">
        {/* <RatingStar /> */}
        <p
          className={`${roboto.className} text-[16px] font-normal text-[#909090]`}
        >
          You&apos;re rocking it!!
        </p>
      </div>
    </div>
  );
}

export default CourseProgress;
