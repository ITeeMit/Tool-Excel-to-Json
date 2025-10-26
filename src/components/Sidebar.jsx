import { Settings, X, CheckSquare, AlignLeft } from 'lucide-react';
import { useApp } from '../contexts/AppContext';

const Sidebar = () => {
  const { sidebarOpen, setSidebarOpen, options, updateOptions } = useApp();

  const handleToggle = (key) => {
    updateOptions({ [key]: !options[key] });
  };

  return (
    <>
      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed lg:static inset-y-0 left-0 z-50 w-72 bg-white border-r border-gray-200
          transform transition-transform duration-300 ease-in-out
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
          flex flex-col
        `}
      >
        {/* Sidebar Header */}
        <div className="p-4 border-b border-gray-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Settings className="w-5 h-5 text-primary-600" />
            <h2 className="text-lg font-semibold text-gray-900">Settings</h2>
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-1 rounded-lg hover:bg-gray-100"
            aria-label="Close sidebar"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* Settings Content */}
        <div className="flex-1 overflow-y-auto p-4 space-y-6">
          {/* Data Processing Options */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-3 flex items-center gap-2">
              <CheckSquare className="w-4 h-4 text-primary-600" />
              Data Processing
            </h3>
            <div className="space-y-3">
              <label className="flex items-center gap-3 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={options.trimWhitespace}
                  onChange={() => handleToggle('trimWhitespace')}
                  className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-2 focus:ring-primary-500"
                />
                <div>
                  <p className="text-sm font-medium text-gray-700 group-hover:text-gray-900">
                    Trim Whitespace
                  </p>
                  <p className="text-xs text-gray-500">
                    Remove leading/trailing spaces
                  </p>
                </div>
              </label>

              <label className="flex items-center gap-3 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={options.includeEmptyRows}
                  onChange={() => handleToggle('includeEmptyRows')}
                  className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-2 focus:ring-primary-500"
                />
                <div>
                  <p className="text-sm font-medium text-gray-700 group-hover:text-gray-900">
                    Include Empty Rows
                  </p>
                  <p className="text-xs text-gray-500">
                    Keep rows with no data
                  </p>
                </div>
              </label>
            </div>
          </div>

          {/* JSON Format Options */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-3 flex items-center gap-2">
              <AlignLeft className="w-4 h-4 text-primary-600" />
              JSON Format
            </h3>
            <div className="space-y-3">
              <label className="flex items-center gap-3 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={options.includeSheetName}
                  onChange={() => handleToggle('includeSheetName')}
                  className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-2 focus:ring-primary-500"
                />
                <div>
                  <p className="text-sm font-medium text-gray-700 group-hover:text-gray-900">
                    Include Sheet Names
                  </p>
                  <p className="text-xs text-gray-500">
                    Add sheet name to output
                  </p>
                </div>
              </label>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Output Format
                </label>
                <div className="space-y-2">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      checked={options.arrayFormat}
                      onChange={() => updateOptions({ arrayFormat: true })}
                      className="w-4 h-4 text-primary-600 border-gray-300 focus:ring-2 focus:ring-primary-500"
                    />
                    <div>
                      <p className="text-sm text-gray-700">Array Format</p>
                      <p className="text-xs text-gray-500">[{'{'}...{'}'}, {'{'}...{'}'}]</p>
                    </div>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      checked={!options.arrayFormat}
                      onChange={() => updateOptions({ arrayFormat: false })}
                      className="w-4 h-4 text-primary-600 border-gray-300 focus:ring-2 focus:ring-primary-500"
                    />
                    <div>
                      <p className="text-sm text-gray-700">Object Format</p>
                      <p className="text-xs text-gray-500">{'{'}sheet: [...]{'}'}  </p>
                    </div>
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Date Format
                </label>
                <select
                  value={options.dateFormat}
                  onChange={(e) => updateOptions({ dateFormat: e.target.value })}
                  className="w-full input-field text-sm"
                >
                  <option value="ISO">ISO (YYYY-MM-DD)</option>
                  <option value="US">US (MM/DD/YYYY)</option>
                </select>
              </div>
            </div>
          </div>

          {/* Info Section */}
          <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-xs text-blue-800 font-medium mb-1">
              Privacy First
            </p>
            <p className="text-xs text-blue-700">
              All processing happens locally in your browser. Your data never leaves your device.
            </p>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
