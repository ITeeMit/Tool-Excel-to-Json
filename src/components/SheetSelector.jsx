import { CheckCircle2, Circle } from 'lucide-react';
import { useApp } from '../contexts/AppContext';

const SheetSelector = () => {
  const { sheets, selectedSheets, setSelectedSheets, file } = useApp();

  if (!file || sheets.length === 0) {
    return null;
  }

  const toggleSheet = (sheetName) => {
    setSelectedSheets(prev => {
      if (prev.includes(sheetName)) {
        // Don't allow deselecting if it's the only selected sheet
        if (prev.length === 1) return prev;
        return prev.filter(name => name !== sheetName);
      } else {
        return [...prev, sheetName];
      }
    });
  };

  const selectAll = () => {
    setSelectedSheets(sheets);
  };

  const deselectAll = () => {
    // Keep at least one sheet selected
    setSelectedSheets([sheets[0]]);
  };

  const allSelected = selectedSheets.length === sheets.length;

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">
          Select Sheets
        </h3>
        <div className="flex gap-2">
          <button
            onClick={selectAll}
            disabled={allSelected}
            className="text-sm text-primary-600 hover:text-primary-700 font-medium disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Select All
          </button>
          <span className="text-gray-300">|</span>
          <button
            onClick={deselectAll}
            disabled={selectedSheets.length === 1}
            className="text-sm text-gray-600 hover:text-gray-700 font-medium disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Deselect All
          </button>
        </div>
      </div>

      <div className="space-y-2">
        {sheets.map((sheetName, index) => {
          const isSelected = selectedSheets.includes(sheetName);
          return (
            <button
              key={index}
              onClick={() => toggleSheet(sheetName)}
              className={`
                w-full flex items-center gap-3 p-3 rounded-lg border-2 transition-all
                ${isSelected
                  ? 'border-primary-500 bg-primary-50'
                  : 'border-gray-200 hover:border-gray-300 bg-white'
                }
              `}
            >
              {isSelected ? (
                <CheckCircle2 className="w-5 h-5 text-primary-600 flex-shrink-0" />
              ) : (
                <Circle className="w-5 h-5 text-gray-400 flex-shrink-0" />
              )}
              <span className={`
                font-medium text-left flex-1
                ${isSelected ? 'text-primary-900' : 'text-gray-700'}
              `}>
                {sheetName}
              </span>
              {isSelected && (
                <span className="text-xs font-medium text-primary-600 bg-primary-100 px-2 py-1 rounded">
                  Selected
                </span>
              )}
            </button>
          );
        })}
      </div>

      <div className="mt-4 p-3 bg-gray-50 rounded-lg">
        <p className="text-sm text-gray-600">
          <span className="font-semibold">{selectedSheets.length}</span> of{' '}
          <span className="font-semibold">{sheets.length}</span> sheet(s) selected
        </p>
      </div>
    </div>
  );
};

export default SheetSelector;
