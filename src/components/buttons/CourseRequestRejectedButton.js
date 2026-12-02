import React from "react";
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
function CourseRequestRejectedButton({ rejectionMessage }) {
  return (
    <AlertDialog>
      <TooltipProvider>
        <Tooltip>
          <AlertDialogTrigger asChild>
            <TooltipTrigger asChild>
              <Button
                variant="outline"
                className="flex items-center gap-2 bg-red-100 text-red-500 hover:text-red-600 hover:bg-red-200 text-center p-1 rounded-xl"
              >
                <ImCross />
                Rejected!
              </Button>
            </TooltipTrigger>
          </AlertDialogTrigger>
          <TooltipContent>
            <p>Changes You Requested were rejected by admin.</p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>
            Changes You Requested were rejected by admin!
          </AlertDialogTitle>
          <AlertDialogDescription>
            Your request was rejected by admin and following changes were
            requested :-
          </AlertDialogDescription>
        </AlertDialogHeader>
        <p className="font-bold text-gray-900 text-sm">{rejectionMessage}</p>{" "}
        <AlertDialogFooter>
          <AlertDialogCancel>Close</AlertDialogCancel>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

export default CourseRequestRejectedButton;
