import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
ChartJS.register(ArcElement, Tooltip, Legend);

export default function MostVisitedPieChart({ data }) {
  if (!data?.labels?.length) {
    return <p>Aucune donnée disponible pour les sites visités.</p>;
  }

  const chartData = {
    labels: data.labels,
    datasets: [
      {
        data: data.values,
        backgroundColor: [
          "rgba(54, 162, 235, 0.7)",
          "rgba(75, 192, 192, 0.7)",
          "rgba(153, 102, 255, 0.7)",
          "rgba(255, 205, 86, 0.7)",
          "rgba(255, 99, 132, 0.7)",
          "rgba(201, 203, 207, 0.7)",
        ],
        borderWidth: 1,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        display: true,
        position: "bottom",
      },
    },
  };

  return (
    <div style={{ maxWidth: 400, margin: "auto" }}>
      <h2
        style={{ fontSize: "18px", fontWeight: "bold", marginBottom: "10px" }}
      >
        Most Visited Sites
      </h2>
      {/* Ici on fixe la taille du graphique */}
      <Pie data={chartData} options={options} width={300} height={300} />
    </div>
  );
}
