import React from "react";
import { Doughnut } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend, Title } from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend, Title);

export default function InteractionTypesDoughnutChart({ data }) {
  const chartData = {
    labels: data.labels,
    datasets: [
      {
        label: "Répartition",
        data: data.values,
        backgroundColor: ["#FF6384", "#36A2EB", "#FFCE56", "#4BC0C0"],
      },
    ],
  };

  const options = {
    plugins: {
      title: {
        display: true,
        font: {
          size: 18,
          weight: "bold",
        },
        padding: {
          top: 10,
          bottom: 30,
        },
      },
      legend: {
        display: true,
        position: "bottom", // clé/légende en bas
        labels: {
          font: {
            size: 14,
          },
          padding: 20,
        },
      },
      tooltip: {
        enabled: true,
      },
    },
  };

  return (
    <div style={{ maxWidth: 400, margin: "auto" }}>
      <h2
        style={{ fontSize: "18px", fontWeight: "bold", marginBottom: "10px" }}
      >
        interaction types
      </h2>
      <Doughnut data={chartData} options={options} width={300} height={300} />
    </div>
  );
}
