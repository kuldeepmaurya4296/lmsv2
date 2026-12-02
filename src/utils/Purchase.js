"use server";
import Course from "@/models/Course";
import { Purchase } from "@/models/Purchase";
import PurchaseBulkWrite from "@/models/PurchaseBulkWrite";
const { Schema } = mongoose;
import mongoose from "mongoose";
import dbConnect from "@/lib/dbConnect";
import { getAllEnrolledStudents } from "./User";
import { fetchAllCoursesCompletionForUser } from "./Course";
import Certificate from "@/models/Certificate";

export const getAllPurchase = async () => {
  await dbConnect();

  const purchases = await Purchase.find({});

  // console.log("All Purchase retrieved successfully!");
  return JSON.parse(JSON.stringify(purchases));
};

export async function createPurchase(
  userId,
  courseId,
  tierType,
  amountReceived,
  txnToken,
  couponId
) {
  try {
    await dbConnect();
    // Check if a purchase already exists for the user and course
    const existingPurchase = await Purchase.findOne({ userId, courseId });

    if (existingPurchase) {
      // Update the existing purchase document
      existingPurchase.tierType = tierType;
      existingPurchase.amountReceived = amountReceived;
      existingPurchase.txnToken = txnToken;
      existingPurchase.couponId = couponId;

      const updatedPurchase = await existingPurchase.save();
      return {
        success: true,
        purchase: updatedPurchase,
        message: "Purchase updated successfully.",
      };
    } else {
      // Create a new purchase document if none exists
      const purchase = new Purchase({
        userId,
        courseId,
        tierType,
        amountReceived,
        txnToken,
        couponId,
      });
      const savedPurchase = await purchase.save();
      return {
        success: true,
        purchase: savedPurchase,
        message: "Purchase created successfully.",
      };
    }
  } catch (error) {
    console.error("Error creating/updating purchase:", error);
    return {
      success: false,
      message: "Error creating/updating purchase.",
    };
  }
}

export async function getPurchaseById(purchaseId) {
  try {
    const purchase = await Purchase.findById(purchaseId);
    if (!purchase) {
      return JSON.parse(
        JSON.stringify({
          success: false,
          message: "Purchase not found.",
        })
      );
    }
    return JSON.parse(
      JSON.stringify({
        success: true,
        purchase,
      })
    );
  } catch (error) {
    console.error("Error fetching purchase by ID:", error);
    return JSON.parse(
      JSON.stringify({
        success: false,
        message: "Error fetching purchase.",
      })
    );
  }
}

export async function getPurchasesByUserId(userId) {
  try {
    const purchases = await Purchase.find({ userId }).populate("courseId");

    return JSON.parse(
      JSON.stringify({
        success: true,
        purchases,
      })
    );
  } catch (error) {
    console.error("Error fetching purchases by user ID:", error);
    return JSON.parse(
      JSON.stringify({
        success: false,
        message: "Error fetching purchases.",
      })
    );
  }
}
export async function getPurchasesByUserIdAndCourseId(userId, courseId) {
  try {
    const purchases = await Purchase.find({ userId, courseId }).populate(
      "courseId"
    );

    return JSON.parse(
      JSON.stringify({
        success: true,
        purchases,
      })
    );
  } catch (error) {
    console.error("Error fetching purchases by user ID and course ID:", error);
    return JSON.parse(
      JSON.stringify({
        success: false,
        message: "Error fetching purchases.",
      })
    );
  }
}

export async function getPurchasesByCourseId(courseId) {
  try {
    const purchases = await Purchase.find({ courseId });
    return JSON.parse(
      JSON.stringify({
        success: true,
        purchases,
      })
    );
  } catch (error) {
    console.error("Error fetching purchases by course ID:", error);
    return JSON.parse(
      JSON.stringify({
        success: false,
        message: "Error fetching purchases.",
      })
    );
  }
}

export async function updatePurchase(purchaseId, updateData) {
  try {
    const updatedPurchase = await Purchase.findByIdAndUpdate(
      purchaseId,
      updateData,
      { new: true }
    );
    if (!updatedPurchase) {
      return JSON.parse(
        JSON.stringify({
          success: false,
          message: "Purchase not found.",
        })
      );
    }
    return JSON.parse(
      JSON.stringify({
        success: true,
        purchase: updatedPurchase,
        message: "Purchase updated successfully.",
      })
    );
  } catch (error) {
    console.error("Error updating purchase:", error);
    return JSON.parse(
      JSON.stringify({
        success: false,
        message: "Error updating purchase.",
      })
    );
  }
}

