"use server";

import dbConnect from "@/lib/dbConnect";
import User from "@/models/User";
import { auth, clerkClient, currentUser } from "@clerk/nextjs/server";
import { cookies } from "next/headers";
import { LOCAL_DEMO_COOKIE, isLocalDemoAuthEnabled } from "@/lib/localAuth";
import { cache } from "react";
import { bulkWritePurchases } from "@/utils/Purchase";
import mongoose from "mongoose";
import { Purchase } from "@/models/Purchase";
import { createnotification } from "@/utils/Notification";
import Course from "@/models/Course";

export async function createUser(userId) {
  // const role = "student";
  const role = "student";
  try {
    await dbConnect();
    const email = await currentUser();
    // console.log("Email:", email);

    let userDetail = null;
    if (
      email &&
      email.emailAddresses &&
      email.emailAddresses[0] &&
      email.emailAddresses[0].emailAddress
    ) {
      userDetail = email.emailAddresses[0].emailAddress;
    } else if (
      email &&
      email.phoneNumbers &&
      email.phoneNumbers[0] &&
      email.phoneNumbers[0].phoneNumber
    ) {
      userDetail = email.phoneNumbers[0].phoneNumber;
    }

    if (userDetail) {
      // console.log("User detail:", userDetail);
      const teacherUser = await User.findOne({ userId: userDetail });
      // console.log("Teacher user:", teacherUser);

      if (teacherUser) {
        // Update the userId of the existing teacher user
        teacherUser.userId = userId;
        const updatedTeacherUser = await teacherUser.save();
        // console.log("Updated userid:", updatedTeacherUser.userId);
        await createnotification(
          userId,
          "welcome",
          "Your user ID has been updated."
        );
        return updatedTeacherUser;
      }
    }

    // Try to create a new user, handling potential duplicate key error
    try {
      const newUser = new User({ userId, role });
      await newUser.save();
      await createnotification(
        userId,
        "welcome",
        "Welcome to FETA LMS! Your account has been created."
      );
      return newUser;
    } catch (saveError) {
      // Check if the error is a duplicate key error
      if (saveError.code === 11000) {
        // Find and return the existing user
        const existingUser = await User.findOne({ userId });
        if (existingUser) {
          console.log(
            `User with userId ${userId} already exists. Returning existing user.`
          );
          return existingUser;
        }
      }

      // If it's not a duplicate key error or we couldn't find the existing user, rethrow
      throw saveError;
    }
  } catch (err) {
    console.error("Error creating user:", err);
    throw err; // Rethrow the error to handle it elsewhere if needed
  }
}

// export async function getCurrentUser() {
//   await dbConnect();
//   const { userId } = await auth();
//   // console.log(userId)
//   const user = await User.findOne({ userId:await userId });
//   if (!await user) {
//     // console.log("user creation init")
//     const user = await createUser(userId);
//     // console.log(user)
//     const userDb =await user;
//     return await userDb;
//   }
//   const userDb =await user;
//   return await userDb;
// }

export async function getCurrentUser() {
  await dbConnect();
  let { userId } = await auth();

  if (!userId && isLocalDemoAuthEnabled()) {
    const cookieStore = await cookies();
    userId = cookieStore.get(LOCAL_DEMO_COOKIE)?.value || null;
  }

  if (!userId) {
    return null;
  }

  let user = await User.findOne({ userId }).lean(); // Use .lean() to return a plain object

  if (!user) {
    user = await createUser(userId);
  }

  return user ? JSON.parse(JSON.stringify(user)) : null;
}

