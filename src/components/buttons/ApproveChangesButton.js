'use client'
import React from "react";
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
import { TiTick } from "react-icons/ti";
import { approveChapter } from "@/utils/Chapter";
import { approveAssignment } from "@/utils/Assignment";
 function ApproveChangesButton({chapterId,type,assignmentId}) {
  const handleApprove=async()=>{
    if(type==='chapter'){
      const result = await approveChapter(chapterId);
      if (result.success) {
        alert(`Successfully approved ${type}`);
      } else {
        alert(`Failed to approve ${type}: ${result.error}`);
      }
      }
    else{
      const result = await approveAssignment(assignmentId);
      if (result.success) {
        alert(`Successfully approved ${type}`);
      } else {
        alert(`Failed to approve ${type}: ${result.error}`);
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
                className="rounded-full bg-green-600 hover:bg-green-700 text-white hover:text-white"
              >
                <TiTick />
              </Button>
            </TooltipTrigger>
          </AlertDialogTrigger>
          <TooltipContent>
            <p>Approve Changes.</p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Approve this request?</AlertDialogTitle>
          <AlertDialogDescription>
            This action cannot be undone. This will permanently change the
            content of the chapter and remove old your data from our servers.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={handleApprove}>Continue</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

export default ApproveChangesButton;
