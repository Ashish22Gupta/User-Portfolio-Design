import React, { useEffect } from 'react';
import Dashboard from './Dashboard';
const RTL = ({ user }) => {
  useEffect(() => {
    const previous = document.documentElement.lang;
    document.documentElement.lang = 'ar';
    return () => {
      document.documentElement.lang = previous;
    };
  }, []);

  return <Dashboard user={user} />;
};

export default RTL;
