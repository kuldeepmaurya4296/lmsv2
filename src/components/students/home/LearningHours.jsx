"use client"
import React, { useEffect, useState } from "react";
import LearningHoursChart from "../../graphs/LearningHoursChart";
import roboto from "../../../../font.js";
import { calculateIncrementalLearningHours } from "@/utils/UserProgress";
import Loader from "@/components/Loader/Loader";

function LearningHours({ userId }) {
  const [learningHours, setLearningHours] = useState(null); // State to hold learning hours data
  const [loading, setLoading] = useState(true); // State for loading status
  const [error, setError] = useState(null); // State for error handling

  useEffect(() => {
    const fetchLearningHours = async () => {
      try {
        setLoading(true);
        const data = await calculateIncrementalLearningHours(userId); // Fetch data from the API function
        console.log(data)
        setLearningHours(data);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching learning hours:", err);
        setError(err.message || "Failed to fetch learning hours");
        setLoading(false);
      }
    };

    if (userId) {
      fetchLearningHours();
    }
  }, [userId]);

  return (
    <div
      className="bg-white flex flex-col p-5 rounded-[8px]"
      style={{ boxShadow: "0 2px 2px rgba(104, 104, 104, 0.25)" }}
    >
      <div className={`${roboto.className} text-[16px] font-normal `}>
        Learning Hours
      </div>

      <div>
        {loading ? (
          <div className="flex flex-col items-center justify-center h-screen">
          <Loader/>
                </div>
        ) : error ? (
          <p className={`${roboto.className} text-[16px] font-normal text-[#FF0000]`}>
            {error}
          </p>
        ) : (
          <LearningHoursChart data={learningHours} />
        )}
      </div>

      <div className="flex flex-row justify-between items-center mt-2">
        <p
          className={`${roboto.className} text-[16px] font-normal text-[#909090]`}
        >
          Amazing Progress!!
        </p>
      </div>
    </div>
  );
}

export default LearningHours;
