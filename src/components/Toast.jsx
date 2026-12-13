import React, { useEffect } from 'react';
import { useAppContext } from '../context/AppContext';

export default function Toast() {
  const { toast, hideToast } = useAppContext();
  const message = toast.message;
  const type = toast.type || 'success';

  useEffect(() => {
    if (!message) return;

    const timer = setTimeout(() => {
      hideToast();
    }, 3500);

    return () => clearTimeout(timer);
  }, [message, hideToast]);

  if (!message) return null;

  const getIcon = () => {
    if (type === 'success') return '✓';
    if (type === 'warning') return '⚠️';
    if (type === 'error') return '✕';
    return 'ℹ️';
  };

  return (
    <aside className={`toast-notification toast-${type}`} role="status" aria-live="polite">
      <span className="toast-icon" aria-hidden="true">{getIcon()}</span>
      <span className="toast-message">{message}</span>
      <button
        type="button"
        className="toast-close-btn"
        onClick={hideToast}
        aria-label="Close notification"
      >
        &times;
      </button>
    </aside>
  );
}
