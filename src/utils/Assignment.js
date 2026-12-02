"use server";

import dbConnect from "@/lib/dbConnect";
import Assignment from "@/models/Assignment";
import Chapter from "@/models/Chapter";
import mongoose from "mongoose";
import { revalidatePath } from "next/cache";
import { cache } from "react";
import { auth, clerkClient } from "@clerk/nextjs/server";
import User from "@/models/User";
import { createRequest, updateRequest } from "@/utils/Requests"; // Import the createRequest and updateRequest functions
import Request from "@/models/Request";

// random comment

export async function createAssignment({
  url,
  chapterId,
  courseId,
  title,
  description,
  tierType,
}) {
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
    if (
      !url ||
      !mongoose.isValidObjectId(chapterId) ||
      !mongoose.isValidObjectId(courseId) ||
      !title ||
      !description ||
      !["Beginner", "Intermediate", "Advanced"].includes(tierType)
    ) {
      throw new Error("All fields are required and must be valid.");
    }

    // Determine the next available sNo
    const lastChapter = await Chapter.findOne({ courseId }).sort({ sNo: -1 });
    const lastAssignment = await Assignment.findOne({ courseId }).sort({ sNo: -1 });
    const lastSNo = Math.max(lastChapter ? lastChapter.sNo : 0, lastAssignment ? lastAssignment.sNo : 0);
    const sNo = lastSNo + 1;

    // Create a new assignment instance
    const newAssignment = new Assignment({
      url,
      chapterId,
      courseId,
      title,
      description,
      sNo,
      tierType,
    });

    // Save the new assignment to the database
    await newAssignment.save();

    // console.log("Assignment created successfully!");
    revalidatePath(`/courses/[courseId]`,"page");

    // Trigger request logic if the user is not an admin
    if (!isAdmin) {
      await createRequest({
        userId: user._id,
        courseId,
        type: "Assignment",
        changes: { url, title, description, sNo, tierType },
        assignmentId: newAssignment._id,
      });
    }

    return { success: true, data: JSON.parse(JSON.stringify(newAssignment))};
  } catch (err) {
    console.error("Error creating assignment:", err);
    throw { success: false, message: err.message };
  }
}

export async function pendingAssignment(assignmentId) {
  try {
    await dbConnect();

    // Validate input parameters
    if (!mongoose.isValidObjectId(assignmentId)) {
      throw new Error("Invalid  assignment ID.");
    }

    // Find the assignment by courseId and assignmentId
    const assignment = await Assignment.findOne({
      _id: assignmentId,
    });

    // If the assignment doesn't exist, throw an error
    if (!assignment) {
      throw new Error("Assignment not found.");
    }

    // Update the approvedStatus to "Pending"
    assignment.approvedStatus = "Pending";
    assignment.review = "";

    // Save the updated assignment
    const updatedAssignment = await assignment.save();

    // console.log("Assignment Pending successfully!");
    revalidatePath(`/courses/[courseId]`);

    return { success: true, data: JSON.parse(JSON.stringify(updatedAssignment)) };
  } catch (err) {
    console.error("Error Pending assignment:", err);
    throw { success: false, message: err.message };
  }
}

export async function approveAssignment(requestId, review) {
  try {
    await dbConnect();

    // Validate input parameters
    if (!mongoose.isValidObjectId(requestId)) {
      throw new Error("Invalid request ID.");
    }

    // Find the assignment by its ID
    const request = await Request.findById(requestId);

    // If the assignment doesn't exist, throw an error
    if (!request) {
      throw new Error("request not found.");
    }

    // Find the request associated with this assignment
    const assignment = await Assignment.findById(request.assignmentId);
    
    if(!assignment){
      throw new Error ("no pending request for this assigment")
    }

    const allowedFields = ["title", "description", "isPublished", "url"];

    // Apply changes based on the request
    for (const [key, value] of Object.entries(request.changes)) {
      if (allowedFields.includes(key)) {
        switch (key) {
          case "title":
            assignment.title = value;
            break;
            case "description":
              if (typeof value === "object" && value !== null) {
                  // Update fields inside description
                  if (value.desc !== undefined) assignment.description.desc = value.desc;
                  if (Array.isArray(value.points)) assignment.description.points = value.points;
                } else {
                  console.warn("Invalid description format.");
                }
                break;
          case "isPublished":
            assignment.isPublished = value;
            break;
          case "url":
            assignment.url = value;
            break;
          default:
            console.warn(`Attempted to update unauthorized field: ${key}`);
        }
      } else {
        console.warn(`Attempted to update unauthorized field: ${key}`);
      }
    }
    // Update the approvedStatus to "Approved"
    assignment.approvedStatus = "Approved";
    if (review) {
      assignment.review = review;
    }

    // Save the updated assignment
    const updatedAssignment = await assignment.save();

     // Update the request status to "Approved"
     request.status = "Approved";
     request.review = review || ""; // Add review if provided
     await request.save();
 

    // console.log("Assignment approved successfully!");
    revalidatePath(`/courses/[courseId]`);

    return { success: true, data: JSON.parse(JSON.stringify(updatedAssignment)) };
  } catch (err) {
    console.error("Error approving assignment:", err);
    throw { success: false, message: err.message };
  }
}

