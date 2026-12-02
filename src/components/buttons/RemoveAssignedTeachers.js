"use client";
import React, { useState } from "react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "../ui/tooltip";
import { Button } from "../ui/button";
import { TrashIcon } from "@radix-ui/react-icons";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { removeTeacherFromCourse } from "@/utils/Course";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

function RemoveAssignedTeachers({ teacherId, courseId }) {
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(false);

  const handleRemoveTeacher = async () => {
    try {
      await removeTeacherFromCourse(courseId, teacherId);
      setSuccess(true);
    } catch (err) {
      console.error("Error removing teacher:", err);
      setError(true);
    }
  };

  return (
    <div>
      {success && (
        <Alert className="absolute top-0 right-0">
          <AlertTitle>Success</AlertTitle>
          <AlertDescription>
            Teacher successfully removed from the course.
          </AlertDescription>
        </Alert>
      )}
      {error && (
        <Alert variant="destructive" className="absolute top-0 right-0">
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>
            Failed to remove teacher from the course.
          </AlertDescription>
        </Alert>
      )}

      <AlertDialog>
        <TooltipProvider>
          <Tooltip>
            <AlertDialogTrigger asChild>
              <TooltipTrigger asChild>
                <Button size="icon" variant="outline">
                  <TrashIcon className="h-4 w-4" />
                  <span className="sr-only">Remove Teacher</span>
                </Button>
              </TooltipTrigger>
            </AlertDialogTrigger>
            <TooltipContent>
              <p>Remove Teacher</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently remove the
              teacher from the course and remove your data from our servers.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleRemoveTeacher}>
              Continue
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

export default RemoveAssignedTeachers;
