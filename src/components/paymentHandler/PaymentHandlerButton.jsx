"use client";
import Script from "next/script";
import { useEffect, useState } from "react";
import { Button } from "../ui/button";
import { useToast } from "../ui/use-toast";
import { createPurchase } from "@/utils/Purchase";
import { useRouter } from "next/navigation";

function PaymentHandlerButton({
  finalAmt,
  fullName,
  email,
  contact,
  userId,
  courseId,
  tierType,
  couponId,
}) {
  const [orderId, setOrderId] = useState("");
  const [loading, setLoading] = useState(false); // Loading state
  const { toast } = useToast();
  const router = useRouter();

  const loadScript = () => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    script.defer = true;
    document.body.appendChild(script);
  };

  useEffect(() => {
    loadScript();
  }, []);

  useEffect(() => {
    const pendingPurchase = localStorage.getItem(`pendingPurchase_${courseId}`);
    if (pendingPurchase) {
      try {
        const parsedPurchase = JSON.parse(pendingPurchase);
        verifyPendingPurchase(parsedPurchase);
      } catch (error) {
        console.error("Error processing pending purchase:", error);
        localStorage.removeItem(`pendingPurchase_${courseId}`);
      }
    }
  }, [courseId]);

  const verifyPendingPurchase = async (pendingPurchase) => {
    try {
      // Add loading state for pending verification
      setLoading(true);

      // Show an in-progress toast
      toast({
        title: "Verifying Purchase",
        description: "Checking the status of your previous purchase...",
      });

      const verificationResponse = await fetch("/api/verify-pending-purchase", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: pendingPurchase.userId,
          courseId: pendingPurchase.courseId,
          orderId: pendingPurchase.orderId,
          tierType: pendingPurchase.tierType,
        }),
      });

      const result = await verificationResponse.json();

      // Comprehensive status handling
      switch (result.status) {
        case 'SUCCESS':
          // Successful verification and purchase update
          localStorage.removeItem(`pendingPurchase_${courseId}`);
          router.push(`/courses/${courseId}`);
          toast({
            title: "Purchase Verified",
            description: `Your course enrollment is confirmed with ${result.purchase?.tierType || 'the selected'} tier.`,
          });
          break;

        case 'PENDING':
          // Still in pending state
          toast({
            title: "Purchase Pending",
            description: "Your purchase is still being processed. Please wait or contact support.",
            variant: "warning",
          });
          break;

        case 'AUTHORIZED':
          // Payment authorized but not captured
          toast({
            title: "Payment Authorized",
            description: "Your payment is authorized. Final confirmation is pending.",
            variant: "warning",
          });
          break;

        case 'FAILED':
          // Purchase verification failed
          localStorage.removeItem(`pendingPurchase_${courseId}`);
          toast({
            title: "Purchase Failed",
            description: "Your purchase could not be completed. Please try again or contact support.",
            variant: "destructive",
          });
          break;

        case 'REFUNDED':
          // Payment has been refunded
          localStorage.removeItem(`pendingPurchase_${courseId}`);
          toast({
            title: "Payment Refunded",
            description: "Your previous payment has been refunded. Please contact support for more details.",
            variant: "destructive",
          });
          break;

        case 'ERROR':
          // Critical error during verification
          localStorage.removeItem(`pendingPurchase_${courseId}`);
          toast({
            title: "Verification Error",
            description: "A critical error occurred during purchase verification. Please contact support.",
            variant: "destructive",
          });
          break;

        case 'UNKNOWN':
        default:
          // Unknown status
          localStorage.removeItem(`pendingPurchase_${courseId}`);
          toast({
            title: "Purchase Status Unclear",
            description: "We encountered an issue with your purchase. Please contact support.",
            variant: "destructive",
          });
          break;
      }
    } catch (error) {
      console.error("Pending purchase verification error:", error);
      toast({
        title: "Verification Error",
        description: "An unexpected error occurred while verifying your purchase.",
        variant: "destructive",
      });
    } finally {
      // Always reset loading state
      setLoading(false);
    }
  };

  const processPayment = async (event) => {
    event.preventDefault(); // Prevent default form submission behavior
    setLoading(true); // Set loading state to true
  
    try {
      // Show initial loading toast
      const loadingToast = toast({
        title: "Processing Payment",
        description: "Initiating your course enrollment...",
        duration: Infinity, // Persistent toast
      });
  
      if (finalAmt <= 0) {
        // Create Purchase directly without payment for free or zero-priced items
        const purchaseResponse = await createPurchase(
          userId,
          courseId,
          tierType,
          finalAmt,
          "FREE", // Mark as 'FREE' since there's no payment ID
          couponId
        );
  
        if (purchaseResponse.success) {
          // Dismiss loading toast
          loadingToast.dismiss();
          
          toast({
            title: "Purchase Created",
            description: purchaseResponse.message,
          });
          router.push(`/courses/${courseId}`);
        } else {
          // Dismiss loading toast
          loadingToast.dismiss();
          
          toast({
            title: "Purchase Error",
            description: purchaseResponse.message,
            variant: "destructive",
          });
        }
        return; // Exit the function as no further steps are required
      }
  
      // Step 1: Create Order
      const res = await fetch("/api/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: finalAmt, currency: "INR" }),
      });
      const data = await res.json();
      setOrderId(data.orderId);
  
      // Store pending purchase details in local storage
      const pendingPurchaseDetails = {
        userId,
        courseId,
        tierType,
        orderId: data.orderId,
        amount: finalAmt,
        timestamp: Date.now(),
      };
      localStorage.setItem(
        `pendingPurchase_${courseId}`, 
        JSON.stringify(pendingPurchaseDetails)
      );
  
      // Step 2: Initiate Razorpay Payment
      window.Razorpay.open({
        key_id: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        amount: finalAmt,
        currency: "INR",
        name: "FETA LMS",
        description: "Course Enrollment Transaction",
        order_id: data.orderId,
        handler: async function (response) {
          try {
            // Step 3: Verify Payment
            const verificationData = await verifyPayment(
              response.razorpay_order_id,
              response.razorpay_payment_id,
              response.razorpay_signature
            );
            
            if (verificationData.success) {
              // Dismiss loading toast
              loadingToast.dismiss();
              
              // Remove pending purchase from local storage
              localStorage.removeItem(`pendingPurchase_${courseId}`);
              
              toast({
                title: "Payment Successful",
                description: "Your payment has been processed successfully.",
              });
  
              // Create Purchase after successful payment verification
              const purchaseResponse = await createPurchase(
                userId,
                courseId,
                tierType,
                finalAmt,
                response.razorpay_payment_id,
                couponId
              );
  
              if (purchaseResponse.success) {
                // Redirect to the specific course page
                router.push(`/courses/${courseId}`);
              } else {
                toast({
                  title: "Purchase Error",
                  description: purchaseResponse.message,
                  variant: "destructive",
                });
              }
            } else {
              // Dismiss loading toast
              loadingToast.dismiss();
              
              toast({
                title: "Payment Verification Failed",
                description: "Unable to verify your payment. Please contact support.",
                variant: "destructive",
              });
            }
          } catch (verificationError) {
            // Dismiss loading toast
            loadingToast.dismiss();
            
            toast({
              title: "Verification Error",
              description: "An unexpected error occurred during payment verification.",
              variant: "destructive",
            });
          }
        },
        callback: {
          // Razorpay callback for payment failures
          onPaymentFailure: function(response) {
            // Dismiss loading toast
            loadingToast.dismiss();
            
            // Show specific payment failure toast
            toast({
              title: "Payment Failed",
              description: "Your payment could not be processed. Please try again or use a different payment method.",
              variant: "destructive",
            });
            
            // Reset loading state
            setLoading(false);
          }
        },
        modal: {
          ondismiss: function () {
            setLoading(false);
            // Dismiss loading toast if payment modal is dismissed
            loadingToast.dismiss();
            
            // Show payment failed toast if no successful payment was made
            toast({
              title: "Payment Cancelled",
              description: "Your payment was cancelled or incomplete. Please try again.",
              variant: "destructive",
            });
          }
        },
        prefill: {
          name: fullName,
          email: email,
          contact: contact,
        },
        theme: {
          color: "#FBA758",
        },
      });
    } catch (error) {
      console.error("Error:", error);
      
      // Dismiss any persistent loading toasts
      toast.dismiss();
      
      toast({
        title: "Payment Processing Error",
        description: "An unexpected error occurred. Please try again.",
        variant: "destructive",
      });
      
      setLoading(false);
    }
  };

  const verifyPayment = async (
    orderCreationId,
    razorpayPaymentId,
    razorpaySignature
  ) => {
    try {
      // Enhanced logging for production debugging
      console.log("Verification Attempt Details:", {
        orderCreationId: orderCreationId ? 'PRESENT' : 'MISSING',
        razorpayPaymentId: razorpayPaymentId ? 'PRESENT' : 'MISSING',
        razorpaySignatureLength: razorpaySignature?.length || 0
      });

      const res = await fetch("/api/verify", {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          // Add additional headers for debugging
          "X-Verification-Source": "PaymentHandlerButton"
        },
        body: JSON.stringify({
          orderCreationId,
          razorpayPaymentId,
          razorpaySignature,
          amount: finalAmt,  // Pass amount for additional verification
          courseId,          // Pass course ID for context
          userId,  
          tierType: tierType,          // Pass user ID for context
          // Add timestamp for tracking
          timestamp: Date.now()
        }),
      });
      
      // Comprehensive response handling
      const responseText = await res.text();
      let responseData;
      try {
        responseData = JSON.parse(responseText);
      } catch (parseError) {
        console.error("Response Parsing Error:", {
          responseText,
          parseErrorMessage: parseError.message
        });
        return { 
          success: false, 
          error: "Unable to parse verification response",
          rawResponse: responseText
        };
      }

      // Log full response for debugging
      console.log("Verification Response:", {
        status: res.status,
        success: responseData.success,
        message: responseData.message
      });
      
      // Handle different response scenarios
      if (!res.ok) {
        console.error("Verification Failed:", {
          status: res.status,
          responseData
        });
      }
      
      return responseData;
    } catch (error) {
      // Comprehensive error logging
      console.error("Verification Process Error:", {
        message: error.message,
        name: error.name,
        stack: error.stack
      });
      
      return { 
        success: false, 
        error: error.message,
        errorName: error.name
      }; 
    }
  };

  return (
    <Button
      onClick={processPayment}
      size="lg"
      className="w-full"
      disabled={loading}
    >
      {loading ? "Processing..." : "Pay Now"}
      {loading && <span className="loader" />}{" "}
      {/* Add a loader icon or spinner here */}
    </Button>
  );
}

export default PaymentHandlerButton;
