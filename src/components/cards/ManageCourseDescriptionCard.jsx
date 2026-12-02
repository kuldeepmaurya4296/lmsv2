"use client";
import React, { useState } from "react";
import { Card } from "../ui/card";
import { EditIcon } from "@/app/icons";
import { Textarea } from "../ui/textarea";
import { toast } from "../ui/use-toast";
import { updateCourseDescription } from "@/utils/Course";

function ManageCourseDescriptionCard({ description, courseId }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editMode, setEditMode] = useState('desc');
  const [courseData, setCourseData] = useState(description);
  // // console.log(courseData)

  const handleSubmit = async () => {
    try {
      const result = await updateCourseDescription(courseId, courseData)
      if (result.success) {
        toast({
          title: 'Course description updated successfully!',
          variant: 'default',
        });
      } else {
        toast({
          title: result.message,
          variant: 'destructive',
        });
      }
    } catch (error) {
      console.error(error);
      toast({
        title: 'An error occurred while updating the course description.',
        variant: 'destructive',
      });
    }
    setIsEditing(false);
  }
  const toggleEditingMode = () => {
    setIsEditing((prevState) => {
      const newState = !prevState;
      toast({
        title: newState
          ? "Editing mode is ON!!"
          : "Editing mode is OFF!!",
        variant: newState ? "default" : "destructive",
      });
      return newState;
    });
  };

  const handleDescChange = (e) => {
    setCourseData({ ...courseData, desc: e.target.value });
  };

  const handlePointChange = (index, value) => {
    const newPoints = [...courseData.points];
    newPoints[index] = value;
    setCourseData({ ...courseData, points: newPoints });
  };

  const addNewPoint = () => {
    setCourseData({ ...courseData, points: [...courseData.points, ""] });
  };

  const removePoint = (index) => {
    const newPoints = courseData.points.filter((_, i) => i !== index);
    setCourseData({ ...courseData, points: newPoints });
  };

  return (
    <Card className="lg:col-span-2  h-auto p-4">
      <div className="flex justify-between">
        <span className="text-[1.25rem]">Manage Course Details</span>
        <button onClick={toggleEditingMode}>
          <EditIcon />
        </button>
      </div>
      <div className="flex justify-center mt-4">
        <button
          className={`mx-2 px-4 py-2 rounded ${editMode === 'desc' ? 'bg-[#047857] text-white' : 'bg-gray-200'}`}
          onClick={() => setEditMode('desc')}
        >
          Description
        </button>
        <button
          className={`mx-2 px-4 py-2 rounded ${editMode === 'points' ? 'bg-[#047857] text-white' : 'bg-gray-200'}`}
          onClick={() => setEditMode('points')}
        >
          Points
        </button>
      </div>
      {editMode === 'desc' ? (
        <Textarea
          className="mt-4 h-[216px] text-[1.25rem]"
          value={courseData.desc}
          onChange={handleDescChange}
          disabled={!isEditing}
        />
      ) : (
        <div className="mt-4">
          {courseData.points.map((point, index) => (
            <div key={index} className="flex items-center mb-2">
              <input
                className="flex-1 bg-zinc-100 rounded-[29px] px-4 py-2 text-[1.25rem]"
                value={point}
                onChange={(e) => handlePointChange(index, e.target.value)}
                disabled={!isEditing}
              />
              {isEditing && (
                <button
                  className="ml-2 text-red-500"
                  onClick={() => removePoint(index)}
                >
                  Remove
                </button>
              )}
            </div>
          ))}
          {isEditing && (
            <button
              className="mt-2 bg-[#047857] text-white px-4 py-2 rounded"
              onClick={addNewPoint}
            >
              Add Point
            </button>
          )}

        </div>
      )}
      <button disabled={!isEditing} onClick={handleSubmit} className="px-5 py-2 mt-2 rounded-[8px] text-white bg-[#047857]">
        Update
      </button>
    </Card>
  );
}

export default ManageCourseDescriptionCard;
