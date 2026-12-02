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
import { FaPhotoVideo } from "react-icons/fa";
import { UploadButton } from "@uploadthing/react";
import { pendingChapter, updateChapterContent } from "@/utils/Chapter";
import { pendingAssignment, updateAssignmentContent } from "@/utils/Assignment";

function UpdateContentButton({
  type,
  chapterId,
  chapterTitle,
  assignmentId,
  assignmentTitle,
}) {
  const [thumbnail, setThumbnail] = useState(null);
  const handleSubmit = async () => {
    if (thumbnail) {
      if (type === "chapter") {
        const result = await updateChapterContent(chapterId, thumbnail);
        await pendingChapter(chapterId);
        // // console.log("result", result);
        if (result.success) {
          alert(`${type} content updated successfully`);
          setThumbnail(null);
        } else {
          alert(`Failed to update ${type} content`);
        }
      } else {
        const result = await updateAssignmentContent(assignmentId, thumbnail);
        await pendingAssignment(assignmentId);
        // // console.log("result", result);
        if (result.success) {
          alert(`${type} content updated successfully`);
          setThumbnail(null);
        } else {
          alert(`Failed to update ${type} content`);
        }
      }
    } else {
      alert("Please select a file to upload");
    }
  };
  return (
    <AlertDialog>
      <TooltipProvider>
        <Tooltip>
          <AlertDialogTrigger asChild>
            <TooltipTrigger asChild>
              <Button size="icon" variant="outline">
                <FaPhotoVideo className="h-4 w-4" />
                <span className="sr-only">Edit {type} content</span>
              </Button>
            </TooltipTrigger>
          </AlertDialogTrigger>
          <TooltipContent>
            <p>Edit {type} content</p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Edit {type} content?</AlertDialogTitle>
          <AlertDialogDescription>
            This action cannot be undone. This will permanently change the{" "}
            {type} content .
          </AlertDialogDescription>
        </AlertDialogHeader>
        {type === "chapter" ? (
          <UploadButton
            endpoint="chapterVideo"
            onClientUploadComplete={(res) => {
              // Do something with the response
              setThumbnail(res[0].url);
            }}
            onUploadError={(error) => {
              // Do something with the error.
              alert(`ERROR! ${error.message}`);
            }}
          />
        ) : (
          <UploadButton
            endpoint="courseAttachment"
            onClientUploadComplete={(res) => {
              // Do something with the response
              setThumbnail(res[0].url);
            }}
            onUploadError={(error) => {
              // Do something with the error.
              alert(`ERROR! ${error.message}`);
            }}
          />
        )}
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          {thumbnail ? (
            <AlertDialogAction onClick={handleSubmit}>
              Continue
            </AlertDialogAction>
          ) : (
            <AlertDialogAction disabled>Continue</AlertDialogAction>
          )}
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

export default UpdateContentButton;
