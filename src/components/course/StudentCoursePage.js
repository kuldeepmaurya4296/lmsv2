import React from "react";
import CertificateGeneratedCard from "@/components/certificates/CertificateGeneratedCard";
import CertificateGeneratedAccordion from "@/components/certificates/CertificateGeneratedAccordion";
import ChapterSelector from "@/components/chapters/studentsChapterPage/ChapterSelector";
import ChapterPlayer from "@/components/chapters/studentsChapterPage/ChapterPlayer";
import { completionProgress, fetchChaptersAndAssignments } from "@/utils/Course";
import { getCurrentUser } from "@/utils/User";
import { createUserProgress, getAllUserProgressForChapter } from "@/utils/UserProgress";
import PdfViewerDrawer from "../drawers/PdfViewerDrawer";

async function StudentCoursePage({ courseId, searchParams }) {
  try {
    const userDb = await getCurrentUser();
    const userId = userDb?._id;
    const courseStatusData = await completionProgress(userId, courseId);
    const mergedData = await fetchChaptersAndAssignments(userId, courseId);

    console.log(courseStatusData.durationLeft)

    if (!mergedData || mergedData.length === 0) {
      throw new Error("No chapters or assignments found for this course.");
    }

    const selectedChapter = searchParams.chapterId
      ? mergedData.find((item) => item._id == searchParams.chapterId)
      : mergedData[0];

    const fetchedProgress = await getAllUserProgressForChapter(userId, selectedChapter?._id);

    if (!fetchedProgress.success) {
      await createUserProgress({
        userId,
        chapterId: selectedChapter._id,
        currentProgress: 0,
        chapterDuration: 0,
      });
    }

    return (
      <main className="relative bg-[#f8fafc] pb-10">
        {courseStatusData?.isCourseCompleted && (
          <CertificateGeneratedAccordion courseId={courseId} />
        )}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 lg:gap-5 pt-10 w-[98%] lg:w-[96%]">
          <div className="col-span-2 flex justify-center items-center px-2">
            {selectedChapter && (
              <ChapterPlayer
                selectedChapter={selectedChapter}
                userId={userId}
                courseId={courseId}
                fetchedProgress={fetchedProgress}
              />
            )}
          </div>
          <div className="col-span-1 flex flex-col pl-4">
            <p className="text-[20px] font-[500] text-black mt-5 md:-mt-2">
              Course Chapters
            </p>
            <span className="text-[14px] font-[400] text-[#555555]">
              {mergedData.length} Videos
            </span>
            <div className="overflow-auto scrollbar-thin scrollbar-thumb-emerald-600 scrollbar-track-transparent h-[70vh]">
              <ChapterSelector mergedData={mergedData} />
              {courseStatusData && (
                <CertificateGeneratedCard
                  courseId={courseId}
                  isCourseCompleted={courseStatusData?.isCourseCompleted}
                  percentageCompleted={courseStatusData?.completionPercentage}
                  courseName={courseStatusData?.courseName}
                  durationLeft={courseStatusData?.durationLeft}
                />
              )}
            </div>
          </div>
        </div>
        <div className="w-full md:w-[96%] pl-5 pr-5 pt-10">
          <h5 className="text-[20px] font-[500] text-black">
            {selectedChapter?.title}
          </h5>
          <p className="text-[15px] text-[#525252] mt-2 leading-[18.5px]">
            {selectedChapter?.description?.desc}
          </p>
          {selectedChapter?.description?.points && (
            <div className="rounded-[8px] mt-8 pl-8 pt-4 pr-16">
              <ul>
                {selectedChapter?.description.points.map((point, index) => (
                  <li key={index}>{point}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
        {selectedChapter?.type === "Chapter" && (
          <>
            <h5 className="text-[19.45px] font-[500] mt-7 pl-5">
              Resources
            </h5>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-10 mt-5 pl-5">
              {selectedChapter?.attachments.length > 0 ? (
                selectedChapter.attachments.map((attachment, index) => (
                  <PdfViewerDrawer key={index} attachment={attachment} className='-ml-5'/>
                ))
              ) : (
                <div>No Notes Available for this chapter.</div>
              )}
            </div>
          </>
        )}
      </main>
    );
  } catch (error) {
    return (
      <main className="flex items-center justify-center h-screen">
        <p className="text-red-500 text-[20px] font-bold">
          {error.message || "An error occurred while loading the course."}
        </p>
      </main>
    );
  }
}

export default StudentCoursePage;