export async function deletePurchase(purchaseId) {
  try {
    const deletedPurchase = await Purchase.findByIdAndDelete(purchaseId);
    if (!deletedPurchase) {
      return JSON.parse(
        JSON.stringify({
          success: false,
          message: "Purchase not found.",
        })
      );
    }
    return JSON.parse(
      JSON.stringify({
        success: true,
        message: "Purchase deleted successfully.",
      })
    );
  } catch (error) {
    console.error("Error deleting purchase:", error);
    return JSON.parse(
      JSON.stringify({
        success: false,
        message: "Error deleting purchase.",
      })
    );
  }
}

export async function bulkWritePurchases(
  userIds,
  courseId,
  amountReceived = "",
  txnToken = "",
  couponId = null
) {
  try {
    // console.log("purchase", userIds);
    const bulkOperations = [];

    for (const userId of userIds) {
      const existingPurchase = await Purchase.findOne({ userId, courseId });

      if (!existingPurchase) {
        bulkOperations.push({
          insertOne: {
            document: {
              userId,
              courseId,
              tierType: "Beginner", // Assuming this field can be empty
              amountReceived: amountReceived || "",
              txnToken: txnToken || "",
              couponId: couponId ? couponId : null,
              kind: "PurchaseBulkWrite", // Set the discriminator key
            },
          },
        });
      } else {
         console.log(
          `User ${userId} already has a purchase for course ${courseId}. Skipping...`
        );
      }
    }

    if (bulkOperations.length === 0) {
      return JSON.parse(
        JSON.stringify({
          success: true,
          message: "No new purchases to create.",
        })
      );
    }

    const result = await PurchaseBulkWrite.bulkWrite(bulkOperations);

    return JSON.parse(
      JSON.stringify({
        success: true,
        message: "New purchases created successfully.",
        numCreated: result.insertedCount,
      })
    );
  } catch (error) {
    console.error("Error creating purchases:", error);
    return JSON.parse(
      JSON.stringify({
        success: false,
        message: `Error creating purchases: ${error.message}`,
      })
    );
  }
}

export async function getTotalRevenue() {
  try {
    await dbConnect();
    const totalRevenue = await Purchase.aggregate([
      {
        $group: {
          _id: null,
          totalAmount: { $sum: { $toDouble: "$amountReceived" } },
        },
      },
    ]);

    return JSON.parse(
      JSON.stringify({
        totalRevenue: totalRevenue.length > 0 ? totalRevenue[0].totalAmount : 0,
      })
    );
  } catch (err) {
    console.error("Error getting total revenue:", err);
    throw err;
  }
}

export async function getPurchaseCoursesByUserId(userId, searchString = "") {
  try {
    const purchases = await Purchase.find({ userId }).populate({
      path: "courseId",
      select: "_id title description category imageUrl",
      populate: {
        path: "category",
        select: "title",
      },
    });

    const searchLower = searchString.toLowerCase();

    const filteredPurchases = purchases.filter((purchase) => {
      const { courseId } = purchase;
      const courseTitle = courseId?.title?.toLowerCase() || "";
      const tierType = purchase?.tierType?.toLowerCase() || "";
      const categoryTitle = courseId?.category?.title?.toLowerCase() || "";
      const categoryId = courseId?.category?._id?.toString() || "";

      const matchesTitle = courseTitle.includes(searchLower);
      const matchesCategoryTitle = categoryTitle.includes(searchLower);
      const matchesCategoryId = categoryId.includes(searchLower);
      const matchesTierType = tierType.includes(searchLower);

      return (
        matchesTitle ||
        matchesCategoryTitle ||
        matchesCategoryId ||
        matchesTierType
      );
    });

    return JSON.parse(
      JSON.stringify({
        success: true,
        purchases: filteredPurchases,
      })
    );
  } catch (error) {
    console.error("Error fetching purchases by user ID:", error);
    return JSON.parse(
      JSON.stringify({
        success: false,
        message: "Error fetching purchases.",
      })
    );
  }
}

