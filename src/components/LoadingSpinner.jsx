import { Loader2 } from 'lucide-react';
import { useApp } from '../contexts/AppContext';

const LoadingSpinner = () => {
  const { isProcessing } = useApp();

  if (!isProcessing) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 flex flex-col items-center gap-4 shadow-xl">
        <Loader2 className="w-12 h-12 text-primary-600 animate-spin" />
        <p className="text-lg font-semibold text-gray-900">
          Processing Excel File...
        </p>
        <p className="text-sm text-gray-500">
          This may take a moment for large files
        </p>
      </div>
    </div>
  );
};

export default LoadingSpinner;
