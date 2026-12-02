import React, { Suspense } from "react";
import { getChapterById, getMuxDataByChapterId } from "@/utils/Chapter";
import EditTitle from '../chapters/EditTitle'
import EditDescription from '../chapters/EditDescription'
import Pointers from '../chapters/Pointers'
import Attachements from '../chapters/Attachements'
import UpdateThumbnailCard from '../chapters/UpdateThumbnailCard';
import VideoPreviewCard from '../chapters/VideoPreviewCard';
import { getAttachmentsByChapterId } from "@/utils/Attachment";
import { getCourseNameById } from "@/utils/Course";
import Loader from "../Loader/Loader";

async function ManageChapterPage({ chapterId, courseId }) {

  const chapter = await getChapterById(chapterId);
  const attachment = await getAttachmentsByChapterId(chapterId);
  const playbackId = await getMuxDataByChapterId(chapterId);
  const courseName = await getCourseNameById(courseId);
  return (
    <main className="bg-[#f8fafc]  overflow-x-hidden">
      <>
        <Suspense fallback={<div className="flex flex-col items-center justify-center h-screen">
    <Loader/>
          </div>} >
        <h2 className="text-[1.5rem] my-4 px-4 md:px-0 w-full">
          {chapter?.title} /{" "}
          <span className="text-[1.25rem] text-[#323232]">{courseName?.title}</span>
        </h2>
        </Suspense>
        {/* thumbnail and video update area  */}
        <Suspense fallback={<div className="flex flex-col items-center justify-center h-screen">
    <Loader/>
          </div>}>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5  w-full px-4 ">
          <UpdateThumbnailCard chapter={chapter} chapterId={chapterId} />
          <VideoPreviewCard playbackId={playbackId} chapter={chapter} />
        </div>
        </Suspense>
        {/* content edit area  */}
        <Suspense fallback={<div className="flex flex-col items-center justify-center h-screen">
    <Loader/>
          </div>}>
        <div className="mx-4 md:mx-0">
          <EditTitle chapter={chapter} type={"chapter"} />
          <EditDescription chapter={chapter} type={"chapter"} />
          <Pointers chapter={chapter} type={"chapter"} />
        </div>
        </Suspense>
        {/* resources update area  */}
        <div className="pb-10">
        <Attachements attachementsData={attachment?.data} courseId={courseId} chapterId={chapterId} />
        </div>
       
      </>
    </main>
  );
}

export default ManageChapterPage;
