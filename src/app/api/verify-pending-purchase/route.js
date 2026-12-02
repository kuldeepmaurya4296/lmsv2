import { NextResponse } from "next/server";
import { createPurchase } from "@/utils/Purchase";
import { getCurrentUser } from "@/utils/User";
import Razorpay from "razorpay";
import dbConnect from "@/lib/dbConnect";
import crypto from "crypto";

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
      return NextResponse.json({ success: false, status: 'ERROR', message: "Unauthorized" }, { status: 401 });
    }

    await dbConnect();
    
    // Parse request body
    const requestBody = await request.json();
    const { 
      userId, 
      courseId, 
      orderId, 
      tierType, 
      razorpayPaymentId, 
      razorpaySignature 
    } = requestBody;

    if (userId && String(userId) !== String(userDb._id)) {
      return NextResponse.json({ success: false, status: 'ERROR', message: "Forbidden" }, { status: 403 });
    }

    console.log("Verification Request:", {
      userId, 
      courseId, 
      orderId, 
      tierType
    });

    // Attempt to fetch order details
    let order;
    let payment;
    try {
      // Fetch order details
      order = await razorpay.orders.fetch(orderId);
      console.log("Razorpay Order Details:", order);

      // Try to fetch payment details if payment ID is available
      if (razorpayPaymentId) {
        try {
          payment = await razorpay.payments.fetch(razorpayPaymentId);
          console.log("Razorpay Payment Details:", payment);
        } catch (paymentFetchError) {
          console.warn("Could not fetch payment details:", paymentFetchError);
        }
      }
    } catch (fetchError) {
      console.error("Order fetch error:", fetchError);
      return NextResponse.json({ 
        success: false, 
        status: 'ERROR',
        message: "Unable to fetch order details",
        error: fetchError.message
      }, { status: 400 });
    }

    // Comprehensive payment status handling
    let verificationStatus = 'UNKNOWN';
    let verificationMessage = 'Unable to verify purchase';

    // Check order status first
    switch (order?.status) {
      case 'created':
        verificationStatus = 'PENDING';
        verificationMessage = 'Order is pending creation';
        break;

      case 'attempted':
        verificationStatus = 'FAILED';
        verificationMessage = 'Order creation attempt failed';
        break;

      case 'paid':
        // If order is paid, further check payment status
        if (payment) {
          switch (payment.status) {
            case 'captured':
              verificationStatus = 'SUCCESS';
              verificationMessage = 'Payment successfully captured';
              break;

            case 'authorized':
              verificationStatus = 'AUTHORIZED';
              verificationMessage = 'Payment authorized but not yet captured';
              break;

            case 'failed':
              verificationStatus = 'FAILED';
              verificationMessage = 'Payment failed';
              break;

            case 'refunded':
              verificationStatus = 'REFUNDED';
              verificationMessage = 'Payment has been refunded';
              break;

            default:
              verificationStatus = 'UNKNOWN';
              verificationMessage = `Unexpected payment status: ${payment.status}`;
          }
        } else {
          // If no payment details, assume success based on order status
          verificationStatus = 'SUCCESS';
          verificationMessage = 'Order marked as paid';
        }
        break;

      default:
        verificationStatus = 'UNKNOWN';
        verificationMessage = `Unexpected order status: ${order?.status}`;
    }

    // Additional signature verification for extra security
    let isSignatureVerified = false;
    if (razorpayPaymentId && razorpaySignature) {
      isSignatureVerified = verifyPaymentSignature(
        orderId, 
        razorpayPaymentId, 
        razorpaySignature
      );
    }

    // Determine final verification outcome
    if (verificationStatus === 'SUCCESS' && isSignatureVerified) {
      // Attempt to create or update purchase
      const purchaseResponse = await createPurchase(
        userId,
        courseId,
        tierType,
        order.amount / 100, // Convert back to original amount
        razorpayPaymentId || orderId,
        null // Optional coupon ID
      );
      
      console.log("Purchase Creation/Update Response:", purchaseResponse);

      if (purchaseResponse.success) {
        return NextResponse.json({ 
          success: true, 
          status: 'SUCCESS',
          message: "Purchase verified and updated successfully",
          purchase: purchaseResponse.purchase,
          paymentDetails: {
            orderId,
            paymentId: razorpayPaymentId,
            amount: order.amount / 100
          }
        });
      } else {
        return NextResponse.json({ 
          success: false, 
          status: 'FAILED',
          message: "Purchase update failed",
          error: purchaseResponse.message
        }, { status: 400 });
      }
    }

    // Return verification status for other scenarios
    return NextResponse.json({ 
      success: false, 
      status: verificationStatus,
      message: verificationMessage,
      details: {
        orderStatus: order?.status,
        paymentStatus: payment?.status,
        signatureVerified: isSignatureVerified
      }
    }, { status: 400 });

  } catch (error) {
    console.error("Comprehensive Pending Purchase Verification Error:", error);
    return NextResponse.json({ 
      success: false, 
      status: 'ERROR',
      message: "Critical error during purchase verification",
      error: error.message
    }, { status: 500 });
  }
}
