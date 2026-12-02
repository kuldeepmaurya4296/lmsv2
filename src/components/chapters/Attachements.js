"use client";
import React, { useState } from "react";
import { DeleteIcon, EditIcon } from "@/app/icons";
import { Card } from "../ui/card";
import { useToast } from "../ui/use-toast";
import { deleteAttachment } from "@/utils/Attachment";
import CreateAttachment from "../dialogs/CreateAttachment";
import Image from "next/image";
import DeleteAlertDialouge from "../dialogs/DeleteAlertDialouge";
import EditAttachmentDialouge from "../dialogs/EditAttachmentDialouge";
import { FaPlus } from "react-icons/fa"; // Importing react-icons
import PdfViewerDrawer from "../drawers/PdfViewerDrawer";

function Attachements({ attachementsData, courseId, chapterId }) {
  const [editingMode, setEditingMode] = useState(false);
  const { toast } = useToast();

  const handleToggleEditingMode = () => {
    setEditingMode(!editingMode);
    toast({
      title: `Editing mode ${!editingMode ? "enabled" : "disabled"}`,
      status: "info",
    });
  };

  return (
    <>
      <div className="mx-4 mb-10">
        <div className="  ">
          <div className="flex  justify-between w-full md:w-[97%] ">
            <div className="text-[1.25rem] text-[#5F5F5F] py-4">
              Attachements
            </div>
            <button
              onClick={handleToggleEditingMode}
              className="flex items-center space-x-2"
            >
              <EditIcon />
            </button>
          </div>
          <Card className="w-full md:w-[97%]  p-4 bg-white shadow-md rounded-lg">
            {editingMode && (
              <div className="flex justify-center items-center">
                <CreateAttachment chapterId={chapterId} courseId={courseId} />
              </div>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {attachementsData.map((attachment) => (
                <div
                  key={attachment._id}
                  className="relative flex flex-col justify-center items-start gap-2"
                >
                  {editingMode && (
                    <div className="absolute top-2 right-4 flex space-x-2">
                      <DeleteAlertDialouge attachmentId={attachment._id} />
                      <EditAttachmentDialouge
                        attachmentId={attachment._id}
                        chapterId={chapterId}
                        courseId={courseId}
                      />
                    </div>
                  )}
                  <PdfViewerDrawer attachment={attachment} />
                  {/* <Image
                    alt={attachment.title}
                    src={attachment?.assignmentThumbnail}
                    width={166}
                    height={225}
                    className="w-[166px] h-[225px] rounded-lg"
                  /> */}
                  {/* <div className="text-center mt-2">{attachment.title}</div> */}
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </>
  );
}

export default Attachements;
