import { AppProvider } from './contexts/AppContext';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import FileUpload from './components/FileUpload';
import SheetSelector from './components/SheetSelector';
import DataPreview from './components/DataPreview';
import JsonOutput from './components/JsonOutput';
import ErrorAlert from './components/ErrorAlert';
import LoadingSpinner from './components/LoadingSpinner';

function App() {
  return (
    <AppProvider>
      <div className="min-h-screen flex flex-col bg-gray-50">
        <Header />

        <div className="flex flex-1 overflow-hidden">
          <Sidebar />

          <main className="flex-1 overflow-y-auto">
            <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8 space-y-6">
              {/* Error Alert */}
              <ErrorAlert />

              {/* File Upload */}
              <FileUpload />

              {/* Sheet Selector */}
              <SheetSelector />

              {/* Data Preview */}
              <DataPreview />

              {/* JSON Output */}
              <JsonOutput />

              {/* Footer Info */}
              <div className="card bg-gradient-to-r from-primary-50 to-blue-50 border-primary-200">
                <div className="flex items-start gap-4">
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 mb-2">
                      About This PWA
                    </h3>
                    <p className="text-sm text-gray-700 mb-3">
                      Excel to JSON Converter is a Progressive Web Application that converts
                      Excel files to JSON format entirely in your browser. All processing
                      happens locally, ensuring your data privacy.
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <span className="px-3 py-1 bg-white text-xs font-medium text-gray-700 rounded-full border border-gray-200">
                        Offline Ready
                      </span>
                      <span className="px-3 py-1 bg-white text-xs font-medium text-gray-700 rounded-full border border-gray-200">
                        Privacy First
                      </span>
                      <span className="px-3 py-1 bg-white text-xs font-medium text-gray-700 rounded-full border border-gray-200">
                        Fast Processing
                      </span>
                      <span className="px-3 py-1 bg-white text-xs font-medium text-gray-700 rounded-full border border-gray-200">
                        No Server Upload
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </main>
        </div>

        <LoadingSpinner />
      </div>
    </AppProvider>
  );
}

export default App;
