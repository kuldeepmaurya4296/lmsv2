import React, { Suspense } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import CertificatePageCard from '@/components/certificates/CertificatePageCard'
import { getCurrentUser } from "../utils/User";
import { fetchCertificatesByUserId } from "@/utils/Certificate";
async function StudentCertificatePage() {
  const userDb = await getCurrentUser();

  const studentEnrolledCoursesData = await fetchCertificatesByUserId(userDb?._id)
  // console.log(studentEnrolledCoursesData)
  return (
    <main className="flex-1 p-6 md:p-8 bg-[#f8fafc] min-h-screen">
      <div className="grid gap-8">
        <div>
          <h1 className="text-2xl font-bold">Certificates</h1>
          <p className="text-gray-500 dark:text-gray-400">
            Following are the Courses you are currently enrolled in.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2  lg:grid-cols-4 gap-6">
          <Suspense fallback={<div>loading...</div>}>

            {studentEnrolledCoursesData.data?.map((course, index) =>

              <CertificatePageCard key={index} certificateId={course?._id} courseId={course.courseId?._id} courseName={course.courseId?.title} durationLeft={course.durationLeft} isCourseCompleted={course.isCourseCompleted} percentageCompleted={course.completionPercentage} userId={course?.userId}/>
            )}
          </Suspense>

        </div>
      </div>
    </main>
  );
}

export default StudentCertificatePage;


