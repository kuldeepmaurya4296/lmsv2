import { getCurrentUser } from "@/utils/User";
import React, { Suspense } from "react";
import ManageChapterPage from "@/components/course/ManageChapterPage";
import ManageAssignmentPage from "@/components/course/ManageAssignmentPage";
import { getChapterById } from "@/utils/Chapter";
import { getAssignmentById } from "@/utils/Assignment";
import Loader from "@/components/Loader/Loader";

import { notFound, redirect } from "next/navigation";

async function ChapterIdPage({ params }) {
  const { chapterId, courseId } = await params;
  const userDb = await getCurrentUser();
  if (!userDb) redirect("/sign-in");
  const role = userDb.role;

  let chapterData;
  let assignments;

  try {
    chapterData = await getChapterById(chapterId);
  } catch (error) {
    try {
      assignments = await getAssignmentById(chapterId);
    } catch {
      assignments = null;
    }
  }

  if (role === "admin"|| role === "teacher") {
    if (!chapterData && !assignments?.data) {
      notFound();
    }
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
