"use client";
import React, { useState } from "react";
import { Card } from "../ui/card";
import { EditIcon } from "@/app/icons";
import { toast } from "../ui/use-toast";
import { UploadDropzone } from "@/utils/uploadthing";
import { updateChapterContent } from "@/utils/Chapter";
import { updateAssignmentContent } from "@/utils/Assignment";

function AssignmentPreview({ assignment }) {
  const [isEditing, setIsEditing] = useState(false);
  const [url, setUrl] = useState(assignment?.pdfUrl);

  const toggleEditingMode = () => {
    setIsEditing((prevState) => {
      const newState = !prevState;
      toast({
        title: newState
          ? "Assignment Content Editing mode is ON!!"
          : "Assignment Content Editing mode is OFF!!",
        variant: newState ? "default" : "destructive",
      });
      return newState;
    });
  };

  const handleUpdate = async () => {
    // // console.log(url);
    try {
      const result = await updateAssignmentContent(assignment._id, url);
      if (result.success) {
        toast({
          title: "Assignment Content updated successfully!",
          variant: "default",
        });
      } else {
        toast({
          title: result.message,
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error(error);
      toast({
        title: "An error occurred while updating the assignment content.",
        variant: "destructive",
      });
    }
    setIsEditing(false);
  };

  return (
    <div className="lg:col-span-2  md:order-2 order-1">
      <Card className="p-2 flex flex-col justify-center items-center">
        <div className="flex justify-between w-full">
          <h2 className="text-[1.25rem] text-[#5F5F5F]">{assignment?.title}</h2>
          <button onClick={toggleEditingMode}>
            <EditIcon />
          </button>
        </div>
        {isEditing ? (
          <div className="flex flex-col items-center mt-2">
            <UploadDropzone
              endpoint="chapterAttachment"
              onClientUploadComplete={(res) => {
                // // console.log("Files: ", res);
                setUrl(res[0].url);
                toast({
                  title: "Upload Completed",
                  variant: "default",
                });
              }}
              onUploadError={(error) => {
                toast({
                  title: `ERROR! ${error.message}`,
                  variant: "destructive",
                });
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
          <iframe
            src={`https://docs.google.com/viewer?url=${assignment?.url}&embedded=true`}
            frameBorder="0"
            height="500px"
            width="100%"
          ></iframe>
        )}
      </Card>
    </div>
  );
}

export default AssignmentPreview;
