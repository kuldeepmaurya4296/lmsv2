import React from "react";
import { getClerkUserSafe } from "@/lib/clerkSafe";

import {
  TableHead,
  TableRow,
  TableHeader,
  TableCell,
  TableBody,
  Table,
} from "@/components/ui/table";
import RemoveAssignedTeachers from "../buttons/RemoveAssignedTeachers";
import { clerkClient } from "@clerk/nextjs/server";
import { getCourseById } from "@/utils/Course";
import { getAllTeachers } from "@/utils/User";
import role from "@/app/(dashboard)/(routes)/tempVariable";
export const revalidate = 1;

export default async function AssignedTeachersTable({ courseId }) {
  const courseData = await getCourseById(courseId);
  const allTeachers = await getAllTeachers();
  const assignedTeachersData = await Promise.all(
    allTeachers
      .filter((teacher) => {
        const teacherIdString = teacher._id.toString(); // Convert ObjectID to string
        const courseTeacherIdsStrings = courseData.teacherId.map((id) =>
          id.toString()
        ); // Convert all course teacher IDs to strings
        // // console.log("Teacher ID:", teacherIdString);
        // // console.log("Course Teacher IDs:", courseTeacherIdsStrings);
        return courseTeacherIdsStrings.includes(teacherIdString);
      })
      .map(async (teacher) => {
        const userData = await getClerkUserSafe(teacher.userId);
        return {
          _id: teacher._id,
          role: teacher.role,
          createdAt: teacher.createdAt,
          updatedAt: teacher.updatedAt,
          name: userData.firstName + " " + userData.lastName,
          email: userData.emailAddresses[0].emailAddress,
          profilePicture: userData.imageUrl,
        };
      })
  );

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Image</TableHead>
          <TableHead>Name</TableHead>
          <TableHead>Email</TableHead>
          {role == "admin" && <TableHead>Actions</TableHead>}
        </TableRow>
      </TableHeader>
      <TableBody>
        {assignedTeachersData.map((teacherData) => (
          <TableRow key={teacherData._id}>
            <TableCell>
              <img
                alt={teacherData.name}
                className="rounded-full"
                height={40}
                src={teacherData.profilePicture}
                style={{
                  aspectRatio: "40/40",
                  objectFit: "cover",
                }}
                width={40}
              />
            </TableCell>
            <TableCell>{teacherData.name}</TableCell>
            <TableCell>{teacherData.email}</TableCell>
            <TableCell>
              {role == "admin" && (
                <RemoveAssignedTeachers
                  teacherId={teacherData._id}
                  courseId={courseId}
                />
              )}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