export async function rejectAssignment(requestId, review) {
  try {
    await dbConnect();

    // Validate input parameters
    if (!mongoose.isValidObjectId(requestId)) {
      throw new Error("Invalid request ID ");
    }

    if(!review){
      throw new Error("Invalid review");
    }

    // Find the assignment by its ID
    const request = await Request.findById(requestId);
    // If the assignment doesn't exist, throw an error
    if (!request) {
      throw new Error("Request not found.");
    }
    const assignment = await Assignment.findById(request.assignmentId);

    if (!assignment) {
      throw new Error("Assignmet not found.");
    }

    // Update the approvedStatus to "Rejected" and set the review
    assignment.approvedStatus = "Rejected";
    assignment.review = review;

    // Save the updated assignment
    const updatedAssignment = await assignment.save();

    // Find the request associated with this assignment
    

    if (request) {
      // Update the request status to "Rejected"
      request.status = "Rejected";
      request.review = review;
      await request.save();
    }

    // console.log("Assignment rejected successfully!");
    revalidatePath(`/courses/[courseId]`);

    return { success: true, data: JSON.parse(JSON.stringify(updatedAssignment) )};
  } catch (err) {
    console.error("Error rejecting assignment:", err);
    throw { success: false, message: err.message };
  }
}

export async function updateAssignmentPublished(assignmentId, isPublished) {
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
    if (!mongoose.isValidObjectId(assignmentId) || typeof isPublished !== "boolean") {
      throw new Error("Invalid Assignment ID or isPublished value.");
    }

    // Find the Assignment by its ID
    const assignment = await Assignment.findById(assignmentId);

    // If the Assignment doesn't exist, throw an error
    if (!assignment) {
      throw new Error("Assignment not found.");
    }

    // Get the courseId from the assignment
    const courseId = assignment.courseId;

    // If the user is an admin, update the isPublished field directly
    if (isAdmin) {
      assignment.isPublished = isPublished;
      // Save the updated Assignment
      const updatedAssignment = await assignment.save();

      // Revalidate the course page to reflect the changes
      revalidatePath(`/courses/${courseId}`);

      return { success: true, data: JSON.parse(JSON.stringify(updatedAssignment)) };
    } 

    // If the user is not an admin, generate a request for review
    await createRequest({
      userId: user._id,
      courseId,
      type: "Assignment",
      changes: { isPublished },
      assignmentId: assignment._id,
    });

    // Revalidate the course page to reflect the changes
    revalidatePath(`/courses/${courseId}`);

    return { success: true, message: "Request generated for assignment update" };
  } catch (err) {
    console.error("Error updating assignment isPublished:", err);
    throw { success: false, message: err.message || "An error occurred while updating the assignment." };
  }
}


export async function deleteAssignment(assignmentId) {
  try {
    await dbConnect();

    // Check if the categoryId is a valid MongoDB ObjectId
    if (!mongoose.isValidObjectId(assignmentId)) {
      throw new Error("Invalid Assignment ID.");
    }

    // Find the category by ID
    const assignment = await Assignment.findById(assignmentId);

    // Check if the category exists
    if (!assignment) {
      throw new Error("Category not found.");
    }

    // Delete the category
    await Assignment.deleteOne({ _id: assignmentId });

    // console.log("Assignment deleted successfully!");
    revalidatePath(`/courses/[courseId]`);

    return { success: true, message: "Assignment deleted successfully!" };
  } catch (err) {
    console.error("Error deleting assignment:", err);
    throw { success: false, message: err.message };
  }
}
export async function updateAssignmentTitle(assignmentId, newTitle) {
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
    if (!mongoose.isValidObjectId(assignmentId) || !newTitle) {
      throw { success: false, message: "Invalid Assignment ID or new title." };
    }

    // Find the Assignment by its ID
    const assignment = await Assignment.findById(assignmentId);
    if (!assignment) {
      throw { success: false, message: "Assignment not found." };
    }

    // Get the courseId from the assignment
    const courseId = assignment.courseId;

    // If the user is an admin, update the title directly
    if (isAdmin) {
      assignment.title = newTitle;
      const updatedAssignment = await assignment.save();

      // Revalidate the course page to reflect the changes
      revalidatePath(`/courses/${courseId}`);

      return { success: true, data: JSON.parse(JSON.stringify(updatedAssignment)) };
    }

    // If the user is not an admin, generate a request for review
    await createRequest({
      userId: user._id,
      courseId,
      type: "Assignment",
      changes: { title: newTitle },
      assignmentId: assignment._id,
    });

    // Revalidate the course page to reflect any changes
    revalidatePath(`/courses/${courseId}`);

    return { success: true, message: "Request generated for assignment title update." };
  } catch (err) {
    console.error("Error updating Assignment title:", err);
    throw {
      success: false,
      message: err.message || "An error occurred while updating the assignment title.",
    };
  }
}


