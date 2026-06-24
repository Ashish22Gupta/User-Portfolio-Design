import React from 'react';
import BarChart from './Charts/BarChart';
import Linechart from './Charts/Linechart';
import Piechartdiagram from './Charts/Piechartdiagram';

const Charts = () => {
  return (
     /* npm install react-chartjs-2 */
     /* npm install chart.js */
     /* npm install recharts */
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 lg:col-span-2">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">Sales Overview</h2>
        <BarChart/>
      </div>
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">Revenue Sources</h2>
        <Piechartdiagram/>
      </div>
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 lg:col-span-3">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">Performance Trend</h2>
        <Linechart/>
      </div>
    </div>
  );
};

export default Charts;