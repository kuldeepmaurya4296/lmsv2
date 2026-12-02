"use client";
import React from "react";
import { Bar } from "react-chartjs-2";

// Helper to generate random colors for each course
const getRandomColor = () => {
  const r = Math.floor(Math.random() * 255);
  const g = Math.floor(Math.random() * 255);
  const b = Math.floor(Math.random() * 255);
  return `rgba(${r}, ${g}, ${b}, 0.7)`;
};

// Function to format data based on the provided timeline
const formatData = (coursesPurchased) => {
  const labels = coursesPurchased.map((entry) => entry.day || entry.month || entry.year || "");
  const datasets = [];
  const courseNames = new Set();

  coursesPurchased.forEach((entry, index) => {
    entry.courses.forEach((course) => {
      if (!courseNames.has(course.courseName)) {
        courseNames.add(course.courseName);
        datasets.push({
          label: course.courseName,
          data: Array(labels.length).fill(0),
          backgroundColor: getRandomColor(),
        });
      }
      const courseIndex = datasets.findIndex((dataset) => dataset.label === course.courseName);
      datasets[courseIndex].data[index] = course.totalPurchases;
    });
  });

  return { labels, datasets };
};

const CoursesPurchased = ({ coursesPurchased }) => {
  // console.log(coursesPurchased)
  const { labels, datasets } = formatData(coursesPurchased);

  const chartData = {
    labels,
    datasets,
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false, // Makes it responsive
    plugins: {
      legend: {
        position: "top",
        labels: {
          // Truncate course names in the legend
          boxWidth: 20,
          padding: 10,
          font: {
            size: 12,
          },
          generateLabels: (chart) => {
            const datasets = chart.data.datasets || [];
            return datasets.map((dataset, i) => ({
              text: dataset.label.length > 15 
                ? `${dataset.label.substring(0, 15)}...` 
                : dataset.label, // Limit label length
              fillStyle: dataset.backgroundColor,
              strokeStyle: dataset.borderColor,
              lineWidth: dataset.borderWidth,
              hidden: chart.getDatasetMeta(i).hidden,
              datasetIndex: i,
            }));
          },
        },
      },
      tooltip: {
        callbacks: {
          label: function (tooltipItem) {
            const courseName = tooltipItem.dataset.label;
            const totalPurchases = tooltipItem.raw;
            return `${courseName}: ${totalPurchases} purchases`;
          },
        },
      },
      title: {
        display: true,
        text: "Courses Purchased",
      },
    },
    scales: {
      x: {
        ticks: {
          autoSkip: false, // Prevents skipping labels on smaller screens
          maxRotation: 45, // Rotates labels for better readability
          minRotation: 0,
          callback: function (value, index, values) {
            return labels[index].length > 10 
              ? `${labels[index].substring(0, 10)}...` 
              : labels[index]; // Truncate long labels
          },
        },
      },
      y: {
        ticks: {
          beginAtZero: true,
        },
      },
    },
  };

  const containerStyle = {
    width: "100%",
    height: "100%",
    maxHeight: "500px", // Set a max height for better responsiveness
    overflow: "auto", // Enable scrolling for very large datasets
    padding: "10px",
  };

  return (
    <div style={containerStyle}>
      <Bar data={chartData} options={chartOptions} />
    </div>
  );
};

export default CoursesPurchased;
