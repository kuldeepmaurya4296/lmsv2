"use server";

import dbConnect from "@/lib/dbConnect";
import { getClerkUserSafe } from "@/lib/clerkSafe";
import Course from "@/models/Course";
import { auth, clerkClient } from "@clerk/nextjs/server";
import { ObjectId } from "mongodb";
import mongoose from "mongoose";
import { cache } from "react";
import { getCurrentUser } from "./User";
import Chapter from "@/models/Chapter";
import Assignment from "@/models/Assignment";
import { revalidatePath } from "next/cache";
import { Avatar } from "@radix-ui/react-avatar";
import { getChaptersByCourseId } from "./Chapter";
import { getAssignmentByCourseId } from "./Assignment";
import { Purchase } from "@/models/Purchase";
import User from "@/models/User";
import Request from "@/models/Request";
import { createRequest } from "./Requests";
import { getAllCategories } from "./Category";
import { getAttachmentsByChapterId } from "./Attachment";
import Attachment from "@/models/Attachment";
import Mux from "@mux/mux-node";
import MuxData from "../models/MuxData";
import { getUserProgress } from "./UserProgress";
import UserProgress from "../models/UserProgress";
import Certificate from "@/models/Certificate";
import {createCertificate} from "./Certificate"
// get functions
export const getAllCourses = cache(async () => {
  await dbConnect();

  // Retrieve all courses from the database
  const courses = await Course.find({});

  // console.log("All courses retrieved successfully!");
  return JSON.parse(JSON.stringify(courses));
});
export const getCourseById = cache(async (courseId) => {
  try {
    await dbConnect();

    // Check if the courseId is a valid MongoDB ObjectId
    if (!mongoose.isValidObjectId(courseId)) {
      return { success: false, message: "Invalid course ID." };
    }

    // Retrieve the course from the database based on its _id
    const course = await Course.findById(courseId);

    // If the course doesn't exist, return an error message
    if (!course) {
      return { success: false, message: "Course not found." };
    }

    // console.log("Course retrieved successfully by ID!");
    return { success: true, course: JSON.parse(JSON.stringify(course)) };
  } catch (err) {
    console.error("Error retrieving course by ID:", err);
    return { success: false, message: "Error retrieving course. Please try again later." };
  }
});
export const getCourseNameById = cache(async (courseId) => {
  try {
    await dbConnect();

    // Check if the courseId is a valid MongoDB ObjectId
    if (!mongoose.isValidObjectId(courseId)) {
      throw new Error("Invalid course ID.");
    }

    // Retrieve the course from the database based on its _id
    const course = await Course.findById(courseId).select("title");

    // If the course doesn't exist, throw an error
    if (!course) {
      throw new Error("Course not found.");
    }

    // console.log("Course name retrieved successfully by ID!");
    return { title: course.title };
  } catch (err) {
    console.error("Error retrieving course name by ID:", err);
    throw { success: false, message: err.message };
  }
});

// New function to get merged and sorted data with pagination
export const getMergedCourseData = cache(async (courseId, pageNo,isEditing) => {
  try {
    await dbConnect();

    // Check if the courseId is a valid MongoDB ObjectId
    if (!mongoose.isValidObjectId(courseId)) {
      throw new Error("Invalid course ID.");
    }

    // Fetch chapters and assignments
    const chapterData = await getChaptersByCourseId(courseId);
    const assignmentData = await getAssignmentByCourseId(courseId);

    // Convert Mongoose documents to plain JavaScript objects
    const plainChapterData = chapterData.map((chapter) =>
      JSON.parse(JSON.stringify(chapter))
    );
    const plainAssignmentData = assignmentData.map((assignment) =>
      JSON.parse(JSON.stringify(assignment))
    );

    // Merge and sort data
    const mergedData = [
      ...plainChapterData.map((chapter) => ({ ...chapter, type: "chapter" })),
      ...plainAssignmentData.map((assignment) => ({
        ...assignment,
        type: "assignment",
      })),
    ].sort((a, b) => a.sNo - b.sNo);

    if (isEditing) {
      // console.log("Merged data retrieved without pagination for editing.");
      return mergedData;
    }

    // Implement pagination
    const pageSize = 5;
    const totalPages = Math.ceil(mergedData.length / pageSize);
    const startIndex = (pageNo - 1) * pageSize;
    const paginatedData = mergedData.slice(startIndex, startIndex + pageSize);

    // console.log("Merged and sorted data retrieved successfully!");
    return { data: paginatedData, totalPages };
  } catch (err) {
    console.error("Error retrieving merged course data:", err);
    throw { success: false, message: err.message };
  }
});

// New function to get the total number of merged nodes
export const getTotalMergedNodes = cache(async (courseId) => {
  try {
    await dbConnect();

    // Check if the courseId is a valid MongoDB ObjectId
    if (!mongoose.isValidObjectId(courseId)) {
      throw new Error("Invalid course ID.");
    }

    // Fetch chapters and assignments
    const chapterData = await getChaptersByCourseId(courseId);
    const assignmentData = await getAssignmentByCourseId(courseId);

    // Convert Mongoose documents to plain JavaScript objects
    const plainChapterData = chapterData.map((chapter) =>
      JSON.parse(JSON.stringify(chapter))
    );
    const plainAssignmentData = assignmentData.map((assignment) =>
      JSON.parse(JSON.stringify(assignment))
    );

    // Merge data
    const mergedData = [
      ...plainChapterData.map((chapter) => ({ ...chapter, type: "chapter" })),
      ...plainAssignmentData.map((assignment) => ({
        ...assignment,
        type: "assignment",
      })),
    ];

    // Get the total number of merged nodes
    const totalNodes = mergedData.length;

    // console.log("Total number of merged nodes retrieved successfully!");
    return { totalNodes };
  } catch (err) {
    console.error("Error retrieving total number of merged nodes:", err);
    throw { success: false, message: err.message };
  }
});

