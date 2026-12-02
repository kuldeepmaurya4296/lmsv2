import React, { Suspense } from "react";
import { getCourseNameById } from "@/utils/Course";
import EditTitle from "../chapters/EditTitle";
import EditDescription from "../chapters/EditDescription";
import Pointers from "../chapters/Pointers";
import AssignmentPreview from "../chapters/AssignmentPreview";
import Loader from "../Loader/Loader";
async function ManageAssignmentPage({ assignmentData, courseId }) {
  const courseName = await getCourseNameById(courseId);

  return (
    <main className="bg-[#f8fafc] ">
      <>
        <Suspense fallback={<div className="flex flex-col items-center justify-center h-screen">
    <Loader/>
          </div>}>
        <h2 className="text-[1.5rem] my-4 px-4 md:px-0 w-full md:w-[97%]">
          {assignmentData?.title} /{" "}
          <span className="text-[1.25rem] text-[#323232]">
            {courseName?.title}
          </span>
        </h2>
        </Suspense>
        {/* thumbnail and video update area  */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5  w-full px-4 md:w-[97%] ">
          <AssignmentPreview assignment={assignmentData} />
        </div>
        {/* content edit area  */}
        <div className="mx-4 md:mx-0">
          <EditTitle assignment={assignmentData} type={"assignment"} />
          <EditDescription assignment={assignmentData} type={"assignment"} />
          <Pointers assignment={assignmentData} type={"assignment"} />
        </div>
      </>
    </main>
  );
}

export default ManageAssignmentPage;
