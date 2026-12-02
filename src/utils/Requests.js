'use server'
import mongoose from "mongoose";
import dbConnect from "@/lib/dbConnect";
import Request from "@/models/Request";
import Chapter from "@/models/Chapter";
import Assignment from "@/models/Assignment";

// Create a Request
export async function createRequest(requestData) {
  try {
    await dbConnect();

    const newRequest = new Request(requestData);
    await newRequest.save();

    // // console.log("Data is Coming",newRequest)
    return { success: true, data: JSON.parse(JSON.stringify(newRequest)) };
    
  } catch (error) {
    console.error("Error creating request:", error);
    throw { success: false, message: error.message };
  }
}

// Get a Request by ID
export async function getRequestById(requestId) {
  try {
    await dbConnect();

    if (!mongoose.isValidObjectId(requestId)) {
      throw new Error("Invalid request ID.");
    }

    const request = await Request.findById(requestId);
    if (!request) {
      throw new Error("Request not found.");
    }

    return { success: true, data: JSON.parse(JSON.stringify(request)) };
  } catch (error) {
    console.error("Error getting request by ID:", error);
    throw { success: false, message: error.message };
  }
}

// Update a Request
export async function updateRequest(requestId, updateData) {
  try {
    await dbConnect();

    if (!mongoose.isValidObjectId(requestId)) {
      throw new Error("Invalid request ID.");
    }

    const updatedRequest = await Request.findByIdAndUpdate(requestId, updateData, { new: true });
    if (!updatedRequest) {
      throw new Error("Request not found.");
    }

    // Handle status and review updates
    if (updateData.status) {
      updatedRequest.status = updateData.status;
    }
    if (updateData.review) {
      updatedRequest.review = updateData.review;
    }

    await updatedRequest.save();

    return { success: true, data: JSON.parse(JSON.stringify(updatedRequest)) };
  } catch (error) {
    console.error("Error updating request:", error);
    throw { success: false, message: error.message };
  }
}

// Delete a Request
export async function deleteRequest(requestId) {
  try {
    await dbConnect();

    if (!mongoose.isValidObjectId(requestId)) {
      throw new Error("Invalid request ID.");
    }

    const deletedRequest = await Request.findByIdAndDelete(requestId);
    if (!deletedRequest) {
      throw new Error("Request not found.");
    }

    return { success: true, message: "Request deleted successfully." };
  } catch (error) {
    console.error("Error deleting request:", error);
    throw { success: false, message: error.message };
  }
}

// Get All Requests
export async function getAllRequests() {
  try {
    await dbConnect();

    const requests = await Request.find({});
    return { success: true, data: requests.map(request => JSON.parse(JSON.stringify(request))) };
  } catch (error) {
    console.error("Error getting all requests:", error);
    throw { success: false, message: error.message };
  }
}

// Get Requests by User ID
export async function getRequestsByUserId(userId) {
  try {
    await dbConnect();

    if (!mongoose.isValidObjectId(userId)) {
      throw new Error("Invalid user ID.");
    }

    const requests = await Request.find({ userId });
    return { success: true, data: requests.map(request => JSON.parse(JSON.stringify(request))) };
  } catch (error) {
    console.error("Error getting requests by user ID:", error);
    throw { success: false, message: error.message };
  }
}

// Get Requests by Course ID
export async function getRequestsByCourseId(courseId) {
  try {
    await dbConnect();

    if (!mongoose.isValidObjectId(courseId)) {
      throw new Error("Invalid course ID.");
    }

    const requests = await Request.find({ courseId });
    return { success: true, data: requests.map(request => JSON.parse(JSON.stringify(request))) };
  } catch (error) {
    console.error("Error getting requests by course ID:", error);
    throw { success: false, message: error.message };
  }
}


export async function approveBulkRequest(requestId, review) {
  try {
    await dbConnect();
    const request = await Request.findById(requestId);
    if (!request) {
      throw new Error("Request not found.");
    }

    switch (request.type) {
      case "Course":
        // Existing code for Course
        break;
      case "Chapter":
        // Existing code for Chapter
        break;
      case "Assignment":
        // Existing code for Assignment
        break;
      case "BulkUpdate":
        // Apply the bulk updates
        const updates = request.changes; // Should be an array of updates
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

        console.log("Bulk updates applied successfully.");
        break;
      // Handle other types similarly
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


// Dummy data calls to test all functions
export async function testRequestsFunctions() {
  try {
    // Create a new request
    const newRequestData = {
      userId: "60d0fe4f5311236168a109ca",
      courseId: "60d0fe4f5311236168a109cb",
      type: "Chapter",
      changes: { title: "New Chapter Title" },
      chapterId: "60d0fe4f5311236168a109cc"
    };
    const createResponse = await createRequest(newRequestData);
    // console.log("Create Request Response:", createResponse);

    // Get the created request by ID
    const requestId = createResponse.data._id;
    const getResponse = await getRequestById(requestId);
    // console.log("Get Request by ID Response:", getResponse);

    // Update the request
    const updateData = { status: "Approved" };
    const updateResponse = await updateRequest(requestId, updateData);
    // console.log("Update Request Response:", updateResponse);

    // Get all requests
    const getAllResponse = await getAllRequests();
    // console.log("Get All Requests Response:", getAllResponse);

    // Get requests by user ID
    const userId = newRequestData.userId;
    const getByUserResponse = await getRequestsByUserId(userId);
    // console.log("Get Requests by User ID Response:", getByUserResponse);

    // Get requests by course ID
    const courseId = newRequestData.courseId;
    const getByCourseResponse = await getRequestsByCourseId(courseId);
    // console.log("Get Requests by Course ID Response:", getByCourseResponse);

    // Delete the request
    const deleteResponse = await deleteRequest(requestId);
    // console.log("Delete Request Response:", deleteResponse);
  } catch (error) {
    console.error("Error testing requests functions:", error);
  }
}

// Run the test function
