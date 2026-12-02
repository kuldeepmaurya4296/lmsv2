"use server";

import dbConnect from "@/lib/dbConnect";
import Chapter from "@/models/Chapter";
import mongoose from "mongoose";
import { revalidatePath } from "next/cache";
import { cache } from "react";
import Mux from "@mux/mux-node";
import MuxData from "../models/MuxData";
import { createRequest, updateRequest } from "@/utils/Requests"; // Import the updateRequest function
import Assignment from "@/models/Assignment";
import { auth } from "@clerk/nextjs/server";
import User from "@/models/User";
import Request from "@/models/Request"; // Ensure this import is correct
import { Title } from "@radix-ui/react-toast";

const { video } = new Mux(
  process.env.MUX_TOKEN_ID,
  process.env.MUX_TOKEN_SECRET
);

export async function createChapter({
  title,
  description,
  videoUrl,
  isPublished,
  isFree,
  courseId,
  tierType,
  thumbnailUrl,
}) {
  try {
    await dbConnect();

    // Get the current user ID from Clerk
    const { userId } = await auth();
    // // console.log(userId)
    const user = await User.findOne({ userId });

    if (!user) {
      throw new Error("User not found. ");
    }

    // Check if the user role is admin
    const isAdmin = user.role === "admin";

    // Validate input parameters
    if (
      !title ||
      !description ||
      !videoUrl ||
      !thumbnailUrl ||
      !mongoose.isValidObjectId(courseId) ||
      !["Beginner", "Intermediate", "Advanced"].includes(tierType)
    ) {
      throw new Error("All fields are required and must be valid.");
    }

    // Determine the next available sNo
    const lastChapter = await Chapter.findOne({ courseId }).sort({ sNo: -1 });
    const lastAssignment = await Assignment.findOne({ courseId }).sort({ sNo: -1 });
    const lastSNo = Math.max(lastChapter ? lastChapter.sNo : 0, lastAssignment ? lastAssignment.sNo : 0);
    const sNo = lastSNo + 1;

    // Create a Mux asset from the videoUrl
    const asset = await video.assets.create({
      input: videoUrl,
      playback_policy: "public",
      test: false,
    });

    // Create a new chapter instance
    const newChapter = new Chapter({
      title,
      description,
      videoUrl,
      sNo,
      isPublished,
      isFree,
      courseId,
      tierType,
      thumbnailUrl,
    });

    // Save the new chapter to the database
    await newChapter.save();

    // Save the Mux data to the MuxData model
    // // console.log(newChapter)
    const muxData = new MuxData({
      assetId: asset.id,
      playbackId: asset.playback_ids?.[0].id,
      chapterId: newChapter._id,
    });
    await muxData.save();

    // // console.log("Chapter created successfully!");
    
    // Trigger request logic if the user is not an admin
    if (!isAdmin) {
       await createRequest({
        userId: user._id,
        courseId,
        type: "Chapter",
        changes: { title, description, videoUrl, sNo, isPublished, isFree, tierType, thumbnailUrl },
        chapterId: newChapter._id
      })
      // // console.log("ChapterData",chapter)
    }
    // // console.log("snkdnaska")
    revalidatePath(`/courses/[courseId]`,"layout");
    return { success: true, data: JSON.parse(JSON.stringify(newChapter)) };
  } catch (err) {
    console.error("Error creating chapter:", err);
    throw { success: false, message: err.message };
  }
}

