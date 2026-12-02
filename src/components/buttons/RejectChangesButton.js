'use client'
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
import { ImCross } from "react-icons/im";
import { Textarea } from "../ui/textarea";
import { rejectChapter } from "@/utils/Chapter";
import { rejectAssignment } from "@/utils/Assignment";
function RejectChangesButton({chapterId,type,assignmentId}) {
  const [review,setReview]=useState('')
  const handleReject=async()=>{
    if(type==='chapter'){
      const result = await rejectChapter(chapterId,review);
      if (result.success) {
        alert(`Successfully Rejected ${type}`);
      } else {
        alert(`Failed to Rejected ${type}: ${result.error}`);
      }
      }
    else{
      const result = await rejectAssignment(assignmentId,review);
      if (result.success) {
        alert(`Successfully Rejected ${type}`);
      } else {
        alert(`Failed to Rejected ${type}: ${result.error}`);
      }
      }
    }
  return (
    <AlertDialog>
      <TooltipProvider>
        <Tooltip>
          <AlertDialogTrigger asChild>
            <TooltipTrigger asChild>
              <Button
                variant="outline"
                className="rounded-full bg-red-600 hover:bg-red-700 text-white hover:text-white"
              >
                <ImCross />
              </Button>
            </TooltipTrigger>
          </AlertDialogTrigger>
          <TooltipContent>
            <p>Reject Changes.</p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Reject this Request?</AlertDialogTitle>
          <AlertDialogDescription>
            This action cannot be undone. This will permanently deny the changes requested .
          </AlertDialogDescription>
        </AlertDialogHeader>
        <Textarea type="number" placeholder="Enter Your Review." value={review} onChange={(e) => setReview(e.target.value)}/>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={handleReject}>Continue</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

export default RejectChangesButton;
