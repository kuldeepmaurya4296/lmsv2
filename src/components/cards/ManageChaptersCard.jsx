"use client";
import React, { Suspense, useEffect, useState } from "react";
import { Card } from "../ui/card";
import { EditIcon } from "@/app/icons";
import { useToast } from "@/components/ui/use-toast";
import { ChaptersTable } from "../tables";
import { CreateAssignmentButton, CreateChapterButton } from "../buttons";
import { getChaptersByCourseId } from "@/utils/Chapter";
import { ChapterTablePagination } from "@/components/paginations";
import { updateCourseTitle } from "@/utils/Course";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import Loader from "../Loader/Loader";

function ManageChaptersCard({ courseId, role, courseName }) {
  const { toast } = useToast();
  const [isEditing, setIsEditing] = useState(false);
  const [chaptersData, setChaptersData] = useState([]);
  const [updateCourseName, setUpdateCourseName] = useState(courseName);
  const [newCourseName, setNewCourseName] = useState(courseName);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      const chapterData = await getChaptersByCourseId(courseId);
      setChaptersData(chapterData);
    };
    fetchData();
  }, [courseId]);

  const toggleEditingMode = () => {
    setIsEditing((prevState) => {
      const newState = !prevState;
      toast({
        title: newState
          ? "Course name editing mode is ON!"
          : "Course name editing mode is OFF!",
        variant: newState ? "default" : "destructive",
      });
      return newState;
    });
  };

  const handleSaveCourseName = async () => {
    setIsLoading(true);
    try {
      const result = await updateCourseTitle(courseId, newCourseName);
      if (result.success) {
        setUpdateCourseName(newCourseName);
        toast({
          title: "Success",
          description: "Course name updated successfully!",
          variant: "default",
        });
        toggleEditingMode();
      } else {
        throw new Error(result.message || "Failed to update course name");
      }
    } catch (error) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Suspense fallback={<div className="flex flex-col items-center justify-center h-screen">
      <Loader/>
            </div>}>
      <Card className="w-full md:w-[97%] h-auto p-6 shadow-xl">
      <div className="flex flex-col md:flex-row justify-between">
        <div className="flex gap-2 items-center">
          {isEditing ? (
            <Input
              type="text"
              value={newCourseName}
              onChange={(e) => setNewCourseName(e.target.value)}
              className="border border-gray-300 rounded p-1"
              disabled={isLoading}
            />
          ) : (
            <h2 className="text-[1.5rem]">{updateCourseName}</h2>
          )}
          {isEditing ? (
            <div className="flex items-center space-x-2">
              <Button
                onClick={handleSaveCourseName}
                className="bg-[#047857] text-white rounded px-4 py-1 text-lg"
                disabled={isLoading}
              >
                {isLoading ? "Saving..." : "Save"}
              </Button>
              <Button
                onClick={toggleEditingMode}
                className="bg-gray-300 text-black rounded px-4 py-1 text-lg"
                disabled={isLoading}
              >
                Cancel
              </Button>
            </div>
          ) : (
            <button onClick={toggleEditingMode} disabled={isLoading}>
              <EditIcon />
            </button>
          )}
        </div>
        {!isEditing && (
          <div className="flex gap-2">
            <CreateChapterButton
              courseId={courseId}
              isclosedchapter={setIsEditing}
            />
            <CreateAssignmentButton
              courseId={courseId}
              chapter={chaptersData}
              isclosedchapter={setIsEditing}
            />
          </div>
        )}
      </div>
      <ChaptersTable courseId={courseId} role={role} isEditing={isEditing} />
    </Card>
    </Suspense>
  );
}

export default ManageChaptersCard;