export async function approveChapter(requestId, review) {
  try {
    await dbConnect();

    // Validate input parameters
    if (!mongoose.isValidObjectId(requestId)) {
      throw new Error("Invalid Request ID.");
    }

    // Find the chapter by its ID
    const request = await Request.findById(requestId);

    // If the chapter doesn't exist, throw an error
    if (!request) {
      throw new Error("request not found.");
    }

    // Find the request associated with this chapter
    const chapter = await Chapter.findById(request.chapterId);

    if (!Chapter) {
      throw new Error("No pending request found for this chapter.");
    }

    // Log the current state of chapter and request
    console.log('Request changes:', request.changes);
    console.log('Chapter before update:', chapter);

    // Define allowed fields to update
    const allowedFields = ["title", "description", "thumbnailUrl", "isPublished", "isFree"];

    // Apply changes based on the request
    for (const [key, value] of Object.entries(request.changes)) {
      if (allowedFields.includes(key)) {
        switch (key) {
          case "title":
            chapter.title = value;
            break;
          case "description":
            if (typeof value === "object" && value !== null) {
                // Update fields inside description
                if (value.desc !== undefined) chapter.description.desc = value.desc;
                if (Array.isArray(value.points)) chapter.description.points = value.points;
              } else {
                console.warn("Invalid description format.");
              }
              break;
          case "thumbnailUrl":
            chapter.thumbnailUrl = value;
            break;
          case "isPublished":
            chapter.isPublished = value;
            break;
          case "isFree":
            chapter.isFree = value;
            break;
          default:
            console.warn(`Attempted to update unauthorized field: ${key}`);
        }
      } else {
        console.warn(`Attempted to update unauthorized field: ${key}`);
      }
    }

    // Log chapter after applying changes
    console.log('Chapter after update:', chapter);

    // Save the updated chapter
    chapter.approvedStatus="Approved";
    await chapter.save();

    // Update the request status to "Approved"
    request.status = "Approved";
    request.review = review || ""; // Add review if provided
    await request.save();

    // Revalidate the course page (if applicable)
    revalidatePath(`/courses/${chapter.courseId}`);

    console.log("Chapter approved successfully!");

    return { success: true, data: JSON.parse(JSON.stringify(chapter)) };
  } catch (err) {
    console.error("Error approving chapter:", err);
    throw { success: false, message: err.message || "An error occurred while approving the chapter." };
  }
}


export async function rejectChapter(requestId, review) {
  try {
    await dbConnect();

    // Validate input parameters
    if (!mongoose.isValidObjectId(requestId)) {
      throw new Error("Invalid Request ID .");
    }

    // Find the chapter by its ID
    const request = await Request.findById(requestId);

    // If the chapter doesn't exist, throw an error
    if (!request) {
      throw new Error("request not found.");
    }

    const chapter = await Chapter.findById(request.chapterId);
    // Update the approvedStatus to "Rejected" and set the review
    chapter.approvedStatus = "Rejected";
    chapter.review = review;

    // Save the updated chapter
    const updatedChapter = await chapter.save();

    // Find the request associated with this chapter
    

    if (request) {
      // Update the request status to "Rejected"
      request.status = "Rejected";
      request.review = review;
      await request.save();
    }

    // console.log("Chapter rejected successfully!");
    revalidatePath(`/courses/[courseId]`);

    return { success: true, data: JSON.parse(JSON.stringify(updatedChapter)) };
  } catch (err) {
    console.error("Error rejecting chapter:", err);
    throw { success: false, message: err.message };
  }
}

export async function pendingChapter(chapterId) {
  try {
    await dbConnect();

    // Validate input parameters
    if (!mongoose.isValidObjectId(chapterId)) {
      throw new Error("Invalid  Chapter ID, or review.");
    }

    // Find the assignment by courseId and assignmentId
    const chapter = await Chapter.findById({
      _id: chapterId,
    });

    // If the assignment doesn't exist, throw an error
    if (!chapter) {
      throw new Error("Chapter not found.");
    }

    // Update the approvedStatus to "Rejected" and set the review
    chapter.approvedStatus = "Pending";
    chapter.review = "";

    // Save the updated assignment
    const updatedChapter = await chapter.save();

    // console.log("Chapter pending successfully!");
    revalidatePath(`/courses/[courseId]`);

    return { success: true, data: JSON.parse(JSON.stringify(updatedChapter)) };
  } catch (err) {
    console.error("Error pending Chapter:", err);
    throw { success: false, message: err.message };
  }
}

export async function updateChapterIsFree(chapterId, isFree) {
  try {
    await dbConnect();

    // Get the current user ID from Clerk
    const { userId } = await auth();
    const user = await User.findOne({ userId });

    if (!user) {
      throw new Error("User not found.");
    }

    // Check if the user role is admin
    const isAdmin = user.role === "admin";

    // Validate input parameters
    if (!mongoose.isValidObjectId(chapterId) || typeof isFree !== "boolean") {
      throw new Error("Invalid chapter ID or isFree value.");
    }

    // Find the chapter by its ID
    const chapter = await Chapter.findById(chapterId);

    // If the chapter doesn't exist, throw an error
    if (!chapter) {
      throw new Error("Chapter not found.");
    }

    const courseId = chapter.courseId;

    // If the user is an admin, update the isFree field directly
    if (isAdmin) {
      chapter.isFree = isFree;
      const updatedChapter = await chapter.save();
      revalidatePath(`/courses/[courseId]`);

      return { success: true, data: JSON.parse(JSON.stringify(updatedChapter)) };
    }

    // If the user is not an admin, create a request for review
    await createRequest({
      userId: user._id,
      courseId,
      type: "Chapter",
      changes: { isFree:isFree },
      chapterId: chapter._id,
    });

    // Revalidate the path to trigger any updates related to the course
    revalidatePath(`/courses/[courseId]`);

    return { success: true, message: "Request generated for chapter update" };
  } catch (err) {
    console.error("Error updating chapter isFree:", err);
    throw {
      success: false,
      message: err.message || "An error occurred while updating chapter isFree status.",
    };
  }
}


