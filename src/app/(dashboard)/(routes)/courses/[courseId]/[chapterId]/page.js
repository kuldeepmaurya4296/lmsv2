import { getCurrentUser } from "@/utils/User";
import React, { Suspense } from "react";
import ManageChapterPage from "@/components/course/ManageChapterPage";
import ManageAssignmentPage from "@/components/course/ManageAssignmentPage";
import { getChapterById } from "@/utils/Chapter";
import { getAssignmentById } from "@/utils/Assignment";
import Loader from "@/components/Loader/Loader";

async function ChapterIdPage({ params }) {
  const { chapterId, courseId } = await params;
  const userDb = await getCurrentUser();
  // // console.log(params);
  const role = await userDb.role;

  let chapterData;
  let assignments;

  try {
    chapterData = await getChapterById(chapterId);
  } catch (error) {
    assignments = await getAssignmentById(chapterId);
  }

  if (role === "admin"|| role === "teacher") {
    return (
      <div>
        {chapterData ? (
          <ManageChapterPage chapterId={chapterId} courseId={courseId} />
        ) : (
          <ManageAssignmentPage assignmentData={assignments?.data} courseId={courseId} />
        )}
      </div>
    );
  } else {
    return <div>you are not authorised!</div>;
  }
}

const chapterId = ({ params }) => {
  return (
    <Suspense fallback={<div className="flex flex-col items-center justify-center h-screen">
      <Loader/>
            </div> } >
      <ChapterIdPage params={params} />
    </Suspense>
  );
};

export default chapterId;
