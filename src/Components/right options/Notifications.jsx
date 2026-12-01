import React, { useState } from 'react';
import { CheckCircle, Bell, AlertTriangle, XCircle, X, Info, RotateCcw } from 'lucide-react';
import { useToast } from '../Toast';

const REPO_URL = 'https://github.com/Ashish22Gupta/User-Portfolio-Design';

const initialAlerts = [
  { id: 1, type: 'success', title: 'Success Alert', message: 'This is a success alert with an example link.' },
  { id: 2, type: 'info', title: 'Info Alert', message: 'This is an info alert with an example link.' },
  { id: 3, type: 'warning', title: 'Warning Alert', message: 'This is a warning alert with an example link.' },
  { id: 4, type: 'error', title: 'Error Alert', message: 'This is an error alert with an example link.' },
];

const ICONS = {
  success: CheckCircle,
  info: Info,
  warning: AlertTriangle,
  error: XCircle,
};

const COLORS = {
  success: 'bg-green-100 text-green-800 border-green-200',
  info: 'bg-blue-100 text-blue-800 border-blue-200',
  warning: 'bg-yellow-100 text-yellow-800 border-yellow-200',
  error: 'bg-red-100 text-red-800 border-red-200',
};

const ICON_COLORS = {
  success: 'text-green-500',
  info: 'text-blue-500',
  warning: 'text-yellow-500',
  error: 'text-red-500',
};

const TOAST_BUTTONS = [
  { type: 'success', label: 'Success Toast', className: 'bg-green-100 text-green-800 hover:bg-green-200 active:bg-green-200' },
  { type: 'info', label: 'Info Toast', className: 'bg-blue-100 text-blue-800 hover:bg-blue-200 active:bg-blue-200' },
  { type: 'warning', label: 'Warning Toast', className: 'bg-yellow-100 text-yellow-800 hover:bg-yellow-200 active:bg-yellow-200' },
  { type: 'error', label: 'Error Toast', className: 'bg-red-100 text-red-800 hover:bg-red-200 active:bg-red-200' },
];

const TABS = [
  { id: 'alerts', label: 'Alerts' },
  { id: 'toasts', label: 'Toast Notifications' },
];

const Notifications = () => {
  const { notify } = useToast();
  const [activeTab, setActiveTab] = useState('alerts');
  const [alerts, setAlerts] = useState(initialAlerts);

  const showToast = (type) => {
    const name = type.charAt(0).toUpperCase() + type.slice(1);
    notify(`This is a ${type} notification message.`, type, `${name} Notification`);
  };

  return (
    <div className="p-4 md:p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Notifications</h1>
      </div>

      <div className="flex border-b border-gray-200 mb-6 overflow-x-auto" role="tablist">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={activeTab === tab.id}
            className={`py-2 px-4 font-medium whitespace-nowrap transition-colors ${
              activeTab === tab.id
                ? 'text-indigo-600 border-b-2 border-indigo-600'
                : 'text-gray-500 hover:text-gray-700 active:text-gray-700'
            }`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'alerts' && (
        <div className="space-y-4">
          <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
            <h2 className="text-lg font-semibold mb-4">Alert Examples</h2>
            <div className="space-y-3">
              {alerts.length === 0 && (
                <div className="text-center py-8">
                  <p className="text-gray-500 mb-3">All alerts dismissed.</p>
                  <button
                    type="button"
                    onClick={() => setAlerts(initialAlerts)}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 active:bg-indigo-700 transition-colors"
                  >
                    <RotateCcw className="h-4 w-4" />
                    Restore alerts
                  </button>
                </div>
              )}
              {alerts.map((alert) => {
                const Icon = ICONS[alert.type] || Bell;
                return (
                  <div
                    key={alert.id}
                    role="alert"
                    className={`flex items-start justify-between gap-3 p-4 rounded-lg border ${COLORS[alert.type]}`}
                  >
                    <div className="flex items-start gap-3">
                      <div className={`mt-0.5 ${ICON_COLORS[alert.type]}`}>
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h4 className="font-medium">{alert.title}</h4>
                        <p className="text-sm">
                          {alert.message}{' '}
                          <a
                            href={REPO_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-medium hover:underline active:underline"
                          >
                            example link
                          </a>
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setAlerts((list) => list.filter((a) => a.id !== alert.id))}
                      aria-label={`Dismiss ${alert.title}`}
                      className="text-gray-400 hover:text-gray-600 active:text-gray-600"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'toasts' && (
        <div className="space-y-6">
          <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
            <h2 className="text-lg font-semibold mb-4">Toast Examples</h2>
            <p className="text-gray-600 mb-4">Click the buttons below to show different toast notifications.</p>
            <div className="flex flex-wrap gap-3">
              {TOAST_BUTTONS.map(({ type, label, className }) => {
                const Icon = ICONS[type];
                return (
                  <button
                    key={type}
                    type="button"
                    onClick={() => showToast(type)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${className}`}
                  >
                    <Icon className="h-4 w-4" />
                    {label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Notifications;