// post functions
export async function createCourse(
  title,
  description,
  imageUrl,
  category,
  price,
  teacherIds
) {
  try {
    await dbConnect();

    const userDb = await getCurrentUser();
    const userId = userDb._id.toString();
    // Validate input parameters
    if (
      !title ||
      !description ||
      !imageUrl ||
      !category ||
      !price ||
      !teacherIds
    ) {
      throw new Error("All fields are required.");
    }

    // Check if the userId is defined and is a valid MongoDB ObjectId
    if (!userId) {
      console.error("Error: userId is undefined");
      throw new Error("Invalid user ID.");
    }

    if (!mongoose.isValidObjectId(userId)) {
      console.error("Error: userId is not a valid MongoDB ObjectId:", userId);
      throw new Error("Invalid user ID.");
    }

    // Check if the category is a valid MongoDB ObjectId
    if (!mongoose.isValidObjectId(category)) {
      console.error(
        "Error: category is not a valid MongoDB ObjectId:",
        category
      );
      throw new Error("Invalid category ID.");
    }

    // Check if teacherIds is an array of valid MongoDB ObjectIds
    if (!Array.isArray(teacherIds)) {
      console.error("Error: teacherIds is not an array:", teacherIds);
      throw new Error("Invalid teacher ID(s).");
    }

    const invalidTeacherIds = teacherIds.filter(
      (id) => !mongoose.isValidObjectId(id)
    );
    if (invalidTeacherIds.length > 0) {
      console.error("Error: Invalid teacher IDs:", invalidTeacherIds);
      throw new Error("Invalid teacher ID(s).");
    }

    const existingCourse = await Course.findOne({ title });
    if (existingCourse) {
      throw new Error("A course with the same title already exists.");
    }

    // Create a new course instance
    const newCourse = new Course({
      title,
      description,
      userId,
      imageUrl,
      category,
      price,
      teacherId: teacherIds,
    });

    // Save the new course to the database
    await newCourse.save();
    // console.log("Course created successfully!");
    revalidatePath(`/courses`);
    return { success: true, data: JSON.parse(JSON.stringify(newCourse)) }; // Return a plain JavaScript object
  } catch (err) {
    console.error("Error creating course:", err);
    throw { success: false, message: err.message };
  }
}

export async function deleteCourse(courseId) {
  try {
    await dbConnect();

    // Check if the courseId is a valid MongoDB ObjectId
    if (!mongoose.isValidObjectId(courseId)) {
      throw new Error("Invalid course ID.");
    }

    // Find the course by its ID
    const course = await Course.findById(courseId);

    // If the course doesn't exist, throw an error
    if (!course) {
      throw new Error("Course not found.");
    }

    // Delete chapters associated with the course
    const chapterCount = await Chapter.countDocuments({ courseId: courseId });
    if (chapterCount > 0) {
      await Chapter.deleteMany({ courseId: courseId });
    }

    // Delete assignments associated with the course
    const assignmentCount = await Assignment.countDocuments({ courseId: courseId });
    if (assignmentCount > 0) {
      await Assignment.deleteMany({ courseId: courseId });
    }

    // Delete courses associated with the course
    const purchaseCount = await Purchase.countDocuments({ courseId: courseId });
    if (purchaseCount > 0) {
      await Purchase.deleteMany({ courseId: courseId })
    }
    // Delete the course
    await Course.deleteOne({ _id: courseId });

    // console.log("Course, chapters, and assignments deleted successfully!");
    revalidatePath(`/courses`);

    return {
      success: true,
      message: "Course, chapters, and assignments deleted successfully!",
    };
  } catch (err) {
    console.error("Error deleting course:", err);
    throw { success: false, message: err.message };
  }
}

export async function updateCourseDescription(courseId, newDescription) {
  try {
    await dbConnect();
    const { userId } = await auth();
    const user = await User.findOne({ userId });
    const isAdmin = user.role === "admin";

    if (!mongoose.isValidObjectId(courseId) || !newDescription) {
      throw new Error("Invalid course ID or new description.");
    }

    const course = await Course.findById(courseId);
    if (!course) {
      throw new Error("Course not found.");
    }

    if (isAdmin) {
      course.description = newDescription;
      const updatedCourse = await course.save();
      // console.log("Course description updated successfully!");
      revalidatePath(`/courses/[courseId]`);
      return { success: true, data: JSON.parse(JSON.stringify(updatedCourse)) };
    } else {
      await createRequest({
        userId: user._id,
        courseId,
        type: "Course",
        changes: { newDescription },
      });
      console.log(
        "Request to update course description submitted successfully!"
      );
      return { success: true, message: "Request submitted for approval" };
    }
  } catch (err) {
    console.error("Error updating course description:", err);
    throw { success: false, message: err.message };
  }
}

export async function updateCourseTitle(courseId, newTitle) {
  try {
    await dbConnect();
    const { userId } = await auth();
    const user = await User.findOne({ userId });
    const isAdmin = user.role === "admin";

    // Validate inputs
    if (!mongoose.isValidObjectId(courseId) || !newTitle || typeof newTitle !== "string") {
      throw new Error("Invalid course ID or new title.");
    }

    const course = await Course.findById(courseId);
    if (!course) {
      throw new Error("Course not found.");
    }

    if (isAdmin) {
      course.title = newTitle;
      const updatedCourse = await course.save();
      // console.log("Course title updated successfully!");
      revalidatePath(`/courses/[courseId]`);
      return { success: true, data: JSON.parse(JSON.stringify(updatedCourse)) };
    } else {
      await createRequest({
        userId: user._id,
        courseId,
        type: "Course",
        changes: { newTitle },
      });
      console.log("Request to update course title submitted successfully!");
      return { success: true, message: "Request submitted for approval" };
    }
  } catch (err) {
    console.error("Error updating course title:", err);
    throw { success: false, message: err.message };
  }
}


export async function updateCourseThumbnail(courseId, newThumbnailUrl) {
  try {
    await dbConnect();
    const { userId } = await auth();
    const user = await User.findOne({ userId });
    const isAdmin = user.role === "admin";

    if (!mongoose.isValidObjectId(courseId) || !newThumbnailUrl) {
      throw new Error("Invalid course ID or thumbnail URL.");
    }

    const course = await Course.findById(courseId);
    if (!course) {
      throw new Error("Course not found.");
    }

    if (isAdmin) {
      course.imageUrl = newThumbnailUrl;
      const updatedCourse = await course.save();
      // console.log("Course thumbnail updated successfully!");
      revalidatePath(`/courses/[courseId]`);
      return { success: true, data: JSON.parse(JSON.stringify(updatedCourse)) };
    } else {
      await createRequest({
        userId: user._id,
        courseId,
        type: "Course",
        changes: { newThumbnailUrl },
      });
      // console.log("Request to update course thumbnail submitted successfully!");
      return { success: true, message: "Request submitted for approval" };
    }
  } catch (err) {
    console.error("Error updating course thumbnail:", err);
    throw { success: false, message: err.message };
  }
}

export async function assignTeacherToCourse(courseId, teacherId) {
  try {
    await dbConnect();

    // Check if the courseId is a valid MongoDB ObjectId
    if (!mongoose.isValidObjectId(courseId)) {
      throw new Error("Invalid course ID.");
    }

    // Check if the teacherId is a valid MongoDB ObjectId or an array of valid ObjectIds
    if (
      !Array.isArray(teacherId) ||
      teacherId.some((id) => !mongoose.isValidObjectId(id))
    ) {
      throw new Error("Invalid teacher ID(s).");
    }

    // Find the course by its ID
    const course = await Course.findById(courseId);

    // If the course doesn't exist, throw an error
    if (!course) {
      throw new Error("Course not found.");
    }

    // Check if any of the teacherIds are already assigned to this course
    const teachersAssigned = teacherId.filter((id) =>
      course.teacherId.includes(id)
    );
    if (teachersAssigned.length > 0) {
      throw new Error(
        `Teacher(s) with ID(s) ${teachersAssigned.join(
          ", "
        )} are already assigned to this course.`
      );
    }

    // Add the teacherId(s) to the teacherId array
    course.teacherId.push(...teacherId);

    // Save the updated course
    await course.save();

    // console.log("Teacher(s) assigned to the course successfully!");
    revalidatePath(`/courses/[courseId]`);

    return {
      success: true,
      message: "Teacher(s) added to the course successfully!",
    };
  } catch (err) {
    console.error("Error assigning teacher to course:", err);
    throw new Error("Failed to assign teacher to course.");
  }
}

