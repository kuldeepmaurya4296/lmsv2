"use server";
import mongoose from "mongoose";
import Attachment from "@/models/Attachment";
import dbConnect from "@/lib/dbConnect";
import { revalidatePath } from "next/cache";

export async function createAttachment({ url, chapterId, courseId, title, assignmentThumbnail }) {
  try {
    await dbConnect();

    // Validate input parameters
    const isChapterIdValid = mongoose.isValidObjectId(chapterId);
    const isCourseIdValid = mongoose.isValidObjectId(courseId);

    console.log("Validation Check:", {
      url,
      chapterId,
      isChapterIdValid,
      courseId,
      isCourseIdValid,
      title,
      assignmentThumbnail,
    });

    if (!url || !isChapterIdValid || !isCourseIdValid || !title) {
      throw new Error(
        "All fields (url, chapterId, courseId, title) are required and must be valid."
      );
    }

    // Create a new attachment instance
    const newAttachment = new Attachment({ url, chapterId, courseId, title, assignmentThumbnail });

    // Save the new attachment to the database
    await newAttachment.save();
    // console.log("Attachment created successfully!");

    // Optionally, you can revalidate a specific path if needed
    revalidatePath(`/courses/${courseId}/${chapterId}`);

    return { success: true, data: JSON.parse(JSON.stringify(newAttachment)) };
  } catch (err) {
    console.error("Error creating attachment:", err);
    throw { success: false, message: err.message };
  }
}

export async function deleteAttachment(attachmentId) {
  try {
    await dbConnect();

    // Validate the input parameter
    if (!mongoose.isValidObjectId(attachmentId)) {
      throw new Error("Invalid attachment ID.");
    }

    // Find the attachment by ID and remove it from the database
    const deletedAttachment = await Attachment.findById(attachmentId);

    if (!deletedAttachment) {
      throw new Error("Attachment not found.");
    }

    // Delete the category
    await Attachment.deleteOne({ _id: attachmentId });
    // console.log("Attachment deleted successfully!");

    // Optionally, you can revalidate a specific path if needed
    revalidatePath(`/courses/[courseId]/[chapterId]`);

    return { success: true, data: JSON.parse(JSON.stringify(deletedAttachment)) };
  } catch (err) {
    console.error("Error deleting attachment:", err);
    throw { success: false, message: err.message };
  }
}

export async function updateAttachmentUrl(attachmentId, newUrl) {
  try {
    await dbConnect();

    // Validate the input parameters
    if (!mongoose.isValidObjectId(attachmentId) || !newUrl) {
      throw new Error("Invalid attachment ID or URL.");
    }

    // Find the attachment by ID and update its URL
    const updatedAttachment = await Attachment.findByIdAndUpdate(
      attachmentId,
      { url: newUrl },
      { new: true, runValidators: true }
    );

    if (!updatedAttachment) {
      throw new Error("Attachment not found.");
    }

    // console.log("Attachment URL updated successfully!");

    // Optionally, you can revalidate a specific path if needed
    // revalidatePath(`/path/to/revalidate`);

    return { success: true, data: JSON.parse(JSON.stringify(updatedAttachment)) };
  } catch (err) {
    console.error("Error updating attachment URL:", err);
    throw { success: false, message: err.message };
  }
}

export async function updateAttachmentTitle(attachmentId, newTitle) {
  try {
    await dbConnect();

    // Validate the input parameters
    if (!mongoose.isValidObjectId(attachmentId) || !newTitle) {
      throw new Error("Invalid attachment ID or title.");
    }

    // Find the attachment by ID and update its title
    const updatedAttachment = await Attachment.findByIdAndUpdate(
      attachmentId,
      { title: newTitle },
      { new: true, runValidators: true }
    );

    if (!updatedAttachment) {
      throw new Error("Attachment not found.");
    }

    // console.log("Attachment title updated successfully!");

    // Optionally, you can revalidate a specific path if needed
    // revalidatePath(`/path/to/revalidate`);

    return { success: true, data: JSON.parse(JSON.stringify(updatedAttachment ))};
  } catch (err) {
    console.error("Error updating attachment title:", err);
    throw { success: false, message: err.message };
  }
}

export async function updateAttachmentThumbnail(attachmentId, newThumbnailUrl) {
  try {
    await dbConnect();

    // Validate the input parameters
    if (!mongoose.isValidObjectId(attachmentId) || !newThumbnailUrl) {
      throw new Error("Invalid attachment ID or thumbnail URL.");
    }

    // Find the attachment by ID and update its thumbnail URL
    const updatedAttachment = await Attachment.findByIdAndUpdate(
      attachmentId,
      { assignmentThumbnail: newThumbnailUrl },
      { new: true, runValidators: true }
    );

    if (!updatedAttachment) {
      throw new Error("Attachment not found.");
    }

    // console.log("Attachment thumbnail updated successfully!");

    // Optionally, you can revalidate a specific path if needed
    // revalidatePath(`/path/to/revalidate`);

    return { success: true, data: JSON.parse(JSON.stringify(updatedAttachment)) };
  } catch (err) {
    console.error("Error updating attachment thumbnail:", err);
    throw { success: false, message: err.message };
  }
}

export async function getAttachmentsByChapterId(chapterId) {
  try {
    await dbConnect();

    // Validate the input parameter
    if (!mongoose.isValidObjectId(chapterId)) {
      throw new Error("Invalid chapter ID.");
    }

    // Find attachments by chapterId
    const attachments = await Attachment.find({ chapterId });

    // console.log("Attachments fetched successfully!");

    return { success: true, data: attachments };
  } catch (err) {
    console.error("Error getting attachments by chapter ID:", err);
    throw { success: false, message: err.message };
  }
}
