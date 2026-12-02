"use client";
import React, { useState, useEffect } from "react";
import { FaTrash } from "react-icons/fa"; // Import the trash icon from react-icons
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/components/ui/use-toast"; // Import the toast hook
import { deleteCouponById, updateCouponStatus, updateDiscountRate } from "@/utils/DiscountCoupan"; // Import your utility functions
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import { Slider } from "@/components/ui/slider";

function DiscountCouponsTable({ coupons }) {
  const { toast } = useToast();
  const [previewDiscounts, setPreviewDiscounts] = useState({});

  const handleDelete = async (couponId, couponTitle) => {
    const result = await deleteCouponById(couponId);
    if (result.success) {
      toast({
        title: "Coupon Deleted",
        description: `Coupon "${couponTitle}" has been deleted.`,
      });
      // Optionally, refresh the coupons list here
    } else {
      toast({
        title: "Error",
        variant: "destructive",
        description: result.message,
      });
    }
  };

  const handleToggleStatus = async (id, currentStatus, title) => {
    const newStatus = !currentStatus;
    const result = await updateCouponStatus(id, newStatus);
    if (result.success) {
      toast({
        title: "Status Updated",
        description: `Coupon "${title}" status has been updated to ${
          newStatus ? "Active" : "Inactive"
        }.`,
      });
      // Optionally, refresh the coupons list here
    } else {
      toast({
        title: "Error",
        description: result.message,
      });
    }
  };

  const handleDiscountChange = (couponId, newDiscount) => {
    // Set the preview discount immediately
    setPreviewDiscounts((prev) => ({
      ...prev,
      [couponId]: newDiscount,
    }));

    // Debounce the actual update function
    clearTimeout(window.discountUpdateTimeout);
    window.discountUpdateTimeout = setTimeout(async () => {
      const result = await updateDiscountRate(couponId, newDiscount);
      if (result.success) {
        toast({
          title: "Discount Updated",
          description: `Coupon discount updated to ${newDiscount}%.`,
        });
      } else {
        toast({
          title: "Error",
          description: result.message,
        });
      }
    }, 500); // Adjust the delay as needed
  };

  return (
    <table className="min-w-full bg-white border border-gray-200">
      <thead>
        <tr className="bg-gray-200 text-gray-600 uppercase text-sm leading-normal">
          <th className="py-3 px-6 text-left">Title</th>
          <th className="py-3 px-6 text-left">Code</th>
          <th className="py-3 px-6 text-left">Discount</th>
          <th className="py-3 px-6 text-left">Status</th>
          <th className="py-3 px-6 text-left">Actions</th>
        </tr>
      </thead>
      <tbody className="text-gray-600 text-sm font-light">
        {coupons?.data?.map((coupon) => (
          <tr
            key={coupon._id}
            className="border-b border-gray-200 hover:bg-gray-100"
          >
            <td className="py-3 px-6">{coupon.title}</td>
            <td className="py-3 px-6">{coupon.code}</td>

            <td className="py-3 px-6">
              <HoverCard>
                <HoverCardTrigger>
                  {previewDiscounts[coupon._id] !== undefined
                    ? previewDiscounts[coupon._id]
                    : coupon.discountPercentage}%
                </HoverCardTrigger>
                <HoverCardContent>
                  <div className="flex flex-col gap-4">
                    <p>Adjust the slider to update discount rate!</p>
                    <Slider
                      defaultValue={[coupon.discountPercentage]}
                      max={100}
                      step={1}
                      onValueChange={(value) => {
                        const newDiscount = value[0];
                        handleDiscountChange(coupon._id, newDiscount); // Update discount rate on change
                      }}
                    />
                  </div>
                </HoverCardContent>
              </HoverCard>
            </td>
            <td className="py-3 px-6">
              <Switch
                checked={coupon.isActive}
                onCheckedChange={() =>
                  handleToggleStatus(coupon._id, coupon.isActive, coupon.title)
                }
              />
            </td>
            <td className="py-3 px-6">
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <button className="text-red-500 hover:text-red-700">
                    <FaTrash />
                  </button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>
                      Are you absolutely sure?
                    </AlertDialogTitle>
                    <AlertDialogDescription>
                      This action cannot be undone. This will permanently delete
                      this coupon.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction
                      onClick={() => {
                        handleDelete(coupon._id, coupon.title);
                      }}
                    >
                      Continue
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default DiscountCouponsTable;
