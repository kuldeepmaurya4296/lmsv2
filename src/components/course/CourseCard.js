import React from "react";
import { Button } from "../ui/button";
import Link from "next/link";

export default function CourseCard({ courseData }) {
  // // console.log(courseData);
  return (
    <div className="bg-white dark:bg-gray-950 rounded-lg shadow overflow-hidden">
      <div className="relative h-48 md:h-64 lg:h-72">
        <img
          alt={courseData.title}
          className="w-full h-full object-cover"
          height="1080"
          src={courseData.imageUrl}
          style={{
            aspectRatio: "16/9",
            objectFit: "cover",
          }}
          width="1920"
        />

        <div className="absolute bottom-0 left-0 bg-gray-900 bg-opacity-50 text-white px-4 py-2 rounded-tr-lg">
          <h3 className="text-lg font-medium">{courseData.title}</h3>
        </div>
      </div>
      <div className="p-4">
        <p className="text-sm text-gray-500 dark:text-gray-400 truncate">
          {courseData.description[0].desc}
        </p>
        <div className="mt-2 flex items-center gap-2">
          {courseData.price.beginner != 0 && (
            <span className="rounded-full bg-green-100 px-2 py-1 text-xs font-medium text-green-800 dark:bg-green-900 dark:text-green-200">
              Basic
            </span>
          )}
          {courseData.price.intermediate != 0 && (
            <span className="rounded-full bg-blue-100 px-2 py-1 text-xs font-medium text-blue-800 dark:bg-blue-900 dark:text-blue-200">
              Intermediate
            </span>
          )}
          {courseData.price.advanced != 0 && (
            <span className="rounded-full bg-orange-100 px-2 py-1 text-xs font-medium text-orange-800 dark:bg-orange-900 dark:text-orange-200">
              Advanced
            </span>
          )}
          <span className="ml-auto text-lg font-bold">
            ₹
            {courseData.price.beginner ||
              courseData.price.intermediate ||
              courseData.price.advanced}
          </span>
        </div>
      </div>
      <div className="border-t dark:border-gray-800 p-4 flex">
        <Button
          className="rounded-md px-4 py-2 font-medium w-full hover:bg-gray-900 hover:text-white"
          size="sm"
          variant="primary"
        >
          Enroll
        </Button>
        <Link href={`/courses/${courseData._id}`} className="w-full">
          <Button
            className="rounded-md px-4 py-2 font-medium w-full hover:bg-gray-900 hover:text-white"
            size="sm"
            variant="primary"
          >
            View More
          </Button>
        </Link>
      </div>
    </div>
  );
}