export async function removeTeacherFromCourse(courseId, teacherId) {
  try {
    await dbConnect();

    // Check if the courseId is a valid MongoDB ObjectId
    if (!mongoose.isValidObjectId(courseId)) {
      throw new Error("Invalid course ID.");
    }

    // Check if the teacherId is a valid MongoDB ObjectId
    if (!mongoose.isValidObjectId(teacherId)) {
      throw new Error("Invalid teacher ID.");
    }

    // Find the course by its ID
    const course = await Course.findById(courseId);

    // If the course doesn't exist, throw an error
    if (!course) {
      throw new Error("Course not found.");
    }

    // Check if the teacherId exists in the teacherId array
    const teacherIndex = course.teacherId.indexOf(teacherId);

    if (teacherIndex === -1) {
      throw new Error("Teacher is not assigned to this course.");
    }

    // Remove the teacherId from the teacherId array
    course.teacherId.splice(teacherIndex, 1);

    // Save the updated course
    await course.save();

    // console.log("Teacher removed from the course successfully!");
    revalidatePath(`/courses/[courseId]`);

    return {
      success: true,
      message: "Teacher removed from the course successfully!",
    };
  } catch (err) {
    console.error("Error removing teacher from course:", err);
    throw new Error("Failed to remove teacher from course.");
  }
}

export async function updateCoursePrice(courseId, tier, newPrice) {
  try {
    await dbConnect();

    // Check if the courseId is a valid MongoDB ObjectId
    if (!mongoose.isValidObjectId(courseId)) {
      throw new Error("Invalid course ID.");
    }

    // Check if the tier is valid
    const validTiers = ["beginner", "intermediate", "advanced"];
    if (!validTiers.includes(tier)) {
      throw new Error("Invalid tier.");
    }

    // Validate the newPrice value
    // if (typeof newPrice !== "number" || isNaN(newPrice)) {
    //   throw new Error("Invalid price value.");
    // }

    // Find the course by its ID
    const course = await Course.findById(courseId);

    // If the course doesn't exist, throw an error
    if (!course) {
      throw new Error("Course not found.");
    }

    // Update the price for the specified tier
    course.price[tier] = newPrice;

    // Save the updated course
    const updatedCourse = await course.save();

    // console.log("Course price updated successfully!");
    revalidatePath(`/courses/[courseId]`);

    return { success: true, data: JSON.parse(JSON.stringify(updatedCourse)) };
  } catch (err) {
    console.error("Error updating course price:", err);
    throw { success: false, message: err.message };
  }
}

export async function updateCourseCategory(courseId, newCategoryId) {
  try {
    await dbConnect();

    // Check if the courseId is a valid MongoDB ObjectId
    if (!mongoose.isValidObjectId(courseId)) {
      throw new Error("Invalid course ID.");
    }

    // Check if the newCategoryId is a valid MongoDB ObjectId
    if (!mongoose.isValidObjectId(newCategoryId)) {
      throw new Error("Invalid category ID.");
    }

    // Find the course by its ID
    const course = await Course.findById(courseId);

    // If the course doesn't exist, throw an error
    if (!course) {
      throw new Error("Course not found.");
    }

    // Update the category
    course.category = newCategoryId;

    // Save the updated course
    const updatedCourse = await course.save();

    // console.log("Course category updated successfully!");
    revalidatePath(`/courses/[courseId]`);

    return { success: true, data: JSON.parse(JSON.stringify(updatedCourse)) };
  } catch (err) {
    console.error("Error updating course category:", err);
    throw { success: false, message: err.message };
  }
}

export async function toggleCourseVisibility(courseId,isPublished) {


  // Trigger request logic if the user is not an admin
  try {
    await dbConnect();

    // Get the current user ID from Clerk
    const { userId } = await auth();
    const user = await User.findOne({ userId });

    if (!user) {
      throw new Error("User not found. ");
    }

    // Check if the user role is admin
    const isAdmin = user.role === "admin";


    if (
      !mongoose.isValidObjectId(courseId) ||
      typeof isPublished !== "boolean"
    ) {
      throw new Error("Invalid chapter ID or isPublished value.");
    }

    // Find the chapter by its ID
    const course = await Course.findById(courseId);

    // If the chapter doesn't exist, throw an error
    if (!course) {
      throw new Error("Course not found.");
    }

    // Update the isPublished field
    course.isPublished = isPublished;

    // Save the updated chapter
    const updatedCourse = await course.save();

    // console.log("Course isPublished updated successfully!");
    revalidatePath(`/courses/[courseId]`,"page");
    if (!isAdmin) {
      // Create a request for non-admin users
      await createRequest({
        userId: user._id,
        courseId,
        type: "Course",
        changes: { isVisible: !course.isVisible },
        entityId: courseId,
        entityType: "course",
      });
      return { success: true, message: "Request submitted for approval" };
    }
    return {success:true,data:updatedCourse.toObject()}
  } catch (err) {
    console.error("Error toggling course visibility:", err);
    throw { success: false, message: err.message };
  }
}

export async function getCurrentCourseVisibility(courseId) {
  try {
    await dbConnect();

    // Check if the courseId is a valid MongoDB ObjectId
    if (!mongoose.isValidObjectId(courseId)) {
      throw new Error("Invalid course ID.");
    }

    // Find the course by its ID
    const course = await Course.findById(courseId).select("isPublished");

    // If the course doesn't exist, throw an error
    if (!course) {
      throw new Error("Course not found.");
    }

    // console.log("Course visibility retrieved successfully!");
    return { success: true, isPublished: course.isPublished };
  } catch (err) {
    console.error("Error retrieving course visibility:", err);
    throw { success: false, message: err.message };
  }
}

export async function getTeacherIdByCourseId(courseId) {
  try {
    await dbConnect();

    // Check if the courseId is a valid MongoDB ObjectId
    if (!mongoose.isValidObjectId(courseId)) {
      throw new Error("Invalid course ID.");
    }

    // Find the course by courseId and populate the teacherId field with the associated User data
    const course = await Course.findById(courseId)
      .populate({
        path: "teacherId",
        model: "User",
        select: "userId",
      })
      .lean();

    if (!course) {
      throw new Error("Course not found.");
    }

    // Extract the userId from the populated teacherId data
    const userIds = course.teacherId.map((teacher) => teacher.userId);

    // Fetch the Clerk user data for each userId
    const teacherData = await Promise.all(
      userIds.map(async (userId) => {
        const userData = await getClerkUserSafe(userId);
        return {
          firstName: userData.firstName,
          lastName: userData.lastName,
          Avatar: userData.imageUrl,
        };
      })
    );

    return teacherData;
  } catch (err) {
    console.error("Error getting teacher data:", err);
    throw err;
  }
}

