import React from 'react';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const data = {
  labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
  datasets: [
    {
      label: 'Sales',
      data: [65, 59, 80, 81, 56, 55, 40],
      backgroundColor: 'rgba(79, 70, 229, 0.8)',
      borderRadius: 6,
      borderSkipped: false,
    },
  ],
};

const options = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { position: 'top' },
  },
  scales: {
    x: { grid: { display: false } },
    y: { grid: { color: 'rgba(0, 0, 0, 0.05)' }, beginAtZero: true },
  },
};

const BarChart = () => (
  <div className="h-80">
    <Bar
      data={data}
      options={options}
      role="img"
      aria-label="Bar chart of monthly sales from January to July"
    />
  </div>
);

export default BarChart;
