'use client';

import { XCircle, AlertTriangle, Info } from 'lucide-react';
import { useState } from 'react';

interface ErrorAlertProps {
  message: string;
  type?: 'error' | 'warning' | 'info';
  onDismiss?: () => void;
  autoDismiss?: boolean;
  dismissAfter?: number; // milliseconds
}

export default function ErrorAlert({
  message,
  type = 'error',
  onDismiss,
  autoDismiss = false,
  dismissAfter = 5000,
}: ErrorAlertProps) {
  const [isVisible, setIsVisible] = useState(true);

  const handleDismiss = () => {
    setIsVisible(false);
    onDismiss?.();
  };

  if (autoDismiss) {
    setTimeout(() => {
      handleDismiss();
    }, dismissAfter);
  }

  if (!isVisible) return null;

  const styles = {
    error: {
      bg: 'bg-red-50',
      border: 'border-red-200',
      text: 'text-red-800',
      icon: <XCircle className="w-5 h-5 text-red-500" />,
    },
    warning: {
      bg: 'bg-yellow-50',
      border: 'border-yellow-200',
      text: 'text-yellow-800',
      icon: <AlertTriangle className="w-5 h-5 text-yellow-500" />,
    },
    info: {
      bg: 'bg-blue-50',
      border: 'border-blue-200',
      text: 'text-blue-800',
      icon: <Info className="w-5 h-5 text-blue-500" />,
    },
  };

  const style = styles[type];

  return (
    <div className={`${style.bg} border ${style.border} rounded-lg p-4 mb-4`}>
      <div className="flex items-start">
        <div className="flex-shrink-0 mr-3">
          {style.icon}
        </div>
        <div className="flex-1">
          <p className={`text-sm ${style.text}`}>
            {message}
          </p>
        </div>
        {onDismiss && (
          <button
            type="button"
            onClick={handleDismiss}
            className="ml-3 flex-shrink-0"
          >
            <span className="sr-only">Dismiss</span>
            <XCircle className="w-5 h-5 text-gray-400 hover:text-gray-600" />
          </button>
        )}
      </div>
    </div>
  );
}