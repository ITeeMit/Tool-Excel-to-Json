import { Menu, Download, RefreshCw, FileSpreadsheet } from 'lucide-react';
import { useApp } from '../contexts/AppContext';

const Header = () => {
  const { sidebarOpen, setSidebarOpen, reset, file } = useApp();

  return (
    <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
      <div className="px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 rounded-lg hover:bg-gray-100 transition-colors lg:hidden"
            aria-label="Toggle sidebar"
          >
            <Menu className="w-5 h-5 text-gray-700" />
          </button>

          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
              <FileSpreadsheet className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-gray-900">
                Excel to JSON
              </h1>
              <p className="text-xs text-gray-500 hidden sm:block">
                High-performance converter
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {file && (
            <button
              onClick={reset}
              className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
              aria-label="Reset application"
            >
              <RefreshCw className="w-4 h-4" />
              <span className="hidden sm:inline">Reset</span>
            </button>
          )}

          <div className="flex items-center gap-1 px-3 py-1.5 bg-green-100 text-green-700 rounded-lg text-xs font-medium">
            <Download className="w-3 h-3" />
            <span>PWA Ready</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
