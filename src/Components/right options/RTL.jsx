import React from 'react';
import Dashboard from './Dashboard';
import { Helmet } from 'react-helmet';

const RTL = () => {
  return (
    <div dir="rtl" className="min-h-screen bg-gray-50">
      {/* Add RTL-specific head tags */}
      <Helmet>
        <html dir="rtl" lang="ar" />
        <title>Dashboard</title>
        <style>
          {`
            body {
              font-family: 'Tajawal', 'Arial', sans-serif;
            }
            [dir='rtl'] .flip-icon {
              transform: scaleX(-1);
            }
          `}
        </style>
      </Helmet>

      {/* RTL-specific styles and content */}
      <div className="rtl-content">
        <Dashboard />
      </div>

      {/* RTL-specific adjustments */}
      <style jsx global>{`
        [dir='rtl'] {
          /* Flip the scrollbar position */
          direction: rtl;
        }
        [dir='rtl'] * {
          text-align: right;
        }
        /* Fix for material icons in RTL */
        [dir='rtl'] .material-icons {
          direction: ltr;
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }
        /* Fix for dropdown menus */
        [dir='rtl'] .dropdown-menu {
          right: auto !important;
          left: 0 !important;
          text-align: right;
        }
        /* Fix for form controls */
        [dir='rtl'] .form-check-input {
          margin-left: 0.5rem;
          margin-right: -1.5em;
        }
      `}</style>
    </div>
  );
};

export default RTL;