export async function getCoursesByTeacherId(teacherId) {
  try {
    await dbConnect();

    // Validate input parameter
    if (!mongoose.isValidObjectId(teacherId)) {
      throw new Error("Invalid teacher ID for retrieving courses.");
    }

    // Retrieve courses by teacher ID
    const courses = await Course.find({ teacherId: { $in: [teacherId] } });

    // console.log("Courses retrieved by teacher ID successfully!");

    return {
      success: true,
      data: courses.map((course) => JSON.parse(JSON.stringify(course))),
    };
  } catch (err) {
    console.error("Error retrieving courses by teacher ID:", err);
    throw { success: false, message: err.message };
  }
}


// export async function updateSNo(type, id, newSNo, courseId) {
//   try {
//     await dbConnect();
//     const { userId } = await auth();
//     const user = await User.findOne({ userId });
//     const isAdmin = user.role === "admin";

//     if (!mongoose.isValidObjectId(id) || typeof newSNo !== "number") {
//       throw new Error("Invalid ID or sNo value.");
//     }

//     let model;
//     if (type === "chapter") {
//       model = Chapter;
//     } else if (type === "assignment") {
//       model = Assignment;
//     } else {
//       throw new Error("Invalid type. Must be 'chapter' or 'assignment'.");
//     }

//     const document = await model.findById(id);
//     if (!document) {
//       throw new Error(
//         `${type.charAt(0).toUpperCase() + type.slice(1)} not found.`
//       );
//     }

//     if (document.sNo === newSNo) {
//       // No change needed
//       return { success: true, message: "No changes to sNo required." };
//     }

//     if (isAdmin) {
//       // Optimize updates using bulkWrite
//       const updates = [];
//       const items = await model.find({ courseId }).sort({ sNo: 1 });

//       items.forEach((item) => {
//         if (item._id.toString() === id) {
//           if (item.sNo !== newSNo) {
//             updates.push({
//               updateOne: {
//                 filter: { _id: item._id },
//                 update: { $set: { sNo: newSNo } },
//               },
//             });
//           }
//         } else if (item.sNo >= newSNo && item.sNo < document.sNo) {
//           updates.push({
//             updateOne: {
//               filter: { _id: item._id },
//               update: { $inc: { sNo: 1 } },
//             },
//           });
//         } else if (item.sNo <= newSNo && item.sNo > document.sNo) {
//           updates.push({
//             updateOne: {
//               filter: { _id: item._id },
//               update: { $inc: { sNo: -1 } },
//             },
//           });
//         }
//       });

//       if (updates.length > 0) {
//         await model.bulkWrite(updates);
//       }

//       console.log(`${type.charAt(0).toUpperCase() + type.slice(1)} sNo updated successfully!`);
//       revalidatePath(`/courses/[courseId]`, "page");
//       return { success: true, data: JSON.parse(JSON.stringify(document)) };
//     } else {
//       // Create a request for non-admin users
//       await createRequest({
//         userId: user._id,
//         courseId,
//         type: "Course",
//         changes: { newSNo },
//         entityId: id,
//         entityType: type,
//       });
//       return { success: true, message: "Request submitted for approval" };
//     }
//   } catch (err) {
//     console.error(`Error updating ${type} sNo:`, err);
//     throw { success: false, message: err.message };
//   }
// }


export async function updateSNo(type, id, newSNo, courseId) {
  try {
    await dbConnect();
    const { userId } = await auth();
    const user = await User.findOne({ userId });
    const isAdmin = user.role === "admin";
    const isTeacher = user.role === "teacher"; // Adjust based on your role definitions

    if (!mongoose.isValidObjectId(id) || typeof newSNo !== "number") {
      throw new Error("Invalid ID or sNo value.");
    }

    let model;
    if (type === "chapter") {
      model = Chapter;
    } else if (type === "assignment") {
      model = Assignment;
    } else {
      throw new Error("Invalid type. Must be 'chapter' or 'assignment'.");
    }

    const document = await model.findById(id);
    if (!document) {
      throw new Error(`${type.charAt(0).toUpperCase() + type.slice(1)} not found.`);
    }

    if (document.sNo === newSNo) {
      // No change needed
      return { success: true, message: "No changes to sNo required." };
    }

    if (isAdmin) {
      // Admins update directly
      await model.findByIdAndUpdate(id, { sNo: newSNo });
      console.log(`${type.charAt(0).toUpperCase() + type.slice(1)} sNo updated successfully!`);
      revalidatePath(`/courses/[courseId]`, "page");
      return { success: true, data: JSON.parse(JSON.stringify(document)) };
    } else if (isTeacher) {
      // Teachers create a request for approval
      await createRequest({
        userId: user._id,
        courseId,
        type: type.charAt(0).toUpperCase() + type.slice(1), // "Chapter" or "Assignment"
        changes: { newSNo },
        [`${type}Id`]: id, // Sets either "chapterId" or "assignmentId"
      });
      return { success: true, message: "Request submitted for approval." };
    } else {
      // Other users are not authorized
      throw new Error("You are not authorized to perform this action.");
    }
  } catch (err) {
    console.error(`Error updating ${type} sNo:`, err);
    throw { success: false, message: err.message };
  }
}

export async function updateMultipleSNo(updates, courseId) {
  try {
    await dbConnect();
    const { userId } = await auth();
    const user = await User.findOne({ userId });
    const isAdmin = user.role === "admin";
    const isTeacher = user.role === "teacher"; // Adjust based on your role definitions

    if (isAdmin) {
      // Admins can perform the bulk update directly
      const chapterUpdates = updates.filter((update) => update.type === "chapter");
      const assignmentUpdates = updates.filter((update) => update.type === "assignment");

      if (chapterUpdates.length > 0) {
        await Chapter.bulkWrite(
          chapterUpdates.map((update) => ({
            updateOne: {
              filter: { _id: update.id },
              update: { $set: { sNo: update.newSNo } },
            },
          }))
        );
      }

      if (assignmentUpdates.length > 0) {
        await Assignment.bulkWrite(
          assignmentUpdates.map((update) => ({
            updateOne: {
              filter: { _id: update.id },
              update: { $set: { sNo: update.newSNo } },
            },
          }))
        );
      }

      console.log("Bulk sNo update completed successfully!");
      revalidatePath(`/courses/[courseId]`, "page");
      return { success: true, message: "Bulk sNo update completed successfully" };
    } else if (isTeacher) {
      // Teachers create a request for approval with all updates
      await createRequest({
        userId: user._id,
        courseId,
        type: "BulkUpdate",
        changes: updates,
      });
      console.log("Bulk sNo update request submitted for approval!");
      return { success: true, message: "Bulk sNo update request submitted for approval." };
    } else {
      // Other users are not authorized to perform this action
      throw new Error("You are not authorized to perform this action.");
    }
  } catch (err) {
    console.error("Error updating multiple sNo:", err);
    throw { success: false, message: err.message };
  }
}





