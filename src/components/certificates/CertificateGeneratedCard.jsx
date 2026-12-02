import Image from "next/image";
import React from "react";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import { Button } from "@/components/ui/button";
import { FaLock } from "react-icons/fa";
import Link from "next/link";

function CertificateGeneratedCard({
  isCourseCompleted,
  percentageCompleted,
  courseName,
  durationLeft,
  courseId,
}) {
  console.log(durationLeft,"durAR")
  return (
    <HoverCard>
      <HoverCardTrigger asChild>
        <div
          className={`flex p-1 mt-2 rounded relative bg-white cursor-pointer ${
            !isCourseCompleted ? "opacity-50" : ""
          }`}
          style={{ boxShadow: "0 2px 2px rgba(104, 104, 104, 0.25)" }}
        >
          {!isCourseCompleted && (
            <div className="absolute top-0 left-0 right-0 bottom-0 flex items-center justify-center">
              <FaLock className="text-gray-500 text-3xl" />
            </div>
          )}
          <Image
            src="/certificateTemplate.png"
            alt="adminHome.png"
            width={118}
            height={64}
            layout="responsive"
            className="w-full h-full max-w-[118px] max-h-[64px] rounded-[5px]"
          />
          <div className="ml-4">
            <p className="text-[15px] font-[500] text-black">{courseName}</p>
            <span className="text-[#545151] text-[11.36px] font-[400]">
              Course Duration Left - {durationLeft} Hrs
            </span>
          </div>
        </div>
      </HoverCardTrigger>
      <HoverCardContent>
        {isCourseCompleted ? (
          <>
            <Image
              src="/certificateTemplate.png" // Placeholder for certificate image
              alt="Certificate Preview"
              width={200}
              height={100}
              className="mb-2"
            />
            <p className="text-center">
              <Link href={`/certificates/${courseId}`}> Click here</Link> to
              access your certificate!
              <br />
              It can also be found later in the <Link href={"/certificates"}>certificate</Link> tab.
            </p>
          </>
        ) : (
          <p className="text-center">
            You&apos;ve completed only {percentageCompleted}% of the course! 🎉
            <br />
            Complete the whole course to unlock your certificate!
          </p>
        )}
      </HoverCardContent>
    </HoverCard>
  );
}

export default CertificateGeneratedCard;
