"use client";
import React, { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  DialogTrigger,
  DialogTitle,
  DialogDescription,
  DialogHeader,
  DialogFooter,
  DialogContent,
  Dialog,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import {
  SelectValue,
  SelectTrigger,
  SelectItem,
  SelectGroup,
  SelectContent,
  Select,
} from "@/components/ui/select";
import { PlusIcon, TrashIcon } from "@radix-ui/react-icons";
import { UploadButton } from "@uploadthing/react";
import { createAssignment } from "@/utils/Assignment";
import Link from "next/link";
import { useToast } from "@/components/ui/use-toast";
import { deleteFileByUrl } from "@/utils/Server";

function CreateAssignmentButton({ courseId, chapter, isclosedchapter }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [keyPoints, setKeyPoints] = useState("");
  const [url, setUrl] = useState("");
  const [tier, setTier] = useState([]);
  const [published, setPublished] = useState(false);
  const [chapters, setChapters] = useState("");
  const [currentStep, setCurrentStep] = useState(1);
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  const handleSwitchChange = (event) => {
    setPublished(!published);
  };

  const handleDelete = async (e) => {
    e.preventDefault(); // Prevent page refresh
    try {
      const deletefile = await deleteFileByUrl(url);
      if (deletefile.success) {
        setUrl(""); // Clear the URL if deletion is successful
        toast({
          title: "Success",
          description: deletefile.message,
          status: "success",
        });
      } else {
        toast({
          title: "Error",
          description: deletefile.message || "Failed to delete the file.",
          status: "error",
        });
      }
    } catch (error) {
      console.error("Error deleting file:", error);
      toast({
        title: "Error",
        description: error.message || "Failed to delete the file. Please try again.",
        status: "error",
      });
    }
  };
  
  
  

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      if (!title.trim()) {
        toast({
          title: "Error",
          description: "Please enter an assignment title.",
          status: "error",
        });
        return;
      }

      if (!description.trim()) {
        toast({
          title: "Error",
          description: "Please enter an assignment description.",
          status: "error",
        });
        return;
      }

      if (!url) {
        toast({
          title: "Error",
          description: "Please upload the attachment for the assignment.",
          status: "error",
        });
        return;
      }

      if (!chapters) {
        toast({
          title: "Error",
          description: "Please select a chapter for the assignment.",
          status: "error",
        });
        return;
      }

      const newAssignment = await createAssignment({
        title: title.trim(),
        description: { desc: description.trim(), points: keyPoints.split(",") },
        url: url,
        isPublished: published,
        courseId: courseId,
        chapterId: chapters,
        tierType: tier,
      });

      // console.log("New Assignment created:", newAssignment);
      setTitle("");
      setDescription("");
      setKeyPoints("");
      setTier([]);
      setPublished(false);
      setUrl("");
      setChapters("");
      setCurrentStep(1);
      toast({
        title: "Success",
        description: "Assignment created successfully!",
        status: "success",
      });
      setIsLoading(false);

      isclosedchapter(false)
    } catch (error) {
      console.error("Error creating assignment:", error);
      toast({
        title: "Error",
        description: "Failed to create assignment. Please try again later.",
        status: "error",
      });
      setIsLoading(false);

      isclosedchapter(false)
    }
  };

  const handleNext = (e) => {
    e.preventDefault(); // Prevent the form from being submitted
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = (e) => {
    e.preventDefault(); // Prevent the form from being submitted
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button disabled={isLoading} variant="primary" className="w-[142px] h-8 bg-white rounded-lg shadow">
          <PlusIcon />
          {isLoading ? "Creating ..." : "Create Assignment"}
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[800px]">
        <DialogHeader>
          <DialogTitle>Create New Assignment</DialogTitle>
          <DialogDescription>
            Fill out the form below to create a new assignment.
          </DialogDescription>
        </DialogHeader>
        <form className="grid gap-4 py-4">
          {currentStep === 1 && (
            <>
              <div className="grid gap-2">
                <Label htmlFor="title">Assignment Title</Label>
                <Input
                  id="title"
                  placeholder="Enter assignment title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  className="min-h-[100px]"
                  id="description"
                  placeholder="Enter assignment description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="points">Key Points</Label>
                <Textarea
                  className="min-h-[100px]"
                  id="points"
                  placeholder="Enter key points (one per line)"
                  value={keyPoints}
                  onChange={(e) => setKeyPoints(e.target.value)}
                />
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={handleNext}>
                  Next
                </Button>
              </DialogFooter>
            </>
          )}
          {currentStep === 2 && (
            <>
              <div className="grid gap-2">
                <Label htmlFor="pdf">PDF</Label>
                {!url && (
                  <UploadButton
                    endpoint="courseAttachment"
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
                      setUrl(res[0].url);
                    }}
                    onUploadError={(error) => {
                      toast({
                        title: "Error",
                        description: "ERROR! " + error.message,
                        status: "error",
                      });
                    }}
                  />
                )}
                {url && (
                  <div className="flex">
                    <Button className={"flex mr-5"}>
                      <Link
                        href={url}
                        target="_blank"
                        className="text-white text-xl m-1"
                      >
                        View
                      </Link>
                    </Button>
                    <button onClick={handleDelete}>
                      <TrashIcon
                        className="text-black text-xl m-1"
                      />
                    </button>
                  </div>
                )}
              </div>

              <DialogFooter>
                <Button variant="outline" onClick={handlePrevious}>
                  Previous
                </Button>
                <Button variant="outline" onClick={handleNext}>
                  Next
                </Button>
              </DialogFooter>
            </>
          )}
          {currentStep === 3 && (
            <>
              <div className="grid gap-2">
                <Label htmlFor="tier">Tier Type</Label>
                <Select id="tier" onValueChange={(e) => setTier(e)}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select tier type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectItem value="Beginner">Beginner</SelectItem>
                      <SelectItem value="Intermediate">Intermediate</SelectItem>
                      <SelectItem value="Advanced">Advanced</SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex justify-center items-center gap-4">
                <Select id="chapter" onValueChange={(e) => setChapters(e)}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select Chapter" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      {chapter.map((ch) => (
                        <SelectItem key={ch._id} value={ch._id}>
                          <div className="flex justify-center items-center gap-4">
                            {ch.title}
                          </div>
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label className="flex items-center gap-2" htmlFor="published">
                  <Switch id="published" onClick={handleSwitchChange} />
                  Published
                </Label>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={handlePrevious}>
                  Previous
                </Button>
                <Button disabled={isLoading} type="submit" onClick={handleSubmit}>
                  {isLoading ? "Creating ..." : "Create Assignment"}
                </Button>
              </DialogFooter>
            </>
          )}
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default CreateAssignmentButton;

