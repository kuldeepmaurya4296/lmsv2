import React, { Suspense } from 'react'
import { Badge } from "@/components/ui/badge";
import { getChapterCountByCourseId } from "@/utils/Chapter";
import Loader from '../Loader/Loader';

async function ChapterBadge({courseId}) {
    const chapterCount =await getChapterCountByCourseId(courseId);
  return (
    <Suspense fallback={<div className="flex flex-col items-center justify-center h-screen">
      <Loader/>
            </div>}>
      <Badge className="bg-[#047857] text-white dark:bg-blue-900 dark:text-blue-400">
        {chapterCount} Chapters
    </Badge>
    </Suspense>
  )
}

export default ChapterBadge