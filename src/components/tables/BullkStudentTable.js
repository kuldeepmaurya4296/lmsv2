"use client";
import React, { useState } from "react";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Checkbox } from "@/components/ui/checkbox";
import { MdDelete, MdEditSquare } from "react-icons/md";
import { toast } from "../ui/use-toast";

function BullkStudentTable({
  studentData,
  onSelectStudent,
  onSelectAll,
  onRemoveStudents,
  selectedStudents,
  selectAll,
}) {
  const [isEditing, setIsEditing] = useState(false);
  const toggleEditingMode = () => {
    setIsEditing((prevState) => {
      const newState = !prevState;
      toast({
        title: newState
          ? "Student Enrollment Table Editing mode is ON!!"
          : "Student Enrollment Table Editing mode is OFF!!",
        variant: newState ? "default" : "destructive",
      });
      return newState;
    });
  };

  return (
    <Table className=' overflow-x-auto overflow-y-auto w-full'>
      <TableHeader>
        <TableRow>
          <TableHead className="">Name</TableHead>
          <TableHead>Phone No.</TableHead>
          <TableHead>
            <div className="flex gap-2 text-xl  items-center  ">
              {isEditing && (
                <Checkbox
                  checked={selectAll}
                  onCheckedChange={onSelectAll}
                  aria-label="Select all students"
                />
              )}
              <button
                type="button"
                onClick={onRemoveStudents}
                aria-label="Remove selected students"
                className="p-1 rounded hover:bg-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <MdDelete aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={toggleEditingMode}
                aria-label={isEditing ? "Exit edit mode" : "Edit student selection"}
                aria-pressed={isEditing}
                className="p-1 rounded hover:bg-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <MdEditSquare aria-hidden="true" />
              </button>
            </div>
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {studentData &&
          studentData.map((student) => (
            <TableRow key={student.phone}>
              <TableCell className="font-medium">{student.name}</TableCell>
              <TableCell>{student.phone}</TableCell>
              <TableCell>
                {isEditing && (
                  <div className="flex gap-2 text-xl  items-center  ">
                    <Checkbox
                      checked={student.isSelected}
                      onCheckedChange={() => onSelectStudent(student)}
                      aria-label={`Select ${student.name}`}
                    />
                  </div>
                )}
              </TableCell>
            </TableRow>
          ))}
      </TableBody>
    </Table>
  );
}

export default BullkStudentTable;
