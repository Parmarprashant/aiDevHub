import React from 'react';

export const LoadingSkeleton: React.FC<{ lines?: number }> = ({ lines = 3 }) => {
  return (
    <div className="space-y-4">
      {Array.from({ length: lines }).map((_, i) => (
        <div
          key={i}
          className="h-4 bg-secondary/50 rounded animate-pulse"
          style={{
            width: `${Math.random() * 30 + 70}%`,
          }}
        />
      ))}
    </div>
  );
};

interface ToastProps {
  message: string;
  type?: 'success' | 'error' | 'info';
}

export const Toast: React.FC<ToastProps> = ({ message, type = 'info' }) => {
  const colors = {
    success: 'bg-green-500/20 border-green-500 text-green-100',
    error: 'bg-red-500/20 border-red-500 text-red-100',
    info: 'bg-blue-500/20 border-blue-500 text-blue-100',
  };

  return (
    <div className={`fixed bottom-4 right-4 p-4 rounded-lg border ${colors[type]} animate-in fade-in slide-in-from-bottom-4`}>
      {message}
    </div>
  );
};

interface EmptyStateProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  action?: React.ReactNode;
}

export const EmptyState: React.FC<EmptyStateProps> = ({ icon, title, description, action }) => {
  return (
    <div className="flex flex-col items-center justify-center py-12 text-center">
      <div className="text-4xl mb-4 opacity-50">{icon}</div>
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-muted mb-4 max-w-sm">{description}</p>
      {action}
    </div>
  );
};

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

export const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 backdrop-blur-sm">
      <div className="glass-card w-full max-w-md mx-4">
        <div className="flex justify-between items-center mb-4 pb-4 border-b border-white/10">
          <h2 className="text-xl font-semibold">{title}</h2>
          <button onClick={onClose} className="text-muted hover:text-white transition-colors">
            ✕
          </button>
        </div>
        {children}
      </div>
    </div>
  );
};
