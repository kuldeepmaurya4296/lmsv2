import React from "react";
import { Button } from "@/components/ui/button";
import {
  AlertDialogTrigger,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogHeader,
  AlertDialogFooter,
  AlertDialogContent,
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
} from "@/components/ui/alert-dialog";
import { AvatarImage, AvatarFallback, Avatar } from "@/components/ui/avatar";
import { format } from "date-fns";

function ViewUserDetailsButton({ user }) {
  // console.log(user.createdAt);
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant="outline">View Details</Button>
      </AlertDialogTrigger>
      <AlertDialogContent className="sm:max-w-[800px]">
        <AlertDialogHeader>
          <AlertDialogTitle>User Details</AlertDialogTitle>
        </AlertDialogHeader>
        <div className="grid gap-6 p-6">
          <div className="flex items-center gap-4">
            <Avatar>
              <AvatarImage alt="User Avatar" src={user?.profilePicture} />
              <AvatarFallback>{user?.name}</AvatarFallback>
            </Avatar>
            <div className="grid gap-1">
              <h3 className="text-lg font-medium">{user?.name}</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {" "}
                {user?.role}
              </p>
            </div>
          </div>
          <div className="grid gap-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Email:</span>
              <span className="text-sm text-gray-500 dark:text-gray-400">
                {user?.email}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Contact:</span>
              <span className="text-sm text-gray-500 dark:text-gray-400">
                {user?.phone?.length > 0
                  ? user.phone[0]?.phoneNumber
                  : "Phone Number Not Available"}
              </span>
            </div>
          </div>
          <div className="grid gap-2">
            <h4 className="text-sm font-medium">Courses Enrolled:</h4>
            <ul className="grid gap-2">
              {user?.courses?.map((course, index) => (
                <li
                  key={index}
                  className="text-sm text-gray-500 dark:text-gray-400"
                >
                  {course?.courseTitle}
                </li>
              ))}
            </ul>
          </div>
          <div className="grid gap-2">
            <h4 className="text-sm font-medium">Created At</h4>
            <span className="text-sm text-gray-500 dark:text-gray-400 mr-2">
              {format(new Date(user?.createdAt), "MMMM dd, yyyy")}
            </span>
          </div>
        </div>
        <AlertDialogFooter>
          {/* <AlertDialogAction
            variant="destructive"
            className="bg-red-600 hover:bg-red-500"
          >
            Delete User
          </AlertDialogAction> */}
          <div>
            <AlertDialogCancel variant="outline">Close</AlertDialogCancel>
          </div>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

export default ViewUserDetailsButton;
