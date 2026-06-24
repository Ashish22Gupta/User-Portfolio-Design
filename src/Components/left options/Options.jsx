import React from "react";
import {
  BellRing,
  BookUser,
  LayoutDashboard,
  Monitor,
  ReceiptText,
  Table2,
  User,
  FileInput,
  LogIn,
  UserPlus,
  Scan,
  ChevronDown,
  ChevronUp,
  Github
} from "lucide-react";
import { useState } from "react";

const Options = ({ onOptionSelect }) => {
  const [isAccountOpen, setIsAccountOpen] = useState(true);

  const toggleAccount = () => {
    setIsAccountOpen(!isAccountOpen);
  };

  return (
    <div className="h-full flex flex-col text-white">
      {/* Brand Header */}
      <div className="flex items-center justify-space-between gap-3 p-4 ml-1 pb-4 border-b border-indigo-600">
        <Monitor size={28} className="text-indigo-300" />
        <span className="text-xl font-bold text-white">&nbsp;Dashboard</span>
      </div>

      {/* Navigation Items */}
      <nav className="flex-1 overflow-y-auto p-2">
        <div className="space-y-1">
          {/* Dashboard */}
          <button
            onClick={() => onOptionSelect("Dashboard")}
            className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-indigo-600 transition-colors text-white"
          >
            <LayoutDashboard size={22} className="text-indigo-300" />
            <span className="text-sm font-medium">Dashboard</span>
          </button>

          {/* Tables */}
          <button
            onClick={() => onOptionSelect("Table")}
            className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-indigo-600 transition-colors text-white"
          >
            <Table2 size={22} className="text-indigo-300" />
            <span className="text-sm font-medium">Tables</span>
          </button>

          {/* Billing */}
          <button
            onClick={() => onOptionSelect("Billing")}
            className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-indigo-600 transition-colors text-white"
          >
            <ReceiptText size={22} className="text-indigo-300" />
            <span className="text-sm font-medium">Billing</span>
          </button>

          {/* Virtual Reality */}
          <button
            onClick={() => onOptionSelect("Virtual Reality")}
            className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-indigo-600 transition-colors text-white"
          >
            <Scan size={22} className="text-indigo-300" />
            <span className="text-sm font-medium">Virtual Reality</span>
          </button>

          {/* RTL */}
          <button
            onClick={() => onOptionSelect("RTL")}
            className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-indigo-600 transition-colors text-white"
          >
            <FileInput size={22} className="text-indigo-300" />
            <span className="text-sm font-medium">RTL</span>
          </button>

          {/* Notification */}
          <button
            onClick={() => onOptionSelect("Notification")}
            className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-indigo-600 transition-colors text-white"
          >
            <BellRing size={22} className="text-indigo-300" />
            <span className="text-sm font-medium">Notifications</span>
          </button>
        </div>

        {/* Account Section */}
        <div className="mt-6">
          <button
            onClick={toggleAccount}
            className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-indigo-600 transition-colors text-white"
          >
            <div className="flex items-center gap-3">
              <BookUser size={22} className="text-indigo-300" />
              <span className="text-sm font-medium">Account</span>
            </div>
            {isAccountOpen ? (
              <ChevronUp size={18} className="text-indigo-300" />
            ) : (
              <ChevronDown size={18} className="text-indigo-300" />
            )}
          </button>

          {isAccountOpen && (
            <div className="ml-8 mt-1 space-y-1">
              {/* Profile */}
              <button
                onClick={() => onOptionSelect("Profile")}
                className="w-full flex items-center gap-3 p-2 rounded-lg hover:bg-indigo-600 transition-colors text-white"
              >
                <User size={18} className="text-indigo-300" />
                <span className="text-sm">Profile</span>
              </button>

              {/* Sign In */}
              <button
                onClick={() => onOptionSelect("Sign In")}
                className="w-full flex items-center gap-3 p-2 rounded-lg hover:bg-indigo-600 transition-colors text-white"
              >
                <LogIn size={18} className="text-indigo-300" />
                <span className="text-sm">Sign In</span>
              </button>

              {/* Sign Up */}
              <button
                onClick={() => onOptionSelect("Sign Up")}
                className="w-full flex items-center gap-3 p-2 rounded-lg hover:bg-indigo-600 transition-colors text-white"
              >
                <UserPlus size={18} className="text-indigo-300" />
                <span className="text-sm">Sign Up</span>
              </button>
            </div>
          )}
        </div>
      </nav>

      {/* Version Info */}
      <div className="p-4 text-center text-xs text-indigo-300 border-t border-indigo-600">
      <span className="flex justify-center align-middle">Made By Gupta Ashish&ensp;<Github size={14} /></span>
      </div>
    </div>
  );
};

export default Options;