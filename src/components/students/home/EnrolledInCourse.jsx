import Image from "next/image";
import { getClerkUserSafe } from "@/lib/clerkSafe";
import RatingStar from "../../RatingStar";
import CoursesProgressChart from "../../graphs/CoursesProgressChart.js";
import LearningHours from "./LearningHours";
import roboto from "../../../../font.js";
import { getCurrentUser } from "@/utils/User";
import { clerkClient } from "@clerk/nextjs/server";
import MyCoursesCarrousal from "./MyCoursesCarrousal";
import CourseCarouselFirst from "@/components/CourseCarouselFirst";
import CourseProgress from "./CourseProgress";
export default async function EnrolledInCourse({ enrolledCoursesData }) {
  const userDb = await getCurrentUser();
  const userData = await getClerkUserSafe(userDb?.userId);

  return (
    <main className=" flex flex-col bg-[#f8fafc] overflow-x-hidden">
      <div
        className={`${roboto.className} text-2xl font-medium ml-5 mt-5 text-[#FF9839] flex flex-col`}
      >
        Hello {userData?.firstName} !
        <span className="text-[16px] font-normal text-[#767676] -mt-2">
          Have a great time learning through AI Vidya
        </span>
        <spna className="text-[#393939] text-base italic hidden md:block font-normal lg:-mt-5 tracking-tighter ml-44 text-center ">
          Education is the foundation for any transformation, and AI has the
          potential to transform it
        </spna>
      </div>
      <div className=" font-[600] text-[20px] text-[#474747] px-4 "> My Courses</div>

      <div className="grid grid-cols-1 px-6 md:px-0 md:grid-cols-3 gap-10 md:gap-5 lg:gap-10 w-full  md:w-full lg:w-[96%] mt-2">
        <MyCoursesCarrousal
          userId={userDb?._id}
          enrolledCoursesData={enrolledCoursesData}
        />

        <div
          className="col-span-1  bg-white rounded-[8px] p-5 flex flex-col"
          style={{ boxShadow: "0 2px 2px rgba(104, 104, 104, 0.25)" }}
        >
          <div className="relative bg-gradient-to-r from-[#FFA95B] via-[#FFA34E] to-[#FFC794] rounded-[8px]  h-[150px]   flex flex-row">
            <p
              className={`${roboto.className}  w-full relative font-[800] pt-6 pl-4  text-white text-[24px]`}
            >
              Hey There !!
            </p>

            <Image
              src="/Robot1.png"
              width={188}
              height={164}
              alt="roboto"
              layout="responsive"
              className="w-full h-full max-w-[188px] max-h-[164px] mt-2 absolute top-2 right-0 "
            />
          </div>
          <div
            className={`${roboto.className} text-center text-[#606060] font-normal leading-6 mt-10 tracking-tight p-[22px]  text-[20px]`}
          >
            Work hard on your studies today, and you&apos;ll be amazed by your
            success tomorrow!
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 px-6 md:px-0 md:grid-cols-3 w-full md:w-[96%] gap-7 mt-10 mb-10">
        <CourseProgress userId={userDb._id} />
        <LearningHours  userId={userDb._id}/>
        {/* <div className="flex gap-5">
          <div className="bg-white flex justify-center items-center   flex-col w-[60%] rounded-[8px]" style={{ boxShadow: "0 2px 2px rgba(104, 104, 104, 0.25)" }}>
          <div className={`${roboto.className} text-[16px] font-normal pl-2 p-5`}>
            AI Vidya Resources
          </div>
          <Image src='/Book5.png' width={800} height={800} alt=""
          className="w-full h-full max-w-[100%] max-h-[80%]"/>
          </div>
          <div className="w-[40%] flex flex-col gap-5">
          <div className="bg-white flex flex-col  justify-center items-center h-[50%] rounded-[8px]" style={{ boxShadow: "0 2px 2px rgba(104, 104, 104, 0.25)" }}>
          
          <Image src='/GeminiBook1.png' width={100} height={100} alt=""/>
          </div>
          <div className="bg-white flex flex-col h-[50%] justify-center items-center rounded-[8px]" style={{ boxShadow: "0 2px 2px rgba(104, 104, 104, 0.25)" }}>
          
          <Image src='/EthicsBook1.png' width={100} height={100} alt=""/>
          </div>
          </div>

        </div> */}
        <CourseCarouselFirst />
      </div>
    </main>
  );
}