export async function getRevenueByPeriod() {
  try {
    await dbConnect();

    const revenueData = await Purchase.aggregate([
      {
        $group: {
          _id: {
            week: { $week: "$createdAt" },
            month: { $month: "$createdAt" },
            year: { $year: "$createdAt" },
          },
          totalAmount: { $sum: { $toDouble: "$amountReceived" } },
        },
      },
      {
        $sort: { "_id.year": 1, "_id.month": 1, "_id.week": 1 },
      },
    ]);

    const weekwise = revenueData.map((data) => ({
      week: data._id.week,
      year: data._id.year,
      totalAmount: data.totalAmount,
    }));

    const monthwise = revenueData.reduce((acc, data) => {
      const key = `${data._id.year}-${data._id.month}`;
      if (!acc[key]) {
        acc[key] = {
          month: data._id.month,
          year: data._id.year,
          totalAmount: 0,
        };
      }
      acc[key].totalAmount += data.totalAmount;
      return acc;
    }, {});

    const yearwise = revenueData.reduce((acc, data) => {
      const key = `${data._id.year}`;
      if (!acc[key]) {
        acc[key] = { year: data._id.year, totalAmount: 0 };
      }
      acc[key].totalAmount += data.totalAmount;
      return acc;
    }, {});

    return JSON.parse(
      JSON.stringify({
        weekwise,
        monthwise: Object.values(monthwise),
        yearwise: Object.values(yearwise),
      })
    );
  } catch (err) {
    console.error("Error getting revenue by period:", err);
    throw err;
  }
}

export async function getCoursesPurchasedByPeriod() {
  try {
    await dbConnect();

    const purchaseData = await Purchase.aggregate([
      {
        $group: {
          _id: {
            day: { $dayOfYear: "$createdAt" },
            week: { $week: "$createdAt" },
            year: { $year: "$createdAt" },
          },
          count: { $sum: 1 },
        },
      },
      {
        $sort: { "_id.year": 1, "_id.week": 1, "_id.day": 1 },
      },
    ]);

    const daywise = purchaseData.map((data) => ({
      day: data._id.day,
      year: data._id.year,
      count: data.count,
    }));

    const weekwise = purchaseData.reduce((acc, data) => {
      const key = `${data._id.year}-${data._id.week}`;
      if (!acc[key]) {
        acc[key] = { week: data._id.week, year: data._id.year, count: 0 };
      }
      acc[key].count += data.count;
      return acc;
    }, {});

    return JSON.parse(
      JSON.stringify({
        daywise,
        weekwise: Object.values(weekwise),
      })
    );
  } catch (err) {
    console.error("Error getting courses purchased by period:", err);
    throw err;
  }
}

export async function getWeeklyRevenue() {
  try {
    await dbConnect();

    // Calculate Sunday to Saturday for the current week
    const today = new Date();
    const dayOfWeek = today.getDay(); // 0 (Sunday) to 6 (Saturday)

    const startOfWeek = new Date(today);
    startOfWeek.setDate(today.getDate() - dayOfWeek);
    startOfWeek.setHours(0, 0, 0, 0);

    const endOfWeek = new Date(today);
    endOfWeek.setDate(today.getDate() + (6 - dayOfWeek));
    endOfWeek.setHours(23, 59, 59, 999);

    // console.log("Start of Week:", startOfWeek);
    // console.log("End of Week:", endOfWeek);

    // Aggregate purchase data and revenue without course details
    const revenueData = await Purchase.aggregate([
      {
        $match: {
          createdAt: {
            $gte: startOfWeek,
            $lte: endOfWeek,
          },
        },
      },
      {
        $group: {
          _id: { 
            date: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } }
          },
          totalRevenue: { $sum: "$amount" }, // Assuming 'amount' holds the revenue for each purchase
        },
      },
      {
        $sort: { "_id.date": 1 },
      },
    ]);

    // Organize data by date
    const weeklyRevenueMap = {};
    revenueData.forEach((entry) => {
      const { date } = entry._id;
      weeklyRevenueMap[date] = entry.totalRevenue;
    });

    // Fill missing days with zero data and include day names
    const result = [];
    const daysOfWeek = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

    for (let i = 0; i < 7; i++) {
      const currentDate = new Date(startOfWeek);
      currentDate.setDate(currentDate.getDate() + i);

      const dateString = currentDate.toISOString().split("T")[0];
      const dayName = daysOfWeek[currentDate.getDay()]; // Get the day name

      result.push({
        date: dateString, // Include the actual date
        day: dayName,     // Day name (Sunday, Monday, etc.)
        totalRevenue: weeklyRevenueMap[dateString] || 0, // Set revenue as 0 if no purchases were made
      });
    }

    // Calculate total revenue for the week
    const totalWeeklyRevenue = result.reduce((sum, day) => sum + day.totalRevenue, 0);

    // console.log("Total Weekly Revenue:", totalWeeklyRevenue);

    return JSON.parse(JSON.stringify(result));
  } catch (err) {
    console.error("Error getting weekly revenue:", err);
    throw err;
  }
}