export async function createTeacherUser(email) {
  try {
    await dbConnect();

    // Get the Clerk user list
    const { data, totalCount } = await (await clerkClient()).users.getUserList({
      emailAddress: email,
    });

    // console.log(data);

    if (data && data.length > 0) {
      // If the user exists and the role is not "teacher", update the role
      // Find the user document in the database and update the role
      const userDoc = await User.findOne({ userId: data[0].id });
      if (userDoc && userDoc.role !== "teacher") {
        userDoc.role = "teacher";
        await userDoc.save();
        // console.log("User role updated to teacher successfully!");
        await createnotification(
          userDoc.userId,
          "role_update",
          "Your role has been updated to teacher."
        );

        return {
          success: true,
          message: "User role updated to teacher successfully!",
        };
      } else if (userDoc && userDoc.role === "teacher") {
        // console.log("User already has the teacher role.");
        return {
          success: true,
          message: "User already has the teacher role!",
        };
      }
    } else {
      const newUserDoc = new User({
        userId: email,
        role: "teacher",
      });
      await newUserDoc.save();
      await createnotification(
        newUserDoc.userId,
        "welcome",
        "Welcome to FETA LMS! Your account has been created."
      );
      return {
        success: true,
        message: "Teacher user created successfully!",
      };
    }
  } catch (err) {
    console.error("Error creating/updating teacher user:", err);
    return {
      success: false,
      message: `Error creating/updating teacher user: ${err.message}`,
    };
  }
}

// export async function createStudentUsers(phoneNumbers, courseId) {
//   try {
//     await dbConnect();
//     // console.log(phoneNumbers);

//     // Fetch all users from the Clerk API
//     const { data } = await (await clerkClient()).users.getUserList();
//      console.log(
//       "Phone numbers enrolled in Clerk:",
//       data.map((userData) => userData.phoneNumbers[0]?.phoneNumber)
//     );

//     // Find existing users by comparing phone numbers in the database
//     const existingUsers = await User.find({ userId: { $in: phoneNumbers } });
//     // console.log("Existing users in the database:", existingUsers);

//     // Prepare the bulk operations array
//     const newStudentUserIds = [];

//     // Iterate through provided phone numbers
//     for (const phoneNumber of phoneNumbers) {
//       // Check if the phone number exists in the clerk data
//       const clerkUserExists = data.some(
//         (userData) => userData.phoneNumbers[0]?.phoneNumber === phoneNumber
//       );
//       // Check if the phone number exists in the database
//       const existingUser = existingUsers.find(
//         (user) => user.userId === phoneNumber
//       );

//       if (existingUser) {
//          console.log(
//           `Existing user found in the database for phone number ${phoneNumber}:`,
//           existingUser
//         );
//         newStudentUserIds.push(existingUser._id);
//       } else if (clerkUserExists) {
//          console.log(
//           `No existing user found in the database for phone number ${phoneNumber}, but found in Clerk API.`
//         );
//         // Use the Clerk user ID instead of the phone number as the userId
//         const clerkUserId = data.find(
//           (userData) => userData.phoneNumbers[0]?.phoneNumber === phoneNumber
//         )?.id;
//         if (!clerkUserId) continue; // Skip if Clerk user ID cannot be determined

//         // Check if the Clerk user ID already exists in the database
//         const existingClerkUser = await User.findOne({ userId: clerkUserId });
//         if (existingClerkUser) {
//            console.log(
//             `Existing user found in the database for Clerk user ID ${clerkUserId}:`,
//             existingClerkUser
//           );
//           newStudentUserIds.push(existingClerkUser._id);

//         } else {
//           // console.log(`Creating new user for Clerk user ID ${clerkUserId}:`);
//           const newUser = new User({
//             userId: clerkUserId, // Set the Clerk user ID here
//             role: "student",
//           });
//           const savedUser = await newUser.save();
//           newStudentUserIds.push(savedUser._id);
//            console.log(
//             `New user created for Clerk user ID ${clerkUserId}:`,
//             savedUser
//           );
//           await createnotification(savedUser.userId, 'welcome', 'Welcome to FETA LMS! Your account has been created.You have been successfully added as a student.');
//         }
//       } else {
//          console.log(
//           `No existing user found for phone number ${phoneNumber} in both Clerk API and database. Creating new user.`
//         );
//         const newUser = new User({
//           userId: phoneNumber,
//           role: "student",
//         });
//         const savedUser = await newUser.save();
//         newStudentUserIds.push(savedUser._id);
//          console.log(
//           `New user created for phone number ${phoneNumber}:`,
//           savedUser
//         );
//         await createnotification(savedUser.userId, 'welcome', 'Welcome to FETA LMS! Your account has been created.You have been successfully added as a student.');
//       }
//     }

