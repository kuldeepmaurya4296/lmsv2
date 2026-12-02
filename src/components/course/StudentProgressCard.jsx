import React, { Suspense } from "react";
import { getClerkUserSafe } from "@/lib/clerkSafe";
import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { ScrollArea } from "@/components/ui/scroll-area";
import { getEnrolledStudentsByCourse } from "@/utils/User";
import { clerkClient } from "@clerk/nextjs/server";
import { completionProgress } from "@/utils/Course";
import Loader from "@/components/Loader/Loader";

export default async function StudentProgressCard({ courseId }) {
  try {
    // Step 1: Fetch enrolled students based on courseId
    const enrolledStudentData = await getEnrolledStudentsByCourse(courseId);

    // Step 2: Fetch Clerk user data for each enrolled student
    const userDataArray = await Promise.all(
      enrolledStudentData.map(async (student) => {
        try {
          const user = await getClerkUserSafe(student.userId);
          return {
            id: user.id,
            name: `${user.firstName} ${user.lastName}`.trim(),
            profilePicture: user.imageUrl,
            userId:student?._id
          };
        } catch (error) {
          console.error(
            `Error fetching user data for userId: ${student.userId}`,
            error
          );
          return null; // Skip this user if there's an error
        }
      })
    );

    // Filter out any `null` values
    const validUserData = userDataArray.filter((user) => user !== null);

    // Step 3: Fetch completion data for each user in the course
    const studentsWithProgress = await Promise.all(
      validUserData.map(async (user) => {
        try {
          const progress = await completionProgress(user.userId, courseId);
          return {
            ...user,
            progress: progress?.completionPercentage?.toFixed(2) || 0, // Default to 0% if no progress is found
          };
        } catch (error) {
          console.error(
            `Error fetching completion data for userId: ${user.id}`,
            error
          );
          return null; // Skip this user if there's an error
        }
      })
    );

    // Filter out any `null` values from the progress data
    const validStudents = studentsWithProgress.filter(
      (student) => student !== null
    );

    // Step 4: Sort the students by their progress in ascending order
    const sortedStudents = validStudents.sort(
      (a, b) => a.progress - b.progress
    );

    // Log the combined and sorted data
    // // console.log("Enrolled Students with Sorted Progress Data:", sortedStudents);

    return (
      <Card className="col-span-1">
        <CardHeader>
          <CardTitle>Student Progress</CardTitle>
        </CardHeader>
        <CardContent>
          <Suspense fallback={<Loader />}>
          <ScrollArea className="h-[300px] pr-4">
            {sortedStudents.map((student) => (
              <div
                key={student.id}
                className="flex items-center space-x-4 mb-4"
              >
                <Image
                  src={student.profilePicture}
                  alt={`${student.name}'s profile`}
                  width={40}
                  height={40}
                  className="rounded-full"
                />
                <div className="flex-1">
                  <p className="text-sm font-medium">{student.name}</p>
                  <div className="flex items-center space-x-2">
                    <Progress
                      value={student.progress}
                      className="w-full"
                    />
                    <span className="text-sm font-medium">
                      {student.progress}%
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </ScrollArea>
          </Suspense>
        </CardContent>
      </Card>
    );
  } catch (err) {
    console.error("Error in StudentProgressCard:", err);
    return null;
  }
}
