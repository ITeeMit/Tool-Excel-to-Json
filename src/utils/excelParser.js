import * as XLSX from 'xlsx';

/**
 * Parse Excel file to workbook
 * @param {File} file - Excel file to parse
 * @returns {Promise<Object>} Workbook object
 */
export const parseExcelFile = async (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target.result);
        const workbook = XLSX.read(data, {
          type: 'array',
          cellDates: true,
          cellStyles: true,
        });
        resolve(workbook);
      } catch (error) {
        reject(new Error(`Failed to parse Excel file: ${error.message}`));
      }
    };

    reader.onerror = () => {
      reject(new Error('Failed to read file'));
    };

    reader.readAsArrayBuffer(file);
  });
};

/**
 * Get sheet names from workbook
 * @param {Object} workbook - XLSX workbook object
 * @returns {Array<string>} Array of sheet names
 */
export const getSheetNames = (workbook) => {
  if (!workbook || !workbook.SheetNames) {
    return [];
  }
  return workbook.SheetNames;
};

/**
 * Convert sheet to JSON with options
 * @param {Object} workbook - XLSX workbook object
 * @param {string} sheetName - Name of the sheet to convert
 * @param {Object} options - Conversion options
 * @returns {Array<Object>} JSON data
 */
export const sheetToJson = (workbook, sheetName, options = {}) => {
  const {
    includeEmptyRows = false,
    trimWhitespace = true,
    headerRow = 1,
    dateFormat = 'ISO',
  } = options;

  const sheet = workbook.Sheets[sheetName];
  if (!sheet) {
    throw new Error(`Sheet "${sheetName}" not found`);
  }

  // Convert to JSON with header row
  const jsonData = XLSX.utils.sheet_to_json(sheet, {
    header: headerRow,
    defval: includeEmptyRows ? '' : undefined,
    raw: false,
    dateNF: dateFormat === 'ISO' ? 'yyyy-mm-dd' : 'mm/dd/yyyy',
  });

  // Trim whitespace if needed
  if (trimWhitespace) {
    return jsonData.map(row => {
      const trimmedRow = {};
      Object.keys(row).forEach(key => {
        const trimmedKey = typeof key === 'string' ? key.trim() : key;
        const value = row[key];
        trimmedRow[trimmedKey] = typeof value === 'string' ? value.trim() : value;
      });
      return trimmedRow;
    });
  }

  return jsonData;
};

/**
 * Get preview data from sheet (first 10 rows)
 * @param {Object} workbook - XLSX workbook object
 * @param {string} sheetName - Name of the sheet
 * @returns {Object} Preview data with headers and rows
 */
export const getSheetPreview = (workbook, sheetName, maxRows = 10) => {
  const sheet = workbook.Sheets[sheetName];
  if (!sheet) {
    return null;
  }

  const range = XLSX.utils.decode_range(sheet['!ref']);
  const headers = [];
  const rows = [];

  // Get headers
  for (let col = range.s.c; col <= range.e.c; col++) {
    const cellAddress = XLSX.utils.encode_cell({ r: range.s.r, c: col });
    const cell = sheet[cellAddress];
    headers.push(cell ? String(cell.v) : `Column ${col + 1}`);
  }

  // Get data rows (limited to maxRows)
  const rowLimit = Math.min(range.s.r + maxRows, range.e.r + 1);
  for (let row = range.s.r + 1; row < rowLimit; row++) {
    const rowData = [];
    for (let col = range.s.c; col <= range.e.c; col++) {
      const cellAddress = XLSX.utils.encode_cell({ r: row, c: col });
      const cell = sheet[cellAddress];
      rowData.push(cell ? String(cell.v) : '');
    }
    rows.push(rowData);
  }

  return {
    headers,
    rows,
    totalRows: range.e.r - range.s.r,
  };
};

/**
 * Convert multiple sheets to JSON
 * @param {Object} workbook - XLSX workbook object
 * @param {Array<string>} sheetNames - Array of sheet names to convert
 * @param {Object} options - Conversion options
 * @returns {Object|Array} JSON data
 */
export const convertToJson = (workbook, sheetNames, options = {}) => {
  const { arrayFormat = true, includeSheetName = true } = options;

  if (arrayFormat) {
    // Return array of objects with sheet data
    return sheetNames.map(sheetName => {
      const data = sheetToJson(workbook, sheetName, options);
      return includeSheetName
        ? { sheetName, data }
        : data;
    });
  } else {
    // Return object with sheet names as keys
    const result = {};
    sheetNames.forEach(sheetName => {
      result[sheetName] = sheetToJson(workbook, sheetName, options);
    });
    return result;
  }
};

/**
 * Validate Excel file
 * @param {File} file - File to validate
 * @returns {Object} Validation result
 */
export const validateExcelFile = (file) => {
  const maxSize = 50 * 1024 * 1024; // 50MB
  const validTypes = [
    'application/vnd.ms-excel',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    'application/vnd.ms-excel.sheet.macroEnabled.12',
  ];

  const validExtensions = ['.xlsx', '.xls', '.xlsm'];

  if (!file) {
    return { valid: false, error: 'No file provided' };
  }

  if (file.size > maxSize) {
    return { valid: false, error: 'File size exceeds 50MB limit' };
  }

  const fileName = file.name.toLowerCase();
  const hasValidExtension = validExtensions.some(ext => fileName.endsWith(ext));

  if (!hasValidExtension && !validTypes.includes(file.type)) {
    return { valid: false, error: 'Invalid file type. Please upload .xlsx or .xls file' };
  }

  return { valid: true };
};
