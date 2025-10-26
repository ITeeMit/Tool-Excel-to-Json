import { AlertCircle, X } from 'lucide-react';
import { useApp } from '../contexts/AppContext';

const ErrorAlert = () => {
  const { error, clearError } = useApp();

  if (!error) return null;

  return (
    <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-start gap-3">
      <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
      <div className="flex-1 min-w-0">
        <h4 className="text-sm font-semibold text-red-900 mb-1">
          Error
        </h4>
        <p className="text-sm text-red-700">
          {error}
        </p>
      </div>
      <button
        onClick={clearError}
        className="p-1 rounded-lg hover:bg-red-100 transition-colors flex-shrink-0"
        aria-label="Dismiss error"
      >
        <X className="w-4 h-4 text-red-600" />
      </button>
    </div>
  );
};

export default ErrorAlert;
