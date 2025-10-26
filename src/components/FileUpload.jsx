import { useState, useCallback } from 'react';
import { Upload, FileSpreadsheet, AlertCircle, Loader2 } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { parseExcelFile, validateExcelFile, getSheetNames } from '../utils/excelParser';
import { formatFileSize } from '../utils/downloadHelper';

const FileUpload = () => {
  const {
    setFile,
    setWorkbook,
    setSheets,
    setSelectedSheets,
    setError,
    setIsProcessing,
    file,
  } = useApp();

  const [isDragging, setIsDragging] = useState(false);

  const handleFile = useCallback(async (selectedFile) => {
    if (!selectedFile) return;

    // Validate file
    const validation = validateExcelFile(selectedFile);
    if (!validation.valid) {
      setError(validation.error);
      return;
    }

    setError(null);
    setIsProcessing(true);

    try {
      // Parse Excel file
      const wb = await parseExcelFile(selectedFile);
      const sheetNames = getSheetNames(wb);

      if (sheetNames.length === 0) {
        throw new Error('No sheets found in the Excel file');
      }

      setFile(selectedFile);
      setWorkbook(wb);
      setSheets(sheetNames);
      setSelectedSheets([sheetNames[0]]); // Select first sheet by default
    } catch (error) {
      setError(error.message);
      setFile(null);
      setWorkbook(null);
      setSheets([]);
    } finally {
      setIsProcessing(false);
    }
  }, [setFile, setWorkbook, setSheets, setSelectedSheets, setError, setIsProcessing]);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    setIsDragging(false);

    const droppedFile = e.dataTransfer.files[0];
    handleFile(droppedFile);
  }, [handleFile]);

  const handleDragOver = useCallback((e) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleFileInput = useCallback((e) => {
    const selectedFile = e.target.files[0];
    handleFile(selectedFile);
  }, [handleFile]);

  if (file) {
    return (
      <div className="card">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
            <FileSpreadsheet className="w-6 h-6 text-green-600" />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-gray-900 mb-1 truncate">
              {file.name}
            </h3>
            <p className="text-sm text-gray-500">
              {formatFileSize(file.size)} • Uploaded successfully
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="card">
      <div
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        className={`
          border-2 border-dashed rounded-lg p-8 text-center transition-all
          ${isDragging
            ? 'border-primary-500 bg-primary-50'
            : 'border-gray-300 hover:border-primary-400 hover:bg-gray-50'
          }
        `}
      >
        <div className="flex flex-col items-center gap-4">
          <div className={`
            w-16 h-16 rounded-full flex items-center justify-center transition-colors
            ${isDragging ? 'bg-primary-100' : 'bg-gray-100'}
          `}>
            <Upload className={`w-8 h-8 ${isDragging ? 'text-primary-600' : 'text-gray-400'}`} />
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-1">
              Upload Excel File
            </h3>
            <p className="text-sm text-gray-500 mb-4">
              Drag and drop your file here, or click to browse
            </p>

            <label className="btn-primary cursor-pointer inline-block">
              <input
                type="file"
                accept=".xlsx,.xls,.xlsm"
                onChange={handleFileInput}
                className="hidden"
              />
              Choose File
            </label>
          </div>

          <div className="text-xs text-gray-500">
            Supported formats: .xlsx, .xls • Max size: 50MB
          </div>
        </div>
      </div>
    </div>
  );
};

export default FileUpload;
