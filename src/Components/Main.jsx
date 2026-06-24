import React, { useState, useEffect } from 'react';
import Options from './left options/Options';
import Dashboard from './right options/Dashboard';
import Table from './right options/Table';
import Billing from './right options/Billing';
import Virtualreality from './right options/VirtualReality';
import RTL from './right options/RTL';
import Notifications from './right options/Notifications';
import Profile from './right options/Profile';
import Signin from './right options/Signin';
import Signup from './right options/Signup';
import { Bell, Settings, Star, User2, Search, X } from 'lucide-react';

const Main = () => {
  const [selectedOption, setSelectedOption] = useState('Dashboard');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 1024);
  const [user, setUser] = useState(() => {
    // Try to get user from localStorage if available
    const savedUser = localStorage.getItem('user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 1024;
      setIsMobile(mobile);
      if (!mobile) setIsMobileMenuOpen(false);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleUserLogin = (userData) => {
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
    setSelectedOption('Dashboard');
  };

  const handleUserLogout = () => {
    setUser(null);
    localStorage.removeItem('user');
    setSelectedOption('Sign In');
  };

  const handleOptionSelect = (option) => {
    setSelectedOption(option);
    if (isMobile) setIsMobileMenuOpen(false);
  };

  const isRTL = selectedOption === 'RTL';

  return (
    <div className={`min-h-screen bg-gray-100 flex ${isRTL ? 'flex-row-reverse' : 'flex-row'}`}>
      {/* Mobile Overlay */}
      {isMobile && isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-20"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={`
          ${isMobile ? 'fixed' : 'static'} z-30 h-full transition-transform duration-300 ease-in-out
          ${isMobileMenuOpen ? 'translate-x-0' : isMobile ? '-translate-x-full' : 'translate-x-0'}
          w-64 bg-indigo-700 text-white ${!isMobile ? 'shadow-lg' : ''}
        `}
        style={{ height: isMobile ? '100vh' : 'auto' }}
      >
        {isMobile && (
          <div className="flex items-center justify-between p-4 border-b border-indigo-600">
            <h1 className="text-xl font-bold">Dashboard</h1>
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="p-1 rounded-md hover:bg-indigo-600 transition-colors"
            >
              <X className="h-6 w-6" />
            </button>
          </div>
        )}
        <Options
          onOptionSelect={handleOptionSelect}
          isLoggedIn={!!user}
          onLogout={handleUserLogout}
        />
      </div>

      {/* Main Content Area */}
      <div className={`flex-1 overflow-hidden`} style={{ minHeight: '100vh' }}>
        {/* Top Navigation Bar */}
        <div className="bg-white shadow-sm">
          <div className="px-4 py-3 flex flex-col md:flex-row justify-between items-center gap-4 max-[767px]:[display:-webkit-box]">
            <div className="flex items-center">
              {isMobile && (
                <button
                  onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                  className="p-2 mr-2 rounded-md hover:bg-gray-100 transition-colors"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                </button>
              )}
              <div>
                <h2 className="text-xl font-semibold text-gray-800">{selectedOption}</h2>
                <p className="text-sm text-gray-500 hidden md:block">Page / {selectedOption}</p>
              </div>
            </div>

            {/* Search and User Controls */}
            <div className="flex items-center gap-3 w-full md:w-auto">
              <div className="relative hidden md:block md:w-64">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="search"
                  placeholder="Search..."
                  className="w-full pl-10 pr-4 py-2 text-sm text-gray-700 bg-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all"
                />
              </div>

              <div className="flex items-center gap-2">
                <button className="p-2 rounded-full hover:bg-gray-100 transition-colors relative">
                  <Star className="h-5 w-5 text-gray-600" />
                  <span className="absolute -top-1 -right-1 bg-indigo-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">11</span>
                </button>
                <button className="p-2 rounded-full hover:bg-gray-100 transition-colors">
                  <Bell className="h-5 w-5 text-gray-600" />
                </button>
                <button className="p-2 rounded-full hover:bg-gray-100 transition-colors">
                  <Settings className="h-5 w-5 text-gray-600" />
                </button>

                {/* User Profile */}
                {user ? (
                  <div className="hidden md:flex items-center gap-2">
                    {user.profileImage ? (
                      <img
                        src={user.profileImage}
                        alt="Profile"
                        className="h-8 w-8 rounded-full object-cover"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = 'default-profile.png';
                        }}
                      />
                    ) : (
                      <div className="h-8 w-8 rounded-full bg-indigo-500 flex items-center justify-center text-white">
                        <User2 className="h-5 w-5" />
                      </div>
                    )}
                    <span className="text-sm font-medium text-gray-700">
                      {user.username || user.email.split('@')[0]}
                    </span>
                  </div>
                ) : (
                  <button
                    onClick={() => handleOptionSelect('Sign In')}
                    className="hidden md:flex items-center gap-2 text-sm font-medium text-gray-700 hover:text-indigo-600"
                  >
                    <div className="h-8 w-8 rounded-full bg-gray-200 flex items-center justify-center">
                      <User2 className="h-5 w-5 text-gray-500" />
                    </div>
                    Sign In
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Content Area */}
        <div className="p-4 md:p-6 overflow-y-auto h-[calc(100vh-72px)]">
          {selectedOption === 'Dashboard' && <Dashboard user={user} />}
          {selectedOption === 'Table' && <Table />}
          {selectedOption === 'Billing' && <Billing />}
          {selectedOption === 'Virtual Reality' && <Virtualreality />}
          {selectedOption === 'RTL' && <RTL />}
          {selectedOption === 'Notification' && <Notifications />}
          {selectedOption === 'Profile' && <Profile userData={user} onEdit={setUser} />}
          {selectedOption === 'Sign In' && <Signin onLogin={handleUserLogin} />}
          {selectedOption === 'Sign Up' && <Signup onLogin={handleUserLogin} />}
        </div>
      </div>
    </div>
  );
};

export default Main;