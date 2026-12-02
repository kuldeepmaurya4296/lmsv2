"use client";
import React, { useState } from "react";
import { Card } from "../ui/card";
import { EditIcon } from "@/app/icons";
import { toast } from "../ui/use-toast";
import { UploadDropzone } from "@/utils/uploadthing";
import { updateCourseThumbnail } from "@/utils/Course";

function ManageCourseThumbnailCard({ courseData }) {
  const [isEditing, setIsEditing] = useState(false);
  const [imageUrl, setImageUrl] = useState(courseData.imageUrl);

  const toggleEditingMode = () => {
    setIsEditing((prevState) => {
      const newState = !prevState;
      toast({
        title: newState
          ? "Thumbnail Editing mode is ON!!"
          : "Thumbnail Editing mode is OFF!!",
        variant: newState ? "default" : "destructive",
      });
      return newState;
    });
  };

  const handleUpdate = async () => {
    // // console.log(imageUrl);
    try {
    const result =await updateCourseThumbnail(courseData._id, imageUrl)
    if (result.success) {
      toast({
        title: 'Course thumbnail updated successfully!',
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
      title: 'An error occurred while updating the course price.',
      variant: 'destructive',
    });
  }
  toast({
    title: "Thumbnail updated successfully",
    variant: "default",
  });
  setIsEditing(false);
};

  return (
    <Card className="lg:col-span-1  lg:h-[380px] p-4">
      <div className="flex justify-between">
        <span className="text-[1.25rem]">Thumbnail</span>
        <button onClick={toggleEditingMode}>
          <EditIcon />
        </button>
      </div>
      {isEditing ? (
        <div className="flex flex-col items-center mt-2">
          <UploadDropzone
            endpoint="courseImage"
            onClientUploadComplete={(res) => {
              // Do something with the response
              // // console.log("Files: ", res);
              setImageUrl(res[0].url)
              alert("Upload Completed");
            }}
            onUploadError={(error) => {
              // Do something with the error.
              alert(`ERROR! ${error.message}`);
            }}
          />
          <button
            className="mt-4 bg-[#047857] text-white px-4 py-2 rounded"
            onClick={handleUpdate}
          >
            Update
          </button>
        </div>
      ) : (
        <img src={imageUrl} className=" rounded-xl shadow-md mt-2" alt="thumbnail" />
      )}
    </Card>
  );
}

export default ManageCourseThumbnailCard;