//     // Create purchase records for all student users (existing and new)
//     const purchaseBulkWriteResult = await bulkWritePurchases(
//       newStudentUserIds,
//       courseId
//     );
//     // console.log("Purchase bulk write result:", purchaseBulkWriteResult);

//     return {
//       success: true,
//       message: "Student users and purchases updated/created successfully!",
//       numCreated: {
//         users: newStudentUserIds.length,
//         purchases: purchaseBulkWriteResult.numCreated,
//       },
//     };
//   } catch (err) {
//     console.error("Error creating/updating student users:", err);
//     throw {
//       success: false,
//       message: `Error creating/updating student users: ${err.message}`,
//     };
//   }
// }

export async function createStudentUsers(phoneNumbers, courseId) {
  try {
    await dbConnect();
    // console.log(phoneNumbers);

    // Fetch all users from the Clerk API
    const { data } = await (await clerkClient()).users.getUserList();
    // console.log(
    //   "Phone numbers enrolled in Clerk:",
    //   data.map((userData) => userData.phoneNumbers.map(phone => phone.phoneNumber)).flat()
    // );

    // Find existing users by comparing phone numbers in the database
    const existingUsers = await User.find({ userId: { $in: phoneNumbers } });
    // console.log("Existing users in the database:", existingUsers);

    // Prepare the bulk operations array
    const newStudentUserIds = [];

    // Helper function to find a Clerk user by any of their phone numbers
    const findClerkUserByPhone = (phoneNumber, clerkData) => {
      return clerkData.find((userData) =>
        userData.phoneNumbers.some((phone) => phone.phoneNumber === phoneNumber)
      );
    };

    // Iterate through provided phone numbers
    for (const phoneNumber of phoneNumbers) {
      // Check if the phone number exists in the clerk data
      const clerkUser = findClerkUserByPhone(phoneNumber, data);
      const clerkUserExists = !!clerkUser;

      // Check if the phone number exists in the database
      const existingUser = existingUsers.find(
        (user) => user.userId === phoneNumber
      );

      if (existingUser) {
        console.log(
          `Existing user found in the database for phone number ${phoneNumber}:`,
          existingUser
        );
        newStudentUserIds.push(existingUser._id);
      } else if (clerkUserExists) {
        console.log(
          `No existing user found in the database for phone number ${phoneNumber}, but found in Clerk API.`
        );
        // Use the Clerk user ID instead of the phone number as the userId
        const clerkUserId = clerkUser?.id;
        if (!clerkUserId) continue; // Skip if Clerk user ID cannot be determined

        // Check if the Clerk user ID already exists in the database
        const existingClerkUser = await User.findOne({ userId: clerkUserId });
        if (existingClerkUser) {
          console.log(
            `Existing user found in the database for Clerk user ID ${clerkUserId}:`,
            existingClerkUser
          );
          newStudentUserIds.push(existingClerkUser._id);
        } else {
          console.log(`Creating new user for Clerk user ID ${clerkUserId}:`);
          const newUser = new User({
            userId: clerkUserId, // Set the Clerk user ID here
            role: "student",
          });
          const savedUser = await newUser.save();
          newStudentUserIds.push(savedUser._id);
          console.log(
            `New user created for Clerk user ID ${clerkUserId}:`,
            savedUser
          );
          await createnotification(
            savedUser.userId,
            "welcome",
            "Welcome to FETA LMS! Your account has been created. You have been successfully added as a student."
          );
        }
      } else {
        console.log(
          `No existing user found for phone number ${phoneNumber} in both Clerk API and database. Creating new user.`
        );
        const newUser = new User({
          userId: phoneNumber,
          role: "student",
        });
        const savedUser = await newUser.save();
        newStudentUserIds.push(savedUser._id);
        console.log(
          `New user created for phone number ${phoneNumber}:`,
          savedUser
        );
        await createnotification(
          savedUser.userId,
          "welcome",
          "Welcome to FETA LMS! Your account has been created. You have been successfully added as a student."
        );
      }
    }

    // Create purchase records for all student users (existing and new)
    const purchaseBulkWriteResult = await bulkWritePurchases(
      newStudentUserIds,
      courseId
    );
    // console.log("Purchase bulk write result:", purchaseBulkWriteResult);

    return {
      success: true,
      message: "Student users and purchases updated/created successfully!",
      numCreated: {
        users: newStudentUserIds.length,
        purchases: purchaseBulkWriteResult.numCreated,
      },
    };
  } catch (err) {
    console.error("Error creating/updating student users:", err);
    throw {
      success: false,
      message: `Error creating/updating student users: ${err.message}`,
    };
  }
}