export async function updateChapterPublished(chapterId, isPublished) {
  try {
    await dbConnect();

    // Get the current user ID from Clerk
    const { userId } = await auth();
    const user = await User.findOne({ userId });

    if (!user) {
      throw new Error("User not found.");
    }

    // Check if the user role is admin
    const isAdmin = user.role === "admin";

    // Validate input parameters
    if (!mongoose.isValidObjectId(chapterId) || typeof isPublished !== "boolean") {
      throw new Error("Invalid chapter ID or isPublished value.");
    }

    // Find the chapter by its ID
    const chapter = await Chapter.findById(chapterId);

    // If the chapter doesn't exist, throw an error
    if (!chapter) {
      throw new Error("Chapter not found.");
    }

    const courseId = chapter.courseId;

    // If the user is an admin, update the chapter's isPublished field directly
    if (isAdmin) {
      chapter.isPublished = isPublished;
      const updatedChapter = await chapter.save();
      revalidatePath(`/courses/[courseId]`);

      return { success: true, data: JSON.parse(JSON.stringify(updatedChapter)) };
    }

    // If the user is not an admin, create a request for review
    await createRequest({
      userId: user._id,
      courseId,
      type: "Chapter",
      changes: { isPublished:isPublished },
      chapterId: chapter._id,
    });

    // Revalidate the path to trigger any updates related to the course
    revalidatePath(`/courses/[courseId]`);

    return { success: true, message: "Request generated for chapter update" };
  } catch (err) {
    console.error("Error updating chapter isPublished:", err);
    throw {
      success: false,
      message: err.message || "An error occurred while updating chapter isPublished status.",
    };
  }
}


export async function deleteChapter(chapterId) {
  try {
    await dbConnect();

    // Check if the categoryId is a valid MongoDB ObjectId
    if (!mongoose.isValidObjectId(chapterId)) {
      throw new Error("Invalid Chapter ID.");
    }

    // Find the category by ID
    const chapter = await Chapter.findById(chapterId);

    // Check if the category exists
    if (!chapter) {
      throw new Error("Category not found.");
    }

    // Delete the category
    await Chapter.deleteOne({ _id: chapterId });

    // console.log("Chapter deleted successfully!");
    revalidatePath(`/courses/[courseId]`);

    return { success: true, message: "Chapter deleted successfully!" };
  } catch (err) {
    console.error("Error deleting chapter:", err);
    throw { success: false, message: err.message };
  }
}

export const updateChapterTitle = async (chapterId, newTitle) => {
  try {
    await dbConnect();

    // Get the current user ID from Clerk
    const { userId } = await auth();
    const user = await User.findOne({ userId });

    if (!user) {
      throw new Error("User not found.");
    }

    // Check if the user role is admin
    const isAdmin = user.role === "admin";

    // Validate input parameters
    if (!mongoose.isValidObjectId(chapterId) || !newTitle) {
      throw new Error("Invalid chapter ID or new title.");
    }

    // Find the chapter by its ID
    const chapter = await Chapter.findById(chapterId);
    if (!chapter) {
      throw new Error("Chapter not found.");
    }

    const courseId = chapter.courseId;

    // If the user is an admin, update the chapter's title directly
    if (isAdmin) {
      chapter.title = newTitle;
      const updatedChapter = await chapter.save();
      revalidatePath(`/courses/[courseId]`);

      return { success: true, data: JSON.parse(JSON.stringify(updatedChapter)) };
    }

    // If the user is not an admin, create a request for review
    await createRequest({
      userId: user._id,
      courseId,
      type: "Chapter",
      changes: { title:newTitle },
      chapterId: chapter._id,
    });

    // Revalidate the path to trigger any updates related to the course
    revalidatePath(`/courses/[courseId]`);

    return { success: true, message: "Request generated for chapter title update" };
  } catch (err) {
    console.error("Error updating chapter title:", err);
    throw {
      success: false,
      message: err.message || "An error occurred while updating chapter title.",
    };
  }
};


