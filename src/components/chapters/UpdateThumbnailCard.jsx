"use client";
import React, { useState } from "react";
import { Card } from "../ui/card";
import { EditIcon } from "@/app/icons";
import { toast } from "../ui/use-toast";
import { UploadDropzone } from "@/utils/uploadthing";
import { updateChapterThumbnail } from "@/utils/Chapter";
import Image from "next/image";

function UpdateThumbnailCard({ chapter, chapterId }) {
  const [isEditing, setIsEditing] = useState(false);
  const [url, setUrl] = useState(chapter?.thumbnailUrl);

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
    // // console.log(url);
    try {
      const result = await updateChapterThumbnail(chapterId, url);
      if (result.success) {
        toast({
          title: "Chapter thumbnail updated successfully!",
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
        title: "An error occurred while updating the chapter thumbnail.",
        variant: "destructive",
      });
    }
    setIsEditing(false);
  };

  return (
    <div>

    <Card className="lg:col-span-1  md:order-1 order-2 mt-16 md:mt-0 p-4 ">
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
        <Image
          src={url}
          className="rounded-xl shadow-md mt-2"
          alt="thumbnail"
          width={500}
          height={300}
        />
      )}
    </Card>
    </div>

  );
}

export default UpdateThumbnailCard;
