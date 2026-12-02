"use client";
import React, { useState } from "react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "../ui/tooltip";
import { Button } from "../ui/button";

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
import { Input } from "../ui/input";
import { updateAssignmentTitle } from "@/utils/Assignment";
import { updateChapterTitle } from "@/utils/Chapter";

function EditTitleButton({
  type,
  chapterId,
  chapterTitle,
  assignmentId,
  assignmentTitle,
}) {
  const [newTitle, setNewTitle] = useState(
    type === "chapter" ? chapterTitle : assignmentTitle
  );
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const handleTitleChange = (event) => {
    setNewTitle(event.target.value);
  };

  const handleUpdateTitle = async () => {
    try {
      const response =
        type === "chapter"
          ? await updateChapterTitle(chapterId, newTitle)
          : await updateAssignmentTitle(assignmentId, newTitle);

      if (response.success) {
        setSuccess(true);
        setError(null);
        alert(response.success);
      } else {
        setError(
          response.message || "An error occurred while updating the title."
        );
        setSuccess(false);
        alert(response.message);
      }
    } catch (err) {
      setError("An error occurred while updating the title.");
      setSuccess(false);
      alert(error);
    }
  };

  const showAlert = () => {
    if (error) {
      alert(error);
    } else if (success) {
      alert("Title updated successfully!");
    }
  };

  return (
    <AlertDialog>
      <TooltipProvider>
        <Tooltip>
          <AlertDialogTrigger asChild>
            <TooltipTrigger asChild>
              <Button size="icon" variant="outline">
                <FileEditIcon className="h-4 w-4" />
                <span className="sr-only">Edit {type} title</span>
              </Button>
            </TooltipTrigger>
          </AlertDialogTrigger>
          <TooltipContent>
            <p>Edit {type} title</p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>
            Edit {type === "chapter" ? chapterTitle : assignmentTitle} title?
          </AlertDialogTitle>
          <AlertDialogDescription>
            This action cannot be undone. This will permanently change the{" "}
            {type} title.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <Input
          value={newTitle}
          onChange={handleTitleChange}
          type="text"
          placeholder={type === "chapter" ? chapterTitle : assignmentTitle}
        />
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={handleUpdateTitle}>
            Continue
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

export default EditTitleButton;

function FileEditIcon(props) {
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
      <path d="M4 13.5V4a2 2 0 0 1 2-2h8.5L20 7.5V20a2 2 0 0 1-2 2h-5.5" />
      <polyline points="14 2 14 8 20 8" />
      <path d="M10.42 12.61a2.1 2.1 0 1 1 2.97 2.97L7.95 21 4 22l.99-3.95 5.43-5.44Z" />
    </svg>
  );
}
