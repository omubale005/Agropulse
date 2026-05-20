'use client';

import { useState, useEffect, createContext, useContext } from 'react';
import { CheckCircle, AlertCircle, X, Info } from 'lucide-react';

type ToastType = 'success' | 'error' | 'info';

interface Toast {
  id: number;
  message: string;
  type: ToastType;
}

interface ToastContextType {
  showToast: (message: string, type?: ToastType) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const showToast = (message: string, type: ToastType = 'info') => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div style={{ 
        position: 'fixed', 
        bottom: '2rem', 
        right: '2rem', 
        display: 'flex', 
        flexDirection: 'column', 
        gap: '0.8rem',
        zIndex: 100 
      }}>
        {toasts.map((toast) => (
          <div key={toast.id} className="glass" style={{ 
            padding: '1rem 1.5rem', 
            borderRadius: '12px', 
            display: 'flex', 
            alignItems: 'center', 
            gap: '0.8rem',
            boxShadow: 'var(--shadow-lg)',
            minWidth: '280px',
            animation: 'slideIn 0.3s ease-out',
            borderLeft: `4px solid ${
              toast.type === 'success' ? 'var(--success)' : 
              toast.type === 'error' ? 'var(--error)' : 
              'var(--primary)'
            }`
          }}>
            {toast.type === 'success' && <CheckCircle color="var(--success)" size={20} />}
            {toast.type === 'error' && <AlertCircle color="var(--error)" size={20} />}
            {toast.type === 'info' && <Info color="var(--primary)" size={20} />}
            
            <span style={{ fontSize: '0.9rem', fontWeight: '500', flex: 1 }}>{toast.message}</span>
            
            <button onClick={() => setToasts(t => t.filter(x => x.id !== toast.id))}>
              <X size={16} color="var(--text-muted)" />
            </button>
          </div>
        ))}
      </div>
      <style jsx>{`
        @keyframes slideIn {
          from { transform: translateX(100%); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
      `}</style>
    </ToastContext.Provider>
  );
}

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) throw new Error('useToast must be used within ToastProvider');
  return context;
};
