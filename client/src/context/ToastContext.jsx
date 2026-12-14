import { createContext, useCallback, useState } from "react";
import ToastStack from "../components/ui/ToastStack.jsx";

export const ToastContext = createContext(() => {});

// Gives any component a `toast(message, type)` function; type is "success" or "error"
export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const dismiss = useCallback((id) => {
    setToasts((list) => list.map((t) => (t.id === id ? { ...t, leaving: true } : t)));
    setTimeout(() => setToasts((list) => list.filter((t) => t.id !== id)), 160);
  }, []);

  const toast = useCallback(
    (message, type = "success") => {
      const id = crypto.randomUUID();
      const duration = type === "error" ? 6000 : 3200;
      setToasts((list) => [...list.slice(-3), { id, message, type, duration }]);
      setTimeout(() => dismiss(id), duration);
    },
    [dismiss],
  );

  return (
    <ToastContext.Provider value={toast}>
      {children}
      <ToastStack toasts={toasts} onDismiss={dismiss} />
    </ToastContext.Provider>
  );
}
