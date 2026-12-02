import React, { Suspense } from "react";
import HashLoader from "react-spinners/HashLoader";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenuTrigger,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuItem,
  DropdownMenuContent,
  DropdownMenu,
} from "@/components/ui/dropdown-menu";
import {
  CardTitle,
  CardDescription,
  CardHeader,
  CardContent,
  Card,
} from "@/components/ui/card";
import {
  DialogTrigger,
  DialogTitle,
  DialogDescription,
  DialogHeader,
  DialogFooter,
  DialogContent,
  Dialog,
} from "@/components/ui/dialog";
import {
  countChaptersAndAssignmentsByTeacher,
  getApprovedorRejectedRequestsWithTitles,
  getNumberOfStudentsByTeacherId,
} from "@/utils/Course";
import { getCurrentUser } from "@/utils/User";
import { getAllCoursesByTeacherId } from "../utils/Course";
import { CheckCircledIcon, CrossCircledIcon } from "@radix-ui/react-icons";
import { FaExclamationCircle } from "react-icons/fa";
import Loader from '@/components/Loader/Loader'
export default async function TeacherHome() {
  return <>
  <Suspense fallback={<div className="flex flex-col items-center justify-center h-screen">
    <Loader/>
          </div>}>
    <TeacherHomeSuspanse />
  </Suspense>
  </>
}

async function TeacherHomeSuspanse(){
  const userDb = await getCurrentUser();
  const teacherId = await userDb._id;
  const Noofstudents = await getNumberOfStudentsByTeacherId(teacherId);
  const course = await getAllCoursesByTeacherId(teacherId);
  const ChapterAssigment = await countChaptersAndAssignmentsByTeacher(
    teacherId
  );

  const requests = await getApprovedorRejectedRequestsWithTitles(teacherId);
  (requests);

  return (
    <main className="flex-1 md:p-8 bg-[#f8fafc] min-h-screen pl-6 pr-6 pt-6 pb-6">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="bg-[#047857] ">
          <CardHeader className="pb-4">
            <CardTitle className="text-white">Assignments</CardTitle>
            <CardDescription className="text-white">
              No of Assignments You have published in courses you manage{" "}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <h3 className="text-4xl font-bold text-white">
                {ChapterAssigment?.assignmentCount}
              </h3>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-[#047857] text-white">
          <CardHeader className="pb-4">
            <CardTitle>Chapters</CardTitle>
            <CardDescription className="text-white">
              No of Chapters You have published in courses you manage{" "}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <h3 className="text-4xl font-bold">
                {ChapterAssigment?.chapterCount}
              </h3>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-[#047857] ">
          <CardHeader className="pb-4">
            <CardTitle className="text-white">Students</CardTitle>
            <CardDescription className="text-white">
              No of students enrolled in the courses you manage.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <h3 className="text-4xl font-bold text-white">
                {Noofstudents?.data}
              </h3>
            </div>
          </CardContent>
        </Card>
      </div>
      <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="pb-4">
            <CardTitle>Manage Courses</CardTitle>
            <CardDescription>
              Create, update, and manage your courses.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4">
              {course.slice(0, 3).map((course, index) => (
                <div
                  key={index}
                  className="grid grid-cols-[64px_1fr] items-start gap-4"
                >
                  <img
                    alt="Course thumbnail"
                    className="rounded-md object-cover"
                    height="64"
                    src={course?.imageUrl}
                    style={{
                      aspectRatio: "64/64",
                      objectFit: "cover",
                    }}
                    width="64"
                  />
                  <div>
                    <p className="font-medium">{course.title} </p>
                    <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-1">
                      {course.description[0].desc}{" "}
                    </p>
                    <Link href={`/courses/${course._id}`}>
                      <div className="mt-2 flex gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          className="bg-[#047857] text-white shadow-md"
                        >
                          Manage
                        </Button>
                      </div>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-4">
            <CardTitle>Requests Updates</CardTitle>
            <CardDescription>
              Updates of the Requests you raised in courses.{" "}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4">
              {requests
                .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt)) // Sort by updatedAt
                .slice(0, 3) // Get the latest 3 requests
                .map((request, index) => {
                  let message;
                  let statusColor;
                  let statusIcon;

                  // Construct the message based on the request type and status
                  if (request.type === "Chapter") {
                    message = `Changes in "${request.chapterTitle}" of "${
                      request.courseTitle
                    }" have been ${request.status.toLowerCase()}.`;
                  } else if (request.type === "Assignment") {
                    message = `Changes in the assignment "${
                      request.assignmentTitle || "Untitled"
                    }" of "${
                      request.courseTitle
                    }" have been ${request.status.toLowerCase()}.`;
                  } else if (request.type === "Course") {
                    message = `Changes in the course "${
                      request.courseTitle
                    }" have been ${request.status.toLowerCase()}.`;
                  }

                  // Set color scheme and icon based on status
                  switch (request.status) {
                    case "Approved":
                      statusColor = "text-green-500";
                      statusIcon = <CheckCircledIcon className="h-5 w-5" />;
                      break;
                    case "Rejected":
                      statusColor = "text-red-500";
                      statusIcon = <CrossCircledIcon className="h-5 w-5" />;
                      break;
                    case "Pending":
                    default:
                      statusColor = "text-yellow-500";
                      statusIcon = <FaExclamationCircle className="h-5 w-5" />;
                      break;
                  }

                  return (
                    <div
                      key={index}
                      className={`p-4 border rounded-lg shadow-md bg-white ${statusColor} transition duration-300 hover:shadow-lg`}
                    >
                      <div className="grid grid-cols-[25px_1fr] items-start gap-4">
                        {statusIcon}
                        <div>
                          <p className={`font-medium ${statusColor}`}>
                            {message}
                          </p>
                          <p className="text-sm text-gray-500 dark:text-gray-400">
                            {request.review}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}

function MegaphoneIcon(props) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m3 11 18-5v12L3 14v-3z" />
      <path d="M11.6 16.8a3 3 0 1 1-5.8-1.6" />
    </svg>
  );
}