export async function updateChapterDesc(chapterId, newDesc) {
  try {
    await dbConnect();

    // Get the current user ID from Clerk
    const { userId } = await auth();
    const user = await User.findOne({ userId });

    if (!user) {
      throw new Error("User not found.");
    }

    // Check if the user role is admin
    const isAdmin = user.role === "admin";

    // Validate input parameters
    if (!mongoose.isValidObjectId(chapterId) || !newDesc) {
      throw new Error("Invalid chapter ID or new description.");
    }

    // Find the chapter by its ID
    const chapter = await Chapter.findById(chapterId);
    if (!chapter) {
      throw new Error("Chapter not found.");
    }

    const courseId = chapter.courseId;

    // If the user is an admin, update the chapter description directly
    if (isAdmin) {
      chapter.description = newDesc;
      const updatedChapter = await chapter.save();
      revalidatePath(`/courses/[courseId]`);

      return { success: true, data: JSON.parse(JSON.stringify(updatedChapter)) };
    }

    // If the user is not an admin, create a request for review
    await createRequest({
      userId: user._id,
      courseId,
      type: "Chapter",
      changes: { description: newDesc },
      chapterId: chapter._id,
    });

    // Revalidate the path to trigger any updates related to the course
    revalidatePath(`/courses/[courseId]`);

    return { success: true, message: "Request generated for chapter description update" };
  } catch (err) {
    console.error("Error updating chapter description:", err);
    throw {
      success: false,
      message: err.message || "An error occurred while updating chapter description.",
    };
  }
}


export async function updateChapterContent(chapterId, videoUrl) {
  try {
    await dbConnect();

    // Get the current user ID from Clerk
    const { userId } = await auth();
    const user = await User.findOne({ userId });

    if (!user) {
      throw new Error("User not found.");
    }

    // Check if the user role is admin
    const isAdmin = user.role === "admin";

    // Validate input parameters
    if (!mongoose.isValidObjectId(chapterId) || !videoUrl) {
      throw new Error("Invalid chapter ID or new Video Url.");
    }

    // Find the chapter by its ID
    const chapter = await Chapter.findById(chapterId);
    const courseId = chapter.courseId;

    // If the chapter doesn't exist, throw an error
    if (!chapter) {
      throw new Error("Chapter not found.");
    }

    // Create a Mux asset from the new video URL
    const asset = await video.assets.create({
      input: videoUrl,
      playback_policy: "public",
      test: false,
    });

    // Update the chapter's videoUrl
    chapter.videoUrl = videoUrl;

    // Save the updated chapter
    const updatedChapter = await chapter.save();

    // Update the MuxData model
    const muxData = await MuxData.findOne({ chapterId: chapterId });
    if (muxData) {
      muxData.assetId = asset.id;
      muxData.playbackId = asset.playback_ids?.[0].id;
      await muxData.save();
    } else {
      const newMuxData = new MuxData({
        assetId: asset.id,
        playbackId: asset.playback_ids?.[0].id,
        chapterId: updatedChapter._id,
      });
      await newMuxData.save();
    }

    // console.log("Chapter videoUrl and Mux data updated successfully!");


    revalidatePath(`/courses/[courseId]`);

    return { success: true, data: JSON.parse(JSON.stringify(updatedChapter)) };
  } catch (err) {
    console.error("Error updating chapter videoUrl:", err);
    throw { success: false, message: err.message };
  }
}

export const getChaptersByCourseId = cache(async (courseId) => {
  await dbConnect();

  // Check if the courseId is a valid MongoDB ObjectId
  if (!mongoose.isValidObjectId(courseId)) {
    throw new Error("Invalid course ID.");
  }

  // Find chapters associated with the course
  const chapters = await Chapter.find({ courseId }).sort({ sNo: 1 });

  return chapters;
});

export const getChapterById = cache(async (chapterId) => {
  await dbConnect();

  // Check if the chapterId is a valid MongoDB ObjectId
  if (!mongoose.isValidObjectId(chapterId)) {
    throw new Error("Invalid chapter ID.");
  }

  // Find the chapter by its ID
  const chapter = await Chapter.findById(chapterId).sort({ sNo: 1 });

  // If the chapter is not found, throw an error
  if (!chapter) {
    throw new Error("Chapter not found.");
  }

  return JSON.parse(JSON.stringify(chapter));
});

