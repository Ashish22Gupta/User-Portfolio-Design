import React, { useCallback, useEffect, useRef, useState } from 'react';
import Options from './left options/Options';
import TopBar from './TopBar';
import Dashboard from './right options/Dashboard';
import Table from './right options/Table';
import Billing from './right options/Billing';
import VirtualReality from './right options/VirtualReality';
import RTL from './right options/RTL';
import Notifications from './right options/Notifications';
import Profile from './right options/Profile';
import Signin from './right options/Signin';
import Signup from './right options/Signup';
import Logout from './right options/Logout';
import { useToast } from './Toast';
import { AUTH_PAGES, hashFor, labelFor, pageFromHash } from './navigation';
import { clearSession, loadSession, saveSession } from '../utils/auth';

const Main = () => {
  const { notify } = useToast();
  const [page, setPage] = useState(() => pageFromHash(window.location.hash));
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showLogout, setShowLogout] = useState(false);
  const [user, setUser] = useState(() => loadSession());
  const scrollRef = useRef(null);

  const currentPage = user && AUTH_PAGES.includes(page) ? 'Dashboard' : page;
  const isRTL = currentPage === 'RTL';

  useEffect(() => {
    const onHashChange = () => setPage(pageFromHash(window.location.hash));
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const wanted = hashFor(currentPage);
    if (window.location.hash !== wanted) {
      window.history.replaceState(null, '', wanted);
    }
    document.title = `${labelFor(currentPage)} | User Dashboard`;
    scrollRef.current?.scrollTo({ top: 0 });
  }, [currentPage, page]);

  useEffect(() => {
    if (!isMenuOpen) return undefined;
    const onKey = (e) => e.key === 'Escape' && setIsMenuOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [isMenuOpen]);

  const navigate = useCallback((id) => {
    window.location.hash = hashFor(id);
    setPage(id);
    setIsMenuOpen(false);
  }, []);

  const handleUserLogin = (userData, { remember = true, message } = {}) => {
    saveSession(userData.email, remember);
    setUser(userData);
    navigate('Dashboard');
    notify(message || `Welcome back, ${userData.username || userData.email.split('@')[0]}!`, 'success');
  };

  const handleUserLogout = () => {
    clearSession();
    setUser(null);
    setShowLogout(false);
    navigate('Sign In');
    notify('You have been signed out.', 'info');
  };

  return (
    <div dir={isRTL ? 'rtl' : 'ltr'} className="flex h-dvh bg-gray-100 overflow-hidden">
      {isMenuOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-20 lg:hidden"
          onClick={() => setIsMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      <aside
        className={`
          fixed inset-y-0 start-0 z-30 w-64 flex-shrink-0 bg-indigo-700 text-white
          transition-transform duration-300 ease-in-out
          ${isMenuOpen ? 'translate-x-0' : '-translate-x-full rtl:translate-x-full'}
          lg:static lg:translate-x-0 lg:rtl:translate-x-0 lg:shadow-lg
        `}
      >
        <Options
          selectedOption={currentPage}
          onOptionSelect={navigate}
          isLoggedIn={!!user}
          onLogoutClick={() => {
            setIsMenuOpen(false);
            setShowLogout(true);
          }}
          onClose={() => setIsMenuOpen(false)}
        />
      </aside>

      <div className="flex-1 min-w-0 flex flex-col h-dvh">
        <TopBar
          title={labelFor(currentPage)}
          user={user}
          onMenuClick={() => setIsMenuOpen(true)}
          onNavigate={navigate}
        />

        <main ref={scrollRef} className="flex-1 overflow-y-auto">
          <div className="min-h-full flex flex-col p-4 md:p-6">
            {currentPage === 'Dashboard' && <Dashboard user={user} />}
            {currentPage === 'Table' && <Table />}
            {currentPage === 'Billing' && <Billing user={user} />}
            {currentPage === 'Virtual Reality' && <VirtualReality />}
            {currentPage === 'RTL' && <RTL user={user} />}
            {currentPage === 'Notifications' && <Notifications />}
            {currentPage === 'Profile' && (
              <Profile userData={user} onEdit={setUser} onNavigate={navigate} />
            )}
            {currentPage === 'Sign In' && <Signin onLogin={handleUserLogin} onNavigate={navigate} />}
            {currentPage === 'Sign Up' && <Signup onLogin={handleUserLogin} onNavigate={navigate} />}
          </div>
        </main>
      </div>

      {showLogout && <Logout onLogout={handleUserLogout} onCancel={() => setShowLogout(false)} />}
    </div>
  );
};

export default Main;
