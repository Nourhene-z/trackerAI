import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function UserInteractionsBarChart({ data }) {
  const chartData = {
    labels: data?.labels || [],
    datasets: [
      {
        label: 'Interactions par utilisateur',
        data: data?.values || [],
        backgroundColor: 'rgba(54, 162, 235, 0.7)',
      },
    ],
  };
  const options = {
    responsive: true,
    plugins: {
      legend: {
        display: false,
      },
      title: {
        display: true,
        text: 'Nombre d\'interactions par utilisateur',
      },
    },
  };
  return (
    <div className="bg-white p-4 rounded-lg shadow">
      <Bar data={chartData} options={options} />
    </div>
  );
} 