export async function getTotalNumberOfStudents() {
  try {
    await dbConnect();
    const studentCount = await User.countDocuments({ role: "student" });
    return studentCount;
  } catch (err) {
    console.error("Error getting total number of students:", err);
    throw err;
  }
}

export async function getTotalNumberOfStudentsEnrolled() {
  try {
    await dbConnect();
    const enrolledStudentCount = await Purchase.distinct(
      "userId"
    ).countDocuments();
    return enrolledStudentCount;
  } catch (err) {
    console.error("Error getting total number of students enrolled:", err);
    throw err;
  }
}

export async function getAllEnrolledStudents() {
  try {
    await dbConnect();
    const enrolledUserIds = await Purchase.distinct("userId");

    // Fetch users with matching _id
    const enrolledStudents = await User.find({
      _id: { $in: enrolledUserIds },
    });

    return enrolledStudents;
  } catch (err) {
    console.error("Error fetching all enrolled students:", err);
    throw err;
  }
}
export async function getEnrolledStudentsByCourse(courseId) {
  try {
    await dbConnect();

    // Fetch enrolled userIds for the specific course
    const enrolledUserIds = await Purchase.distinct("userId", {
      courseId: courseId,
    });

    if (!enrolledUserIds.length) return [];

    // Fetch the user documents for the enrolled userIds with role 'student'
    const enrolledStudents = await User.find({
      _id: { $in: enrolledUserIds },
      role: "student",
    });

    return enrolledStudents;
  } catch (err) {
    console.error("Error fetching enrolled students for course:", err);
    throw err;
  }
}

export const getAllTeachers = cache(async () => {
  await dbConnect();

  // Retrieve all teachers from the database
  const teachers = await User.find({ role: "teacher" });

  // console.log("All teachers retrieved successfully!");
  return teachers;
});

// export const getAllUsers = async (query = "all", page = 1, course, limit = 10) => {
//   await dbConnect();

//   page = Number(page) || 1;
//   limit = Number(limit) || 10;

//   if (page <= 0 || limit <= 0) {
//     throw new Error("Pagination values must be positive numbers.");
//   }

//   const skip = (page - 1) * limit;
//   let filter = {};
//   let sort = { createdAt: -1 };

//   switch (query) {
//     case "teachers":
//       filter.role = "teacher";
//       break;
//     case "students":
//       filter.role = "student";
//       break;
//     case "admins":
//       filter.role = "admin";
//       break;
//     case "latest":
//       sort = { createdAt: -1 };
//       break;
//     case "all":
//     default:
//       break;
//   }

//   if (course) {
//     let courseFilter = {};

//     if (mongoose.Types.ObjectId.isValid(course)) {
//       courseFilter._id = new mongoose.Types.ObjectId(course);
//     } else {
//       courseFilter.title = course; // Assume course is a name
//     }

//     const courses = await Course.find(courseFilter).select("_id teacherId");

//     // console.log("Courses found:", courses);

