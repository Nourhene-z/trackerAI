import React from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

export default function ClicksPerDayChart({ data }) {
  // data attendu: { labels: ["2025-06-28", "2025-06-29", ...], values: [12, 18, ...] }

  const chartData = {
    labels: data.labels,
    datasets: [
      {
        label: "Nombre de clics par jour",
        data: data.values,
        backgroundColor: "rgba(54, 162, 235, 0.7)",
        borderColor: "rgba(54, 162, 235, 1)",
        borderWidth: 1,
        borderRadius: 4,
        maxBarThickness: 30,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: "top",
      },
      title: {
        display: true,
        text: "Nombre de clics par jour",
        font: { size: 18 },
      },
      tooltip: {
        enabled: true,
      },
    },
    scales: {
      x: {
        title: {
          display: true,
          text: "Date",
          font: { size: 14 },
        },
      },
      y: {
        beginAtZero: true,
        title: {
          display: true,
          text: "Clics",
          font: { size: 14 },
        },
        ticks: {
          stepSize: 1,
        },
      },
    },
  };

  return <Bar data={chartData} options={options} />;
}
