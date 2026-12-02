"use client";
import { AnimatePresence, motion } from "framer-motion";
import roboto from "../../../font";
import Image from "next/image";
import "@/app/globals.css";
import { PopupCloseButton } from "@/app/icons";
import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import MuxPlayer from "@mux/mux-player-react";
import { getMuxDataByChapterId, getVideoDurationsByChapterIds } from "@/utils/Chapter";

export default function Popup({ isOpen, onClose, courseData }) {
  const router = useRouter();
  const [playbackId, setPlaybackId] = useState(null);
  const [isExpanded, setIsExpanded] = useState(false);
  const maxLength = 250; // Set the maximum length for the truncated text

  const selectedChapter = courseData?.chapters[0];


  const toggleExpand = () => {
    setIsExpanded((prev) => !prev); // Toggle the expanded state
  };

  const description = courseData.description[0].desc;
  // const description =`my name is kuchh bhi samjh lo yara, samjhane me kya jata hai kaun sa mera name jankar tum mera kuchh ukhad loge my name is kuchh bhi samjh lo yara, samjhane me kya jata hai kaun sa mera name jankar tum mera kuchh ukhad logemy name is kuchh bhi samjh lo yara, samjhane me kya jata hai kaun sa mera name jankar tum mera kuchh ukhad logemy name is kuchh bhi samjh lo yara, samjhane me kya jata hai kaun sa mera name jankar tum mera kuchh ukhad logemy name is kuchh bhi samjh lo yara, samjhane me kya jata hai kaun sa mera name jankar tum mera kuchh ukhad loge `

  const [chaptersWithDurations, setChaptersWithDurations] = useState(courseData?.chapters);
  

  // Fetch playbackId when the selectedChapter changes
  useEffect(() => {
    const fetchPlaybackId = async () => {
      if (selectedChapter?._id) {
        // Fetch the playbackId (replace with your actual function to get playbackId)
        const fetchedPlaybackId = await getMuxDataByChapterId(selectedChapter._id);
        // // console.log(fetchPlaybackId)
        setPlaybackId(fetchedPlaybackId);
      }
    };

    fetchPlaybackId();
  }, [selectedChapter]);

  useEffect(() => {
    const fetchDurations = async () => {
      if (courseData?.chapters?.length) {
        try {
          const chapterIds = courseData.chapters.map((chapter) => chapter._id);
          const durations = await getVideoDurationsByChapterIds(chapterIds);

          // Update chapters with durations
          const updatedChapters = courseData.chapters.map((chapter) => ({
            ...chapter,
            duration: durations[chapter._id] || 0,
          }));
          setChaptersWithDurations(updatedChapters);
        } catch (error) {
          console.error("Error fetching video durations:", error);
        }
      }
    };

    fetchDurations();
  }, [courseData]);

  if (!isOpen) return null;

  const backdropVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 0.75 },
  };

  const modalVariants = {
    hidden: { scale: 0.8, opacity: 0 },
    visible: { scale: 1, opacity: 1 },
    exit: { scale: 0.8, opacity: 0 },
  };

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 bg-black bg-opacity-5 backdrop-blur-sm z-50"
        initial="hidden"
        animate="visible"
        exit="hidden"
        variants={backdropVariants}
        onClick={onClose}
      />
      <motion.div
        className="fixed inset-0 flex items-center justify-center z-50"
        initial="hidden"
        animate="visible"
        exit="exit"
        variants={modalVariants}
      >
        <div className="max-w-3xl rounded-[10px] h-[90%] overflow-scroll overflow-x-hidden w-[323px] sm:w-[700px] bg-[#f8fafc] relative scrollbar-custom">
          <button
            className="absolute top-2 right-2 p-2 rounded-full bg-[#ababab5d] z-50"
            onClick={onClose}
          >
            <PopupCloseButton />
          </button>

          {/* MuxPlayer integrated here */}
          {playbackId ? (
            <MuxPlayer playbackId={playbackId} streamType="on-demand" />
          ) : (
            <div>Loading video...</div>
          )}

          <div className="pt-2 pl-6 pr-6">
            <h2 className={`${roboto.className} font-[400] text-[22px] line-clamp-1`}>
              {courseData.title}
            </h2>
            <p
              className={`${roboto.className} text-[rgb(54,54,54)] text-[14px] font-[500]`}
            >
              {isExpanded ? description : `${description.slice(0, maxLength)}`}
            {description.length > maxLength && (
              <button
                onClick={toggleExpand}
                className="text-[#047857] mt-2 ml-1"
              >
                {isExpanded ? 'Show Less' : ' Read More'}
              </button>
            )}
            </p>
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4 mb-7 md:mb-0">
              {chaptersWithDurations?.length > 0 &&
                chaptersWithDurations?.map((chapter, index) => (
                  <div
                    key={index}
                    className="flex p-2 relative rounded cursor-pointer bg-white"
                    style={{
                      boxShadow: "0 2px 2px rgba(104, 104, 104, 0.25)",
                    }}
                  >
                    <Image
                      src={chapter?.thumbnailUrl}
                      alt=""
                      width={118}
                      height={64}
                      layout="responsive"
                      className="w-full h-full max-w-[118px] max-h-[64px] rounded-[10px]"
                    />
                    <div className="ml-4">
                      <h3
                        className={`${roboto.className} text-black text-[11px] font-[400]`}
                      >
                        Chapter {index + 1}
                      </h3>
                      <p
                        className={`${roboto.className} text-[#545454] text-[12px] font-[400]`}
                      >
                        {chapter.title}
                      </p>
                      <span
                        className={`${roboto.className} text-[#6C6C6C] text-[10.93px] font-[400]`}
                      >
                        {chapter.duration || "00"} min
                      </span>
                    </div>
                    <div className="absolute w-[95%] mt-2 bottom-0 bg-gray-400 rounded-full h-1 dark:bg-gray-700">
                      <div
                        className="bg-[#F09439] h-1 rounded-full"
                        style={{
                          width: `${chapter.currentProgress
                            ? (chapter.currentProgress /
                              chapter.chapterDuration) *
                            100
                            : 0
                            }%`,
                        }}
                      ></div>
                    </div>
                  </div>
                ))}
            </div>

            <div className="flex mb-10 mt-10 sm:mt-20 justify-center items-center md:items-end relative">
              <button
                onClick={() =>
                  router.push(`/payment-handler?courseId=${courseData._id}`, {
                    scroll: false,
                  })
                }
                className="w-full sm:w-1/2 py-1.5 relative bg-[#047857] rounded-[31px] flex justify-center items-center gap-4"
              >
                <span className="text-[20px] font-semibold text-white">
                  Enroll Now
                </span>
                <Image
                  src="/ArrowLeft.png"
                  width={18}
                  height={18}
                  layout="responsive"
                  alt=""
                  className="w-full max-w-[18px] h-full max-h-[18px]"
                />
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
