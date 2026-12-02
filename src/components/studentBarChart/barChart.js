"use client";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

// Helper function to dynamically handle timelines
const formatRevenueData = (revenueGenerated) => {
  const labels = revenueGenerated.map((entry) => entry.month || entry.day || entry.year || "");
  const dataValues = revenueGenerated.map((entry) => entry.totalRevenue || 0);

  return { labels, dataValues };
};

const BarChart = ({ revenueGenerated }) => {
  // console.log(revenueGenerated);

  // Get labels (months or timeline) and data values (revenue)
  const { labels, dataValues } = formatRevenueData(revenueGenerated);

  const data = {
    labels: labels,
    datasets: [
      {
        label: "Revenue ₹",
        data: dataValues,
        backgroundColor: "#047857",
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false, // Makes the chart responsive
    plugins: {
      legend: {
        display: true,
        position: "top",
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        max: Math.max(...dataValues) + 1, // Dynamically set max
      },
    },
  };

  const containerStyle = {
    width: "100%",
    height: "280px",
    maxHeight: "500px", // Ensures a max height for the graph container
    overflow: "auto", // Enable scrolling for large datasets
    padding: "10px",
  };

  return (
    <div style={containerStyle}>
      <Bar data={data} options={options} />
    </div>
  );
};

export default BarChart;