export async function getMonthlyRevenue() {
  try {
    await dbConnect();

    const currentYear = new Date().getFullYear();
    const startOfYear = new Date(currentYear, 0, 1); // January 1st, start of the year
    const endOfYear = new Date(currentYear, 11, 31, 23, 59, 59, 999); // December 31st, end of the year

    // Aggregate revenue data grouped by month
    const revenueData = await Purchase.aggregate([
      {
        $match: {
          createdAt: {
            $gte: startOfYear,
            $lte: endOfYear,
          },
          amountReceived: { $ne: "", $exists: true }, // Only include purchases with received amounts
        },
      },
      {
        $group: {
          _id: { $month: "$createdAt" }, // Group by month number
          totalRevenue: { $sum: { $toDouble: "$amountReceived" } },
        },
      },
      {
        $sort: { "_id": 1 }, // Sort by month in ascending order
      },
    ]);

    // Map month numbers to month names
    const monthNames = [
      "January", "February", "March", "April", "May", "June",
      "July", "August", "September", "October", "November", "December"
    ];

    // Organize data by month and ensure all months are included
    const result = [];
    for (let i = 1; i <= 12; i++) {
      const monthData = revenueData.find((entry) => entry._id === i);
      result.push({
        month: monthNames[i - 1], // Convert month number to month name
        totalRevenue: monthData ? monthData.totalRevenue : 0, // If no data, set revenue to 0
      });
    }

    return JSON.parse(JSON.stringify(result));
  } catch (err) {
    console.error("Error getting monthly revenue:", err);
    throw err;
  }
}



export async function getYearlyRevenue() {
  try {
    await dbConnect();

    const currentYear = new Date().getFullYear();
    const startYear = currentYear - 9; // 10 years including the current year

    // Aggregate revenue data grouped by year
    const revenueData = await Purchase.aggregate([
      {
        $match: {
          createdAt: {
            $gte: new Date(`${startYear}-01-01`), // Start of 10 years ago
            $lte: new Date(`${currentYear}-12-31T23:59:59.999Z`), // End of the current year
          },
          amountReceived: { $ne: "", $exists: true },
        },
      },
      {
        $group: {
          _id: { $year: "$createdAt" }, // Group by year
          totalRevenue: { $sum: { $toDouble: "$amountReceived" } },
        },
      },
      {
        $sort: { _id: 1 }, // Sort by year in ascending order
      },
    ]);

    // Initialize an array for all 10 years with default revenue 0
    const result = [];
    for (let year = startYear; year <= currentYear; year++) {
      const yearRevenue = revenueData.find((entry) => entry._id === year)?.totalRevenue || 0;
      result.push({
        year: year,
        totalRevenue: yearRevenue,
      });
    }

    return JSON.parse(JSON.stringify(result));
  } catch (err) {
    console.error("Error getting yearly revenue:", err);
    throw err;
  }
}



export async function getWeeklyPurchases() {
  try {
    await dbConnect();

    // Calculate Sunday to Saturday for the current week
    const today = new Date();
    const dayOfWeek = today.getDay(); // 0 (Sunday) to 6 (Saturday)

    const startOfWeek = new Date(today);
    startOfWeek.setDate(today.getDate() - dayOfWeek);
    startOfWeek.setHours(0, 0, 0, 0);

    const endOfWeek = new Date(today);
    endOfWeek.setDate(today.getDate() + (6 - dayOfWeek));
    endOfWeek.setHours(23, 59, 59, 999);

    // console.log("Start of Week:", startOfWeek);
    // console.log("End of Week:", endOfWeek);

    // Aggregate purchase data with course details
    const purchaseData = await Purchase.aggregate([
      {
        $match: {
          createdAt: {
            $gte: startOfWeek,
            $lte: endOfWeek,
          },
        },
      },
      {
        $lookup: {
          from: "courses", // The name of the Course collection in MongoDB
          localField: "courseId",
          foreignField: "_id",
          as: "courseDetails",
        },
      },
      {
        $unwind: "$courseDetails",
      },
      {
        $group: {
          _id: {
            date: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } },
            courseName: "$courseDetails.title",
          },
          totalPurchases: { $sum: 1 },
        },
      },
      {
        $sort: { "_id.date": 1 },
      },
    ]);

    // Organize data by date and course name
    const weeklyDataMap = {};
    purchaseData.forEach((entry) => {
      const { date, courseName } = entry._id;
      if (!weeklyDataMap[date]) {
        weeklyDataMap[date] = [];
      }
      weeklyDataMap[date].push({
        courseName,
        totalPurchases: entry.totalPurchases,
      });
    });

    // Fill missing days with zero data and include day names
    const result = [];
    const daysOfWeek = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

    for (let i = 0; i < 7; i++) {
      const currentDate = new Date(startOfWeek);
      currentDate.setDate(currentDate.getDate() + i);

      const dateString = currentDate.toISOString().split("T")[0];
      const dayName = daysOfWeek[currentDate.getDay()]; // Get the day name

      result.push({
        day: dayName,
        courses: weeklyDataMap[dateString] || [],
      });
    }

    return JSON.parse(JSON.stringify(result));
  } catch (err) {
    console.error("Error getting weekly purchases:", err);
    throw err;
  }
}



