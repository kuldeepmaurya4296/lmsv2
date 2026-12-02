"use client";

import React, { useState, useEffect } from "react";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { useSearchParams, usePathname, useRouter } from "next/navigation";

function SelectTierHandler({ tierPricingData, enrolledTier }) {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();

  const tiers = [
    { value: "beginner", label: "Beginner", price: tierPricingData?.beginner },
  ];

  // Set the default tier as "beginner"
  const [selectedTier, setSelectedTier] = useState("beginner");

  useEffect(() => {
    // Initialize selectedTier from query parameter if available
    const tierFromParams = searchParams.get("selectedTier");
    if (tierFromParams) {
      setSelectedTier(tierFromParams);
    } else {
      // If no tier is set in search params, set default to "beginner"
      const params = new URLSearchParams(searchParams);
      params.set("selectedTier", "beginner");
      router.replace(`${pathname}?${params.toString()}`);
    }
  }, [searchParams, pathname, router]);

  const handleTierChange = (value) => {
    if (!enrolledTier || enrolledTier !== value) {
      setSelectedTier(value);
      const params = new URLSearchParams(searchParams);
      params.set("selectedTier", value);
      router.replace(`${pathname}?${params.toString()}`);
    }
  };

  // Determine disabled state based on enrolledTier
  const isDisabled = (value) => {
    if (enrolledTier === "advanced") return true; // All options disabled if enrolled in advanced
    if (enrolledTier === "intermediate" && value === "beginner") return true; // Disable beginner if enrolled in intermediate
    return enrolledTier === value; // Disable the enrolled tier
  };

  return (
    <RadioGroup
      value={selectedTier}
      onValueChange={handleTierChange}
      className="grid gap-4"
    >
      {tiers.map(({ value, label, price }) => {
        const disabled = isDisabled(value);
        return (
          <div key={value}>
            <RadioGroupItem
              value={value}
              id={value}
              className="peer sr-only"
              disabled={disabled}
            />
            <Label
              htmlFor={value}
              className={`flex flex-col items-start rounded-md border border-muted bg-background p-4 ${
                disabled
                  ? "opacity-50 cursor-not-allowed"
                  : "hover:bg-accent hover:text-accent-foreground"
              } peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary`}
            >
              <div className="flex items-center justify-between w-full">
                <div>
                  <h3 className="font-semibold">{label}</h3>
                  {disabled && enrolledTier === value && (
                    <p className="text-red-500">
                      You are already enrolled in this course.
                    </p>
                  )}
                  {disabled &&
                    enrolledTier === "intermediate" &&
                    value === "beginner" && (
                      <p className="text-red-500">
                        You are already enrolled in this course.
                      </p>
                    )}
                </div>
                <div className="text-2xl font-bold">₹{price}</div>
              </div>
            </Label>
          </div>
        );
      })}
    </RadioGroup>
  );
}

export default SelectTierHandler;
