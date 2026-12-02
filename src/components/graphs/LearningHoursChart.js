"use client";
import React from "react";
import { Line } from "react-chartjs-2";
import {
  Chart,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

Chart.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

const LearningHoursChart = ({ data }) => {
  // Transform data object into Chart.js format
  const chartData = {
    labels: Object.keys(data), // Days of the week
    datasets: [
      {
        label: "Learning Hours",
        data: Object.values(data).map((value) => parseFloat(value)), // Convert string values to numbers
        fill: true,
        backgroundColor: "rgba(255, 165, 0, 0.3)",
        borderColor: "rgba(255, 165, 0, 1)",
        tension: 0.4, // Smooth curve
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        display: false,
      },
    },
    scales: {
      y: {
        min: 0, // Ensure the y-axis always starts from 0
        ticks: {
          stepSize: 1, // Adjusts step size on the y-axis
        },
      },
    },
  };

  return (
    <div className="my-12">
      <Line data={chartData} options={options} />
    </div>
  );
};

export default LearningHoursChart;
