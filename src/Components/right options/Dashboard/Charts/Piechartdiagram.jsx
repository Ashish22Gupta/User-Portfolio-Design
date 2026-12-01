import React from 'react';
import { Pie } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend);

const COLORS = ['79, 70, 229', '99, 102, 241', '129, 140, 248', '167, 139, 250', '196, 181, 253'];

const data = {
  labels: ['Direct', 'Social', 'Referral', 'Organic', 'Paid'],
  datasets: [
    {
      data: [300, 150, 200, 250, 100],
      backgroundColor: COLORS.map((c) => `rgba(${c}, 0.8)`),
      borderColor: COLORS.map((c) => `rgba(${c}, 1)`),
      borderWidth: 1,
    },
  ],
};

const Piechartdiagram = () => {
  const isNarrow = window.matchMedia('(max-width: 639px)').matches;

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: isNarrow ? 'bottom' : 'right' },
    },
  };

  return (
    <div className="h-64">
      <Pie
        data={data}
        options={options}
        role="img"
        aria-label="Pie chart of revenue sources: Direct, Social, Referral, Organic and Paid"
      />
    </div>
  );
};

export default Piechartdiagram;
