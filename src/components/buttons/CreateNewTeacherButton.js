'use client'
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  AlertDialogTrigger,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogHeader,
  AlertDialogFooter,
  AlertDialogContent,
  AlertDialog,
  AlertDialogCancel,
  AlertDialogAction,
} from "@/components/ui/alert-dialog";
import { Label } from "@/components/ui/label";
import { PlusIcon } from "@radix-ui/react-icons";
import { createTeacherUser } from "@/utils/User";
import { useToast } from "@/components/ui/use-toast";

function CreateNewTeacherButton() {
  const [email, setEmail] = useState('');
  const { toast } = useToast();

  const handleTeacher = async () => {
    try {
      // // console.log('Calling createTeacherUser with email:', email);
      const result = await createTeacherUser(email);
      // // console.log('createTeacherUser result:', result);
      if (result.success) {
        // // console.log('Teacher created successfully:', result.message);
        toast({
          title: 'Teacher Created',
          description: result.message,
          duration: 5000,
        });
      } else {
        console.error('Error creating teacher:', result.message);
        toast({
          title: 'Error',
          description: result.message,
          variant: 'destructive',
          duration: 5000,
        });
      }
    } catch (error) {
      console.error('Unexpected error:', error);
      toast({
        title: 'Error',
        description: error.message || 'Something went wrong',
        variant: ' ',
        duration: 5000,
      });
    }
  };

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button
          className="rounded-md px-4 py-2 font-medium"
          size="sm"
          variant="primary"
        >
          <PlusIcon className="h-4 w-4 mr-2" />
          Create New Teacher
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent className="sm:max-w-[500px]">
        <AlertDialogHeader>
          <AlertDialogTitle>Create New Teacher</AlertDialogTitle>
          <AlertDialogDescription>
            Fill out the details to create a new teacher account.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label className="text-right" htmlFor="teacher-email">
              Email
            </Label>
            <Input
              className="col-span-3"
              id="teacher-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
        </div>
        <AlertDialogFooter>
          <AlertDialogAction type="submit" onClick={handleTeacher}>
            Create Teacher
          </AlertDialogAction>
          {/* <div className="w-full"> */}
            <AlertDialogCancel variant="outline">Cancel</AlertDialogCancel>
          {/* </div> */}
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

export default CreateNewTeacherButton;
