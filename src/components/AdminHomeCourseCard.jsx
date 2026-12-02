import React from "react";
import Image from "next/image";
import { Card } from "@/components/ui/card";
import Link from "next/link";

const AdminHomeCourseCard = ({ course, index }) => {
  // // console.log(course);

  // Function to render stars based on average rating
  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <svg
          key={i}
          width="21"
          height="19"
          viewBox="0 0 21 19"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M10.5 0L12.8574 7.25532H20.4861L14.3143 11.7394L16.6717 18.9947L10.5 14.5106L4.32825 18.9947L6.68565 11.7394L0.513906 7.25532H8.1426L10.5 0Z"
            fill={i <= rating ? "#047857" : "#E0E0E0"} // Change color based on rating
          />
        </svg>
      );
    }
    return stars;
  };

  return (
    <Link href={`/courses/${course._id}`} className="">
      <Card className="p-2 flex justify-center items-center flex-col gap-4 shadow-md bg-[#ecfdf5]">
        <Image
          src={course.imageUrl}
          alt={course.title}
          width={251}
          height={119}
          className="md:w-[188px] h-[119px] w-[251px] rounded-3xl"
        />
        <h2 className="text-[0.928125rem] -mt-1 md:text-center text-start font-[400]">
          {course.title}
        </h2>
        <div className="flex items-center gap-2 -mt-2">
          {renderStars(course.averageRating)}
        </div>
        <p className="text-[0.928125rem] w-[126px] text-center">
          Ranked No. {index} in{" "}
          <span className="text-[#047857]">{course.category?.title || "General"}</span>
        </p>
      </Card>
    </Link>
  );
};

export default AdminHomeCourseCard;
