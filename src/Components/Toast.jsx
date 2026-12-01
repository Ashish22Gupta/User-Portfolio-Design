import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { CheckCircle, Info, AlertTriangle, XCircle, X } from 'lucide-react';

const ToastContext = createContext({ notify: () => {}, notifyDemo: () => {} });

export const useToast = () => useContext(ToastContext);

const ICONS = {
  success: CheckCircle,
  info: Info,
  warning: AlertTriangle,
  error: XCircle,
};

const STYLES = {
  success: { box: 'bg-green-50 text-green-800 border-green-200', icon: 'text-green-500' },
  info: { box: 'bg-blue-50 text-blue-800 border-blue-200', icon: 'text-blue-500' },
  warning: { box: 'bg-yellow-50 text-yellow-800 border-yellow-200', icon: 'text-yellow-500' },
  error: { box: 'bg-red-50 text-red-800 border-red-200', icon: 'text-red-500' },
};

const DURATION_MS = 4500;

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);
  const timers = useRef(new Map());

  const dismiss = useCallback((id) => {
    clearTimeout(timers.current.get(id));
    timers.current.delete(id);
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const notify = useCallback(
    (message, type = 'info', title) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
      setToasts((prev) => [...prev.slice(-3), { id, type, message, title }]);
      timers.current.set(id, setTimeout(() => dismiss(id), DURATION_MS));
    },
    [dismiss]
  );

  const notifyDemo = useCallback(
    (message = 'This is a demo, so this action is not connected to real data.') =>
      notify(message, 'info', 'Demo'),
    [notify]
  );

  useEffect(() => {
    const pending = timers.current;
    return () => {
      pending.forEach(clearTimeout);
      pending.clear();
    };
  }, []);

  const value = useMemo(() => ({ notify, notifyDemo }), [notify, notifyDemo]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div
        className="fixed bottom-4 end-4 start-4 sm:start-auto z-[60] space-y-3 pointer-events-none"
        role="status"
        aria-live="polite"
      >
        {toasts.map((toast) => {
          const Icon = ICONS[toast.type] || Info;
          const style = STYLES[toast.type] || STYLES.info;
          return (
            <div
              key={toast.id}
              className={`pointer-events-auto flex items-start p-4 rounded-lg shadow-lg border sm:max-w-xs sm:ms-auto ${style.box}`}
            >
              <Icon className={`h-5 w-5 mt-0.5 me-3 flex-shrink-0 ${style.icon}`} />
              <div className="flex-1 min-w-0">
                {toast.title && <h4 className="font-medium">{toast.title}</h4>}
                <p className="text-sm">{toast.message}</p>
              </div>
              <button
                type="button"
                onClick={() => dismiss(toast.id)}
                aria-label="Dismiss notification"
                className="ms-3 text-gray-400 hover:text-gray-600 active:text-gray-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
};
