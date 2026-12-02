import React from "react";
import { Button } from "../ui/button";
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
import { updateCourseCategory } from "@/utils/Course";
import { toast } from "../ui/use-toast";

function UpdateCategoryDialougeButton({ categoryId, courseId }) {
  const handleUpdateCategory = async () => {
    try {
      // Call updateCoursePrice function with appropriate parameters
      await updateCourseCategory(courseId, categoryId);
      toast({
        title: "Category updated successfully!",
        variant: "default",
      });
      // Optionally, you can add code to handle success scenario (e.g., show a success message)
      // // console.log("Course Category updated successfully!");
    } catch (error) {
      // Handle errors (e.g., display an error message)
      console.error("Error updating course category:", error);
    }
  };

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button
          variant="outline"
          className="bg-white text-gray-800 hover:bg-gray-100 "
        >
          Update Category
        </Button>
      </AlertDialogTrigger>

      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
          <AlertDialogDescription>
            This action cannot be undone. This will permanently update category
            and remove your data from our servers.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          {/* Call handleUpdatePricing function when Continue button is clicked */}
          <AlertDialogAction onClick={handleUpdateCategory}>
            Continue
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

export default UpdateCategoryDialougeButton;