export async function getTotalNumberOfCourses() {
  try {
    await dbConnect();
    const courseCount = await Course.countDocuments();
    return courseCount;
  } catch (err) {
    console.error("Error getting total number of courses:", err);
    throw err;
  }
}

export async function getTotalNumberOfPublishedCourses() {
  try {
    await dbConnect();
    const publishedCourseCount = await Course.countDocuments({
      isPublished: true,
    });
    return publishedCourseCount;
  } catch (err) {
    console.error("Error getting total number of published courses:", err);
    throw err;
  }
}

export async function getTop6CoursesByEnrollment() {
  try {
    await dbConnect();

    // Get all enrollments with populated courseId
    const purchases = await Purchase.find().populate("courseId").lean();

    // Count enrollments per course
    const enrollmentCounts = {};

    purchases.forEach((purchase) => {
      const courseId = purchase.courseId._id; // Access the populated courseId
      enrollmentCounts[courseId] = (enrollmentCounts[courseId] || 0) + 1;
    });

    // Convert counts to an array and sort by enrollment count
    const sortedCourses = Object.entries(enrollmentCounts)
      .sort((a, b) => a[1] - b[1]) // Sort by count
      .slice(0, 6) // Get top 6
      .map(([courseId]) => courseId); // Get course IDs

    // Fetch course details for the top courses and populate courseId
    const courses = await Course.find({ _id: { $in: sortedCourses } })
      // Populate courseId if needed
      .lean()
      .populate("category");

    // Map the course details to include enrollment count
    const result = courses.map((course) => {
      return {
        _id: course._id,
        enrollmentCount: enrollmentCounts[course._id],
        title: course.title,
        description: course.description,
        imageUrl: course.imageUrl,
        averageRating: course.averageRating,
        category: course.category,
      };
    });

    return result;
  } catch (err) {
    console.error("Error getting top 6 courses by enrollment:", err);
    throw err;
  }
}

// Add a new function to get the top 3 popular courses based on ratings with proper error handling
export async function getPopularCourses() {
  try {
    await dbConnect();

    // Find the top 3 courses with the highest average ratings
    const popularCourses = await Course.find({})
      .sort({ averageRating: -1 })
      .limit(3);

    if (!popularCourses) {
      throw new Error("No popular courses found.");
    }

    return { success: true, data: popularCourses };
  } catch (err) {
    console.error("Error getting popular courses:", err);
    throw { success: false, message: err.message };
  }
}

export async function approveRequest(requestId, review) {
  try {
    await dbConnect();
    const request = await Request.findById(requestId);
    if (!request) {
      throw new Error("Request not found.");
    }

    switch (request.type) {
      case "Course":
        const course = await Course.findById(request.courseId);
        if (!course) {
          throw new Error("Course not found.");
        }

        // Log request.changes and course before update
        console.log('Request changes:', request.changes);
        console.log('Course before update:', course);

        // Define allowed fields to update
        const allowedFields = [
          'title',
          'imageUrl',
          'category',
          'price',
          'liveLectureUrl',
          'livePublished',
          'averageRating',
          // Add other fields you wish to allow updates for
        ];

        // Apply changes from request
        for (const [key, value] of Object.entries(request.changes)) {
          if (key === 'newDescription') {
            // Handle newDescription separately
            const descIndex = course.description.findIndex(
              (descItem) => descItem._id.toString() === value._id
            );

            if (descIndex !== -1) {
              // Update existing description
              course.description[descIndex] = value;
            } else {
              // Add new description item
              course.description.push(value);
            }
          } else if (key === 'newThumbnailUrl') {
            // Map newThumbnailUrl to imageUrl
            course.imageUrl = value;
          } else if (allowedFields.includes(key)) {
            // For allowed fields, set them directly
            course[key] = value;
          } else {
            console.warn(`Attempted to update unauthorized field: ${key}`);
          }
        }

        // Log course after applying changes
        console.log('Course after update:', course);

        try {
          await course.save();
          console.log('Course saved successfully.');
        } catch (saveError) {
          console.error('Error saving course:', saveError);
          throw new Error('Failed to save course changes.');
        }

        // Fetch the course again to confirm changes
        const updatedCourse = await Course.findById(request.courseId);
        console.log('Updated Course from DB:', updatedCourse);

        break;
      // Handle other types similarly
      default:
        throw new Error("Unsupported request type.");
    }

    // Update the request status to "Approved"
    request.status = "Approved";
    request.review = review;
    await request.save();
    console.log("Request approved successfully!");
    return { success: true, data: request };
  } catch (err) {
    console.error("Error approving request:", err);
    throw { success: false, message: err.message };
  }
}





export async function rejectRequest(requestId, review) {
  try {
    await dbConnect();
    const request = await Request.findById(requestId);

    if (!request) {
      throw new Error("Request not found.");
    }

    // Update the request status to "Rejected"
    request.status = "Rejected";
    request.review = review;
    await request.save();

    // console.log("Request rejected successfully!");
    return { success: true, data: request };
  } catch (err) {
    console.error("Error rejecting request:", err);
    throw { success: false, message: err.message };
  }
}

export async function getCategoriesWithCourses(searchCriteria = {}) {
  // console.log(searchCriteria)
  try {
    await dbConnect();

    // Get all categories
    let categories = await getAllCategories();

    if (!categories) {
      throw new Error("No categories found.");
    }

    // Handle category filtering for comma-separated values
    if (searchCriteria.category) {
      const categoryArray = searchCriteria.category
        .split(",")
        .map((cat) => cat.trim().toLowerCase());
      categories = categories.filter((category) =>
        categoryArray.includes(category.title.toLowerCase())
      );
    }

    // Fetch courses for each category
    const categoriesWithCourses = await Promise.all(
      categories.map(async (category) => {
        let courses = await Course.find({
          category: category._id,
          isPublished: true
        });

        if (!courses) {
          throw new Error(`No courses found for category: ${category.title}`);
        }

        // Filter courses if searchCriteria.name is provided
        if (searchCriteria.name) {
          const searchQuery = searchCriteria.name.toLowerCase();
          courses = courses.filter((course) =>
            course.title.toLowerCase().includes(searchQuery)
          );
        }

        // Fetch chapters and attachments for each course
        const coursesWithDetails = await Promise.all(
          courses.map(async (course) => {
            const chapters = await getChaptersByCourseId(course._id);
            let beginnerChapters = chapters
            // console.log(beginnerChapters)

            // Filter chapters if searchCriteria.type is provided
            if (searchCriteria.type) {
              beginnerChapters = beginnerChapters.filter(
                (chapter) => chapter.tierType === searchCriteria.type
              );
              // // console.log(beginnerChapters)
            }

            // Limit to the first 4 beginner chapters
            beginnerChapters = beginnerChapters.slice(0, 4);

            let attachments = { success: false, data: [] };
            for (let i = 0; i < beginnerChapters.length; i++) {
              attachments = await getAttachmentsByChapterId(
                beginnerChapters[i]._id
              );

              // Process attachments here if needed
            }

            return {
              ...JSON.parse(JSON.stringify(course)),
              chapters: beginnerChapters.map((chapter) =>
                JSON.parse(JSON.stringify(chapter))
              ),
              attachments: attachments?.data.map((attachment) =>
                JSON.parse(JSON.stringify(attachment))
              ),
            };
          })
        );

        return {
          category: JSON.parse(JSON.stringify(category)),
          courses: coursesWithDetails,
        };
      })
    );

    console.log(
      "Categories with associated courses, chapters, and attachments retrieved successfully!"
    );
    return { success: true, data: categoriesWithCourses };
  } catch (err) {
    console.error(
      "Error getting categories with courses, chapters, and attachments:",
      err
    );
    throw { success: false, message: err.message };
  }
}

