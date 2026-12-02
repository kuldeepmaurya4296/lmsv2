import React, { Suspense } from "react";
import { Button } from "@/components/ui/button";
import {
  TableHead,
  TableRow,
  TableHeader,
  TableCell,
  TableBody,
  Table,
} from "@/components/ui/table";
import { AvatarImage, AvatarFallback, Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import DeleteChapterButton from "../buttons/DeleteChapterButton";
import DeleteCourseButton from "../buttons/DeleteCourseButton";
import {
  deleteCourse,
  getAllCourses,
  getTeacherIdByCourseId,
} from "@/utils/Course";
import ChapterBadge from "@/components/Badge/ChapterBadge";
import AssignmentBadge from "@/components/Badge/AssignmentBadge";
import role from "@/app/(dashboard)/(routes)/tempVariable";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { FiChevronDown, FiChevronUp } from "react-icons/fi";

function SkeletonTable() {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Course</TableHead>
          <TableHead>Instructor</TableHead>
          <TableHead>Chapters</TableHead>
          <TableHead>Assignments</TableHead>
          <TableHead>Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {[...Array(5)].map((_, index) => (
          <TableRow key={index}>
            <TableCell>
              <div className="flex flex-col lg:flex-row animate-pulse gap-2">
                <div className="h-12 w-12 rounded-md bg-gray-200"></div>
                <div className="w-64">
                  <div className="h-4 w-full mb-2 bg-gray-200 rounded-md"></div>
                  <div className="h-3 w-full bg-gray-200 rounded-md"></div>
                </div>
              </div>
            </TableCell>
            <TableCell>
              <div className="flex flex-col gap-2 animate-pulse">
                <div className="flex items-center gap-2">
                  <div className="h-8 w-8 rounded-full bg-gray-200"></div>
                  <div className="h-3 w-20 bg-gray-200 rounded-md"></div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-8 w-8 rounded-full bg-gray-200"></div>
                  <div className="h-3 w-20 bg-gray-200 rounded-md"></div>
                </div>
              </div>
            </TableCell>
            <TableCell>
              <div className="h-4 w-16 bg-gray-200 rounded-md animate-pulse"></div>
            </TableCell>
            <TableCell>
              <div className="h-4 w-16 bg-gray-200 rounded-md animate-pulse"></div>
            </TableCell>
            <TableCell>
              <div className="flex items-center gap-2 animate-pulse">
                <div className="h-8 w-20 bg-gray-200 rounded-md"></div>
                <div className="h-8 w-20 bg-gray-200 rounded-md"></div>
              </div>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

async function AllCoursesTable() {
  const allCoursesData = await getAllCourses();

  const teacherData = await Promise.all(
    allCoursesData.map(async (course) => {
      const teacherData = await getTeacherIdByCourseId(course._id);
      return teacherData;
    })
  );

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Course</TableHead>
          <TableHead>Instructor</TableHead>
          <TableHead>Chapters</TableHead>
          <TableHead>Assignments</TableHead>
          <TableHead>Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {allCoursesData &&
          allCoursesData.map((course, index) => (
            <TableRow key={course._id}>
              <TableCell>
                <div className="flex flex-col lg:flex-row  gap-2">
                  <img
                    src={course.imageUrl}
                    className="h-12 w-12 rounded-md "
                    alt={course.title}
                  />
                  <div className="w-64">
                    <p className="font-medium">{course.title}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400 truncate	">
                      {course.description[0].desc}
                    </p>
                  </div>
                </div>
              </TableCell>

              <TableCell>
                <Collapsible>
                  <CollapsibleTrigger className="flex items-center gap-2">
                    <Avatar>
                      <AvatarImage
                        alt="Instructor Avatar"
                        src={
                          teacherData[index] && teacherData[index][0]?.Avatar
                        }
                      />
                      <AvatarFallback>T</AvatarFallback>
                    </Avatar>
                    <span className="text-sm text-gray-500 dark:text-gray-400">
                      {teacherData[index] && teacherData[index][0]
                        ? `${teacherData[index][0].firstName} ${teacherData[index][0].lastName}`
                        : "No Teacher Available"}
                    </span>
                    <span className="ml-auto">
                      <FiChevronDown className="transition-transform duration-200" />
                    </span>
                  </CollapsibleTrigger>
                  <CollapsibleContent>
                    <div className="flex flex-col pt-4 gap-2">
                      {teacherData[index] &&
                        teacherData[index].slice(1).map((teacher, idx) => (
                          <div key={idx} className="flex items-center gap-2">
                            <Avatar>
                              <AvatarImage
                                alt="Instructor Avatar"
                                src={teacher.Avatar}
                              />
                              <AvatarFallback>T</AvatarFallback>
                            </Avatar>
                            <span className="text-sm text-gray-500 dark:text-gray-400">
                              {`${teacher.firstName} ${teacher.lastName}`}
                            </span>
                          </div>
                        ))}
                    </div>
                  </CollapsibleContent>
                </Collapsible>
              </TableCell>

              <TableCell>
                <ChapterBadge courseId={course._id} />
              </TableCell>
              <TableCell>
                <AssignmentBadge courseId={course._id} />
              </TableCell>
              <TableCell>
                <div className="flex items-center gap-2">
                  {/* {role === "admin" && (
                    <DeleteCourseButton course={course._id} />
                  )} */}

                  <Link
                    href={`/courses/${course._id}`}
                    size="sm"
                    variant="outline"
                  >
                    <Button variant="outline">Edit</Button>
                  </Link>
                </div>
              </TableCell>
            </TableRow>
          ))}
      </TableBody>
    </Table>
  );
}

const CourseTable = () => {
  return (
    <Suspense fallback={<SkeletonTable />}>
      <AllCoursesTable />
    </Suspense>
  );
};

export default CourseTable;
