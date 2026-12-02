"use client";
import React, { useState } from "react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import {
  DialogTrigger,
  DialogContent,
  Dialog,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { AlertDialogFooter } from "../ui/alert-dialog";
import { Button } from "../ui/button";
import { Label } from "../ui/label";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { RxCross2 } from "react-icons/rx";
import { assignTeacherToCourse } from "@/utils/Course";
import { useToast } from "@/components/ui/use-toast";
import Image from "next/image";

function AddTeacherToCourseDialog({ teachersData, courseId }) {
  const [teachers, setTeachers] = useState([]);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(null);
  const { toast } = useToast();

  const removeTeacher = (teacherToRemove) => {
    // // console.log(teacherToRemove);
    setTeachers((prevTeachers) =>
      prevTeachers.filter((teacher) => teacher !== teacherToRemove)
    );
  };

  const handleAddTeacher = () => {
    // Reset success and error states
    setSuccess(false);
    setError(null);

    // Call the assignTeacherToCourse function with courseId and teachers
    assignTeacherToCourse(courseId, teachers)
      .then(() => {
        // On success, set success state to true
        setSuccess(true);
        toast({
          title: "Success",
          description: "Teacher successfully assigned to the course.",
          status: "success",
        });
      })
      .catch((err) => {
        // On error, set error state with the error message
        setError(err.message);
        toast({
          title: "Error",
          description: `Failed to assign teacher to the course. ${err.message}`,
          status: "error",
        });
      });
  };

  // // console.log(teachers);
  return (
    <Dialog>
      {success && (
        <Alert className="absolute top-0 right-0">
          <AlertTitle>Success</AlertTitle>
          <AlertDescription>
            Teacher successfully assigned to the course.
          </AlertDescription>
        </Alert>
      )}

      {/* Display error message if error state is not null */}
      {error && (
        <Alert variant="destructive" className="absolute top-0 right-0">
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>
            Failed to assign teacher to the course. {error}
          </AlertDescription>
        </Alert>
      )}
      <DialogTrigger asChild>
        <Button
          size="sm"
          className="w-[191px] h-[27px] bg-white rounded-[4.45px] flex justify-center items-center text-gray-800 hover:bg-gray-100"
          style={{
            boxShadow: "0px 3.56px 3.56px 0px rgba(0, 0, 0, 0.25);",
          }}
        >
          Add Teacher
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Add Teacher</DialogTitle>
          <DialogDescription>
            Select a teacher to assign to this course.
          </DialogDescription>
        </DialogHeader>
        <div className=" flex flex-col gap-4 py-4">
          <Label className=" " htmlFor="teacher">
            Teacher
          </Label>
          <div className="flex  gap-2">
            {teachers.map((teacherId) => {
              const teacherData = teachersData.find(
                (data) => data._id === teacherId
              );
              return (
                <div
                  className="relative bg-gray-200 p-2 px-5 rounded-xl"
                  key={teacherId}
                >
                  {teacherData && (
                    <>
                      <button
                        onClick={() => removeTeacher(teacherData._id)}
                        className="absolute top-0 right-0 bg-gray-950 text-white rounded-2xl"
                      >
                        <RxCross2 />
                      </button>
                      <div className="flex justify-center items-center gap-4">
                        <Image
                          src={teacherData.profilePicture}
                          className="h-8 rounded-full"
                          alt=""
                          width={32}
                          height={32}
                        />
                        <span>{teacherData.name} </span>
                      </div>{" "}
                    </>
                  )}
                </div>
              );
            })}
          </div>
          <Select
            id="teachers"
            multiple
            onValueChange={(e) =>
              setTeachers((prevTeachers) => [...prevTeachers, e])
            }
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select teachers" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {teachersData.map((teacher,index) => (
                  <SelectItem key={index} value={teacher?._id}>
                    <div className="flex justify-center items-center gap-4">
                      <Image
                        src={teacher?.profilePicture}
                        className="h-8 rounded-full"
                        alt=""
                        width={32}
                        height={32}
                      />
                      <span>{teacher?.name} </span>
                    </div>
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
        <AlertDialogFooter>
          <Button onClick={handleAddTeacher}>Add Teacher</Button>
        </AlertDialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export default AddTeacherToCourseDialog;
