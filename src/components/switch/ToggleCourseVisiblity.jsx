"use client";
import React, { Suspense, useState } from "react";
import { Switch } from "../ui/switch";
import { useToast } from "../ui/use-toast";
import { toggleCourseVisibility } from "@/utils/Course";
import Loader from "../Loader/Loader";

function ToggleCourseVisiblity({ courseId, courseVisiblity }) {
  const { toast } = useToast();
  const [isPublished, setIsPublished] = useState(courseVisiblity);

  const handleToggle = async (newPublishedState) => {
    try {
      // Pass the new isPublished state along with courseId
      const result = await toggleCourseVisibility(courseId, newPublishedState);
      setIsPublished(result.data.isPublished);
      toast({
        title: "Success",
        description: `Course visibility ${
          result.data.isPublished ? "enabled" : "disabled"
        }`,
        status: "success",
      });
    } catch (error) {
      toast({ title: "Error", description: error.message, status: "error" });
    }
  };

  return (
    <div className="flex justify-center w-full md:w-[97%] items-center text-[1.5rem] gap-8 py-4">
      <h2>Course Availability</h2>
      <Suspense fallback={<div className="flex flex-col items-center justify-center h-screen">
    <Loader/>
          </div>}>
      <Switch
        id="course-visibility"
        className="data-[state=checked]:bg-[#FF9C43]"
        checked={isPublished}
        onCheckedChange={(checked) => handleToggle(checked)} // Pass the new state
      />
      </Suspense>
    </div>
  );
}

export default ToggleCourseVisiblity;
