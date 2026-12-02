import React, { Suspense } from "react";
import { getClerkUserSafe } from "@/lib/clerkSafe";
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
import { BadgeIcon } from "@/app/icons";
import { Button } from "@/components/ui/button";
import { clerkClient } from "@clerk/nextjs/server";
import Link from "next/link";
import Pagination from "./Pagination";
import { fetchAllCertificates } from "@/utils/Certificate";
import { format } from "date-fns"; // Import the format function from date-fns
import Loader from "@/components/Loader/Loader";
import course from "@/app/(dashboard)/(routes)/courses/page";

async function AllCertificatesTable({ searchQuery }) {
  const certificatesData = await fetchAllCertificates({
    searchQuery: searchQuery?.query || "",
    page: searchQuery?.page || 1,
  });
  console.log(searchQuery);
  const certificatesDataWithUsersDetails = await Promise.all(
    certificatesData.data.map(async (data) => {
      let userDetails;
      try {
        userDetails = await getClerkUserSafe(data.userId.userId);
      } catch (error) {
        console.error(
          "Error fetching user details for userId:",
          data.userId.userId,
          error
        );
        return { ...data, userDetails: null }; // Return userDetails as null if not found
      }

      return { ...data, userDetails }; // Combine certificate data with user details
    })
  );
  console.log(certificatesData.pagination);

  if (certificatesDataWithUsersDetails.length === 0) {
    return <p>No certificates found. Please try a different search term.</p>;
  }
console.log(certificatesDataWithUsersDetails)
  return (
    <>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Student Name</TableHead>
            <TableHead>Certificate</TableHead>
            <TableHead>Completed On</TableHead>
            <TableHead>Level</TableHead>
            <TableHead>Course</TableHead>
            <TableHead>Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <Suspense fallback={<div className="flex flex-col items-center justify-center h-screen">
    <Loader/>
          </div>}>
          {certificatesDataWithUsersDetails.map((courseData, index) => (
            <TableRow key={index}>
              <TableCell>
                <div className="flex items-center gap-4">
                  <Avatar className="w-8 h-8 border">
                    <AvatarImage
                      alt="@username"
                      src={courseData.userDetails.imageUrl}
                    />
                    <AvatarFallback>JD</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium">
                      {courseData.userDetails.firstName +
                        " " +
                        courseData.userDetails.lastName}
                    </p>
                  </div>
                </div>
              </TableCell>
              <TableCell>
                <div className="flex items-center gap-4">
                  <BadgeIcon className="h-6 w-6 text-gray-500 dark:text-gray-400" />
                  <div>
                    <p className="font-medium">{courseData.courseId?.title}</p>
                  </div>
                </div>
              </TableCell>
              <TableCell>
                <p className="text-gray-500 dark:text-gray-400 text-sm">
                  {courseData.completedOn
                    ? format(new Date(courseData.completedOn), "MMMM dd, yyyy")
                    : "Oops it looks like there was a problem finding the date!"}
                </p>
              </TableCell>
              <TableCell>
                <Badge
                  className="text-white px-2 py-1 bg-[#047857] hover:bg-[#047857] border border-gray-100 rounded-md dark:bg-gray-700 dark:text-gray-200"
                  variant="secondary"
                >
                  {courseData.tierType}
                </Badge>
              </TableCell>
              <TableCell>
                <Badge
                  className="bg-[#01A14A] px-2 py-1 rounded-md text-white dark:bg-blue-700 dark:text-blue-200"
                  variant="primary"
                >
                  {courseData.courseId?.title}
                </Badge>
              </TableCell>
              <TableCell>
                <Link href={`/certificates/${courseData._id}`}>
                  <Button size="sm" variant="outline">
                    View
                  </Button>
                </Link>
              </TableCell>
            </TableRow>
          ))}
          </Suspense>
        </TableBody>
      </Table>
      <>
        <Pagination
          currentPage={certificatesData.pagination.currentPage}
          totalPages={certificatesData.pagination.totalPages}
        />
      </>
    </>
  );
}

export default AllCertificatesTable;
