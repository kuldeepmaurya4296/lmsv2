import Image from "next/image";
import React from "react";
import RatingStar from "../../RatingStar";
import roboto from "../../../../font";
import MuxPlayer from "@mux/mux-player-react";
import Link from "next/link";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

async function MyCoursesCarrousal({ enrolledCoursesData, userId }) {
  return (
    <Carousel
      opts={{
        align: "start",
        loop: true,
      }}
      className="md:col-span-2 bg-white rounded-[8px]"
      style={{ boxShadow: "0 2px 2px rgba(104, 104, 104, 0.25)" }}
    >
      <CarouselContent>
        {enrolledCoursesData.map((courseData, courseIndex) => (
          <CarouselItem key={courseIndex}>
            <div
              className="flex flex-col md:flex-row"
            // style={{ boxShadow: "0 2px 2px rgba(104, 104, 104, 0.25)" }}
            >
              <div className="md:w-1/2 flex flex-col p-5 md:pt-3 lg:pt-5 pb-5 md:pb-3 lg:pb-5 pl-8 pr-6 md:pl-5 md:pr-5 lg:pl-7 lg:pr-7">
                <div
                  className="w-full h-full max-w-[300px] md:max-w-[388px] max-h-[195px] md:max-h-[254px] rounded-[10px] overflow-hidden"
                // style={{ boxShadow: "0 2px 2px rgba(104, 104, 104, 0.25)" }}
                >
                  <MuxPlayer
                    playbackId={
                      courseData?.chaptersAssignments[0]?.muxData?.playbackId
                    }
                    width={860}
                    height={500}
                    className="w-full h-full"
                  />
                </div>
                <p className="text-[24px] text-start font-normal text-[#474747] mt-3 truncate py-2">
                  {courseData?.course?.title || "Course Title Unavailable"}
                </p>

                <div className="flex flex-row justify-between items-center mt-2">
                  <h1
                    className={`${roboto.className} text-[16px] font-normal text-[#6C6C6C]`}
                  >
                    Duration: {courseData?.duration || "00:00:00"}
                  </h1>

                  <RatingStar
                    courseId={courseData?.course?._id}
                    userId={userId}
                  />
                </div>
              </div>
              <div className="md:w-1/2 pt-5 pb-5 pr-5 md:pr-7 pl-5 flex flex-col">
                {courseData?.chaptersAssignments?.length > 0 &&
                  courseData.chaptersAssignments
                    ?.slice(0, 5)
                    .map((chapter, index) => (
                      <Link
                        href={`/courses/${courseData?.course?._id}?chapterId=${chapter?._id}`}
                        key={index}
                        className="flex items-center p-1.5 rounded-[6.78px]"
                      >
                        <Image
                          src={
                            chapter?.thumbnailUrl || "/default-thumbnail.png"
                          } // Fallback image
                          width={69}
                          height={46}
                          alt={chapter?.title || "Chapter Thumbnail"}
                          layout="responsive"
                          className="w-full h-full max-w-[69px] max-h-[46px] ml-3 rounded-[5px]"
                        />
                        <p className="text-[13.56px] text-[#545454] font-medium ml-3 leading-4 line-clamp-1">
                          Chapter {index + 1}.
                          <span className="text-[12.71px] font-medium ml-1 ">
                            {chapter?.title || "Chapter Title Unavailable"}
                          </span>
                        </p>
                      </Link>
                    ))}
              </div>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className='bg-[#ffa858] ' />
      <CarouselNext className='bg-[#ffa858] ' />
    </Carousel>
  );
}

export default MyCoursesCarrousal;
