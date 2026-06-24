import React, { useState } from "react";
import { CheckCircle, Bell, AlertTriangle, XCircle, X, Info } from "lucide-react";

const Notifications = () => {
  const [activeTab, setActiveTab] = useState("alerts");
  const [alerts, setAlerts] = useState([
    { id: 1, type: "success", title: "Success Alert", message: "This is a success alert with an example link.", link: "#" },
    { id: 2, type: "info", title: "Info Alert", message: "This is an info alert with an example link.", link: "#" },
    { id: 3, type: "warning", title: "Warning Alert", message: "This is a warning alert with an example link.", link: "#" },
    { id: 4, type: "error", title: "Error Alert", message: "This is an error alert with an example link.", link: "#" },
  ]);

  const [toasts, setToasts] = useState([]);

  const handleCloseAlert = (id) => {
    setAlerts(alerts.filter((alert) => alert.id !== id));
  };

  const showToast = (type) => {
    const newToast = {
      id: Date.now(),
      type,
      title: `${type.charAt(0).toUpperCase() + type.slice(1)} Notification`,
      message: `This is a ${type} notification message.`,
    };
    setToasts((prev) => [...prev, newToast]);

    setTimeout(() => {
      setToasts((prev) => prev.filter((toast) => toast.id !== newToast.id));
    }, 5000);
  };

  const getIcon = (type) => {
    switch (type) {
      case "success": return <CheckCircle className="h-5 w-5" />;
      case "info": return <Info className="h-5 w-5" />;
      case "warning": return <AlertTriangle className="h-5 w-5" />;
      case "error": return <XCircle className="h-5 w-5" />;
      default: return <Bell className="h-5 w-5" />;
    }
  };

  const getColor = (type) => {
    switch (type) {
      case "success": return "bg-green-100 text-green-800 border-green-200";
      case "info": return "bg-blue-100 text-blue-800 border-blue-200";
      case "warning": return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "error": return "bg-red-100 text-red-800 border-red-200";
      default: return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  return (
    <div className="p-4 md:p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Notifications</h1>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-200 mb-6">
        <button
          className={`py-2 px-4 font-medium ${activeTab === "alerts" ? "text-indigo-600 border-b-2 border-indigo-600" : "text-gray-500 hover:text-gray-700"}`}
          onClick={() => setActiveTab("alerts")}
        >
          Alerts
        </button>
        <button
          className={`py-2 px-4 font-medium ${activeTab === "toasts" ? "text-indigo-600 border-b-2 border-indigo-600" : "text-gray-500 hover:text-gray-700"}`}
          onClick={() => setActiveTab("toasts")}
        >
          Toast Notifications
        </button>
      </div>

      {/* Alerts Tab */}
      {activeTab === "alerts" && (
        <div className="space-y-4">
          <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
            <h2 className="text-lg font-semibold mb-4">Alert Examples</h2>
            <div className="space-y-3">
              {alerts.map((alert) => (
                <div
                  key={alert.id}
                  className={`flex items-start justify-between p-4 rounded-lg border ${getColor(alert.type)}`}
                >
                  <div className="flex items-start gap-3">
                    <div className={`mt-0.5 ${alert.type === "success" ? "text-green-500" : alert.type === "info" ? "text-blue-500" : alert.type === "warning" ? "text-yellow-500" : "text-red-500"}`}>
                      {getIcon(alert.type)}
                    </div>
                    <div>
                      <h4 className="font-medium">{alert.title}</h4>
                      <p className="text-sm">
                        {alert.message} {alert.link && (
                          <a href={alert.link} className="font-medium hover:underline">
                            example link
                          </a>
                        )}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => handleCloseAlert(alert.id)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Toasts Tab */}
      {activeTab === "toasts" && (
        <div className="space-y-6">
          <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
            <h2 className="text-lg font-semibold mb-4">Toast Examples</h2>
            <p className="text-gray-600 mb-4">
              Click the buttons below to show different toast notifications.
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => showToast("success")}
                className="flex items-center gap-2 px-4 py-2 bg-green-100 text-green-800 rounded-lg hover:bg-green-200 transition-colors"
              >
                <CheckCircle className="h-4 w-4" />
                Success Toast
              </button>
              <button
                onClick={() => showToast("info")}
                className="flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-800 rounded-lg hover:bg-blue-200 transition-colors"
              >
                <Info className="h-4 w-4" />
                Info Toast
              </button>
              <button
                onClick={() => showToast("warning")}
                className="flex items-center gap-2 px-4 py-2 bg-yellow-100 text-yellow-800 rounded-lg hover:bg-yellow-200 transition-colors"
              >
                <AlertTriangle className="h-4 w-4" />
                Warning Toast
              </button>
              <button
                onClick={() => showToast("error")}
                className="flex items-center gap-2 px-4 py-2 bg-red-100 text-red-800 rounded-lg hover:bg-red-200 transition-colors"
              >
                <XCircle className="h-4 w-4" />
                Error Toast
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast Notifications Container */}
      <div className="fixed bottom-4 right-4 space-y-3 z-50">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`flex items-start p-4 rounded-lg shadow-lg max-w-xs ${toast.type === "success" ? "bg-green-50 text-green-800 border border-green-200" : toast.type === "info" ? "bg-blue-50 text-blue-800 border border-blue-200" : toast.type === "warning" ? "bg-yellow-50 text-yellow-800 border border-yellow-200" : "bg-red-50 text-red-800 border border-red-200"}`}
          >
            <div className={`mr-3 ${toast.type === "success" ? "text-green-500" : toast.type === "info" ? "text-blue-500" : toast.type === "warning" ? "text-yellow-500" : "text-red-500"}`}>
              {getIcon(toast.type)}
            </div>
            <div className="flex-1">
              <h4 className="font-medium">{toast.title}</h4>
              <p className="text-sm">{toast.message}</p>
            </div>
            <button
              onClick={() => setToasts((prev) => prev.filter((t) => t.id !== toast.id))}
              className="ml-3 text-gray-400 hover:text-gray-600"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Notifications;