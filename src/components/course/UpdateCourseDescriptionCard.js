'use client'
import { useState } from "react"
import React from "react";
import { Button } from "@/components/ui/button";

import {
  CardTitle,
  CardHeader,
  Card,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { UploadButton } from "@uploadthing/react";
import { updateCourseDescription, updateCourseThumbnail } from "@/utils/Course";

function UpdateCourseDescriptionCard({ description, thumbnailImage ,courseId}) {
  const [newDesc, setNewDesc] = useState(description)
  const [thumbnail,setThumbnail]= useState(thumbnailImage)


  const handleSubmit =async ()=>{
    await updateCourseDescription(courseId,
      { desc: newDesc }
    )
    await updateCourseThumbnail(courseId,thumbnail)
    // // console.log("updated description and thumbnail")
    alert("updated description and thumbnail successfully!")
  }
  return (
    <Card>
      <CardHeader>
        <CardTitle>Course Description</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-4">
        <div className="grid gap-2">
          <Label htmlFor="description">Description</Label>
          <Textarea
            id="description"
            placeholder={description}
            rows={4}
            value={newDesc}
            onChange={(e) => setNewDesc(e.target.value)}
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="thumbnail">Thumbnail</Label>
          <div className="flex items-center gap-4">
            <img
              alt="Thumbnail"
              className="rounded-md object-cover"
              height={80}
              src={thumbnail}
              style={{
                aspectRatio: "120/80",
                objectFit: "cover",
              }}
              width={120}
            />
            <UploadButton
                endpoint="courseImage"
                onClientUploadComplete={(res) => {
                  // Do something with the response
                  setThumbnail(res[0].url)
                }}
                onUploadError={(error) => {
                  // Do something with the error.
                  alert(`ERROR! ${error.message}`);
                }}
              />
          </div>
        </div>
      </CardContent>
      <CardFooter>
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button
              variant="outline"
              className="bg-gray-900 text-white hover:bg-gray-800 hover:text-white"
            >
              {" "}
              Update
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
              <AlertDialogDescription>
                This action cannot be undone. This will permanently update your
                description remove your data from our servers.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={handleSubmit}>Continue</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </CardFooter>
    </Card>
  );
}

export default UpdateCourseDescriptionCard;