export const fetchChaptersAndAssignments = async (userId, courseId) => {
  try {
    await dbConnect();

    // Fetch the purchase document based on the userId
    const purchase = await Purchase.findOne({ userId, courseId });

    if (!purchase) {
      throw new Error("Purchase document not found for the user");
    }

    // Extract tierType and courseId from the purchase document
    const { tierType } = purchase;

    // Determine the tiers to include based on the tierType
    let tierTypesToFetch = [];
    if (tierType === "Beginner") {
      tierTypesToFetch = ["Beginner"];
    } else if (tierType === "Intermediate") {
      tierTypesToFetch = ["Beginner", "Intermediate"];
    } else if (tierType === "Advanced") {
      tierTypesToFetch = ["Beginner", "Intermediate", "Advanced"];
    }

    // Fetch all chapters and assignments sorted and merged
    const chapters = await Chapter.find({
      courseId,
      tierType: { $in: tierTypesToFetch },
      isPublished: true,
    }).sort({ sNo: 1 });

    const assignments = await Assignment.find({
      courseId,
      tierType: { $in: tierTypesToFetch },
      isPublished: true,
    }).sort({ sNo: 1 });

    // Rest of the code remains the same

    // Create a map to store attachments for each chapter
    const chapterAttachmentsMap = {};
    const mergedData = [];

    // Fetch attachments for each chapter
    const attachments = await Attachment.find({ courseId });
    attachments.forEach((attachment) => {
      if (!chapterAttachmentsMap[attachment.chapterId]) {
        chapterAttachmentsMap[attachment.chapterId] = [];
      }
      chapterAttachmentsMap[attachment.chapterId].push(attachment);
    });

    // Fetch Mux data for each chapter using Promise.all
    const muxDataPromises = chapters.map(async (chapter) => {
      const muxData = await MuxData.findOne({ chapterId: chapter._id });
      return { chapterId: chapter._id, muxData };
    });

    const muxDataResults = await Promise.all(muxDataPromises);

    const muxDataMap = {};
    muxDataResults.forEach((result) => {
      muxDataMap[result.chapterId] = result.muxData;
    });

    // Fetch user progress for each chapter using Promise.all
    const userProgressPromises = chapters.map(async (chapter) => {
      try {
        const userProgress = await getUserProgress({
          userId,
          chapterId: chapter._id,
        });
        return { chapterId: chapter._id, userProgress: userProgress.data };
      } catch (error) {
        return { chapterId: chapter._id, userProgress: null };
      }
    });

    const userProgressResults = await Promise.all(userProgressPromises);

    const userProgressMap = {};
    userProgressResults.forEach((result) => {
      userProgressMap[result.chapterId] = result.userProgress;
    });
    // Merge chapters and assignments with attachments, Mux data, and user progress
    chapters.forEach((chapter) => {
      const chapterData = JSON.parse(JSON.stringify(chapter));
      chapterData.attachments = chapterAttachmentsMap[chapter._id] || [];
      chapterData.muxData = muxDataMap[chapter._id]; // Add Mux data for the chapter
      chapterData.type = "Chapter"; // Add type field for chapter

      // Add user progress data
      const userProgress = userProgressMap[chapter._id];
      if (userProgress) {
        chapterData.currentProgress = userProgress.currentProgress;
        chapterData.chapterDuration = userProgress.chapterDuration;
        chapterData.isCompleted = userProgress.isCompleted;
        // Calculate percentage completed
        chapterData.percentCompleted =
          (userProgress.currentProgress / userProgress.chapterDuration) * 100;
      } else {
        chapterData.currentProgress = 0;
        chapterData.chapterDuration = 0;
        chapterData.isCompleted = false;
        chapterData.percentCompleted = 0;
      }

      mergedData.push(chapterData);

      assignments.forEach((assignment) => {
        if (assignment.chapterId.toString() === chapter._id.toString()) {
          const assignmentData = JSON.parse(JSON.stringify(assignment));
          assignmentData.type = "Assignment"; // Add type field for assignment
          mergedData.push(assignmentData);
        }
      });
    });

    return mergedData;
  } catch (error) {
    console.error("Error in fetchChaptersAndAssignments:", error.message);
    throw new Error(
      "An error occurred while fetching chapters and assignments."
    );
  }
};


