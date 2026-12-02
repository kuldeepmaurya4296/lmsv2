"use client";
import Image from "next/image";
import React, { useState } from "react";
import DisplayStarRating from "@/components/DisplayStarRating";
import "@/app/globals.css";
import Popup from "@/components/ui/Popup";
import { ThreeDots } from "@/app/icons";
import roboto from "../../../../font";

function CoursesCard({ course }) {
  const [isOpen, setIsOpen] = useState(false);

  // console.log(course)
  // Generate a random rating between 4 and 5
  // const rating = (Math.random() * (5 - 4) + 4).toFixed(1);

  const handleOpen = () => {
    setIsOpen(true);
  };

  const handleClose = () => {
    setIsOpen(false);
  };

  return (
    <>
      <div
        id={course._id}
        className="rounded-[5.94px] bg-white p-5 flex flex-col cursor-pointer"
        style={{ boxShadow: "0 2px 2px rgba(104, 104, 104, 0.25)" }}
        onClick={handleOpen}
      >
        <Image
          src={course.imageUrl}
          width={276}
          height={179}
          alt="course image"
          layout="responsive"
          className="rounded-[10px] object-cover"
        />
        <div
          className={`${roboto.className} text-[20px] font-[400] leading-[22px] mt-3`}
        >
          {course.title}
        </div>
        <div
          className={`${roboto.className} text-[13px] font-[400] leading-[18px] text-[#5A5A5A] mt-3 line-clamp-2`}
        >
          {course?.description[0]?.desc}
        </div>
        <div className="flex relative justify-between mt-5 items-center">
          <DisplayStarRating rating={Number(course?.averageRating)} />
          <ThreeDots onClick={handleOpen} />
        </div>
      </div>
      <Popup isOpen={isOpen} onClose={handleClose} courseData={course} />
    </>
  );
}

export default CoursesCard;
