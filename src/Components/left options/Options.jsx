import React, { useState } from 'react';
import { BookUser, ChevronDown, ChevronUp, Github, LogOut, Monitor, X } from 'lucide-react';
import { ACCOUNT_PAGES, AUTH_PAGES, MAIN_PAGES } from '../navigation';

const REPO_URL = 'https://github.com/Ashish22Gupta/User-Portfolio-Design';

const NavButton = ({ icon: Icon, label, active, onClick, small = false, tone = 'text-white' }) => (
  <button
    type="button"
    onClick={onClick}
    aria-current={active ? 'page' : undefined}
    className={`w-full flex items-center gap-3 ${small ? 'p-2' : 'p-3'} rounded-lg text-start transition-colors ${tone} ${
      active ? 'bg-indigo-800 shadow-inner' : 'hover:bg-indigo-600 active:bg-indigo-600'
    }`}
  >
    <Icon size={small ? 18 : 22} className="text-indigo-300 flex-shrink-0" />
    <span className={`${small ? '' : 'font-medium'} text-sm`}>{label}</span>
  </button>
);

const Options = ({ selectedOption, onOptionSelect, isLoggedIn, onLogoutClick, onClose }) => {
  const [isAccountOpen, setIsAccountOpen] = useState(true);

  const accountItems = ACCOUNT_PAGES.filter(
    (page) => !(isLoggedIn && AUTH_PAGES.includes(page.id))
  );

  return (
    <div className="h-full flex flex-col text-white">
      <div className="flex items-center justify-between gap-3 p-4 border-b border-indigo-600">
        <div className="flex items-center gap-3 ms-1">
          <Monitor size={28} className="text-indigo-300" />
          <span className="text-xl font-bold text-white">Dashboard</span>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close menu"
          className="lg:hidden p-1 rounded-md hover:bg-indigo-600 active:bg-indigo-600 transition-colors"
        >
          <X className="h-6 w-6" />
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto p-2" aria-label="Main navigation">
        <div className="space-y-1">
          {MAIN_PAGES.map((page) => (
            <NavButton
              key={page.id}
              icon={page.icon}
              label={page.label}
              active={selectedOption === page.id}
              onClick={() => onOptionSelect(page.id)}
            />
          ))}
        </div>

        <div className="mt-6">
          <button
            type="button"
            onClick={() => setIsAccountOpen((open) => !open)}
            aria-expanded={isAccountOpen}
            className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-indigo-600 active:bg-indigo-600 transition-colors text-white"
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
            <div className="ms-8 mt-1 space-y-1">
              {accountItems.map((page) => (
                <NavButton
                  key={page.id}
                  small
                  icon={page.icon}
                  label={page.label}
                  active={selectedOption === page.id}
                  onClick={() => onOptionSelect(page.id)}
                />
              ))}
              {isLoggedIn && (
                <NavButton small icon={LogOut} label="Log Out" tone="text-red-200" onClick={onLogoutClick} />
              )}
            </div>
          )}
        </div>
      </nav>

      <div className="p-4 text-center text-xs text-indigo-300 border-t border-indigo-600">
        <span className="flex justify-center items-center gap-1.5">
          Made By Gupta Ashish
          <a
            href={REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="View source on GitHub"
            className="hover:text-white active:text-white transition-colors"
          >
            <Github size={14} />
          </a>
        </span>
      </div>
    </div>
  );
};

export default Options;
