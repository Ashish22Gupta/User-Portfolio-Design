import React, { useEffect, useRef, useState } from 'react';
import { Bell, Menu, Search, Settings, Star, User2 } from 'lucide-react';
import Avatar from './Avatar';
import { ALL_PAGES } from './navigation';

const REPO_URL = 'https://github.com/Ashish22Gupta/User-Portfolio-Design';

const RECENT = [
  { id: 1, title: 'New order #1832412', time: '2 min ago' },
  { id: 2, title: 'Server payment received', time: '1 hour ago' },
  { id: 3, title: 'Design changes approved', time: 'Yesterday' },
];

const useDismiss = (ref, open, close) => {
  useEffect(() => {
    if (!open) return undefined;
    const onPointer = (e) => {
      if (ref.current && !ref.current.contains(e.target)) close();
    };
    const onKey = (e) => e.key === 'Escape' && close();
    document.addEventListener('pointerdown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onPointer);
      document.removeEventListener('keydown', onKey);
    };
  }, [ref, open, close]);
};

const SearchBox = ({ onNavigate, onDone, autoFocus = false }) => {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);
  useDismiss(wrapRef, open, () => setOpen(false));

  const q = query.trim().toLowerCase();
  const matches = q ? ALL_PAGES.filter((p) => p.label.toLowerCase().includes(q)) : [];

  const go = (id) => {
    onNavigate(id);
    setQuery('');
    setOpen(false);
    onDone?.();
  };

  return (
    <div ref={wrapRef} className="relative w-full">
      <Search className="absolute start-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 pointer-events-none" />
      <input
        type="search"
        value={query}
        autoFocus={autoFocus}
        placeholder="Search pages..."
        aria-label="Search pages"
        onChange={(e) => {
          setQuery(e.target.value);
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        onKeyDown={(e) => e.key === 'Enter' && matches[0] && go(matches[0].id)}
        className="w-full ps-10 pe-4 py-2 text-sm text-gray-700 bg-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all"
      />
      {open && q && (
        <ul className="absolute z-40 mt-1 w-full bg-white border border-gray-100 rounded-lg shadow-lg py-1">
          {matches.length === 0 && <li className="px-3 py-2 text-sm text-gray-500">No pages found</li>}
          {matches.map((p) => (
            <li key={p.id}>
              <button
                type="button"
                onClick={() => go(p.id)}
                className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-700 text-start hover:bg-indigo-50 active:bg-indigo-50 transition-colors"
              >
                <p.icon className="h-4 w-4 text-indigo-500" />
                {p.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

const IconButton = ({ label, children, className = '', ...props }) => (
  <button
    type="button"
    aria-label={label}
    className={`p-2 rounded-full hover:bg-gray-100 active:bg-gray-100 transition-colors relative ${className}`}
    {...props}
  >
    {children}
  </button>
);

const TopBar = ({ title, user, onMenuClick, onNavigate }) => {
  const [searchOpen, setSearchOpen] = useState(false);
  const [bellOpen, setBellOpen] = useState(false);
  const [unread, setUnread] = useState(RECENT.length);
  const bellRef = useRef(null);
  useDismiss(bellRef, bellOpen, () => setBellOpen(false));

  const toggleBell = () => {
    setBellOpen((open) => !open);
    setUnread(0);
  };

  return (
    <header className="bg-white shadow-sm flex-shrink-0 relative z-10">
      <div className="px-4 py-3 flex items-center justify-between gap-3">
        <div className="flex items-center min-w-0">
          <button
            type="button"
            onClick={onMenuClick}
            aria-label="Open menu"
            className="lg:hidden p-2 me-2 rounded-md hover:bg-gray-100 active:bg-gray-100 transition-colors"
          >
            <Menu className="h-6 w-6" />
          </button>
          <div className="min-w-0">
            <h2 className="text-xl font-semibold text-gray-800 truncate">{title}</h2>
            <p className="text-sm text-gray-500 hidden md:block">Page / {title}</p>
          </div>
        </div>

        <div className="flex items-center gap-2 md:gap-3">
          <div className="hidden md:block md:w-64">
            <SearchBox onNavigate={onNavigate} />
          </div>

          <IconButton
            label="Search"
            className="md:hidden"
            aria-expanded={searchOpen}
            onClick={() => setSearchOpen((open) => !open)}
          >
            <Search className="h-5 w-5 text-gray-600" />
          </IconButton>

          <a
            href={REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Star this project on GitHub"
            className="hidden sm:block p-2 rounded-full hover:bg-gray-100 active:bg-gray-100 transition-colors"
          >
            <Star className="h-5 w-5 text-gray-600" />
          </a>

          <div ref={bellRef} className="relative">
            <IconButton label="Notifications" aria-expanded={bellOpen} onClick={toggleBell}>
              <Bell className="h-5 w-5 text-gray-600" />
              {unread > 0 && (
                <span className="absolute -top-0.5 -end-0.5 bg-indigo-500 text-white text-[10px] rounded-full h-4 w-4 flex items-center justify-center">
                  {unread}
                </span>
              )}
            </IconButton>
            {bellOpen && (
              <div className="absolute end-0 mt-2 w-72 max-w-[calc(100vw-2rem)] bg-white border border-gray-100 rounded-lg shadow-lg z-40">
                <div className="px-4 py-2 border-b border-gray-100 text-sm font-semibold text-gray-800">
                  Recent notifications
                </div>
                <ul>
                  {RECENT.map((n) => (
                    <li key={n.id} className="px-4 py-2 border-b border-gray-50 last:border-0">
                      <p className="text-sm text-gray-800">{n.title}</p>
                      <p className="text-xs text-gray-400">{n.time}</p>
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={() => {
                    setBellOpen(false);
                    onNavigate('Notifications');
                  }}
                  className="w-full px-4 py-2 text-sm font-medium text-indigo-600 hover:bg-indigo-50 active:bg-indigo-50 rounded-b-lg transition-colors"
                >
                  View all notifications
                </button>
              </div>
            )}
          </div>

          <IconButton label="Account settings" className="hidden sm:block" onClick={() => onNavigate('Profile')}>
            <Settings className="h-5 w-5 text-gray-600" />
          </IconButton>

          {user ? (
            <button
              type="button"
              onClick={() => onNavigate('Profile')}
              aria-label="Open your profile"
              className="flex items-center gap-2 rounded-full md:pe-2 hover:bg-gray-100 active:bg-gray-100 transition-colors"
            >
              <Avatar src={user.profileImage} name={user.username || user.email} />
              <span className="hidden md:inline text-sm font-medium text-gray-700">
                {user.username || user.email.split('@')[0]}
              </span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onNavigate('Sign In')}
              className="flex items-center gap-2 text-sm font-medium text-gray-700 hover:text-indigo-600 active:text-indigo-600 transition-colors"
            >
              <span className="h-8 w-8 rounded-full bg-gray-200 flex items-center justify-center">
                <User2 className="h-5 w-5 text-gray-500" />
              </span>
              <span className="hidden md:inline">Sign In</span>
            </button>
          )}
        </div>
      </div>

      {searchOpen && (
        <div className="md:hidden px-4 pb-3">
          <SearchBox autoFocus onNavigate={onNavigate} onDone={() => setSearchOpen(false)} />
        </div>
      )}
    </header>
  );
};

export default TopBar;
