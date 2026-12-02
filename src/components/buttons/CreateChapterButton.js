"use client";
import React, { useEffect, useState } from "react";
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
import { createChapter } from "@/utils/Chapter";
import { UploadButton, UploadDropzone } from "@uploadthing/react";
import Link from "next/link";
import { deleteFileByUrl } from "../../utils/Server";
import { DialogClose } from "@radix-ui/react-dialog";
import { useToast } from "@/components/ui/use-toast";
import Image from "next/image";
import SelectChapterCombobox from "./SelectChapterCombobox"
import { Toggle } from "@/components/ui/toggle"
import { Checkbox } from "../ui/checkbox";

function CreateChapterButton({ courseId, isclosedchapter }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [keyPoints, setKeyPoints] = useState("");
  const [tier, setTier] = useState([]);
  const [published, setPublished] = useState(false);
  const [isFree, setIsFree] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [thumbnail, setThumbnail] = useState("");
  const [videoAlreadyUploaded, setVideoAlreadyUploaded] = useState(true)
  const [isLoading, setIsLoading] = useState(false);
  const [deleteuploadvidio,setdeleteuploadedvidio]=useState(false)

  const [video, setVideo] = useState("");
  const [selectedChapter, setSelectedChapter] = useState()
  const { toast } = useToast();
  // // console.log(isFree)
  const handleSwitchChange = (event) => {
    setPublished(!published);
  };
  const handleVideoAlreadyUploaded = (event) => {
    setVideoAlreadyUploaded(!videoAlreadyUploaded);
  };

  const handleFree = (event) => {
    setIsFree(!isFree);
  };





  useEffect(() => {
    if (selectedChapter !== null && videoAlreadyUploaded) {
      setVideo(selectedChapter);
    }
  }, [selectedChapter, videoAlreadyUploaded]);
  // // console.log("video Url",video,"selected",selectedChapter)

  const handleDelete = async (e) => {
  e.preventDefault(); // Prevent page refresh

  if (deleteuploadvidio) {
    // If deleteuploadedvidio is true, directly clear the URL and reset deleteuploadedvidio
    setVideo(""); // Clear the video URL
    setdeleteuploadedvidio(false); // Reset to false
    return;
  }

  try {
    const deletefile = await deleteFileByUrl(video);
    if (deletefile.success) {
      setVideo(""); // Clear the URL if deletion is successful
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
          description: "Please enter a chapter title.",
          status: "error",
        });
        return;
      }

      if (!description.trim()) {
        toast({
          title: "Error",
          description: "Please enter a chapter description.",
          status: "error",
        });
        return;
      }

      if (!video) {
        toast({
          title: "Error",
          description: "Please upload the video for the chapter.",
          status: "error",
        });
        return;
      }

      if (!thumbnail) {
        toast({
          title: "Error",
          description: "Please upload a thumbnail for the chapter.",
          status: "error",
        });
        return;
      }

      if (!courseId) {
        toast({
          title: "Error",
          description: "Please select a course for the chapter.",
          status: "error",
        });
        return;
      }

      const newChapter = await createChapter({
        title: title.trim(),
        description: { desc: description.trim(), points: keyPoints.split(",") },
        videoUrl: video,
        thumbnailUrl: thumbnail,
        isPublished: published,
        isFree: isFree,
        courseId: courseId,
        tierType: tier,
      });

      ("New chapter created:", newChapter);
      setTitle("");
      setDescription("");
      setKeyPoints("");
      setVideo("");
      setThumbnail("");
      setTier("");
      setPublished(false);
      setIsFree(false);
      setCurrentStep(1);
      toast({
        title: "Success",
        description: "Chapter created successfully!",
        status: "success",
      });
      setIsLoading(false);

      isclosedchapter(false)
    } catch (error) {
      setIsLoading(false);
      console.error("Error creating chapter:", error);
      toast({
        title: "Error",
        description: "Failed to create chapter. Please try again later.",
        status: "error",
      });
    }
  };

  const handleDeleteThumbnail = async (e) => {
    e.preventDefault(); // Prevent page refresh
    try {
      const deletefile = await deleteFileByUrl(thumbnail);
      if (deletefile.success) {
        setThumbnail(""); // Clear the URL if deletion is successful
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

  const handleNext = () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button disabled={isLoading} variant="primary" className="w-[142px] h-8 bg-white rounded-lg shadow flex ">
          <PlusIcon />
          {isLoading ? "Creating..." : "Create Chapter"}        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[800px]">
        <DialogHeader>
          <DialogTitle>Create New Chapter</DialogTitle>
          <DialogDescription>
            Fill out the form below to create a new chapter.
          </DialogDescription>
        </DialogHeader>
        <form className="grid gap-4 py-4">
          {currentStep === 1 && (
            <>
              <div className="grid gap-2">
                <Label htmlFor="title">Chapter Title</Label>
                <Input
                  id="title"
                  placeholder="Enter chapter title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  className="min-h-[100px]"
                  id="description"
                  placeholder="Enter chapter description"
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
                <Label htmlFor="thumbnail">Thumbnail</Label>
                {!thumbnail && (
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
                      setThumbnail(res[0].url);
                    }}
                    onUploadError={(error) => {
                      alert(`ERROR! ${error.message}`);
                    }}
                  />
                )}
                {thumbnail && (
                  <div className="flex">
                    <Image
                      src={thumbnail}
                      alt="Thumbnail"
                      width={80}
                      height={80}
                      className="w-20 h-20 mr-2"
                    />
                    <button>
                      <TrashIcon
                        onClick={handleDeleteThumbnail}
                        className="text-black text-xl m-1"
                      />
                    </button>
                  </div>
                )}
              </div>
              <div className="grid gap-2">
                <Label htmlFor="video">Video</Label>
                <div className="flex items-center space-x-2">
                  <Checkbox id="videoAlreadyUploaded" onClick={handleVideoAlreadyUploaded} />
                  <Label >Video Alredy Uploaded</Label>
                </div>
                {!video && (
                  <div>
                    {!videoAlreadyUploaded ?
                      <SelectChapterCombobox selectedChapter={selectedChapter} setSelectedChapter={setVideo} setdeleteuploadedvidio={setdeleteuploadedvidio} videoAlreadyUploaded={videoAlreadyUploaded} />
                      :
                      <UploadButton
                        endpoint="chapterVideo"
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
                          setVideo(res[0].url);
                        }}
                        onUploadError={(error) => {
                          alert(`ERROR! ${error.message}`);
                        }}
                      />
                    }
                  </div>
                )}
                {video && (
                  <div className="flex">
                    <Button className={"flex mr-5"}>
                      <Link
                        href={video}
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
                <Label className="flex items-center gap-2" htmlFor="free">
                  <Switch id="free" onClick={handleFree} />
                  Free
                </Label>
              </div>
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
              <DialogFooter>
                <Button variant="outline" onClick={handlePrevious}>
                  Previous
                </Button>
                <DialogClose asChild>
                  <Button disabled={isLoading} type="submit" onClick={handleSubmit}>
                    {isLoading ? "Creating..." : "Create Chapter"}
                  </Button>
                </DialogClose>
              </DialogFooter>
            </>
          )}
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default CreateChapterButton;