export const fetchAllCoursesForUser = async (userId) => {
  try {
    await dbConnect();

    // Fetch all purchase documents for the user
    const purchases = await Purchase.find({ userId });

    // Initialize an array to store course data for each purchase
    const coursesData = [];

    // Iterate through each purchase document
    for (const purchase of purchases) {
      const { courseId, tierType } = purchase;
      const course = await Course.findById(courseId).populate("category");

      let tierTypesToFetch = [];
      if (tierType === "Beginner") {
        tierTypesToFetch = ["Beginner"];
      } else if (tierType === "Intermediate") {
        tierTypesToFetch = ["Beginner", "Intermediate"];
      } else if (tierType === "Advanced") {
        tierTypesToFetch = ["Beginner", "Intermediate", "Advanced"];
      }

      // Fetch chapters and assignments with matching tierTypes for the course
      const chapters = await Chapter.find({
        courseId,
        tierType: { $in: tierTypesToFetch },
        isPublished: true,
      }).sort({ sNo: 1 });
      const assignments = await Assignment.find({
        courseId,
        tierType: { $in: tierTypesToFetch },
        isPublished: true,
      }).sort({ sNo: 1 });

      // Create a map to store attachments for each chapter
      const chapterAttachmentsMap = {};
      const mergedData = [];

      // Fetch attachments for each chapter
      const attachments = await Attachment.find({ courseId });
      attachments.forEach((attachment) => {
        if (!chapterAttachmentsMap[attachment.chapterId]) {
          chapterAttachmentsMap[attachment.chapterId] = [];
        }
        chapterAttachmentsMap[attachment.chapterId].push(attachment);
      });

      // Fetch Mux data for each chapter using Promise.all
      const muxDataPromises = chapters.map(async (chapter) => {
        const muxData = await MuxData.findOne({ chapterId: chapter._id });
        return { chapterId: chapter._id, muxData };
      });

      const muxDataResults = await Promise.all(muxDataPromises);

      const muxDataMap = {};
      muxDataResults.forEach((result) => {
        muxDataMap[result.chapterId] = result.muxData;
      });

      // Fetch user progress for each chapter
      const userProgressPromises = chapters.map(async (chapter) => {
        const progress = await getUserProgress({
          userId,
          chapterId: chapter._id,
        });
        return { chapterId: chapter._id, progress };
      });

      const userProgressResults = await Promise.all(userProgressPromises);

      const userProgressMap = {};
      userProgressResults.forEach((result) => {
        userProgressMap[result.chapterId] = result.progress;
      });

      // Merge chapters and assignments with attachments, Mux data, and user progress
      chapters.forEach((chapter) => {
        const chapterData = JSON.parse(JSON.stringify(chapter));
        chapterData.attachments = chapterAttachmentsMap[chapter._id] || [];
        chapterData.muxData = muxDataMap[chapter._id]; // Add Mux data for the chapter
        chapterData.progress = userProgressMap[chapter._id]; // Add user progress for the chapter
        chapterData.percentCompleted = chapterData.progress
          ? (chapterData.progress.currentProgress /
            chapterData.chapterDuration) *
          100
          : 0; // Calculate percent completed
        chapterData.type = "Chapter"; // Add type field for chapter
        mergedData.push(chapterData);

        assignments.forEach((assignment) => {
          if (assignment.chapterId.toString() === chapter._id.toString()) {
            const assignmentData = JSON.parse(JSON.stringify(assignment));
            assignmentData.type = "Assignment"; // Add type field for assignment
            mergedData.push(assignmentData);
          }
        });
      });

      // Push course data to the array
      if (course) {
        coursesData.push({
          course,
          chaptersAssignments: mergedData,
        });
      }
    }

    return JSON.parse(JSON.stringify(coursesData));
  } catch (error) {
    console.error("Error in fetchAllCoursesForUser:", error);
    throw new Error(
      "An error occurred while fetching all courses for the user."
    );
  }
};

// Function to convert seconds to hours and minutes
const formatDuration = (seconds) => {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  return { hours, minutes };
};

export async function completionProgress(userId, courseId) {
  try {
    await dbConnect();

    const existingCertificate = await Certificate.findOne({ userId, courseId }).populate("courseId");

    if (existingCertificate) {
      return {
        courseName: existingCertificate?.courseId?.title,
        isCourseCompleted: existingCertificate?.isCourseCompleted,
        completionPercentage: existingCertificate?.completionPercentage,
        durationLeft: existingCertificate?.durationLeft,
      };
    }

    // Fetch the purchase document for the user and course
    const purchase = await Purchase.findOne({ userId, courseId });

    if (!purchase) {
      throw new Error("Purchase document not found for the user");
    }

    // Extract tierType from the purchase document
    const { tierType } = purchase;

    let tierTypesToFetch = [];
    if (tierType === "Beginner") {
      tierTypesToFetch = ["Beginner"];
    } else if (tierType === "Intermediate") {
      tierTypesToFetch = ["Beginner", "Intermediate"];
    } else if (tierType === "Advanced") {
      tierTypesToFetch = ["Beginner", "Intermediate", "Advanced"];
    }

    // Fetch all chapters that are published and match the tierType
    const chapters = await Chapter.find({
      courseId,
      tierType: { $in: tierTypesToFetch },
      isPublished: true,
    }).sort({ sNo: 1 });

    const course = await Course.findById(courseId).populate("category");

    let totalChapters = chapters.length;
    let completedChapters = 0;
    let totalDuration = 0;
    let totalProgress = 0;
    let hasNullProgress = false;

    for (const chapter of chapters) {
      // Fetch user progress for the current chapter
      const userProgress = await UserProgress.findOne({
        userId,
        chapterId: chapter._id,
      });

      if (userProgress) {
        totalDuration += userProgress.chapterDuration;
        totalProgress += userProgress.currentProgress;

        if (userProgress.isCompleted) {
          completedChapters++;
        }
      } else {
        hasNullProgress = true;
      }
    }

    let isCourseCompleted = completedChapters === totalChapters;
    let completionPercentage = (completedChapters / totalChapters) * 100;

    // Calculate duration left
    let durationLeft = hasNullProgress
      ? NaN
      : formatDuration(totalDuration - totalProgress);

    // If the course is completed, create a certificate and return the data
    if (isCourseCompleted === true) {
      await createCertificate({
        userId,
        courseId,
        tierType,
        isCourseCompleted,
        completionPercentage,
        durationLeft:0,
        completedOn: new Date(), // Set the completion date to now
      });

      return {
        courseName: course.title,
        isCourseCompleted,
        completionPercentage,
        durationLeft,
      };
    }

    // If the course is not completed, return the progress
    return {
      courseName: course.title,
      isCourseCompleted,
      completionPercentage,
      durationLeft,
    };
  } catch (error) {
    return {
      isCourseCompleted: false,
      completionPercentage: 0,
      durationLeft: NaN,
    };
  }
}

export const fetchAllCoursesCompletionForUser = async (userId) => {
  try {
    await dbConnect();

    // Fetch all purchase documents for the user
    const purchases = await Purchase.find({ userId });

    // Initialize an array to store course completion data
    const coursesCompletionData = [];

    // Iterate through each purchase document
    for (const purchase of purchases) {
      const { courseId, tierType } = purchase; // Destructure tierType
      const course = await Course.findById(courseId).populate("category");

      if (!course) {
        continue; // Skip if the course is not found
      }

      let tierTypesToFetch = [];
      if (tierType === "Beginner") {
        tierTypesToFetch = ["Beginner"];
      } else if (tierType === "Intermediate") {
        tierTypesToFetch = ["Beginner", "Intermediate"];
      } else if (tierType === "Advanced") {
        tierTypesToFetch = ["Beginner", "Intermediate", "Advanced"];
      }


      // Fetch chapters for the course
      const chapters = await Chapter.find({
        courseId,
        tierType: { $in: tierTypesToFetch },
        isPublished: true,
      }).sort({ sNo: 1 });
      const totalChapters = chapters.length;
      let completedChapters = 0;
      let totalDuration = 0;
      let totalProgress = 0;
      let hasNullProgress = false;
      let latestCompletionDate = null; // Track the latest completion date

      for (const chapter of chapters) {
        // Fetch user progress for the current chapter
        const userProgress = await UserProgress.findOne({
          userId,
          chapterId: chapter._id,
        });

        if (userProgress) {
          totalDuration += userProgress.chapterDuration;
          totalProgress += userProgress.currentProgress;

          if (userProgress.isCompleted) {
            completedChapters++;
            // Update the latest completion date if this progress is more recent
            if (
              !latestCompletionDate ||
              userProgress.lastUpdated > latestCompletionDate
            ) {
              latestCompletionDate = userProgress.lastUpdated;
            }
          }
        } else {
          hasNullProgress = true;
        }
      }

      // Determine course completion status and calculate completion percentage
      const isCourseCompleted = completedChapters === totalChapters;
      const completionPercentage =
        totalChapters === 0 ? 0 : (completedChapters / totalChapters) * 100;

      // Calculate duration left
      const durationLeft = hasNullProgress
        ? NaN
        : formatDuration(totalDuration - totalProgress);

      // Add course completion data to the array, including tierType
      coursesCompletionData.push({
        courseId: course._id,
        courseName: course.title,
        tierType, // Include the tierType in the returned data
        isCourseCompleted,
        completionPercentage,
        durationLeft,
        completedOn: latestCompletionDate, // Add the latest completion date
      });
    }

    return coursesCompletionData;
  } catch (error) {
    console.error("Error in fetchAllCoursesCompletionForUser:", error);
    throw new Error(
      "An error occurred while fetching course completion data for the user."
    );
  }
};

