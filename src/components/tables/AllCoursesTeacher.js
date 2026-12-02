// import React from "react";
// import { Button } from "@/components/ui/button";

// import {
//   TableHead,
//   TableRow,
//   TableHeader,
//   TableCell,
//   TableBody,
//   Table,
// } from "@/components/ui/table";
// import { AvatarImage, AvatarFallback, Avatar } from "@/components/ui/avatar";
// import { Badge } from "@/components/ui/badge";
// import Link from "next/link";
// import DeleteChapterButton from "../buttons/DeleteChapterButton";
// import DeleteCourseButton from "../buttons/DeleteCourseButton";
// import {
//   deleteCourse,
  // getAllCourses,
//   getTeacherIdByCourseId,
// } from "@/utils/Course";
// import ChapterBadge from "@/components/Badge/ChapterBadge";
// import AssignmentBadge from "@/components/Badge/AssignmentBadge";
// import role from "@/app/(dashboard)/(routes)/tempVariable";

// async function AllCoursesTable({}) {
//   const allCoursesData = await getAllCourses();

//   const teacherData = await Promise.all(
//     allCoursesData.map(async (course) => {
//       const teacherData = await getTeacherIdByCourseId(course._id);
//       return teacherData;
//     })
//   );
//   return (
//     <Table>
//       <TableHeader>
//         <TableRow>
//           <TableHead>Course</TableHead>
//           <TableHead>Instructor</TableHead>
//           <TableHead>Chapters</TableHead>
//           <TableHead>Assignments</TableHead>
//           <TableHead>Actions</TableHead>
//         </TableRow>
//       </TableHeader>
//       <TableBody>
//         {allCoursesData &&
//           allCoursesData.map((course, index) => (
//             <TableRow key={course._id}>
//               <TableCell>
//                 <div className="flex items-center gap-4">
//                   <img
//                     src={course.imageUrl}
//                     className="h-12 w-12 rounded-md "
//                     alt={course.title}
//                   />

//                   <div>
//                     <p className="font-medium">{course.title}</p>
//                     <p className="text-sm text-gray-500 dark:text-gray-400 truncate">
//                       {course.description[0].desc}
//                     </p>
//                   </div>
//                 </div>
//               </TableCell>
//               <TableCell>
//                 <div className="flex items-center gap-2">
//                   <Avatar>
//                     <AvatarImage
//                       alt="Instructor Avatar"
//                       src={
//                         teacherData[index] &&
//                         teacherData[index].map((teacher) => `${teacher.Avatar}`)
//                       }
//                     />
//                     <AvatarFallback>T</AvatarFallback>
//                   </Avatar>
//                   <span className="text-sm text-gray-500 dark:text-gray-400">
//                     {teacherData[index] &&
//                       teacherData[index]
//                         .map(
//                           (teacher) =>
//                             `${teacher.firstName} ${teacher.lastName}`
//                         )
//                         .join(", ")}
//                   </span>
//                 </div>
//               </TableCell>
//               <TableCell>
//                 <div className="flex items-center gap-2">
//                   <ChapterBadge courseId={course._id} />
//                 </div>
//               </TableCell>
//               <TableCell>
//                 <div className="flex items-center gap-2">
//                   <AssignmentBadge courseId={course._id} />
//                 </div>
//               </TableCell>
//               <TableCell>
//                 <div className="flex items-center gap-2">
//                   {role == "admin" && (
//                     <DeleteCourseButton course={course._id} />
//                   )}

//                   <Link
//                     href={`/courses/${course._id}`}
//                     size="sm"
//                     variant="outline"
//                   >
//                     <Button variant="outline">Edit</Button>
//                   </Link>
//                 </div>
//               </TableCell>
//             </TableRow>
//           ))}
//       </TableBody>
//     </Table>
//   );
// }

// export default AllCoursesTable;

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
  getCoursesByTeacherId,
} from "@/utils/Course";
import ChapterBadge from "@/components/Badge/ChapterBadge";
import AssignmentBadge from "@/components/Badge/AssignmentBadge";
import role from "@/app/(dashboard)/(routes)/tempVariable";
import { getCurrentUser } from "@/utils/User";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { FiChevronDown, FiChevronUp } from "react-icons/fi";
import Loader from "../Loader/Loader";
async function AllCoursesTeacher({ }) {
  const userDb = await getCurrentUser();
  const teacherId = await userDb._id;
  const allCoursesData = await getCoursesByTeacherId(teacherId);


  const teacherData = await Promise.all(
    allCoursesData?.data.map(async (course) => {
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
          allCoursesData?.data.map((course, index) => (
            <TableRow key={course._id}>
              <TableCell>
                <Suspense fallback={<div className="flex flex-col items-center justify-center h-screen">
    <Loader/>
          </div>}>
                <div className="flex flex-col lg:flex-row  gap-2">
                  <img
                    src={course.imageUrl}
                    className="h-12 w-12 rounded-md "
                    alt={course.title}
                  />
                  <div>
                    <p className="font-medium">{course.title}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {course.description[0].desc.split(" ").length > 10
                        ? `${course.description[0].desc.split(" ").slice(0, 10).join(" ")}...`
                        : course.description[0].desc}
                    </p>

                  </div>
                </div>
                </Suspense>
              </TableCell>
              <TableCell>
                <Suspense fallback={<div className="flex flex-col items-center justify-center h-screen">
    <Loader/>
          </div>}>
                <div className="flex flex-col gap-2">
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

                </div>
                </Suspense>
              </TableCell>
              <TableCell>
                <ChapterBadge courseId={course._id} />
              </TableCell>
              <TableCell>
                <AssignmentBadge courseId={course._id} />
              </TableCell>
              <TableCell>
                <div className="flex items-center gap-2">
                  {role === "admin" && (
                    <DeleteCourseButton course={course._id} />
                  )}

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

export default AllCoursesTeacher;
