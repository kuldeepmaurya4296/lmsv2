import Image from "next/image";
import { getClerkUserSafe } from "@/lib/clerkSafe";
import roboto from "../../../../font";
import Link from "next/link";
import { getCurrentUser } from "@/utils/User";
import { clerkClient } from "@clerk/nextjs/server";
import { getPopularCourses } from "@/utils/Course";
import CoursesCard from "../exploreCourses/CoursesCard";
import { Suspense } from "react";
import Loader from "@/components/Loader/Loader";

export default async function NotEnrolledInCourse() {
  const userDb = await getCurrentUser();
  const userData = await getClerkUserSafe(userDb?.userId);
  const popularCourse = await getPopularCourses();
  return (
    <Suspense fallback={<div className="flex flex-col items-center justify-center h-screen">
      <Loader/>
            </div>}>
            <main
      className={`${roboto.className} relative pt-6 md:pt-24 p-0 md:p-0 flex flex-col  font-roboto   bg-[#f8fafc]`}
    >
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-24  lg:gap-7 w-full md:w-[98.5%]   ">
        <div className=" -mt-10  bg-white justify-center items-center col-span-1 lg:col-span-3  flex flex-col md:grid lg:grid-cols-3 relative  lg:h-auto  bg-gradient-to-r from-[#FFC188]  to-[#FFA34F] rounded-[8px] ">
          <div className="lg:col-span-1 lg:w-[100%] relative lg:mb-[0px] mb-36 md:mb-[260px]      ">
            <Image
              src="/StudentHomeBannerImg2.png"
              width={461}
              height={410}
              layout="responsive"
              alt="Banner Image"
              className="w-full  max-w-[237px] md:max-w-[400px] lg:max-w-[461px] h-full max-h-[222px] md:max-h-[400px] lg:max-h-[100%] relative lg:-top-[0px] md:top-32 top-14 left-3 lg:-left-[13px] md:z-10"
            />
          </div>

          <div className="lg:col-span-2 absolute lg:static w-full    lg:w-[100%] flex flex-col   text-center  justify-center itmes-center lg:justify-start lg:items-start lg:text-start  lg:-mb-[0px] ">
            <h1
              className="text-white text-[20px] md:text-[40px]  mt-3 md:mt-5   md:-ml-0 "
              style={{ textShadow: "0 4px 4px rgba(0, 0, 0, 0.25)" }}
            >
              There&apos;s nothing to see here...
            </h1>
            <h2
              className="text-white text-[12px] md:text-[24px] mt-0.5  md:mt-0 m -ml-2  md:-ml-0 "
              style={{ textShadow: "0 4px 4px rgba(0, 0, 0, 0.25)" }}
            >
              Looks like you&apos;re not enrolled in any courses
            </h2>
            <div className="lg:absolute lg:-bottom-5 flex  justify-center items-center lg:justify-start lg:items-start  lg:w-full  ">
              <Image
                src="/Studenthome3.png"
                height={518}
                width={518}
                layout="reponsive"
                className="w-full max-w-[150px] md:max-w-[300px] lg:max-w-[300px] h-full max-h-[184px] md:max-h-[500px] lg:max-h-[518px] ml-52 md:ml-[350px] mt-40 md:mt-[260px]  lg:mt-[20px]   lg:-ml-0 "
                alt=""
              />
            </div>
          </div>
          <div className="absolute bottom-0 md:-bottom-5 lg:bottom-0 lg:right-16 mb-5  md:mb-10 lg:mb-5 flex justify-center items-center w-full lg:w-[25%]">
            <Link
              href="/explore-courses"
              className=" w-1/3 lg:w-full px-5 py-1 lg:px-3 lg:py-1  flex justify-center items-center drop-shadow-button rounded-[15.35px] lg:rounded-[31px] bg-white"
              style={{ boxShadow: "0 1px 1px rgba(0,0,0,0.25)" }}
            >
              <span className="text-[10px] md:text-[20px] text-[#D16420]  ">
                Explore Courses
              </span>
            </Link>
          </div>
        </div>
        <div
          className="-mt-10 flex flex-col   rounded-[8px]  bg-white justify-center items-center"
          style={{ boxShadow: "0 2px 2px rgba(0,0,0,0.25)" }}
        >
          <Image
            src={`/Robot.png`}
            width={181}
            height={179}
            layout="responsive"
            className="w-full h-full "
            alt=""
          />

          <h5 className="text-[32px] mt-5 font-semibold text-center  leading-7">
            {userData?.firstName + " " + userData?.lastName}
          </h5>
          <Link
            href="/settings"
            className="text-[20px] mt-5 font-normal text-[#5A5A5A] mb-10 hover:underline transition-all ease-in-out duration-500 z-50 "
          >
            Set up your profile
          </Link>
        </div>
      </div>

      <div className=" mt-16 flex flex-col relative gap-7 mb-10 ">
        <h5 className="text-[20px] font-normal text-center md:text-start md:ml-24">
          Our Popular Courses
        </h5>
        {popularCourse.success ? (
          <div className="grid grid-cols-1 md:grid-cols-3  mx-16  md:mx-24 gap-7 ">
            {popularCourse?.data?.map((course, index) => (
              <Link
                href={`/explore-courses#${course._id}`}
                key={index}
                className=" flex justify-center items-center rounded-[8px] bg-white p-2"
                style={{ boxShadow: "0 2px 2px rgba(0,0,0,0.25)" }}
              >
                <Image
                  src={course?.imageUrl}
                  alt={course?.title}
                  width={370}
                  height={242}
                  layout="responsive"
                  className="w-full max-w-[370px] h-full max-h-[242px] rounded-[10px] object-cover"
                />
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center mt-5">
            <p>No courses available at the moment. Check back later!</p>
          </div>
        )}
        {/* <CourseCarousel/> */}

        <div className="flex md:justify-end justify-center items-center md:items-end  relative md:right-14">
          <Link
            href="/explore-courses"
            className="w-[60%] md:w-1/4 py-1.5  relative  bg-[#047857] rounded-[31px] flex justify-center items-center gap-4"
          >
            <span className="text-[20px] font-semibold text-white">
              View all courses
            </span>
            <Image
              src="/ArrowLeft.png"
              alt="arrow icon"
              width={18}
              height={18}
              layout="responsive"
              className="w-full max-w-[18px] h-full max-h-[18px]"
            />
          </Link>
        </div>
      </div>
    </main>
      </Suspense>
  );
}