export async function UserCoursesbyUserId(userId) {
  // console.log("first", userId);
  try {
    // Ensure userId is an ObjectId
    // const objectId = mongoose.Types.ObjectId(userId);

    // Find the user by _id
    const user = await User.findById(userId);

    if (!user) {
      throw new Error("User not found");
    }

    // Determine the user's role
    const isStudent = user.role === "student";
    const isTeacher = user.role === "teacher";

    if (isStudent) {
      // Find courses where the user has made a purchase
      const courses = await Purchase.find({ userId }).populate("courseId");
      return courses.map((purchase) => ({
        courseTitle: purchase.courseId.title,
        courseId: purchase.courseId._id,
      })); // Assuming Purchase schema has a reference to Course
    }

    if (isTeacher) {
      // Find courses associated with the teacher
      // Assuming there's a 'teacherId' field in the Course model
      const courses = await Course.find({ teacherId: userId });
      return courses.map((course) => ({
        courseTitle: course.title,
        courseId: course._id,
      }));
    }

    // If the user is neither a student nor a teacher
    return [];
  } catch (error) {
    console.error("Error fetching user courses:", error);
    throw error; // Re-throw error to be handled by the calling code
  }
}

export async function getNumberOfStudentsByTeacherId(teacherId) {
  try {
    await dbConnect();

    // Validate input parameter
    if (!mongoose.isValidObjectId(teacherId)) {
      throw new Error("Invalid teacher ID for retrieving number of students.");
    }

    // Retrieve courses by teacher ID
    const courses = await Course.find({ teacherId: teacherId });

    if (!courses.length) {
      return { success: true, data: 0 }; // No courses found, so no students enrolled
    }

    // Extract course IDs from the retrieved courses
    const courseIds = courses.map((course) => course._id);

    // Count distinct students enrolled in the courses
    const enrollments = await Purchase.aggregate([
      { $match: { courseId: { $in: courseIds } } },
      { $group: { _id: "$userId" } },
      { $count: "numberOfStudents" },
    ]);

    const numberOfStudents = enrollments.length
      ? enrollments[0].numberOfStudents
      : 0;

     console.log(
      "Number of students enrolled in courses by teacher ID retrieved successfully!"
    );

    return { success: true, data: numberOfStudents };
  } catch (err) {
    console.error("Error retrieving number of students by teacher ID:", err);
    throw { success: false, message: err.message };
  }
}

export async function getAllCoursesByTeacherId(teacherId) {
  try {
    await dbConnect();

    if (!mongoose.isValidObjectId(teacherId)) {
      throw new Error("Invalid teacher ID for retrieving number of students.");
    }

    const courses = await Course.find({ teacherId: teacherId });
    return courses;
  } catch (error) {
    console.error("Error retrieving courses by teacher ID:", err);
    throw new Error(err.message);
  }
}

export async function countChaptersAndAssignmentsByTeacher(teacherId) {
  try {
    await dbConnect();

    // Validate input parameter
    if (!mongoose.isValidObjectId(teacherId)) {
      throw new Error("Invalid teacher ID.");
    }

    // Find all courses associated with the teacher
    const courses = await Course.find({ teacherId: teacherId });

    // Extract course IDs from the found courses
    const courseIds = courses.map((course) => course._id);

    const [chapterCount, assignmentCount] = await Promise.all([
      Chapter.countDocuments({ 
        courseId: { $in: courseIds }, 
        approvedStatus: "Approved" 
      }),
      Assignment.countDocuments({ 
        courseId: { $in: courseIds }, 
        approvedStatus: "Approved" 
      }),
    ]);

    return {
      chapterCount,
      assignmentCount,
    };
  } catch (error) {
    console.error("Error counting chapters and assignments:", error);
    throw new Error("Unable to count chapters and assignments");
  }
}

export async function getApprovedorRejectedRequestsWithTitles(teacherId) {
  try {
    // Ensure that mongoose is connected
    await dbConnect();

    // Validate input parameter
    if (!mongoose.isValidObjectId(teacherId)) {
      throw new Error("Invalid teacher ID.");
    }

    // Fetch approved requests where userId matches teacherId
    const requests = await Request.find({
      userId: teacherId,
      status: "Approved" || "Rejected",
    })
      .populate({
        path: "courseId",
        select: "title",
      })
      .populate({
        path: "chapterId",
        select: "title",
      })
      .populate({
        path: "assignmentId",
        select: "title",
      });

    // Format the result
    const result = requests.map((request) => {
      const courseTitle = request.courseId ? request.courseId.title : null;
      const chapterTitle = request.chapterId ? request.chapterId.title : null;
      const assignmentTitle = request.assignmentId
        ? request.assignmentId.title
        : null;
      // // console.log(request,"Assigment")

      return {
        type: request.type,
        courseTitle,
        chapterTitle,
        assignmentTitle,
        changes: request.changes,
        review: request.review ? request.review : null,
        createdAt: request.createdAt,
        updatedAt: request.updatedAt,
        status: request.status,
      };
    });

    return result;
  } catch (error) {
    console.error("Error fetching approved requests with titles:", error);
    throw new Error("Unable to fetch approved requests");
  }
}


export async function searchCoursesByTitle(searchQuery) {

  try {
    await dbConnect();
    const { userId } = await auth();
    const user = await User.findOne({ userId });


    if (!searchQuery || typeof searchQuery !== "string") {
      throw new Error("Invalid search query.");
    }
    const titleFilter = {
      title: { $regex: searchQuery, $options: "i" }, // Case-insensitive single-word search
    };

    let roleFilter = {};
    if (user.role === "student") {
      roleFilter = { isPublished: true }; // Show only published courses
    } else if (user.role === "teacher") {
      if (!mongoose.isValidObjectId(userId)) {
        throw new Error("Invalid teacher ID.");
      }
      roleFilter = { teacherId: userId }; // Show courses where the teacher is registered
    } else if (user.role !== "admin") {
      throw new Error("Invalid user role.");
    }
    const queryFilter = { ...titleFilter, ...roleFilter };
    const courses = await Course.find(queryFilter).lean();

    return courses;
  } catch (error) {
    console.error("Error searching courses:", error);
    throw error;
  }
}