"use client";
import React, { useState, useEffect } from "react";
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
import {
  updateAttachmentUrl,
  updateAttachmentTitle,
  updateAttachmentThumbnail,
  getAttachmentsByChapterId,
} from "@/utils/Attachment";
import { useToast } from "../ui/use-toast";
import { UploadButton, UploadDropzone } from "@/utils/uploadthing";
import Link from "next/link";
import { TrashIcon } from "@radix-ui/react-icons";
import Image from "next/image";
import { EditIcon } from "@/app/icons";
import { FaRegTrashAlt } from "react-icons/fa";

function EditAttachmentDialouge({ attachmentId, chapterId, courseId }) {
  const [attachment, setAttachment] = useState({
    url: "",
    title: "",
    assignmentThumbnail: "",
  });
  const { toast } = useToast();

  useEffect(() => {
    const fetchAttachment = async () => {
      try {
        const response = await getAttachmentsByChapterId(chapterId);
        const attachmentData = response.data.find(
          (att) => att._id === attachmentId
        );
        if (attachmentData) {
          setAttachment(attachmentData);
        }
      } catch (error) {
        toast({
          title: "Error",
          description: `Failed to fetch attachment: ${error.message}`,
        });
      }
    };

    fetchAttachment();
  }, [attachmentId, chapterId, toast]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await updateAttachmentUrl(attachmentId, attachment.url);
      await updateAttachmentTitle(attachmentId, attachment.title);
      await updateAttachmentThumbnail(
        attachmentId,
        attachment.assignmentThumbnail
      );

      toast({
        title: "Success",
        description: "Attachment updated successfully!",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: `Failed to update attachment: ${error.message}`,
      });
    }
  };

  const handleDelete = () => {
    setAttachment({ ...attachment, url: "" });
  };

  const handleDeleteThumbnail = () => {
    setAttachment({ ...attachment, assignmentThumbnail: "" });
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="icon">
          <EditIcon />
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px] p-6 bg-white rounded-lg shadow-lg">
        <DialogHeader>
          <DialogTitle className="text-2xl font-semibold">
            Edit Attachment
          </DialogTitle>
          <DialogDescription className="text-gray-500">
            Update the details of the attachment.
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
                value={attachment.title}
                onChange={(e) =>
                  setAttachment({ ...attachment, title: e.target.value })
                }
                className="col-span-3"
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="fileUpload" className="text-right">
                File
              </Label>
              <div className="col-span-3">
                {!attachment.url && (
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
                      setAttachment({ ...attachment, url: res[0].url });
                    }}
                    onUploadError={(error) => {
                      alert(`ERROR! ${error.message}`);
                    }}
                  />
                )}
                {attachment.url && (
                  <div className="flex items-center">
                    <Button className={"flex"}>
                      <Link
                        href={attachment.url}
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
                {!attachment.assignmentThumbnail && (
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
                      setAttachment({
                        ...attachment,
                        assignmentThumbnail: res[0].url,
                      });
                    }}
                    onUploadError={(error) => {
                      alert(`ERROR! ${error.message}`);
                    }}
                  />
                )}
                {attachment.assignmentThumbnail && (
                  <div className="flex items-center">
                    <Image
                      src={attachment.assignmentThumbnail}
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
              Update
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default EditAttachmentDialouge;
