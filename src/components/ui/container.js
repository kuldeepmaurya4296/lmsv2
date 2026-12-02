import React from "react";

export default function Container({ className, ...props }) {
  return (
    <div
      className={`container max-w-screen-lg px-4 md:px-6 ${className || ""}`}
      {...props}
    />
  );
}
