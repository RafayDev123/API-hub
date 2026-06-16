import { Loader, AlertCircle } from 'lucide-react';

export const LoadingSpinner = ({ isDark = false }) => (
  <div className="loading-spinner">
    <Loader className="spinner" size={40} />
    <p className="loading-text">Loading...</p>
  </div>
);

export const ErrorMessage = ({ error, isDark = false }) => (
  <div className="error-container">
    <AlertCircle size={24} />
    <div>
      <h3 className="error-title">Error loading data</h3>
      <p className="error-message">{error?.message || 'An unexpected error occurred'}</p>
    </div>
  </div>
);

export const EmptyState = ({ message, isDark = false }) => (
  <div className="empty-state">
    <p>{message}</p>
  </div>
);
