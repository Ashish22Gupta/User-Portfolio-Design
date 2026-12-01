import {
  BellRing,
  LayoutDashboard,
  ReceiptText,
  Table2,
  User,
  FileInput,
  LogIn,
  UserPlus,
  Scan,
} from 'lucide-react';

export const MAIN_PAGES = [
  { id: 'Dashboard', label: 'Dashboard', path: 'dashboard', icon: LayoutDashboard },
  { id: 'Table', label: 'Tables', path: 'tables', icon: Table2 },
  { id: 'Billing', label: 'Billing', path: 'billing', icon: ReceiptText },
  { id: 'Virtual Reality', label: 'Virtual Reality', path: 'virtual-reality', icon: Scan },
  { id: 'RTL', label: 'RTL', path: 'rtl', icon: FileInput },
  { id: 'Notifications', label: 'Notifications', path: 'notifications', icon: BellRing },
];

export const ACCOUNT_PAGES = [
  { id: 'Profile', label: 'Profile', path: 'profile', icon: User },
  { id: 'Sign In', label: 'Sign In', path: 'sign-in', icon: LogIn },
  { id: 'Sign Up', label: 'Sign Up', path: 'sign-up', icon: UserPlus },
];

export const ALL_PAGES = [...MAIN_PAGES, ...ACCOUNT_PAGES];
export const AUTH_PAGES = ['Sign In', 'Sign Up'];
export const DEFAULT_PAGE = 'Dashboard';

export const pageFromHash = (hash) => {
  const path = hash.replace(/^#\/?/, '').toLowerCase();
  return ALL_PAGES.find((p) => p.path === path)?.id ?? DEFAULT_PAGE;
};

export const hashFor = (id) => `#/${ALL_PAGES.find((p) => p.id === id)?.path ?? 'dashboard'}`;

export const labelFor = (id) => ALL_PAGES.find((p) => p.id === id)?.label ?? id;
