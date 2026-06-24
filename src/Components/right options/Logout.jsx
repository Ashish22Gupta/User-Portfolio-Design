import React from 'react';
import { LogOut, X } from 'lucide-react';

const Logout = ({ onLogout, onOptionSelect }) => {
  const handleLogout = () => {
    // Perform logout actions
    onLogout();
  };

  const handleCancel = () => {
    // Redirect to Dashboard
    onOptionSelect('Dashboard');
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="w-full max-w-md bg-white rounded-xl shadow-xl overflow-hidden">
        {/* Modal Header */}
        <div className="bg-indigo-600 p-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <LogOut className="h-5 w-5 text-white" />
            <h2 className="text-xl font-semibold text-white">Confirm Logout</h2>
          </div>
          <button 
            onClick={handleCancel}
            className="text-white hover:text-indigo-200 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        
        {/* Modal Body */}
        <div className="p-6">
          <div className="flex justify-center mb-4">
            <div className="bg-red-100 p-3 rounded-full">
              <LogOut className="h-8 w-8 text-red-600" />
            </div>
          </div>
          <p className="text-center text-gray-700 mb-6">
            Are you sure you want to sign out? You'll need to log in again to access your account.
          </p>
          
          {/* Action Buttons */}
          <div className="flex gap-3">
            <button
              onClick={handleCancel}
              className="flex-1 py-2 px-4 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors font-medium"
            >
              Cancel
            </button>
            <button
              onClick={handleLogout}
              className="flex-1 py-2 px-4 bg-red-600 rounded-lg text-white hover:bg-red-700 transition-colors font-medium flex items-center justify-center gap-2"
            >
              <LogOut className="h-4 w-4" />
              Sign Out
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Logout;