import { createContext, useContext, useState, useCallback } from 'react';

const AppContext = createContext();

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};

export const AppProvider = ({ children }) => {
  const [file, setFile] = useState(null);
  const [workbook, setWorkbook] = useState(null);
  const [sheets, setSheets] = useState([]);
  const [selectedSheets, setSelectedSheets] = useState([]);
  const [previewData, setPreviewData] = useState(null);
  const [jsonData, setJsonData] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  // Conversion options
  const [options, setOptions] = useState({
    includeEmptyRows: false,
    trimWhitespace: true,
    headerRow: 1,
    dateFormat: 'ISO',
    includeSheetName: true,
    arrayFormat: true, // true for array, false for object with sheet names
  });

  const updateOptions = useCallback((newOptions) => {
    setOptions(prev => ({ ...prev, ...newOptions }));
  }, []);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  const reset = useCallback(() => {
    setFile(null);
    setWorkbook(null);
    setSheets([]);
    setSelectedSheets([]);
    setPreviewData(null);
    setJsonData(null);
    setError(null);
  }, []);

  const value = {
    file,
    setFile,
    workbook,
    setWorkbook,
    sheets,
    setSheets,
    selectedSheets,
    setSelectedSheets,
    previewData,
    setPreviewData,
    jsonData,
    setJsonData,
    isProcessing,
    setIsProcessing,
    error,
    setError,
    clearError,
    options,
    updateOptions,
    reset,
    sidebarOpen,
    setSidebarOpen,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
