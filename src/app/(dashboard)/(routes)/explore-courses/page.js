import React, { Suspense } from "react";
import { Filter, SearchIcon, SearchIcon2, SortBy, ThreeDots } from "@/app/icons";
import { Input } from "@/components/ui/input";
import roboto from "../../../../../font";
import Link from "next/link";
import '@/app/globals.css'
import SearchFilter from '@/components/course/exploreCourses/SearchFilter'
import CoursesMap from '@/components/course/exploreCourses/CoursesMap'
import { getAllCategories } from "@/utils/Category";
import Loader from "@/components/Loader/Loader";

async function page({ searchParams }) {
  const resolvedSearchParams = await searchParams;
  const categories = await getAllCategories()
  // // console.log("searchParams", searchParams)
  return (
    <>
     <Suspense fallback={<div className="flex flex-col items-center justify-center h-screen">
    <Loader/>
          </div>}>
     <main className="bg-[#f8fafc]  flex flex-col md:flex-row">

{/* search and filters Section  */}
<SearchFilter categories={categories} />

<div className="w-full h-full  flex flex-col ">
  <div className=" flex gap-10 md:mt-5 mt-5  justify-center md:justify-end ">
    <Link href="/courses" className={"text-[#373737] "}>
      <span
        className={`${roboto.className} text-[20px] font-[600] pl-6 pr-6 md:pl-0 md:pr-0 pt-2 pb-2 md:pt-0 md:pb-0  bg-white md:bg-transparent rounded-[8px] `}
      >
        My Courses
      </span>
    </Link>

    <Link href="/explore-courses" className={"text-[#047857] font-semibold border-b-center "}>
      <span
        className={`${roboto.className} text-[20px] font-[500] bg-white md:bg-transparent rounded-[8px] pl-6 pr-6 pt-2 pb-2 md:pl-0 md:pr-0 md:pt-0 md:pb-0 md:mr-14 `}
      >
        Explore Courses
      </span>
    </Link>
  </div>
  <div className="flex justify-center items-center md:hidden w-full mt-5">
    <div className=" w-[90%] flex justify-between items-center">
      <div className="flex w-1/2  items-center">
        <Filter />
        <span className="text-[14px] text-[#5F6368] font-[500] ml-2">Filter by</span>
      </div>
      <div className="flex w-1/2 justify-end items-center">
        <SortBy />
        <span className="text-[14px] text-[#5F6368] font-[500] ml-2">Sort by</span>
      </div>
    </div>
  </div>


  {/* Courses  */}
  <CoursesMap searchParams={resolvedSearchParams} />

</div>
</main>
     </Suspense>
    </>
  );
}

export default page;
