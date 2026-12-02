"use client";
import React, { useState } from "react";
import { Card } from "../ui/card";
import { EditIcon } from "@/app/icons";
import { toast } from "../ui/use-toast";
import { updateCoursePrice } from "@/utils/Course";

function ManagePricingCard({ pricing, courseId }) {
  const [isEditing, setIsEditing] = useState(false);
  const [pricingData, setPricingData] = useState(pricing);

  const handleSubmit = async (tier) => {
    try {
      const result = await updateCoursePrice(courseId, tier, pricingData[tier]);
      if (result.success) {
        toast({
          title: 'Course price updated successfully!',
          variant: 'default',
        });
      } else {
        toast({
          title: result.message,
          variant: 'destructive',
        });
      }
    } catch (error) {
      console.error(error);
      toast({
        title: 'An error occurred while updating the course price.',
        variant: 'destructive',
      });
    }
  };

  const toggleEditingMode = () => {
    setIsEditing((prevState) => {
      const newState = !prevState;
      toast({
        title: newState
          ? "Pricing Editing mode is ON!!"
          : "Pricing Editing mode is OFF!!",
        variant: newState ? "default" : "destructive",
      });
      return newState;
    });
  };

  return (
    <Card className="lg:col-span-1  p-4 ">
      <div className="flex justify-between">
        <span className="text-[1.25rem]">Price Details</span>
        <button onClick={toggleEditingMode}>
          <EditIcon />
        </button>
      </div>
      <div className="grid grid-cols-1 mt-4">
        <div>
          <div className="flex justify-between bg-orange-400 rounded-[5px] shadow p-3">
            <span className="text-white text-base font-normal font-['Inter']">
              Beginner
            </span>
            <input
              className="bg-zinc-100 rounded-[29px] pl-4 w-[123px] lg:w-1/2 h-[25px]"
              defaultValue={pricingData?.beginner}
              type="number"
              disabled={!isEditing}
              onChange={(e) =>
                setPricingData({ ...pricingData, beginner: e.target.value })
              }
            />
          </div>
          <button
            className="w-[139px] h-[25px] my-4 flex justify-center itmes-center bg-white rounded-lg shadow text-neutral-700 text-base font-normal font-['Inter']"
            disabled={!isEditing}
            onClick={() => handleSubmit('beginner')}
          >
            Update
          </button>
        </div>
        <div>
          <div className="flex justify-between  bg-orange-400 rounded-[5px] shadow p-4">
            <span className="text-white text-base font-normal font-['Inter']">
              Intermediate
            </span>
            <input
              defaultValue={pricingData?.intermediate}
              className="bg-zinc-100 rounded-[29px] pl-4 w-[123px] lg:w-1/2 h-[25px]"
              type="number"
              disabled={!isEditing}
              onChange={(e) =>
                setPricingData({ ...pricingData, intermediate: e.target.value })
              }
            />
          </div>
          <button
            className="w-[139px] h-[25px] flex justify-center items-center my-4 bg-white rounded-lg shadow text-neutral-700 text-base font-normal font-['Inter']"
            disabled={!isEditing}
            onClick={() => handleSubmit('intermediate')}
          >
            Update
          </button>
        </div>
        <div>
          <div className="flex justify-between bg-orange-400 rounded-[5px] shadow p-4">
            <span className="text-white text-base font-normal font-['Inter']">
              Advance
            </span>
            <input
              defaultValue={pricingData?.advanced}
              className="bg-zinc-100 rounded-[29px] pl-4 w-[123px] lg:w-1/2 h-[25px]"
              type="number"
              disabled={!isEditing}
              onChange={(e) =>
                setPricingData({ ...pricingData, advanced: e.target.value })
              }
            />
          </div>
          <button
            className="w-[139px] h-[25px] flex justify-center items-center mt-4 bg-white rounded-lg shadow text-neutral-700 text-base font-normal font-['Inter']"
            disabled={!isEditing}
            onClick={() => handleSubmit('advanced')}
          >
            Update
          </button>
        </div>
      </div>
    </Card>
  );
}

export default ManagePricingCard;
