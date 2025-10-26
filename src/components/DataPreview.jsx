import { useEffect, useState } from 'react';
import { Eye, ChevronDown } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { getSheetPreview } from '../utils/excelParser';

const DataPreview = () => {
  const { workbook, selectedSheets, file } = useApp();
  const [activeSheet, setActiveSheet] = useState(null);
  const [previewData, setPreviewData] = useState(null);

  useEffect(() => {
    if (selectedSheets.length > 0 && !activeSheet) {
      setActiveSheet(selectedSheets[0]);
    }
  }, [selectedSheets, activeSheet]);

  useEffect(() => {
    if (workbook && activeSheet) {
      const preview = getSheetPreview(workbook, activeSheet);
      setPreviewData(preview);
    }
  }, [workbook, activeSheet]);

  if (!file || !workbook || selectedSheets.length === 0) {
    return null;
  }

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Eye className="w-5 h-5 text-primary-600" />
          <h3 className="text-lg font-semibold text-gray-900">
            Data Preview
          </h3>
        </div>

        {selectedSheets.length > 1 && (
          <div className="relative">
            <select
              value={activeSheet}
              onChange={(e) => setActiveSheet(e.target.value)}
              className="input-field text-sm pr-8 appearance-none cursor-pointer"
            >
              {selectedSheets.map((sheetName) => (
                <option key={sheetName} value={sheetName}>
                  {sheetName}
                </option>
              ))}
            </select>
            <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
          </div>
        )}
      </div>

      {previewData && (
        <>
          <div className="overflow-x-auto border border-gray-200 rounded-lg">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider bg-gray-100 sticky left-0 z-10">
                    #
                  </th>
                  {previewData.headers.map((header, index) => (
                    <th
                      key={index}
                      className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                    >
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {previewData.rows.map((row, rowIndex) => (
                  <tr key={rowIndex} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3 text-sm font-medium text-gray-500 bg-gray-50 sticky left-0">
                      {rowIndex + 1}
                    </td>
                    {row.map((cell, cellIndex) => (
                      <td
                        key={cellIndex}
                        className="px-4 py-3 text-sm text-gray-900 whitespace-nowrap"
                      >
                        {cell || <span className="text-gray-400 italic">empty</span>}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-3 flex items-center justify-between text-sm text-gray-500">
            <p>
              Showing first {previewData.rows.length} rows
            </p>
            <p>
              Total rows: <span className="font-semibold">{previewData.totalRows}</span>
            </p>
          </div>
        </>
      )}
    </div>
  );
};

export default DataPreview;
