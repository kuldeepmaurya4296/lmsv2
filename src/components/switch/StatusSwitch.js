"use client";
import React, { useState } from "react";
import { Switch } from "@/components/ui/switch";
import { updateChapterPublished } from "@/utils/Chapter";
import { updateAssignmentPublished } from "@/utils/Assignment";
import { useToast } from "@/components/ui/use-toast";
import { ToastAction } from "@/components/ui/toast";

function StatusSwitch({ initialSwitchValue, type, chapterId, assignmentId }) {
  const [isOn, setIsOn] = useState(initialSwitchValue);
  const { toast } = useToast();

  const handleSwitchChange = async () => {
    setIsOn((prevIsOn) => !prevIsOn); // Using functional update form for state update
    const result = await (type === "chapter"
      ? updateChapterPublished(chapterId, !isOn)
      : updateAssignmentPublished(assignmentId, !isOn));
    handleResult(result);
  };

  const handleResult = (result) => {
    if (result.success) {
      toast({
        title: "Status updated successfully",
        duration: 3000,
        variant: "",
      });
    } else {
      toast({
        title: "Failed to update status",
        description: result.error,
        duration: 3000,
        variant: "destructive",
      });
    }
  };

  return (
    <Switch
      className="data-[state=checked]:bg-[#FF9C43] "
      defaultChecked={isOn}
      onCheckedChange={handleSwitchChange}
    />
  );
}

export default StatusSwitch;
