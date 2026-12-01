import { UserCircle2, Wallet, Users, TrendingUp, TrendingDown } from 'lucide-react';
import React from 'react';
import { formatMoney, formatNumber } from '../../../utils/format';

const metrics = [
  {
    title: "Today's Money",
    value: formatMoney(53000),
    change: '+55%',
    isPositive: true,
    icon: <Wallet className="h-5 w-5 text-white" />,
    bgColor: 'bg-indigo-600',
  },
  {
    title: "Today's Users",
    value: formatNumber(2300),
    change: '+3%',
    isPositive: true,
    icon: <UserCircle2 className="h-5 w-5 text-white" />,
    bgColor: 'bg-blue-600',
  },
  {
    title: 'New Clients',
    value: formatNumber(3462),
    change: '-2%',
    isPositive: false,
    icon: <Users className="h-5 w-5 text-white" />,
    bgColor: 'bg-pink-600',
  },
  {
    title: 'Sales',
    value: formatMoney(103430),
    change: '+5%',
    isPositive: true,
    icon: <Wallet className="h-5 w-5 text-white" />,
    bgColor: 'bg-green-600',
  },
];

const HistoryData = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {metrics.map((metric) => (
        <div
          key={metric.title}
          className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 min-w-0 transition-shadow hover:shadow-md active:shadow-md"
        >
          <div className="flex items-center justify-between gap-3">
            <div className={`p-2 rounded-lg flex-shrink-0 ${metric.bgColor}`}>{metric.icon}</div>
            <div className="text-end min-w-0 overflow-hidden">
              <p className="text-sm font-medium text-gray-500 whitespace-nowrap overflow-hidden text-ellipsis">
                {metric.title}
              </p>
              <h3 className="text-xl font-bold text-gray-800 whitespace-nowrap overflow-hidden text-ellipsis">
                {metric.value}
              </h3>
            </div>
          </div>
          <div className="mt-3 pt-3 border-t border-gray-100 flex items-center flex-wrap">
            {metric.isPositive ? (
              <TrendingUp className="h-4 w-4 text-green-500 me-1 flex-shrink-0" />
            ) : (
              <TrendingDown className="h-4 w-4 text-red-500 me-1 flex-shrink-0" />
            )}
            <span
              className={`text-sm font-medium ${
                metric.isPositive ? 'text-green-500' : 'text-red-500'
              } flex-shrink-0`}
            >
              <bdi>{metric.change}</bdi>
            </span>
            <span className="text-sm text-gray-500 ms-1 whitespace-nowrap">than last week</span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default HistoryData;
