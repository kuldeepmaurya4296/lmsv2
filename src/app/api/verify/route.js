// app/api/verify/route.js

import { NextResponse } from "next/server";
import { getCurrentUser } from "@/utils/User";
import { createPurchase } from "@/utils/Purchase";
import Razorpay from "razorpay";
import dbConnect from "@/lib/dbConnect";
import crypto from "crypto";

// Log environment configuration at module level
console.log("Razorpay Configuration:", {
  keyIdExists: !!process.env.RAZORPAY_KEY_ID,
  keySecretExists: !!process.env.RAZORPAY_KEY_SECRET,
  keyIdLength: process.env.RAZORPAY_KEY_ID?.length,
  keySecretLength: process.env.RAZORPAY_KEY_SECRET?.length,
});

// Validate environment variables before initialization
if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET) {
  console.error("CRITICAL: Razorpay credentials are missing!");
}

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

// Fallback verification method
const verifyPaymentSignature = (orderCreationId, razorpayPaymentId, razorpaySignature) => {
  try {
    const keySecret = process.env.RAZORPAY_KEY_SECRET;
    if (!keySecret) {
      throw new Error("Razorpay key secret is not defined");
    }

    const generatedSignature = crypto
      .createHmac("sha256", keySecret)
      .update(orderCreationId + "|" + razorpayPaymentId)
      .digest("hex");

    return generatedSignature === razorpaySignature;
  } catch (error) {
    console.error("Signature verification error:", error);
    return false;
  }
};

export async function POST(request) {
  try {
    const userDb = await getCurrentUser();
    if (!userDb) {
      return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
    }

    await dbConnect();
    
    // Parse request body
    const requestBody = await request.json();
    const { 
      userId, 
      courseId, 
      orderCreationId, 
      razorpayPaymentId, 
      razorpaySignature,
      tierType,
      couponId = null
    } = requestBody;

    if (userId && String(userId) !== String(userDb._id)) {
      return NextResponse.json({ success: false, message: "Forbidden" }, { status: 403 });
    }

    console.log("Verification Request:", {
      userId, 
      courseId, 
      orderCreationId, 
      tierType
    });

    // Comprehensive request logging
    const requestHeaders = Object.fromEntries(request.headers);
    console.log("Request Headers:", JSON.stringify(requestHeaders, null, 2));

    // Log the entire request body for debugging
    console.log("Verification Request Body (Detailed):", JSON.stringify({
      ...requestBody,
      // Mask sensitive information
      razorpaySignature: requestBody.razorpaySignature ? '[MASKED]' : 'MISSING',
    }, null, 2));

    // Attempt to fetch order details
    let order;
    try {
      order = await razorpay.orders.fetch(orderCreationId);
      console.log("Razorpay Order Details:", order);
    } catch (fetchError) {
      console.error("Order fetch error:", fetchError);
      return NextResponse.json({ 
        success: false, 
        message: "Unable to fetch order details",
        error: fetchError.message
      }, { status: 400 });
    }

    // Additional verification methods
    let isPaymentVerified = false;

    // Method 1: Check Razorpay order status
    if (order && order.status === 'paid') {
      isPaymentVerified = true;
    }

    // Method 2: Signature verification (if payment details provided)
    if (razorpayPaymentId && razorpaySignature) {
      isPaymentVerified = verifyPaymentSignature(
        orderCreationId, 
        razorpayPaymentId, 
        razorpaySignature
      );
    }

    // If payment is verified, create purchase
    if (isPaymentVerified) {
      const purchaseResponse = await createPurchase(
        userId,
        courseId,
        tierType,
        order.amount / 100, // Convert back to original amount
        orderCreationId,
        couponId
      );
      
      console.log("Purchase Creation Response:", purchaseResponse);

      if (purchaseResponse.success) {
        return NextResponse.json({ 
          success: true, 
          message: "Payment verified and purchase created successfully.",
          purchase: purchaseResponse.purchase
        }, { status: 200 });
      } else {
        return NextResponse.json({ 
          success: false, 
          message: "Payment verified but purchase creation failed.",
          error: purchaseResponse.error
        }, { status: 400 });
      }
    }

    // If payment verification fails
    return NextResponse.json({ 
      success: false, 
      message: "Payment verification failed.",
      details: {
        orderStatus: order.status,
        paymentVerified: isPaymentVerified
      }
    }, { status: 400 });

  } catch (error) {
    console.error("Comprehensive Verification Error:", error);
    return NextResponse.json({ 
      success: false, 
      message: "Critical error during payment verification.",
      error: error.message
    }, { status: 500 });
  }
}
