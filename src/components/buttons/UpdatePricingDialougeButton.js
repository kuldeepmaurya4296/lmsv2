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
import { updateCoursePrice } from "@/utils/Course";

function UpdatePricingDialougeButton({
  courseId,
  beginner,
  intermediate,
  advanced,
}) {
  const beginnerPrice = parseInt(beginner);
  const intermediatePrice = parseInt(intermediate);
  const advancedPrice = parseInt(advanced);
  // // console.log(courseId)
  const handleUpdatePricing = async () => {

    try {
      // Call updateCoursePrice function with appropriate parameters
      await updateCoursePrice(courseId, "beginner", beginnerPrice);
      await updateCoursePrice(courseId, "intermediate", intermediatePrice);
      await updateCoursePrice(courseId, "advanced", advancedPrice);

      // Optionally, you can add code to handle success scenario (e.g., show a success message)
      // // console.log("Course prices updated successfully!");
    } catch (error) {
      // Handle errors (e.g., display an error message)
      console.error("Error updating course prices:", error);
    }
  };

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button
          variant="outline"
          className="bg-gray-900 text-white hover:bg-gray-800 hover:text-white"
        >
          Update Pricing
        </Button>
      </AlertDialogTrigger>

      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
          <AlertDialogDescription>
            This action cannot be undone. This will permanently update pricing
            and remove your data from our servers.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          {/* Call handleUpdatePricing function when Continue button is clicked */}
          <AlertDialogAction onClick={handleUpdatePricing}>
            Continue
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

export default UpdatePricingDialougeButton;
