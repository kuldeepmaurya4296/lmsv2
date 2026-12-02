import { NextResponse } from "next/server";
import {
  LOCAL_DEMO_ACCOUNTS,
  LOCAL_DEMO_COOKIE,
  isLocalDemoAuthEnabled,
} from "@/lib/localAuth";
import dbConnect from "@/lib/dbConnect";
import User from "@/models/User";

export async function POST(request) {
  if (!isLocalDemoAuthEnabled()) {
    return NextResponse.json(
      { success: false, message: "Local demo auth is disabled in production." },
      { status: 403 }
    );
  }

  try {
    const { email, otp } = await request.json();
    const account = LOCAL_DEMO_ACCOUNTS.find(
      (acc) => acc.email.toLowerCase() === String(email).trim().toLowerCase()
    );

    if (!account || String(otp).trim() !== account.otp) {
      return NextResponse.json(
        { success: false, message: "Invalid email or OTP." },
        { status: 401 }
      );
    }

    await dbConnect();
    await User.findOneAndUpdate(
      { userId: account.userId },
      { userId: account.userId, role: account.role, isEnrolledForm: true },
      { upsert: true, new: true }
    );

    const response = NextResponse.json({
      success: true,
      role: account.role,
      userId: account.userId,
    });

    response.cookies.set(LOCAL_DEMO_COOKIE, account.userId, {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24,
    });

    return response;
  } catch (error) {
    return NextResponse.json(
      { success: false, message: error.message || "Login failed." },
      { status: 500 }
    );
  }
}

export async function DELETE() {
  const response = NextResponse.json({ success: true });
  response.cookies.delete(LOCAL_DEMO_COOKIE);
  return response;
}
