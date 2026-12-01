import React from 'react';
import {
  Figma,
  BarChart,
  Slack,
  Smartphone,
  DollarSign,
  ShoppingBag,
  User,
  Bell,
  ShoppingCart,
  CreditCard,
  Server,
  Unlock,
  Package,
} from 'lucide-react';
import { formatMoney } from '../../../../utils/format';
import { useToast } from '../../../Toast';

const projects = [
  { name: 'Material XD Version', budget: 14000, progress: 60, icon: <Figma className="h-5 w-5" />, color: 'bg-pink-500', members: 3 },
  { name: 'Add Progress Track', budget: 3000, progress: 10, icon: <BarChart className="h-5 w-5" />, color: 'bg-blue-500', members: 1 },
  { name: 'Fix Platform Errors', budget: null, progress: 100, icon: <Slack className="h-5 w-5" />, color: 'bg-orange-500', members: 2 },
  { name: 'Launch our Mobile App', budget: 20500, progress: 100, icon: <Smartphone className="h-5 w-5" />, color: 'bg-green-500', members: 3 },
  { name: 'Add the New Pricing Page', budget: 500, progress: 25, icon: <DollarSign className="h-5 w-5" />, color: 'bg-indigo-500', members: 2 },
  { name: 'Redesign New Online Shop', budget: 2000, progress: 40, icon: <ShoppingBag className="h-5 w-5" />, color: 'bg-purple-500', members: 1 },
];

const orders = [
  { title: `${formatMoney(2400)}, Design changes`, date: '22 DEC 7:20 PM', icon: <Bell className="h-5 w-5" />, color: 'bg-green-500' },
  { title: 'New order #1832412', date: '21 DEC 11 PM', icon: <ShoppingCart className="h-5 w-5" />, color: 'bg-red-500' },
  { title: 'Server payments for April', date: '21 DEC 9:34 PM', icon: <Server className="h-5 w-5" />, color: 'bg-blue-500' },
  { title: 'New card added for order #4395133', date: '20 DEC 2:20 AM', icon: <CreditCard className="h-5 w-5" />, color: 'bg-orange-500' },
  { title: 'Unlock packages for development', date: '18 DEC 4:54 AM', icon: <Unlock className="h-5 w-5" />, color: 'bg-pink-500' },
  { title: 'New order #9583120', date: '17 DEC', icon: <Package className="h-5 w-5" />, color: 'bg-gray-500' },
];

const cardClass = 'p-3 sm:p-4 border border-gray-100 rounded-lg hover:shadow-sm active:shadow-sm transition-shadow';

const Workdone = () => {
  const { notifyDemo } = useToast();
  const viewAll = () => notifyDemo('This is a demo, so there are no more records to show.');

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
      <div className="lg:col-span-2">
        <div className="flex items-center justify-between mb-3 sm:mb-4">
          <div>
            <h2 className="text-base sm:text-lg font-semibold text-gray-800">Projects</h2>
            <p className="text-xs sm:text-sm text-gray-500">
              <span className="text-green-500 font-medium">30 done</span> this month
            </p>
          </div>
          <button
            type="button"
            onClick={viewAll}
            className="text-xs sm:text-sm text-indigo-600 hover:text-indigo-500 active:text-indigo-500 font-medium"
          >
            View All
          </button>
        </div>

        <div className="space-y-3 sm:space-y-4">
          {projects.map((project) => (
            <div key={project.name} className={cardClass}>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-2 sm:gap-3">
                  <div className={`p-1.5 sm:p-2 rounded-lg ${project.color} text-white`}>{project.icon}</div>
                  <div>
                    <h3 className="text-sm sm:text-base font-medium text-gray-800">{project.name}</h3>
                    <p className="text-xs sm:text-sm text-gray-500">
                      {project.budget === null ? 'Not set' : formatMoney(project.budget)}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-2 sm:gap-4">
                  <div className="flex -space-x-2 rtl:space-x-reverse">
                    {Array.from({ length: project.members }).map((_, idx) => (
                      <div
                        key={idx}
                        className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-gray-100 flex items-center justify-center border-2 border-white"
                      >
                        <User className="h-3 w-3 sm:h-4 sm:w-4 text-gray-500" />
                      </div>
                    ))}
                  </div>

                  <div className="w-24 sm:w-32">
                    <div className="flex justify-between text-[10px] sm:text-xs text-gray-500 mb-1">
                      <span>Progress</span>
                      <span>{project.progress}%</span>
                    </div>
                    <div
                      className="h-1.5 sm:h-2 bg-gray-100 rounded-full"
                      role="progressbar"
                      aria-valuenow={project.progress}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-label={`${project.name} progress`}
                    >
                      <div
                        className={`h-1.5 sm:h-2 rounded-full ${
                          project.progress === 100 ? 'bg-green-500' : 'bg-indigo-500'
                        }`}
                        style={{ width: `${project.progress}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-3 sm:mb-4">
          <div>
            <h2 className="text-base sm:text-lg font-semibold text-gray-800">Orders Overview</h2>
            <p className="text-xs sm:text-sm text-gray-500">
              <span className="text-green-500 font-medium">24%</span> this month
            </p>
          </div>
          <button
            type="button"
            onClick={viewAll}
            className="text-xs sm:text-sm text-indigo-600 hover:text-indigo-500 active:text-indigo-500 font-medium"
          >
            View All
          </button>
        </div>

        <div className="space-y-3 sm:space-y-4">
          {orders.map((order) => (
            <div key={order.title} className={cardClass}>
              <div className="flex items-center gap-2 sm:gap-3">
                <div className={`p-1.5 sm:p-2 rounded-full ${order.color} text-white`}>{order.icon}</div>
                <div className="min-w-0">
                  <h3 className="text-sm sm:text-base font-medium text-gray-800 line-clamp-1">{order.title}</h3>
                  <p className="text-xs sm:text-sm text-gray-500">{order.date}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Workdone;
