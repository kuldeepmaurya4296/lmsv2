"use server";
import dbConnect from "@/lib/dbConnect";
import DiscountCoupon from "../models/DiscountCoupon";
import { revalidatePath } from "next/cache";

export async function CreateCoupan(title, code, isActive, discountPercentage) {
  try {
    await dbConnect();

    if (!title || !code || isActive === null || !discountPercentage) {
      return { success: false, message: "Missing Some field" };
    }

    const Coupan = new DiscountCoupon({
      title,
      code,
      isActive,
      discountPercentage,
    });

    const result = await Coupan.save();
    revalidatePath("/discount-vouchers");
    return { success: true, data: JSON.parse(JSON.stringify(result)) };
  } catch (error) {
    return { success: false, message: error.message };
  }
}

export async function getDiscountDetails(code) {
  try {
    await dbConnect();
    const Discount = await DiscountCoupon.findOne({ code });

    if (!Discount) {
      return { success: false, message: "Discount Coupan Not Found" };
    }

    return { success: true, data: JSON.parse(JSON.stringify(Discount)) };
  } catch (error) {
    return { success: false, message: error.message };
  }
}

// Get all discount coupons
export async function getAllCoupons() {
  try {
    await dbConnect();
    const coupons = await DiscountCoupon.find({});
    return { success: true, data: JSON.parse(JSON.stringify(coupons)) };
  } catch (error) {
    return { success: false, message: error.message };
  }
}

// Update discount coupon by ID
export async function updateCouponById(id, updatedData) {
  try {
    await dbConnect();
    const coupon = await DiscountCoupon.findByIdAndUpdate(id, updatedData, {
      new: true,
    });

    if (!coupon) {
      return { success: false, message: "Coupon not found" };
    }
    revalidatePath("/discount-vouchers");

    return { success: true, data: JSON.parse(JSON.stringify(coupon)) };
  } catch (error) {
    return { success: false, message: error.message };
  }
}
// utils/DiscountCoupan.js
export async function updateCouponStatus(id, isActive) {
    try {
      await dbConnect(); // Ensure the database is connected
  
      // Update the coupon's isActive status
      const coupon = await DiscountCoupon.findByIdAndUpdate(
        id,
        { isActive }, // Update the isActive field
        { new: true }
      );
  
      if (!coupon) {
        return { success: false, message: "Coupon not found" };
      }
  
      revalidatePath("/discount-vouchers"); // Revalidate the path if necessary
  
      return { success: true, data: JSON.parse(JSON.stringify(coupon)) }; // Return the updated coupon
    } catch (error) {
      return { success: false, message: error.message }; // Return error message if something goes wrong
    }
  }
  
export async function updateDiscountRate(id, discountRate) {
  try {
    await dbConnect(); // Ensure the database is connected

    // Update the coupon's discount rate
    const coupon = await DiscountCoupon.findByIdAndUpdate(
      id,
      { discountPercentage: discountRate }, // Update the discountPercentage field
      { new: true } // Return the updated document
    );

    if (!coupon) {
      return { success: false, message: "Coupon not found" };
    }

    revalidatePath("/discount-vouchers"); // Revalidate the path if necessary

    return { success: true, data: JSON.parse(JSON.stringify(coupon)) }; // Return the updated coupon
  } catch (error) {
    return { success: false, message: error.message }; // Return error message if something goes wrong
  }
}
  
// Delete discount coupon by ID
export async function deleteCouponById(_id) {
  try {
    await dbConnect();
    const coupon = await DiscountCoupon.findByIdAndDelete(_id);

    if (!coupon) {
      return { success: false, message: "Coupon not found" };
    }
    revalidatePath("/discount-vouchers");

    return { success: true, message: "Coupon deleted successfully" };
  } catch (error) {
    return { success: false, message: error.message };
  }
}

// Get active discount coupons
export async function getActiveCoupons() {
  try {
    await dbConnect();
    const coupons = await DiscountCoupon.find({ isActive: true });
    return { success: true, data: JSON.parse(JSON.stringify(coupons)) };
  } catch (error) {
    return { success: false, message: error.message };
  }
}
// Static dummy coupon data
// const dummyCoupons = [
//     { title: "Summer Sale", code: "SUMMER20", isActive: true, discountPercentage: 20 },
//     { title: "Winter Sale", code: "WINTER15", isActive: true, discountPercentage: 15 },
//     { title: "Spring Sale", code: "SPRING10", isActive: true, discountPercentage: 10 },
//     { title: "Fall Sale", code: "FALL25", isActive: true, discountPercentage: 25 },
//     { title: "Holiday Sale", code: "HOLIDAY30", isActive: true, discountPercentage: 30 }
//   ];

//   // Function to create multiple dummy coupons from static data
//   export async function CreatedummyCoupandata() {
//     try {
//       await dbConnect();

//       // Array to hold the results of the coupon creation
//       const results = [];

//       for (const couponData of dummyCoupons) {
//         // Create a new coupon document
//         const Coupan = new DiscountCoupon(couponData);

//         // Save the new coupon to the database
//         const result = await Coupan.save();
//         results.push(result);
//       }

//       return { success: true, data: results };
//     } catch (error) {
//       return { success: false, message: error.message };
//     }
//   }
