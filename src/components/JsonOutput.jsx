import { useState, useEffect } from 'react';
import { Download, Copy, Check, FileJson, Sparkles } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { convertToJson } from '../utils/excelParser';
import { downloadJson, copyToClipboard, generateJsonFilename } from '../utils/downloadHelper';

const JsonOutput = () => {
  const {
    workbook,
    selectedSheets,
    options,
    file,
    setJsonData,
    jsonData,
    setError,
  } = useApp();

  const [copied, setCopied] = useState(false);
  const [showFullJson, setShowFullJson] = useState(false);

  useEffect(() => {
    if (workbook && selectedSheets.length > 0) {
      try {
        const json = convertToJson(workbook, selectedSheets, options);
        setJsonData(json);
        setError(null);
      } catch (error) {
        setError(`Conversion error: ${error.message}`);
        setJsonData(null);
      }
    } else {
      setJsonData(null);
    }
  }, [workbook, selectedSheets, options, setJsonData, setError]);

  const handleDownload = () => {
    if (jsonData) {
      const filename = generateJsonFilename(file?.name);
      const success = downloadJson(jsonData, filename);
      if (!success) {
        setError('Failed to download JSON file');
      }
    }
  };

  const handleCopy = async () => {
    if (jsonData) {
      const success = await copyToClipboard(jsonData);
      if (success) {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } else {
        setError('Failed to copy to clipboard');
      }
    }
  };

  if (!file || !jsonData) {
    return null;
  }

  const jsonString = JSON.stringify(jsonData, null, 2);
  const jsonPreview = jsonString.length > 1000 && !showFullJson
    ? jsonString.substring(0, 1000) + '\n...'
    : jsonString;

  const jsonSize = new Blob([jsonString]).size;
  const formatSize = (bytes) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(2)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <FileJson className="w-5 h-5 text-primary-600" />
          <h3 className="text-lg font-semibold text-gray-900">
            JSON Output
          </h3>
          <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full flex items-center gap-1">
            <Sparkles className="w-3 h-3" />
            Ready
          </span>
        </div>

        <div className="flex gap-2">
          <button
            onClick={handleCopy}
            className="btn-secondary flex items-center gap-2"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-green-600" />
                <span className="text-green-600">Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                <span>Copy</span>
              </>
            )}
          </button>

          <button
            onClick={handleDownload}
            className="btn-primary flex items-center gap-2"
          >
            <Download className="w-4 h-4" />
            <span>Download</span>
          </button>
        </div>
      </div>

      {/* JSON Preview */}
      <div className="bg-gray-900 rounded-lg overflow-hidden">
        <div className="bg-gray-800 px-4 py-2 flex items-center justify-between border-b border-gray-700">
          <div className="flex items-center gap-2">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
            </div>
            <span className="text-xs text-gray-400 ml-2">
              {generateJsonFilename(file?.name)}
            </span>
          </div>
          <span className="text-xs text-gray-400">
            {formatSize(jsonSize)}
          </span>
        </div>

        <div className="p-4 overflow-x-auto max-h-96 overflow-y-auto">
          <pre className="text-sm text-gray-100 font-mono">
            <code>{jsonPreview}</code>
          </pre>
        </div>

        {jsonString.length > 1000 && (
          <div className="bg-gray-800 px-4 py-2 border-t border-gray-700">
            <button
              onClick={() => setShowFullJson(!showFullJson)}
              className="text-xs text-primary-400 hover:text-primary-300 font-medium"
            >
              {showFullJson ? 'Show Less' : 'Show Full JSON'}
            </button>
          </div>
        )}
      </div>

      {/* Stats */}
      <div className="mt-4 grid grid-cols-2 gap-4">
        <div className="p-3 bg-gray-50 rounded-lg">
          <p className="text-xs text-gray-500 mb-1">Sheets Converted</p>
          <p className="text-lg font-semibold text-gray-900">
            {selectedSheets.length}
          </p>
        </div>
        <div className="p-3 bg-gray-50 rounded-lg">
          <p className="text-xs text-gray-500 mb-1">Output Size</p>
          <p className="text-lg font-semibold text-gray-900">
            {formatSize(jsonSize)}
          </p>
        </div>
      </div>
    </div>
  );
};

export default JsonOutput;
