import React from "react";
import Image from "next/image";
import { FaLock } from "react-icons/fa";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import Link from "next/link";
import CertificatePreview from "./CertificatePreview";

function CertificatePageCard({
  isCourseCompleted,
  percentageCompleted,
  courseName,
  durationLeft,
  courseId,
  userId,
  certificateId
}) {
  // Convert durationLeft to a string if it's an object
  const durationString = durationLeft && typeof durationLeft === 'object'
    ? `${durationLeft.hours} hours ${durationLeft.minutes} minutes`
    : durationLeft;
  // console.log(certificateId,courseId,"diff")
  return (
    <Link href={isCourseCompleted ? `/certificates/${certificateId}` : "#"} passHref>
      <div
        className={`flex flex-col   p-4 border rounded-lg shadow-md transition-all cursor-pointer ${
          isCourseCompleted ? "bg-white" : "bg-gray-200 opacity-75 relative"
        }`}
      >
        {!isCourseCompleted && (
          <div className="absolute inset-0 flex h-[60%] justify-center items-center ">
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger>
                  <div className="">
                  <FaLock className="text-gray-600 text-6xl" />
                  </div>
                 
                </TooltipTrigger>
                <TooltipContent>
                  <p>
                    Oops! It looks like you have not completed this course yet!{" "}
                    <br />
                    Complete it now to access the Certificate.
                  </p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>
        )}
        <div className="w-full flex justify-center items-center">
        <Image
          src="/certificateTemplate.png" // Placeholder for certificate image
          alt="Certificate Preview"
          width={300}
          height={150}
          className="mb-4 rounded-md shadow-md "
        />
        </div>
        
        <h2 className="text-xl font-bold text-start mb-2">{courseName}</h2>
        {!isCourseCompleted ? (
          <div className="text-start">
            {/* <p className="text-gray-700">Course Incomplete</p> */}
            <p className="text-gray-600">
              Completed: {parseInt(percentageCompleted)}%
            </p>
            <p className="text-gray-600">Duration Left: {durationString}</p>
          </div>
        ) : (
          <p className="text-slate-600 font-semibold">
            Congratulations! You&apos;ve completed the course!
          </p>
        )}
      </div>
    </Link>
  );
}

export default CertificatePageCard;
