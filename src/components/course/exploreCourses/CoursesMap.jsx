import React, { Suspense } from "react";
import CoursesCard from "@/components/students/exploreCourses/CoursesCard";
import { getCategoriesWithCourses } from "@/utils/Course";
import Loader from "@/components/Loader/Loader";

async function CoursesMap({ searchParams }) {
  const { level, categories, search } = searchParams;
  // // console.log("level",level,"cat",categories,"search",search)
  const categoryWiseCourseData = await getCategoriesWithCourses({
    category: categories,
    name: search,
    type: level,
  });
  // // console.log(categoryWiseCourseData);
  return (
    <div>
      <Suspense fallback={<div className="flex flex-col items-center justify-center h-screen">
    <Loader/>
          </div>}>
        {categoryWiseCourseData?.success &&
          categoryWiseCourseData.data.map(
            (categoryWiseCourse, index) =>
              categoryWiseCourse.courses.length > 0 && (
                <div key={index}>
                  <div className="md:text-start text-center text-[16px] font-[500] mt-5">
                    {categoryWiseCourse?.category?.title}
                  </div>

                  <div className="grid md:grid-cols-2 lg:grid-cols-3 px-5 md:px-0 w-full mt-5 gap-6 md:w-[95%] mb-10">
                    {categoryWiseCourse?.courses.map((course, index) => (
                      <CoursesCard course={course} key={index} />
                    ))}
                  </div>
                </div>
              )
          )}
      </Suspense>
    </div>
  );
}

export default CoursesMap;