export const getChapterCountByCourseId = cache(async (courseId) => {
  try {
    await dbConnect();

    // Check if the courseId is a valid MongoDB ObjectId
    if (!mongoose.isValidObjectId(courseId)) {
      throw new Error("Invalid course ID.");
    }

    // Count the number of chapters for the given courseId
    const chapterCount = await Chapter.countDocuments({ 
      courseId,
      approvedStatus: "Approved"
    });

    return chapterCount;
  } catch (err) {
    console.error("Error getting chapter count:", err);
    throw err;
  }
});

export const getMuxDataByChapterId = cache(async (chapterId) => {
  await dbConnect();

  // Check if the chapterId is a valid MongoDB ObjectId
  if (!mongoose.isValidObjectId(chapterId)) {
    throw new Error("Invalid chapter ID.");
  }

  // Find the MuxData document where the chapterId matches
  const muxData = await MuxData.findOne({ chapterId });

  return JSON.parse(JSON.stringify(muxData)).playbackId;
});


export async function updateChapterThumbnail(chapterId, thumbnailUrl) {
  try {
    await dbConnect();

    // Get the current user ID from Clerk
    const { userId } = await auth();
    const user = await User.findOne({ userId });

    if (!user) {
      throw new Error("User not found.");
    }

    // Check if the user role is admin
    const isAdmin = user.role === "admin";

    // Validate input parameters
    if (!mongoose.isValidObjectId(chapterId) || !thumbnailUrl) {
      throw new Error("Invalid chapter ID or new Thumbnail URL.");
    }

    // Find the chapter by its ID
    const chapter = await Chapter.findById(chapterId);
    if (!chapter) {
      throw new Error("Chapter not found.");
    }

    const courseId = chapter.courseId;

    // If the user is an admin, update the thumbnail directly
    if (isAdmin) {
      chapter.thumbnailUrl = thumbnailUrl;
      const updatedChapter = await chapter.save();
      revalidatePath(`/courses/[courseId]/[chapterId]`);

      return { success: true, data: JSON.parse(JSON.stringify(updatedChapter)) };
    }

    // If the user is not an admin, create a request for review
    await createRequest({
      userId: user._id,
      courseId,
      type: "Chapter",
      changes: { thumbnailUrl:thumbnailUrl },
      chapterId: chapter._id,
    });

    // Revalidate the path to trigger any updates related to the course
    revalidatePath(`/courses/[courseId]/[chapterId]`);

    return { success: true, message: "Request generated for chapter thumbnail update" };
  } catch (err) {
    console.error("Error updating chapter thumbnail URL:", err);
    throw {
      success: false,
      message: err.message || "An error occurred while updating chapter thumbnail.",
    };
  }
}


export async function getVideoDurationByChapterId(chapterId) {
  // try {
    await dbConnect();

    // Find the Mux data by chapter ID
    const muxData = await MuxData.findOne({ chapterId });
    if (!muxData) {
      throw new Error("Mux data not found for the given chapter ID.");
    }

    // Fetch the asset details from Mux
    const asset = await video.Assets.get(muxData.assetId);
    if (!asset) {
      throw new Error("Asset not found in Mux.");
    }


    // Return the duration of the video
    return asset.duration || 0;
  // } 
  // catch (err) {
  //   console.error("Error getting video duration by chapter ID:", err);
  //   throw err;
  // }
}

export async function getVideoDurationsByChapterIds(chapterIds) {
  await dbConnect();

  // Validate input parameters
  if (!Array.isArray(chapterIds) || chapterIds.some(id => !mongoose.isValidObjectId(id))) {
    throw new Error("Invalid chapter IDs.");
  }

  const durations = {};

  for (const chapterId of chapterIds) {
    try {
      const muxData = await MuxData.findOne({ chapterId });
      if (!muxData) {
        throw new Error(`Mux data not found for chapter ID: ${chapterId}`);
      }

      const asset = await video.assets.retrieve(muxData.assetId);
      if (!asset) {
        throw new Error(`Asset not found in Mux for chapter ID: ${chapterId}`);
      }

      durations[chapterId] = Math.round(asset.duration / 60); // Convert duration to minutes
    } catch (err) {
      console.error(`Error processing chapter ID ${chapterId}:`, err);
      durations[chapterId] = 0; // Set duration to 0 if any error occurs
    }
  }

  return durations;
}