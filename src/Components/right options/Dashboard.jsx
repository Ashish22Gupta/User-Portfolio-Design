import React from 'react';
import HistoryData from './Dashboard/HistoryData';
import Charts from './Dashboard/Charts';
import WorkDoneMonthlyBasis from './Dashboard/WorkDoneMonthlyBasis';

const Dashboard = ({ user }) => {
  const name = user?.username || user?.email?.split('@')[0];

  return (
    <div className="w-full p-4 md:p-6 space-y-6">
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-2">Dashboard Overview</h1>
        <p className="text-gray-500">
          {name ? `Welcome back, ${name}!` : 'Welcome back!'} Here's what's happening with your
          projects today.
        </p>
      </div>

      <HistoryData />
      <Charts />
      <WorkDoneMonthlyBasis />
    </div>
  );
};

export default Dashboard;
