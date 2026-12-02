"use server";

import dbConnect from "@/lib/dbConnect";
import Rating from "@/models/Rating";
import Course from "@/models/Course";
import mongoose from "mongoose";
import { revalidatePath } from "next/cache";

// Function to create a new rating
export async function createRating(userId, courseId, rating) {
  try {
    await dbConnect();

    // Validate input parameters
    if (!mongoose.isValidObjectId(userId) || !mongoose.isValidObjectId(courseId) || typeof rating !== "number") {
      throw new Error("Invalid input parameters.");
    }

    // Create a new rating instance
    const newRating = new Rating({ userId, courseId, rating });
    await newRating.save();

    // Update the average rating for the course
    await updateAverageRating(courseId);

    // console.log("Rating created successfully!");
    revalidatePath(`/courses/${courseId}`);
    return { success: true, data: JSON.parse(JSON.stringify(newRating)) };
  } catch (err) {
    console.error("Error creating rating:", err);
    throw { success: false, message: err.message };
  }
}

// Function to update the average rating of a course
async function updateAverageRating(courseId) {
  const ratings = await Rating.find({ courseId });
  const averageRating = ratings.reduce((acc, rating) => acc + rating.rating, 0) / ratings.length;

  await Course.findByIdAndUpdate(courseId, { averageRating });
}

// Function to get all ratings for a course
export async function getRatingsByCourseId(courseId) {
  try {
    await dbConnect();

    // Validate input parameter
    if (!mongoose.isValidObjectId(courseId)) {
      throw new Error("Invalid course ID.");
    }

    const ratings = await Rating.find({ courseId });
    // console.log("Ratings retrieved successfully!");
    return { success: true, data: ratings.map(rating => JSON.parse(JSON.stringify(rating))) };
  } catch (err) {
    console.error("Error retrieving ratings:", err);
    throw { success: false, message: err.message };
  }
}

// Function to get all ratings by a user
export async function getRatingsByUserId(userId) {
  try {
    await dbConnect();

 
    const ratings = await Rating.find({ userId });
    // console.log("Ratings retrieved successfully!");
    return { success: true, data: ratings.map(rating => JSON.parse(JSON.stringify(rating))) };
  } catch (err) {
    console.error("Error retrieving ratings:", err);
    throw { success: false, message: err.message };
  }
}

// Function to update a rating
export async function updateRating(ratingId, newRating) {
  try {
    await dbConnect();

    // Validate input parameters
    if (!mongoose.isValidObjectId(ratingId) || typeof newRating !== "number") {
      throw new Error("Invalid input parameters.");
    }

    const rating = await Rating.findByIdAndUpdate(ratingId, { rating: newRating }, { new: true });

    if (!rating) {
      throw new Error("Rating not found.");
    }

    // Update the average rating for the course
    await updateAverageRating(rating.courseId);

    // console.log("Rating updated successfully!");
    revalidatePath(`/courses/${rating.courseId}`);
    return { success: true, data: JSON.parse(JSON.stringify(rating)) };
  } catch (err) {
    console.error("Error updating rating:", err);
    throw { success: false, message: err.message };
  }
}

// Function to delete a rating
export async function deleteRating(ratingId) {
  try {
    await dbConnect();

    // Validate input parameter
    if (!mongoose.isValidObjectId(ratingId)) {
      throw new Error("Invalid rating ID.");
    }

    const rating = await Rating.findByIdAndDelete(ratingId);

    if (!rating) {
      throw new Error("Rating not found.");
    }

    // Update the average rating for the course
    await updateAverageRating(rating.courseId);

    // console.log("Rating deleted successfully!");
    revalidatePath(`/courses/${rating.courseId}`);
    return { success: true, message: "Rating deleted successfully!" };
  } catch (err) {
    console.error("Error deleting rating:", err);
    throw { success: false, message: err.message };
  }
}
