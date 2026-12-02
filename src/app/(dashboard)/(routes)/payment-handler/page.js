import React from "react";
import { getCurrentUser } from "@/utils/User";
import { getCourseById } from "@/utils/Course";
import SelectTierHandler from "@/components/paymentHandler/SelectTierHandler";
import DiscountCouponInput from "@/components/paymentHandler/DiscountCouponInput";
import { getClerkUserSafe } from "@/lib/clerkSafe";
import { getPurchasesByUserIdAndCourseId } from "../../../../utils/Purchase";
import { getDiscountDetails } from "@/utils/DiscountCoupan";
import PaymentHandlerButton from "@/components/paymentHandler/PaymentHandlerButton";
import Link from "next/link";
// '/courses/{searchParams?.courseId}'
// Main page component for payment processing
import { redirect } from "next/navigation";

async function page({ searchParams }) {
  const resolvedSearchParams = await searchParams;

  // Extracting search parameters
  const courseId = resolvedSearchParams?.courseId;
  const discountCoupon = resolvedSearchParams?.discountCoupon;
  const selectedTier = resolvedSearchParams?.selectedTier;
  let discountDetails
  if (discountCoupon) {

    // Fetching necessary data
    discountDetails = await getDiscountDetails(discountCoupon);
  }
  const userDb = await getCurrentUser();
  if (!userDb) redirect("/sign-in");
  const userData = await getClerkUserSafe(userDb.userId);
  const userEnrolledCourseData = await getPurchasesByUserIdAndCourseId(
    userDb?._id,
    courseId
  );
  // // console.log("Payment Processing Search Params:", userEnrolledCourseData?.purchases[0]?.tierType.toLowerCase(), searchParams.selectedTier);
  const courseData = await getCourseById(courseId);
  function route(value) {
    if (userEnrolledCourseData?.purchases[0]?.tierType.toLowerCase() === "advanced") return true; // All options disabled if enrolled in advanced
    if (userEnrolledCourseData?.purchases[0]?.tierType.toLowerCase() === "intermediate" && value === "beginner") return true; // Disable beginner if enrolled in intermediate
    return userEnrolledCourseData?.purchases[0]?.tierType.toLowerCase() === value; // Disable the enrolled tier

  }
  // Handle case where the course does not exist
  if (!courseData.success) {
    return (
      <div className="max-w-4xl mx-auto py-12 px-4 md:px-0">
        <h1 className="text-2xl font-bold text-red-600">Course Not Found</h1>
        <p className="text-muted-foreground">
          We&apos;re sorry, but this course does not exist. Please check the course
          ID or contact support for assistance.
        </p>
      </div>
    );
  }

  // Extracting user details
  const fullName = `${userData.firstName} ${userData.lastName}`;
  const mobileNumber = userData.phoneNumbers[0]?.phoneNumber || null;
  const emailId =
    userData.emailAddresses.length > 0
      ? userData.emailAddresses[0].emailAddress
      : null;

  // Calculating pricing details
  const subtotalAmt = courseData.course?.price[selectedTier] || 0; // Accessing course property
  const discountRate =
    (discountDetails?.data?.isActive &&
      discountDetails?.data?.discountPercentage) ||
    0;
  const discountAmt = (subtotalAmt * discountRate) / 100;
  const finalAmt = subtotalAmt - discountAmt;

  // // console.log(discountDetails);
  const capitalizeFirstLetter = (string) => {
    if (!string) return "";
    return string.charAt(0).toUpperCase() + string.slice(1);
  };
  return (
    <div className="w-full min-h-screen bg-[#f8fafc]">
      <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto py-12 px-4 md:px-0 ">
        {/* Course Information Section */}
        <div className="flex flex-col gap-4 border p-4 rounded-lg shadow-lg">
          <img
            src={courseData.course?.imageUrl}
            alt={courseData.course?.title}
            width={400}
            height={300}
            className="rounded-lg object-cover"
            style={{ aspectRatio: "400/300", objectFit: "cover" }}
          />
          <div className="grid gap-2">
            <h1 className="text-2xl font-bold">{courseData.course?.title}</h1>
            <p className="text-muted-foreground line-clamp-3">
              {courseData.course?.description[0].desc}
            </p>
          </div>
        </div>

        {/* Payment Details Section */}
        <div className="grid gap-6 border p-4 rounded-lg shadow-lg" >
          {/* Select Plan Section */}
          <div className="grid gap-4">
            <h2 className="text-lg font-semibold">Select a Plan</h2>
            <SelectTierHandler
              tierPricingData={courseData.course?.price}
              enrolledTier={userEnrolledCourseData?.purchases[0]?.tierType.toLowerCase()}
            />
          </div>

          {/* Discount Coupon Section */}
          <div className="grid gap-4">
            <h2 className="text-lg font-semibold">Apply Coupon</h2>
            <DiscountCouponInput
              cuponResponseData={discountDetails}
              cuponCode={discountCoupon}
            />
          </div>

          {/* Pricing Summary Section */}
          <div className="grid gap-2">
            <div className="flex items-center justify-between">
              <p>Subtotal</p>
              <p className="font-bold">₹{subtotalAmt}</p>
            </div>
            {discountAmt > 0 && (
              <div className="flex items-center justify-between">
                <p>Discount</p>
                <p className="font-bold text-green-500">-₹{discountAmt}</p>
              </div>
            )}
            <div className="flex items-center justify-between">
              <p className="font-bold">Total</p>
              <p className="font-bold">₹{finalAmt}</p>
            </div>
          </div>

          {/* Payment Handler Button */}


          {
            route(selectedTier)
              ? (
                <Link href={`/courses/${courseId}`} >
                  <div className="flex justify-center items-center">
                    <button className="w-full bg-black text-white py-2 rounded-lg">
                      Continue
                    </button>
                  </div>
                </Link>
              )
              : <PaymentHandlerButton
                couponId={discountDetails?.data?._id || null}
                courseId={courseId}
                tierType={capitalizeFirstLetter(selectedTier)}
                userId={userDb._id}
                contact={mobileNumber}
                email={emailId}
                finalAmt={finalAmt}
                fullName={fullName}
              />
          }

        </div>
      </div>

    </div>
  );
}

export default page;
