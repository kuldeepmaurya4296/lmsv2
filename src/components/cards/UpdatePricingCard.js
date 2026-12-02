"use client";
import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import UpdatePricingDialougeButton from "../buttons/UpdatePricingDialougeButton";

function UpdatePricingCard({ price , courseId }) {
  const [beginner, setbeginner] = useState(price.beginner);
  const [intermediate, setintermediate] = useState(price.intermediate);
  const [advanced, setadvanced] = useState(price.advanced);
  return (
    <Card>
      <CardHeader>
        <CardTitle>Pricing</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-4">
        <div className="grid gap-2">
          <Label htmlFor="beginner-price">Beginner</Label>
          <Input
            id="beginner-price"
            placeholder={price.beginner}
            onChange={(e) => setbeginner(e.target.value)}
            defaultValue={price.beginner}
            type="number"
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="intermediate-price">Intermediate</Label>
          <Input
            id="intermediate-price"
            onChange={(e) => setintermediate(e.target.value)}
            placeholder={price.intermediate}
            defaultValue={price.intermediate}
            type="number"
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="advanced-price">Advanced</Label>
          <Input
            id="advanced-price"
            onChange={(e) => setadvanced(e.target.value)}
            placeholder={price.advanced}
            defaultValue={price.advanced}
            type="number"
          />
        </div>
      </CardContent>
      <CardFooter>
        <UpdatePricingDialougeButton
        courseId={courseId}
          advanced={advanced}
          intermediate={intermediate}
          beginner={beginner}
        />
      </CardFooter>
    </Card>
  );
}

export default UpdatePricingCard;
