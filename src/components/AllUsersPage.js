import React, { Suspense } from "react";
import { getClerkUserSafe } from "@/lib/clerkSafe";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import UsersTable from "./tables/UsersTable";
import CreateNewTeacherButton from "./buttons/CreateNewTeacherButton";
import { getAllUsers } from "@/utils/User";
import { clerkClient } from "@clerk/nextjs/server";
import { UserCoursesbyUserId } from "@/utils/Course";
import { CourseFilter } from '@/components/course-filter'
import Loader from "./Loader/Loader";

export default async function AllUsersPage({ searchParams }) {
  const query = searchParams.query || "all";
  const page = Number(searchParams.page) || 1;
  const course = searchParams.course || "";
  const reset = searchParams.reset === "true"; // Check if reset is triggered from the query params.

  const { users, totalCount } = await getAllUsers(query, page, course);
  const allUsersData = await Promise.all(
    users.map(async (user) => {
      if (user.userId.includes("@")) {
        return {
          _id: user._id,
          role: user.role,
          createdAt: user.createdAt,
          updatedAt: user.updatedAt,
          name: user.userId,
          email: "",
          profilePicture: "/placeholder-user.jpg",
        };
      } else {
        try {
          const userData = await getClerkUserSafe(user.userId);
          const courses = await UserCoursesbyUserId(user._id);

          // Ensure emailAddresses is not empty before accessing the first email
          const email = (userData.emailAddresses && userData.emailAddresses[0]) ? userData.emailAddresses[0].emailAddress : "";

          return {
            _id: user._id,
            userId: userData.id,
            role: user.role,
            createdAt: user.createdAt,
            updatedAt: user.updatedAt,
            name: `${userData.firstName} ${userData.lastName}`,
            email: email,
            profilePicture: userData.imageUrl || "/placeholder-user.jpg",
            phone: userData.phoneNumbers || [],
            courses: courses
          };
        } catch (error) {
          console.error(`Error fetching user data for ${user.userId}:`, error);
          return {
            _id: user._id,
            role: user.role,
            createdAt: user.createdAt,
            updatedAt: user.updatedAt,
            name: "User Data Not Available",
            email: "",
            profilePicture: "/placeholder-user.jpg",
            phone: "",
            courses: []
          };
        }
      }
    })
  );

  const totalPages = Math.ceil(totalCount / 10);

  const createQueryString = (name, value) => {
    const params = new URLSearchParams(searchParams);
    params.set(name, value);
    return params.toString();
  };

  return (
    <main className="flex-1 p-4 md:p-8 bg-[#f8fafc] min-h-screen">
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
      <h1 className="text-2xl font-bold">Users</h1>
      <CreateNewTeacherButton />
    </div>
    
    {/* Responsive filter sections */}
    <div className="flex flex-col gap-4 mb-4 sm:flex-row sm:items-center sm:justify-between">
      {/* Role filters */}
      <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-row sm:items-center sm:gap-4 sm:flex-wrap">
        <Link href={`/users?${createQueryString('query', 'all')}`}>
          <Button
            className="w-full sm:w-auto"
            size="sm"
            variant={query === "all" ? "secondary" : "outline"}
          >
            All
          </Button>
        </Link>
        <Link href={`/users?${createQueryString('query', 'teachers')}`}>
          <Button
            className="w-full sm:w-auto"
            size="sm"
            variant={query === "teachers" ? "secondary" : "outline"}
          >
            Teachers
          </Button>
        </Link>
        <Link href={`/users?${createQueryString('query', 'students')}`}>
          <Button
            className="w-full sm:w-auto"
            size="sm"
            variant={query === "students" ? "secondary" : "outline"}
          >
            Students
          </Button>
        </Link>
        <Link href={`/users?${createQueryString('query', 'admins')}`}>
          <Button
            className="w-full sm:w-auto"
            size="sm"
            variant={query === "admins" ? "secondary" : "outline"}
          >
            Admins
          </Button>
        </Link>
        <Link href={`/users?${createQueryString('query', 'latest')}`}>
          <Button
            className="w-full sm:w-auto"
            size="sm"
            variant={query === "latest" ? "secondary" : "outline"}
          >
            Latest
          </Button>
        </Link>
      </div>

      {/* Course filter and clear buttons */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-4">
        <CourseFilter reset={reset} />
        <Link href="/users?query=all&page=1&reset=true" className="w-full sm:w-auto">
          <Button variant="outline" size="sm" className="w-full sm:w-auto">
            Clear Filters
          </Button>
        </Link>
      </div>
    </div>

    {/* Rest of the component remains the same */}
    <Suspense fallback={<div className="flex flex-col items-center justify-center h-screen">
    <Loader/>
          </div>}>
    <div className="w-full border rounded-lg overflow-auto">
      <UsersTable usersData={allUsersData} />
    </div>
    </Suspense>

    <div className="flex justify-center mt-6">
      <Pagination>
        <PaginationContent>
          <PaginationItem>
            {page > 1 ? (
              <PaginationPrevious
                href={`/users?${createQueryString('page', (page - 1).toString())}`}
              />
            ) : (
              <span className="text-gray-400">Previous</span>
            )}
          </PaginationItem>
          <p className="text-muted-foreground font-medium">
            {page} of {totalPages}
          </p>
          <PaginationItem>
            {page < totalPages ? (
              <PaginationNext
                href={`/users?${createQueryString('page', (page + 1).toString())}`}
              />
            ) : (
              <span className="text-gray-400">Next</span>
            )}
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </div>
  </main>

  );
}

function FilterIcon(props) {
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
      <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
    </svg>
  );
}

