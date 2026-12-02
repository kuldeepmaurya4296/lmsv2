"use client";
import React, { useState } from "react";
import { motion, useAnimation } from "framer-motion";

export default function AnimatedShape() {
  const [isCircle, setIsCircle] = useState(false);
  const controls = useAnimation();

  const handleClick = () => {
    setIsCircle(!isCircle);
    controls.start({
      borderRadius: isCircle ? "0%" : "50%",
      scale: isCircle ? 1 : 5,
      x: isCircle ? 0 : "50%",
      transition: { duration: 2 },
      backgroundColor: isCircle ? "#f87171" : "#2563eb", // Using hex codes for color change during animation
    });
  };

  return (
    <div className="min-h-screen flex justify-center items-center">
      <motion.div
        animate={controls}
        initial={{ borderRadius: "0%", scale: 1, x: 0 }}
        className={`w-24 h-24 bg-blue-500 hover:bg-green-500 transition-colors duration-500 ease-in-out ${
          isCircle ? "rounded-full scale-150" : ""
        }`}
        onClick={handleClick}
      />
    </div>
  );
}
