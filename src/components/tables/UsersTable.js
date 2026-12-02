import React from "react";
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
import { Button } from "../ui/button";
import ViewUserDetailsButton from "../buttons/ViewUserDetailsButton";
function UsersTable({ usersData }) {
  // // console.log(usersData[0]);
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Name</TableHead>
          <TableHead>Role</TableHead>
          <TableHead>Courses</TableHead>
          <TableHead>Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {usersData.map((user) => (
          <TableRow key={user._id}>
            <TableCell>
              <div className="flex items-center gap-4">
                <Avatar>
                  <AvatarImage alt="User Avatar" src={user.profilePicture} />
                  <AvatarFallback>{user.name}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-medium">{user.name}</p>
                </div>
              </div>
            </TableCell>
            <TableCell>
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-blue-500" />
                <span className="text-sm text-gray-500 dark:text-gray-400 uppercase">
                  {user.role}
                </span>
              </div>
            </TableCell>
            <TableCell>
              <div className="flex items-center gap-2 flex-wrap">
                {/* {// console.log(usersData[0],"datas")} */}
                {user?.courses?.map((course, index) => (
                  <Badge
                    key={index}
                    className="bg-[#047857] text-white  dark:bg-blue-900 dark:text-blue-400 shadow-md"
                  >
                    {course?.courseTitle}
                  </Badge>
                ))}
              </div>
            </TableCell>
            <TableCell>
              <ViewUserDetailsButton user={user} />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

export default UsersTable;
