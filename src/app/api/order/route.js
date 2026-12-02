import { NextResponse } from "next/server";
import { getCurrentUser } from "@/utils/User";
import Razorpay from "razorpay";
import dbConnect from "@/lib/dbConnect";
import Course from "@/models/Course";
import DiscountCoupon from "@/models/DiscountCoupon";

const getRazorpayClient = () =>
  new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET,
  });

export async function POST(request) {
  try {
    const userDb = await getCurrentUser();
    if (!userDb) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { amount, currency = "INR", courseId, tierType, couponId } = await request.json();

    let finalAmount = Number(amount);
    if (courseId && tierType) {
      await dbConnect();
      const course = await Course.findById(courseId).lean();
      if (!course) {
        return NextResponse.json({ error: "Course not found" }, { status: 404 });
      }
      const tierKey = String(tierType).toLowerCase();
      if (course.price?.[tierKey] !== undefined) {
        finalAmount = Number(course.price[tierKey]);
        if (couponId) {
          const coupon = await DiscountCoupon.findById(couponId).lean();
          if (coupon?.isActive) {
            finalAmount = Math.max(0, finalAmount - (finalAmount * coupon.discountPercentage) / 100);
          }
        }
      }
    }

    if (!Number.isFinite(finalAmount) || finalAmount <= 0) {
      return NextResponse.json({ error: "Invalid order amount" }, { status: 400 });
    }

    const razorpay = getRazorpayClient();
    const order = await razorpay.orders.create({
      amount: Math.round(finalAmount * 100),
      currency,
      receipt: `rcp_${Date.now()}`,
    });

    return NextResponse.json({ orderId: order.id }, { status: 200 });
  } catch (error) {
    console.error("Order creation error:", error);
    return NextResponse.json({ error: error.message || "Failed to create order" }, { status: 500 });
  }
}
