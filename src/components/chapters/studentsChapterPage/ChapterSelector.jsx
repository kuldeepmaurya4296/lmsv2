'use client'

import Image from "next/image"
import React from "react"
import { usePathname, useRouter } from 'next/navigation'
import { CheckCircle } from 'lucide-react'

function ChapterSelector({ mergedData, userId }) {
  const pathname = usePathname()
  const { replace } = useRouter()
 
  return (
    <div className="space-y-2">
      {mergedData.map((chapter, index) => {
        const progress = chapter.currentProgress ? (chapter.currentProgress / chapter.chapterDuration) * 100 : 0
        const isCompleted = progress >= 90

        return (
          <div
            key={index}
            onClick={() => {
              replace(`${pathname}?chapterId=${chapter._id}`)
              // Reset progress when a new chapter is selected
            }}
            className="flex p-1 rounded relative bg-white cursor-pointer"
            style={{ boxShadow: "0 2px 2px rgba(104, 104, 104, 0.25)" }}
          >
            <Image
              src={chapter.thumbnailUrl}
              alt={chapter.title}
              width={118}
              height={64}
              className="w-full h-full max-w-[118px] max-h-[64px] rounded-[5px] object-cover"
            />
            <div className="ml-4 flex-grow">
              <p className="text-[15px] font-[500] text-black">{chapter.title}</p>
              <div className="flex items-center">
                <span className="text-[#545151] text-[11.36px] font-[400]">
                  {chapter.duration}
                </span>
                {isCompleted && (
                  <CheckCircle className="w-4 h-4 ml-2 text-green-500" />
                )}
              </div>
            </div>
            <div className="absolute w-[95%] left-[2.5%] bottom-1 bg-gray-400 rounded-full h-1 dark:bg-gray-700">
              <div
                className="bg-[#F09439] h-1 rounded-full"
                style={{
                  width: `${progress}%`,
                }}
              ></div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default ChapterSelector