export async function updateAssignmentDesc(assignmentId, newDesc) {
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
    if (!mongoose.isValidObjectId(assignmentId) || !newDesc) {
      throw new Error("Invalid Assignment ID or new description.");
    }

    // Find the Assignment by its ID
    const assignment = await Assignment.findById(assignmentId);
    if (!assignment) {
      throw new Error("Assignment not found.");
    }

    const courseId = assignment.courseId;

    // If the user is an admin, update the description directly
    if (isAdmin) {
      assignment.description = newDesc;
      const updatedAssignment = await assignment.save();

      // Revalidate the course page to reflect the changes
      revalidatePath(`/courses/${courseId}`);

      return { success: true, data: JSON.parse(JSON.stringify(updatedAssignment)) };
    }

    // If the user is not an admin, generate a request for review
    await createRequest({
      userId: user._id,
      courseId,
      type: "Assignment",
      changes: { description: newDesc },
      assignmentId: assignment._id,
    });

    // Revalidate the course page to reflect any changes
    revalidatePath(`/courses/${courseId}`);

    return { success: true, message: "Request generated for assignment description update." };
  } catch (err) {
    console.error("Error updating Assignment Description:", err);
    throw {
      success: false,
      message: err.message || "An error occurred while updating the assignment description.",
    };
  }
}


export async function updateAssignmentContent(assignmentId, url) {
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
    if (!mongoose.isValidObjectId(assignmentId) || !url) {
      throw new Error("Invalid Assignment ID or new Video URL.");
    }

    // Find the Assignment by its ID
    const assignment = await Assignment.findById(assignmentId);

    if (!assignment) {
      throw new Error("Assignment not found.");
    }

    const courseId = assignment.courseId;

    // If the user is an admin, update the URL directly
    if (isAdmin) {
      assignment.url = url;
      const updatedAssignment = await assignment.save();

      // Revalidate the course page to reflect the changes
      revalidatePath(`/courses/${courseId}`);

      return { success: true, data: JSON.parse(JSON.stringify(updatedAssignment)) };
    }

    // If the user is not an admin, generate a request for review
    await createRequest({
      userId: user._id,
      courseId,
      type: "Assignment",
      changes: { url:url },
      assignmentId: assignment._id,
    });

    // Revalidate the course page to reflect any changes
    revalidatePath(`/courses/${courseId}`);

    return { success: true, message: "Request generated for assignment content update." };
  } catch (err) {
    console.error("Error updating Assignment URL:", err);
    throw {
      success: false,
      message: err.message || "An error occurred while updating the assignment URL.",
    };
  }
}


export async function getAssignmentById(assignmentId) {
  try {
    await dbConnect();

    // Validate input parameters
    if (!mongoose.isValidObjectId(assignmentId)) {
      throw new Error("Invalid assignment ID.");
    }

    // Find the assignment by its ID
    const assignment = await Assignment.findById(assignmentId);

    // If the assignment doesn't exist, throw an error
    if (!assignment) {
      throw new Error("Assignment not found.");
    }

    return { success: true, data: JSON.parse(JSON.stringify(assignment)) };
  } catch (err) {
    console.error("Error getting assignment by ID:", err);
    throw { success: false, message: err.message };
  }
}

export const getAssignmentByCourseId = cache(async (courseId) => {
  await dbConnect();

  // Check if the courseId is a valid MongoDB ObjectId
  if (!mongoose.isValidObjectId(courseId)) {
    throw new Error("Invalid course ID.");
  }

  // Find chapters associated with the course
  const assignment = await Assignment.find({ courseId });

  return assignment;
});

export const getAssignmentCountByCourseId = cache(async (courseId) => {
  try {
    await dbConnect();

    // Check if the courseId is a valid MongoDB ObjectId
    if (!mongoose.isValidObjectId(courseId)) {
      throw new Error("Invalid course ID.");
    }

    // Count the number of chapters for the given courseId
    const assignmentCount = await Assignment.countDocuments({
       courseId,
       approvedStatus: "Approved"
      });

    return assignmentCount;
  } catch (err) {
    console.error("Error getting chapter count:", err);
    throw err;
  }
});
