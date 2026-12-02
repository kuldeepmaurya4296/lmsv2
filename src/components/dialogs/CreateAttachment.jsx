"use client";
import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { createAttachment } from "@/utils/Attachment";
import { useToast } from "../ui/use-toast";
import { UploadButton, UploadDropzone } from "@/utils/uploadthing";
import Link from "next/link";
import { TrashIcon } from "@radix-ui/react-icons";
import Image from "next/image";
import { FaRegTrashAlt, FaPlus } from "react-icons/fa"; // Importing react-icons

function CreateAttachment({ chapterId, courseId }) {
  const [newAttachment, setNewAttachment] = useState({
    url: "",
    title: "",
    assignmentThumbnail: "",
  });
  const { toast } = useToast();

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Add this log to verify the values
    // // console.log({
    //   url: newAttachment.url,
    //   chapterId,
    //   courseId,
    //   title: newAttachment.title,
    //   assignmentThumbnail: newAttachment.assignmentThumbnail,
    // });

    try {
      const response = await createAttachment({
        url: newAttachment.url,
        chapterId,
        courseId,
        title: newAttachment.title,
        assignmentThumbnail: newAttachment.assignmentThumbnail,
      });
      toast({
        title: "Success",
        description: "Attachment created successfully!",
      });
      // Clear the state on success
      setNewAttachment({
        url: "",
        title: "",
        assignmentThumbnail: "",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: `Failed to create attachment: ${error.message}`,
      });
    }
  };

  const handleDelete = () => {
    setNewAttachment({ ...newAttachment, url: "" });
  };

  const handleDeleteThumbnail = () => {
    setNewAttachment({ ...newAttachment, assignmentThumbnail: "" });
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" className="flex items-center space-x-2">
          <FaPlus />
          <span>Create Attachment</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px] p-6 bg-white rounded-lg shadow-lg">
        <DialogHeader>
          <DialogTitle className="text-2xl font-semibold">
            Create Attachment
          </DialogTitle>
          <DialogDescription className="text-gray-500">
            Fill in the details to create a new attachment.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="title" className="text-right">
                Title
              </Label>
              <Input
                id="title"
                value={newAttachment.title}
                onChange={(e) =>
                  setNewAttachment({ ...newAttachment, title: e.target.value })
                }
                className="col-span-3"
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="fileUpload" className="text-right">
                File
              </Label>
              <div className="col-span-3">
                {!newAttachment.url && (
                  <UploadButton
                    endpoint="chapterAttachment"
                    appearance={{
                      button: {
                        background: "#10142a",
                      },
                    }}
                    content={{
                      button({ ready }) {
                        if (ready) return <div>Upload File</div>;
                        return "Getting ready...";
                      },
                    }}
                    onClientUploadComplete={(res) => {
                      setNewAttachment({ ...newAttachment, url: res[0].url });
                    }}
                    onUploadError={(error) => {
                      alert(`ERROR! ${error.message}`);
                    }}
                  />
                )}
                {newAttachment.url && (
                  <div className="flex items-center">
                    <Button className={"flex"}>
                      <Link
                        href={newAttachment.url}
                        target="_blank"
                        className="text-white text-xl m-1"
                      >
                        View
                      </Link>
                    </Button>
                    <button type="button" onClick={handleDelete}>
                      <FaRegTrashAlt className="text-2xl text-red-600" />
                    </button>
                  </div>
                )}
              </div>
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="thumbnailUpload" className="text-right">
                Thumbnail
              </Label>
              <div className="col-span-3">
                {!newAttachment.assignmentThumbnail && (
                  <UploadDropzone
                    endpoint="chapterThumbnail"
                    appearance={{
                      button: {
                        background: "#10142a",
                      },
                    }}
                    content={{
                      button({ ready }) {
                        if (ready) return <div>Upload Thumbnail</div>;
                        return "Getting ready...";
                      },
                    }}
                    onClientUploadComplete={(res) => {
                      setNewAttachment({
                        ...newAttachment,
                        assignmentThumbnail: res[0].url,
                      });
                    }}
                    onUploadError={(error) => {
                      alert(`ERROR! ${error.message}`);
                    }}
                  />
                )}
                {newAttachment.assignmentThumbnail && (
                  <div className="flex items-center">
                    <Image
                      src={newAttachment.assignmentThumbnail}
                      alt="Thumbnail"
                      width={80}
                      height={80}
                      className="w-20 h-20 mr-2 rounded-lg"
                    />
                    <button type="button" onClick={handleDeleteThumbnail}>
                      <FaRegTrashAlt className="text-2xl text-red-600" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
          <DialogFooter className="flex justify-end">
            <Button type="submit" className="bg-blue-500 text-white">
              Create
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default CreateAttachment;
