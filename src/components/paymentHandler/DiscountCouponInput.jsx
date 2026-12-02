"use client";

import React, { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useSearchParams, usePathname, useRouter } from "next/navigation";
import { useToast } from "../ui/use-toast";

function DiscountCouponInput({ cuponResponseData, cuponCode }) {
  const { toast } = useToast();
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const { replace } = useRouter();
  // // console.log(cuponResponseData, "crd");
  // Initialize couponCode with the value from search params
  const [couponCode, setCouponCode] = useState(
    searchParams.get("discountCoupon") || ""
  );
  useEffect(() => {
    if (cuponResponseData) {
      if (cuponResponseData.success && cuponResponseData?.data?.isActive) {
        toast({
          title: "Coupon Applied!",
          description: `You've successfully applied the ${cuponResponseData.data.title} coupon for a ${cuponResponseData.data.discountPercentage}% discount.`,
        });
      } else if (!cuponResponseData.success) {
        toast({
          title: "Invalid Coupon!",
          variant: "destructive",

          description: "The coupon code you entered is not valid.",
        });
      } else if (!cuponResponseData?.data?.isActive) {
        toast({
          title: "Coupon Expired!",
          variant: "destructive",

          description: "The coupon code you entered has expired.",
        });
      }
    }
  }, [cuponCode]);

  useEffect(() => {
    // Update couponCode if search params change
    setCouponCode(searchParams.get("discountCoupon") || "");
  }, [searchParams]);

  function handleApply() {
    const params = new URLSearchParams(searchParams);
    if (couponCode) {
      params.set("discountCoupon", couponCode);
    } else {
      params.delete("discountCoupon");
    }
    replace(`${pathname}?${params.toString()}`);
  }

  return (
    <div className="flex items-center gap-2">
      <Input
        type="text"
        placeholder="Enter coupon code"
        className="flex-1"
        value={couponCode}
        onChange={(e) => setCouponCode(e.target.value)}
      />
      <Button variant="outline" onClick={handleApply}>
        Apply
      </Button>
    </div>
  );
}

export default DiscountCouponInput;
