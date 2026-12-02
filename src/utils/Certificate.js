"use server";

import dbConnect from "@/lib/dbConnect";
import Certificate from "../models/Certificate";

export async function createCertificate({
    userId,
    courseId,
    tierType,
    isCourseCompleted,
    completionPercentage,
    durationLeft,
    completedOn,
  }) {
    await dbConnect();
  
    try {
      if (
        !userId ||
        !courseId ||
        !tierType ||
        isCourseCompleted === undefined ||
        completionPercentage === undefined ||
        durationLeft === undefined ||
        !completedOn
      ) {
        throw new Error("All fields are required and must be valid.");
      }
  
      // Check if a certificate already exists
      const existingCertificate = await Certificate.findOne({ userId, courseId });
  
      if (existingCertificate) {
        // If a certificate exists, return it
        return {
          success: true,
          data: JSON.parse(JSON.stringify(existingCertificate)),
          message: "Certificate already exists.",
        };
      }
  
      // Create a new certificate if none exists
      const newCertificate = new Certificate({
        userId,
        courseId,
        tierType,
        isCourseCompleted,
        completionPercentage,
        durationLeft,
        completedOn,
      });
  
      await newCertificate.save();
  
      return {
        success: true,
        data: JSON.parse(JSON.stringify(newCertificate)),
        message: "Certificate created successfully.",
      };
    } catch (err) {
      console.error("Error creating certificate:", err);
      throw { success: false, message: err.message };
    }
  }


  export async function fetchAllCertificates({ searchQuery = '', page = 1, itemsPerPage = 10 }) {
    await dbConnect();
  
    try {
      // Step 1: Fetch all certificates with populated userId and courseId
      const allCertificates = await Certificate.find()
        .populate("userId")
        .populate("courseId");
  
      // Step 2: Apply search query if provided
      let filteredCertificates = allCertificates;
      if (searchQuery) {
        const regex = new RegExp(searchQuery, "i"); // Case-insensitive search
        filteredCertificates = allCertificates.filter(certificate =>
          regex.test(certificate.courseId?.title || "") // Search within courseId.title
        );
      }
  
      // Step 3: Apply pagination
      const totalCertificates = filteredCertificates.length;
      const paginatedCertificates = filteredCertificates.slice(
        (page - 1) * itemsPerPage,
        page * itemsPerPage
      );
  
      const totalPages = Math.ceil(totalCertificates / itemsPerPage);
  
      // Step 4: Return the data with pagination details
      return {
        success: true,
        data: paginatedCertificates.map(certificate =>
          JSON.parse(JSON.stringify(certificate))
        ),
        pagination: {
          currentPage: page,
          totalPages,
          totalItems: totalCertificates,
        },
      };
    } catch (err) {
      console.error("Error fetching certificates with search and pagination:", err);
      throw { success: false, message: err.message };
    }
  }
  
  
  

  
  export async function fetchCertificateById(certificateId) {
    await dbConnect();
    console.log(certificateId)
    try {
      const certificate = await Certificate.findOne({ _id: certificateId })
        .populate("userId")
        .populate("courseId");
      console.log(certificate)
      if (!certificate) {
        throw new Error("Certificate not found.");
      }
  
      return {
        success: true,
        data: JSON.parse(JSON.stringify(certificate)),
      };
    } catch (err) {
      console.error("Error fetching certificate by ID:", err);
      throw { success: false, message: err.message };
    }
  }

  
  export async function fetchCertificatesByUserId(userId) {
    await dbConnect();
  
    try {
      const certificates = await Certificate.find({ userId }).populate("courseId").populate("userId");
  
      return {
        success: true,
        data: certificates.map((certificate) => JSON.parse(JSON.stringify(certificate))),
      };
    } catch (err) {
      console.error("Error fetching certificates by User ID:", err);
      throw { success: false, message: err.message };
    }
  }

  
  export async function fetchCertificatesByCourseId(courseId) {
    await dbConnect();
  
    try {
      const certificates = await Certificate.find({ courseId }).populate("userId");
  
      return {
        success: true,
        data: certificates.map((certificate) => JSON.parse(JSON.stringify(certificate))),
      };
    } catch (err) {
      console.error("Error fetching certificates by Course ID:", err);
      throw { success: false, message: err.message };
    }
  }

  
  export async function deleteCertificate(certificateId) {
    await dbConnect();
  
    try {
      const deletedCertificate = await Certificate.findByIdAndDelete(certificateId);
  
      if (!deletedCertificate) {
        throw new Error("Certificate not found.");
      }
  
      return {
        success: true,
        message: "Certificate deleted successfully.",
      };
    } catch (err) {
      console.error("Error deleting certificate:", err);
      throw { success: false, message: err.message };
    }
  }
  