"use server";
import mongoose from "mongoose";
import UserProgress from "@/models/UserProgress";
import dbConnect from "@/lib/dbConnect";
import { revalidatePath } from "next/cache";
import moment from "moment";

export async function updateUserProgress({ userId, chapterId, currentProgress, chapterDuration, isCompleted }) {
    try {
        await dbConnect();

        // Validate input parameters
        const isChapterIdValid = mongoose.isValidObjectId(chapterId);
        if (!userId || !isChapterIdValid) {
            throw new Error("Invalid user ID or chapter ID.");
        }

        // Find and update user progress
        const updatedUserProgress = await UserProgress.findOneAndUpdate(
            { userId, chapterId },
            { currentProgress, chapterDuration, isCompleted },
            { new: true, runValidators: true }
        );

        // If no progress found, create a new user progress entry
        if (!updatedUserProgress) {
            const newUserProgress = new UserProgress({
                userId,
                chapterId,
                currentProgress,
                chapterDuration,
                isCompleted
            });

            await newUserProgress.save();
            // console.log("User progress created successfully!");

            return { success: true, data: JSON.parse(JSON.stringify(newUserProgress)) };
        }

        // console.log("User progress updated successfully!");
        revalidatePath("/")
        return { success: true, data: JSON.parse(JSON.stringify(updatedUserProgress)) };

    } catch (err) {
        console.error("Error updating user progress:", err);
        throw { success: false, message: err.message };
    }
}

export async function createUserProgress({ userId, chapterId, currentProgress, chapterDuration }) {
    try {
        await dbConnect();
        // Validate input parameters
        // console.log("test validate", userId, chapterId, currentProgress, chapterDuration)
        const isChapterIdValid = mongoose.isValidObjectId(chapterId);
        if (!userId || !isChapterIdValid || currentProgress === undefined || chapterDuration === undefined) {
            throw new Error("All fields (userId, chapterId, currentProgress, chapterDuration) are required and must be valid.");
        }

        // Create a new user progress instance
        const newUserProgress = new UserProgress({ userId, chapterId, currentProgress, chapterDuration });

        // Save the new user progress to the database
        await newUserProgress.save();
        // console.log("User progress created successfully!");

        return { success: true, data: JSON.parse(JSON.stringify(newUserProgress)) };
    } catch (err) {
        console.error("Error creating user progress:", err);
        throw { success: false, message: err.message };
    }
}
export async function getUserProgress({ userId, chapterId }) {
    try {
        await dbConnect();

        // Validate input parameters
        const isChapterIdValid = mongoose.isValidObjectId(chapterId);
        if (!userId || !isChapterIdValid) {
            throw new Error("Invalid user ID or chapter ID.");
        }

        // Find user progress by userId and chapterId
        const userProgress = await UserProgress.findOne({ userId, chapterId });

        if (!userProgress) {
            // console.log("User progress not found. Returning default progress.");
            return { success: true, data: { userId, chapterId, currentProgress: 0, chapterDuration: 0, isCompleted: false } };
        }

        // console.log("User progress fetched successfully!");
        return { success: true, data: JSON.parse(JSON.stringify(userProgress)) };
    } catch (err) {
        console.error("Error getting user progress:", err);
        return { success: true, data: { userId, chapterId, currentProgress: 0, chapterDuration: 0, isCompleted: false } }; // Return default progress on error
    }
}
export async function deleteUserProgress({ userId, chapterId }) {
    try {
        await dbConnect();

        // Validate input parameters
        const isChapterIdValid = mongoose.isValidObjectId(chapterId);
        if (!userId || !isChapterIdValid) {
            throw new Error("Invalid user ID or chapter ID.");
        }

        // Find and delete user progress
        const deletedUserProgress = await UserProgress.findOneAndDelete({ userId, chapterId });

        if (!deletedUserProgress) {
            throw new Error("User progress not found.");
        }

        // console.log("User progress deleted successfully!");

        return { success: true, data: deletedJSON.parse(JSON.stringify(userProgress)) };
    } catch (err) {
        console.error("Error deleting user progress:", err);
        throw { success: false, message: err.message };
    }
}
export async function getAllUserProgressForChapter(userId, chapterId) {
    try {
        await dbConnect();

        // Validate input parameter
        const isChapterIdValid = mongoose.isValidObjectId(chapterId);
        if (!isChapterIdValid) {
            throw new Error("Invalid chapter ID.");
        }

        // Find all user progress records for a given chapter
        const userProgressRecords = await UserProgress.findOne({ chapterId, userId });

        // console.log("User progress records fetched successfully!");

        return { success: true, data: userProgressRecords };
    } catch (err) {
        console.error("Error getting user progress records:", err);
        throw { success: false, message: err.message };
    }
}
export async function getUserProgressById(progressId) {
    try {
        await dbConnect();

        // Validate the input parameter
        if (!mongoose.isValidObjectId(progressId)) {
            throw new Error("Invalid progress ID.");
        }

        // Find user progress by ID
        const userProgress = await UserProgress.findById(progressId);

        if (!userProgress) {
            throw new Error("User progress not found.");
        }

        // console.log("User progress fetched successfully!");

        return { success: true, data: JSON.parse(JSON.stringify(userProgress)) };
    } catch (err) {
        console.error("Error getting user progress by ID:", err);
        throw { success: false, message: err.message };
    }
}


// Helper to get Monday-Sunday range for the current week
function getWeekRange() {
  const startOfWeek = moment().startOf("isoWeek").toDate(); // Monday
  const endOfWeek = moment().endOf("isoWeek").toDate(); // Sunday
  return { startOfWeek, endOfWeek };
}

export async function calculateIncrementalLearningHours(userId) {
  const { startOfWeek, endOfWeek } = getWeekRange(); // Get the current week's range
  const today = moment().isoWeekday(); // Current day of the week (1 = Monday)

  try {
    // Fetch and sort progress records for the week
    const progressRecords = await UserProgress.find({
      userId,
      updatedAt: { $gte: startOfWeek, $lte: endOfWeek },
    }).sort({ updatedAt: 1 }); // Sort by updated timestamp

    // Initialize daily progress tracking
    const dailyProgress = {
      Monday: 0,
      Tuesday: 0,
      Wednesday: 0,
      Thursday: 0,
      Friday: 0,
      Saturday: 0,
      Sunday: 0,
    };

    let previousProgress = 0; // Tracks cumulative progress up to the previous record

    // Calculate incremental progress
    progressRecords.forEach(record => {
      const recordDay = moment(record.updatedAt).isoWeekday(); // Get day of the week (1 = Monday)
      const dayName = moment(record.updatedAt).format("dddd"); // Get day name (e.g., "Monday")

      // Update progress for the day
      const newProgress = record.currentProgress - previousProgress;
      if (newProgress > 0) {
        dailyProgress[dayName] += newProgress; // Add incremental progress
      }

      previousProgress = record.currentProgress; // Update for the next record
    });

    // Convert daily progress to hours and retain data for the current day
    const result = Object.keys(dailyProgress).reduce((acc, dayName) => {
      acc[dayName] = (dailyProgress[dayName] / 3600).toFixed(2); // Convert seconds to hours
      return acc;
    }, {});

    // Ensure progress is visible up to today
    const todayName = moment().format("dddd"); // Get current day name (e.g., "Friday")
    if (!result[todayName]) {
      result[todayName] = 0; // Ensure current day is included, even if no progress
    }

    return result;
  } catch (error) {
    console.error("Error calculating incremental learning hours:", error);
    throw error;
  }
}

