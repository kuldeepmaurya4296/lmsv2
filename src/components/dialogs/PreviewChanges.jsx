import React from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Image from "next/image";

function PreviewChanges({ changes, type }) {
  const renderChange = (key, value) => {
    if (typeof value === "string" && value.match(/\.(jpeg|jpg|gif|png)$/)) {
      return (
        <Image
          src={value}
          alt={key}
          layout="responsive"
          width={700}
          height={475}
        />
      );
    } else if (typeof value === "string" && value.match(/\.(mp4|webm)$/)) {
      return (
        <video controls className="w-full h-auto">
          <source src={value} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      );
    } else if (typeof value === "string" && value.match(/\.(pdf|doc|docx)$/)) {
      return (
        <a
          href={value}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-500 underline"
        >
          {key}
        </a>
      );
    } else if (typeof value === "object") {
      return (
        <div className="p-2 border rounded">
          <h4 className="font-bold">{key}</h4>
          <pre className="whitespace-pre-wrap">
            {JSON.stringify(value, null, 2)}
          </pre>
        </div>
      );
    } else {
      return (
        <div className="p-2 border rounded">
          <h4 className="font-bold">{key}</h4>
          <p>{value}</p>
        </div>
      );
    }
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="ghost" className="">
          Preview Changes in {type}
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px] sm:max-h-[80vh] overflow-y-scroll">
        <DialogHeader>
          <DialogTitle>Preview Changes</DialogTitle>
          <DialogDescription>Review the changes below.</DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          {Object.entries(changes).map(([key, value]) => (
            <div key={key}>{renderChange(key, value)}</div>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default PreviewChanges;