//     const courseIds = courses.map(c => c._id);
//     const teacherIds = courses.flatMap(c => c.teacherId); // Use flatMap to flatten teacherIds

//     const purchaseUsers = await Purchase.find({ courseId: { $in: courseIds } }).distinct("userId");

//     // console.log("Purchase Users found:", purchaseUsers);

//     // Collect user IDs without nesting
//     const userIds = [
//       ...new Set([
//         ...purchaseUsers,
//         ...teacherIds.map(id => id.toString()) // Ensure all IDs are strings for consistency
//       ])
//     ].map(id => mongoose.Types.ObjectId.isValid(id) ? new mongoose.Types.ObjectId(id) : id)
//      .filter(id => id !== null);

//     // console.log("User IDs after filtering:", userIds);

//     if (userIds.length > 0) {
//         filter._id = { $in: userIds }; // This should now be valid
//     } else {
//         console.warn("No valid user IDs found for filtering.");
//     }
//   }

//   // console.log("Final filter for User query:", filter);
//   // console.log("Pagination - Skip:", skip, "Limit:", limit);

//   try {
//     const users = await User.find(filter).skip(skip).limit(limit).sort(sort).exec();

//     const totalCount = await User.countDocuments(filter).exec();

//     return { users, totalCount };
//   } catch (error) {
//     console.error("Error fetching users:", error);
//     throw new Error("Failed to fetch users");
//   }
// };

// import mongoose from 'mongoose';
// import { dbConnect } from './dbConnect'; // Adjust the import path as necessary
// import Course from './models/Course'; // Adjust the import path as necessary
// import User from './models/User'; // Adjust the import path as necessary
// import Purchase from './models/Purchase'; // Adjust the import path as necessary

export const getAllUsers = async (
  query = "all",
  page = 1,
  course,
  limit = 10
) => {
  await dbConnect();

  page = Number(page) || 1;
  limit = Number(limit) || 10;

  if (page <= 0 || limit <= 0) {
    throw new Error("Pagination values must be positive numbers.");
  }

  const skip = (page - 1) * limit;
  let filter = {};
  let sort = { createdAt: -1 };

  switch (query) {
    case "teachers":
      filter.role = "teacher";
      break;
    case "students":
      filter.role = "student";
      break;
    case "admins":
      filter.role = "admin";
      break;
    case "latest":
      sort = { createdAt: -1 };
      break;
    case "all":
    default:
      break;
  }

  if (course) {
    let courseFilter = {};

    if (mongoose.Types.ObjectId.isValid(course)) {
      courseFilter._id = new mongoose.Types.ObjectId(course);
    } else {
      courseFilter.title = course; // Assume course is a name
    }

    const courses = await Course.find(courseFilter)
      .select("_id teacherId")
      .exec();

    if (courses.length === 0) {
      console.warn("No courses found for the given filter.");
      return { users: [], totalCount: 0 };
    }

    const courseIds = courses.map((c) => c._id);
    const teacherIds = courses.flatMap((c) =>
      c.teacherId.map((id) => id.toString())
    );

    const purchaseUsers = await Purchase.find({ courseId: { $in: courseIds } })
      .distinct("userId")
      .exec();

    const userIds = [...new Set([...purchaseUsers, ...teacherIds])]
      .map((id) =>
        mongoose.Types.ObjectId.isValid(id)
          ? new mongoose.Types.ObjectId(id)
          : id
      )
      .filter((id) => id !== null);

    if (userIds.length > 0) {
      filter._id = { $in: userIds };
    } else {
      console.warn("No valid user IDs found for filtering.");
      return { users: [], totalCount: 0 };
    }
  }

  try {
    const users = await User.find(filter)
      .skip(skip)
      .limit(limit)
      .sort(sort)
      .exec();
    const totalCount = await User.countDocuments(filter).exec();

    return { users, totalCount };
  } catch (error) {
    console.error("Error fetching users:", error);
    throw new Error("Failed to fetch users");
  }
};
