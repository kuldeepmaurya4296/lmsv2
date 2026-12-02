import React from "react";
import { UserButton } from "@clerk/nextjs";
import FetaLogo from "@/components/FetaLogo";
import StudentEnrollment from '@/components/enrollmentForm/StudentEnrollment'
import { GetAllEnrollmentForm } from "@/utils/EnrollementForm";
async function EnrollmentForm() {
  const result =  await GetAllEnrollmentForm()
  // // console.log("Enrollment Form Result = ", result)
  return (
    <main className="bg-[#f8fafc] flex flex-col justify-center items-center gap-16 ">
      <nav className="flex sticky top-0 bg-white border-gray-200 border-b w-full justify-between items-center px-10 py-4 ">
        <FetaLogo />
        <UserButton />
      </nav>
      <div className="w-full  flex justify-center items-center mb-14">
      <StudentEnrollment/>
      </div>
    </main>
  );
}

export default EnrollmentForm;