export async function getMonthlyPurchases() {
  try {
    await dbConnect();

    const startOfYear = new Date(new Date().getFullYear(), 0, 1); // January 1st, start of the year
    const endOfYear = new Date(new Date().getFullYear(), 11, 31, 23, 59, 59, 999); // December 31st, end of the year

    // Aggregate purchase data grouped by month and course
    const purchaseData = await Purchase.aggregate([
      {
        $match: {
          createdAt: {
            $gte: startOfYear,
            $lte: endOfYear,
          },
        },
      },
      {
        $lookup: {
          from: "courses", // The name of the Course collection in MongoDB
          localField: "courseId",
          foreignField: "_id",
          as: "courseDetails",
        },
      },
      {
        $unwind: "$courseDetails",
      },
      {
        $group: {
          _id: {
            month: { $month: "$createdAt" },
            courseName: "$courseDetails.title",
          },
          totalPurchases: { $sum: 1 },
        },
      },
      {
        $sort: { "_id.month": 1 }, // Sort by month
      },
    ]);

    // Map month numbers to month names
    const monthNames = [
      "January", "February", "March", "April", "May", "June",
      "July", "August", "September", "October", "November", "December"
    ];

    // Organize data by month and course name
    const monthlyDataMap = {};
    purchaseData.forEach((entry) => {
      const { month, courseName } = entry._id;
      if (!monthlyDataMap[month]) {
        monthlyDataMap[month] = [];
      }
      monthlyDataMap[month].push({
        courseName,
        totalPurchases: entry.totalPurchases,
      });
    });

    // Fill missing months with zero data and return data by month name
    const result = [];
    for (let i = 1; i <= 12; i++) {
      result.push({
        month: monthNames[i - 1], // Map month number to month name
        courses: monthlyDataMap[i] || [],
      });
    }

    return JSON.parse(JSON.stringify(result));
  } catch (err) {
    console.error("Error getting monthly purchases:", err);
    throw err;
  }
}



export async function getLastFiveYearsPurchases() {
  try {
    await dbConnect();

    // Define the date range for the last 5 years
    const endOfYear = new Date();
    endOfYear.setMonth(11, 31); // Set to December 31 of the current year
    endOfYear.setHours(23, 59, 59, 999);

    const startOfYear = new Date();
    startOfYear.setFullYear(endOfYear.getFullYear() - 4, 0, 1); // Set to January 1, 5 years ago
    startOfYear.setHours(0, 0, 0, 0);

    // Aggregate data for the last 5 years
    const purchaseData = await Purchase.aggregate([
      {
        $match: {
          createdAt: {
            $gte: startOfYear,
            $lte: endOfYear,
          },
        },
      },
      {
        $lookup: {
          from: "courses", // The name of the Course collection in MongoDB
          localField: "courseId",
          foreignField: "_id",
          as: "courseDetails",
        },
      },
      {
        $unwind: "$courseDetails",
      },
      {
        $group: {
          _id: {
            year: { $year: "$createdAt" },
            courseName: "$courseDetails.title",
          },
          totalPurchases: { $sum: 1 },
        },
      },
      {
        $sort: { "_id.year": 1 },
      },
    ]);

    // Organize data by year and course name
    const yearlyDataMap = {};
    purchaseData.forEach((entry) => {
      const { year, courseName } = entry._id;
      if (!yearlyDataMap[year]) {
        yearlyDataMap[year] = [];
      }
      yearlyDataMap[year].push({
        courseName,
        totalPurchases: entry.totalPurchases,
      });
    });

    // Create a result array for all 5 years
    const result = [];
    for (let i = 0; i < 5; i++) {
      const year = startOfYear.getFullYear() + i;
      result.push({
        year,
        courses: yearlyDataMap[year] || [],
      });
    }

    return JSON.parse(JSON.stringify(result));
  } catch (err) {
    console.error("Error getting last 5 years purchases:", err);
    throw err;
  }
}

export async function countTotalCertificatesGenerated() {
  try {
    await dbConnect();

    // Count total certificates generated
    const totalCertificates = await Certificate.countDocuments({
      isCourseCompleted: true // Only count completed certificates
    });

    return totalCertificates;
  } catch (error) {
    console.error("Error counting total certificates generated:", error);
    return 0;
  }
}
