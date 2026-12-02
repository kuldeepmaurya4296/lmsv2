"use server";
import { UTApi } from "uploadthing/server";

// Function to extract file key from URL
function extractFileKey(fileUrl) {
  const keyMatch = fileUrl.match(/\/([^/]+)$/);
  if (!keyMatch) throw new Error("Invalid file URL format.");
  return keyMatch[1];
}

// Function to delete a file from UploadThing using its URL
export async function deleteFileByUrl(fileUrl) {
  const utapi = new UTApi();
  try {
    if (!fileUrl || typeof fileUrl !== "string") {
      throw new Error("File URL must be provided as a string.");
    }

    const fileKey = extractFileKey(fileUrl); // Extract file key
    console.log("Deleting file with key:", fileKey);

    const deletionResult = await utapi.deleteFiles(fileKey);

    // Ensure only plain JSON is returned
    return {
      success: deletionResult.success,
      deletedCount: deletionResult.deletedCount,
      message: "File deleted successfully.",
    };
  } catch (err) {
    console.error("Error deleting file from UploadThing:", err);
    throw {
      success: false,
      message: err.message,
    };
  }
}
