import React from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend
);

export default function InteractionsPerDayChart({ data }) {
  const chartData = {
    labels: data.labels,
    datasets: [
      {
        label: "Interactions par jour",
        data: data.values,
        fill: false,
        borderColor: "rgb(75, 192, 192)",
        backgroundColor: "rgba(75, 192, 192, 0.5)",
        tension: 0.2,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false, // Permet de contrôler la hauteur via CSS/parent
    plugins: {
      legend: {
        display: true,
      },
      tooltip: {
        enabled: true,
      },
    },
    scales: {
      x: {
        type: "category",
        ticks: {
          autoSkip: false, // Force affichage de toutes les dates
          maxRotation: 45, // Rotation maximale pour éviter chevauchement
          minRotation: 0,
          maxTicksLimit: 1000, // Limite haute pour afficher tous les ticks
          font: {
            size: 10, // Ajuste la taille du texte pour lisibilité
          },
          callback: function (value, index) {
            // Affiche toujours le label correspondant
            return this.getLabelForValue(value);
          },
        },
        grid: {
          display: false, // Optionnel, pour éviter trop de lignes verticales
        },
      },
      y: {
        beginAtZero: true,
        ticks: {
          stepSize: 1,
        },
        grid: {
          drawBorder: false,
        },
      },
    },
  };

  return (
    <div style={{ width: "100%", height: "400px", overflowX: "auto" }}>
      <Line data={chartData} options={options} />
    </div>
  );
}
