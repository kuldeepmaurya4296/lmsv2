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
import { deleteChapter } from "@/utils/Chapter";
import { deleteAssignment } from "@/utils/Assignment";
function DeleteChapterButton(  
  {type,
  chapterId,
  chapterTitle,
  assignmentId,
  assignmentTitle}) {

   const handleDelete = async ()=>{
      if(type === 'chapter'){
        const result =await deleteChapter(chapterId)
        if(result.success===true){
          alert(`${type} Deleted Successfully`)
        }else{
           alert(result.message);
        }
      }else if(type==='assignment'){
      const result=  await deleteAssignment(assignmentId)
        if(result.success===true){
          alert(`${type} Deleted Successfully`)
        }else{
           alert(result.message);
        }
      }
   }
  return (
    <AlertDialog>
      <TooltipProvider>
        <Tooltip>
          <AlertDialogTrigger asChild>
            <TooltipTrigger asChild>
              <Button size="icon" variant="outline">
                <TrashIcon className="h-4 w-4" />
                <span className="sr-only">Delete {type}</span>
              </Button>
            </TooltipTrigger>
          </AlertDialogTrigger>
          <TooltipContent>
            <p>Delete {type}</p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
          <AlertDialogDescription>
            This action cannot be undone. This will permanently delete the {" "}
            {type} and remove your data from our servers.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={handleDelete}>Continue</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

export default DeleteChapterButton;
