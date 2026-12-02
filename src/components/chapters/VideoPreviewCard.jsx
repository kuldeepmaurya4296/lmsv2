"use client";
import React, { useState } from "react";
import { Card } from "../ui/card";
import MuxPlayer from "@mux/mux-player-react";
import { EditIcon } from "@/app/icons";
import { toast } from "../ui/use-toast";
import { UploadDropzone } from "@/utils/uploadthing";
import { updateChapterContent } from "@/utils/Chapter";

function VideoPreviewCard({ playbackId, chapter }) {
  const [isEditing, setIsEditing] = useState(false);
  const [url, setUrl] = useState(chapter?.thumbnailUrl);

  const toggleEditingMode = () => {
    setIsEditing((prevState) => {
      const newState = !prevState;
      toast({
        title: newState
          ? "Video Content Editing mode is ON!!"
          : "Video Content Editing mode is OFF!!",
        variant: newState ? "default" : "destructive",
      });
      return newState;
    });
  };

  const handleUpdate = async () => {
    // // console.log(url);
    try {
      const result = await updateChapterContent(chapter._id, url);
      if (result.success) {
        toast({
          title: "Chapter Video Content updated successfully!",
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
        title: "An error occurred while updating the chapter Video Content.",
        variant: "destructive",
      });
    }
    setIsEditing(false);
  };

  return (
    <div className="lg:col-span-2 h-[400px] md:order-2 order-1">
      <Card className="p-2 flex flex-col justify-center items-center">
        <div className="flex justify-between w-full">
          <h2 className="text-[1.25rem] text-[#5F5F5F]">{chapter?.title}</h2>
          <button onClick={toggleEditingMode}>
            <EditIcon />
          </button>
        </div>
        {isEditing ? (
          <div className="flex flex-col items-center mt-2">
            <UploadDropzone
              endpoint="chapterVideo"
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
          <MuxPlayer
            playbackId={playbackId}
            className="w-full h-[300px] rounded-md"
            controls={true}
            autoplay={false}
            loop={false}
            muted={false}
            volume={1}
            playbackRates={[0.5, 1, 1.5, 2]}
            defaultPlaybackRate={1}
            poster={url}
          />
        )}
      </Card>
    </div>
  );
}

export default VideoPreviewCard;
