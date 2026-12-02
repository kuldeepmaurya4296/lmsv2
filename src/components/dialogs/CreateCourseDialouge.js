"use client";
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
import {
  SelectValue,
  SelectTrigger,
  SelectItem,
  SelectGroup,
  SelectContent,
  Select,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { useState } from "react";
import { RxCross2 } from "react-icons/rx";
import { createCourse } from "@/utils/Course";
import { getCurrentUser } from "@/utils/User";
import { UploadButton } from "@uploadthing/react";
import { createCategory } from "@/utils/Category";

export default function CreateCourseDialogue({ teachersData, category }) {
  // State variables to store input values
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [keyPoints, setKeyPoints] = useState("");
  const [teachers, setTeachers] = useState([]);
  const [image, setImage] = useState("");
  const [categories, setCategories] = useState([]);
  const [published, setPublished] = useState(false);
  const [beginnerPrice, setBeginnerPrice] = useState(0);
  const [intermediatePrice, setIntermediatePrice] = useState(0);
  const [advancedPrice, setAdvancedPrice] = useState(0);
  const [currentStep, setCurrentStep] = useState(1);
  const [categoryTitle,setCategoryTitle]=useState("")

  const handleSwitchChange = (event) => {
    setPublished((prevState) => !prevState);
  };

  const removeTeacher = (teacherToRemove) => {
    setTeachers((prevTeachers) =>
      prevTeachers.filter((teacher) => teacher !== teacherToRemove)
    );
  };

  const handleCategory = async () => {

    const result = await createCategory(categoryTitle);
    setCategoryTitle("")
    alert("Category Created Successfully!")
    // // console.log(result)
  }

  const handleSubmit = async () => {
    try {
      if (!title) {
        alert("Please enter a course title.");
        return;
      }
      if (!description) {
        alert("Please enter a course description.");
        return;
      }
      if (!image) {
        alert("Please provide a course image URL.");
        return;
      }
      if (categories.length === 0) {
        alert("Please select at least one category.");
        return;
      }
      if (teachers.length === 0) {
        alert("Please select at least one teacher.");
        return;
      }

      await createCourse(
        title,
        { desc: description, points: keyPoints.split(",") },
        image,
        categories,
        {
          beginner: beginnerPrice,
          intermediate: intermediatePrice,
          advanced: advancedPrice,
        },
        teachers
      );

      setTitle("");
      setDescription("");
      setKeyPoints("");
      setTeachers([]);
      setImage("");
      setCategories([]);
      setPublished(false);
      setBeginnerPrice(0);
      setIntermediatePrice(0);
      setAdvancedPrice(0);
      alert("Course created successfully!");
    } catch (err) {
      console.error("Error creating course:", err.message);
      alert("Failed to create course. Please try again later.");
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
        <Button variant="primary">
          {" "}
          <PlusIcon className="h-4 w-4 mr-2" />
          Create Course
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[800px]">
        <DialogHeader>
          <DialogTitle>Create New Course</DialogTitle>
          <DialogDescription>
            Fill out the form below to create a new course.
          </DialogDescription>
        </DialogHeader>
        <form className="grid gap-4 py-4">
          {currentStep === 1 && (
            <>
              <div className="grid gap-2">
                <Label htmlFor="title">Title</Label>
                <Input
                  id="title"
                  placeholder="Enter course title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  className="min-h-[100px]"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  id="description"
                  placeholder="Enter course description"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="points">Key Points</Label>
                <Textarea
                  className="min-h-[100px]"
                  value={keyPoints}
                  onChange={(e) => setKeyPoints(e.target.value)}
                  id="points"
                  placeholder="Enter key points (one per line)"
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
                <Label htmlFor="image">Image</Label>
                <div className="flex items-center gap-2">
                  <UploadButton
                    endpoint="courseImage"
                    onClientUploadComplete={(res) => {
                      setImage(res[0].url);
                    }}
                    onUploadError={(error) => {
                      alert(`ERROR! ${error.message}`);
                    }}
                  />

                  {image && (
                    <div className="flex-1">
                      <img
                        alt="Course Image"
                        className="rounded-md object-cover"
                        height={100}
                        src={image}
                        style={{
                          aspectRatio: "100/100",
                          objectFit: "cover",
                        }}
                        width={100}
                      />
                    </div>
                  )}
                </div>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="teachers">Teachers</Label>
                <div className="flex  gap-2">
                  {teachers.map((teacherId) => {
                    const teacherData = teachersData.find(
                      (data) => data._id === teacherId
                    );
                    return (
                      <div
                        className="relative bg-gray-200 p-2 px-5 rounded-xl"
                        key={teacherId}
                      >
                        {teacherData && (
                          <>
                            <button
                              onClick={() => removeTeacher(teacherData)}
                              className="absolute top-0 right-0 bg-gray-950 text-white rounded-2xl"
                            >
                              <RxCross2 />
                            </button>
                            <div className="flex justify-center items-center gap-4">
                              <img
                                src={teacherData.profilePicture}
                                className="h-8 rounded-full"
                                alt=""
                              />
                              <span>{teacherData.name} </span>
                            </div>{" "}
                          </>
                        )}
                      </div>
                    );
                  })}
                </div>
                <Select
                  id="teachers"
                  multiple
                  onValueChange={(e) =>
                    setTeachers((prevTeachers) => [...prevTeachers, e])
                  }
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select teachers" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      {teachersData.map((teacher) => (
                        <SelectItem key={teacher._id} value={teacher._id}>
                          <div className="flex justify-center items-center gap-4">
                            <img
                              src={teacher.profilePicture}
                              className="h-8 rounded-full"
                              alt=""
                            />
                            <span>{teacher.name} </span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="category">Categories</Label>
                <div className="flex items-center gap-2">
                  <Select
                    id="category"
                    multiple
                    onValueChange={(e) => setCategories(e)}
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select categories" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        {category.map((categories) => (
                          <SelectItem
                            key={categories._id}
                            value={categories._id}
                          >
                            {categories.title}
                          </SelectItem>
                        ))}
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                  <Dialog>
          <DialogTrigger asChild>
            <Button size="sm">Add Category</Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Add Category</DialogTitle>
              <DialogDescription>
                Enter a new category for the course.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label className="text-right" htmlFor="category-name">
                  Category Name
                </Label>
                <Input className="col-span-3" id="category-name" value={categoryTitle} onChange={(e) => setCategoryTitle(e.target.value)} />
              </div>
            </div>
            <DialogFooter>
              <Button type="submit" onClick={handleCategory}>Add Category</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
                </div>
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
              <div className="grid grid-cols-3 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="beginner-price">Beginner Price</Label>
                  <Input
                    id="beginner-price"
                    placeholder="0"
                    type="number"
                    onChange={(e) => setBeginnerPrice(e.target.value)}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="intermediate-price">Intermediate Price</Label>
                  <Input
                    id="intermediate-price"
                    placeholder="0"
                    type="number"
                    onChange={(e) => setIntermediatePrice(e.target.value)}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="advanced-price">Advanced Price</Label>
                  <Input
                    id="advanced-price"
                    placeholder="0"
                    type="number"
                    onChange={(e) => setAdvancedPrice(e.target.value)}
                  />
                </div>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="published">Published</Label>
                <Switch
                  id="published"
                  checked={published}
                  onCheckedChange={handleSwitchChange}
                />
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={handlePrevious}>
                  Previous
                </Button>
                <Button onClick={handleSubmit} type="submit">
                  Create Course
                </Button>
              </DialogFooter>
            </>
          )}
        </form>
      </DialogContent>
    </Dialog>
  );
}

function PlusIcon(props) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 12h14" />
      <path d="M12 5v14" />
    </svg>
  );
}
