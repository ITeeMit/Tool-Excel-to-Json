/**
 * Download JSON data as a file
 * @param {Object|Array} data - JSON data to download
 * @param {string} filename - Name of the file
 */
export const downloadJson = (data, filename = 'converted-data.json') => {
  try {
    const jsonString = JSON.stringify(data, null, 2);
    const blob = new Blob([jsonString], { type: 'application/json' });
    const url = URL.createObjectURL(blob);

    const link = document.createElement('a');
    link.href = url;
    link.download = filename.endsWith('.json') ? filename : `${filename}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    // Clean up URL
    setTimeout(() => URL.revokeObjectURL(url), 100);

    return true;
  } catch (error) {
    console.error('Download failed:', error);
    return false;
  }
};

/**
 * Copy JSON to clipboard
 * @param {Object|Array} data - JSON data to copy
 * @returns {Promise<boolean>} Success status
 */
export const copyToClipboard = async (data) => {
  try {
    const jsonString = JSON.stringify(data, null, 2);
    await navigator.clipboard.writeText(jsonString);
    return true;
  } catch (error) {
    console.error('Copy to clipboard failed:', error);
    return false;
  }
};

/**
 * Format file size
 * @param {number} bytes - File size in bytes
 * @returns {string} Formatted file size
 */
export const formatFileSize = (bytes) => {
  if (bytes === 0) return '0 Bytes';

  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));

  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`;
};

/**
 * Generate filename from original file
 * @param {string} originalFilename - Original Excel filename
 * @returns {string} JSON filename
 */
export const generateJsonFilename = (originalFilename) => {
  if (!originalFilename) return 'converted-data.json';

  const nameWithoutExt = originalFilename.replace(/\.(xlsx|xls|xlsm)$/i, '');
  return `${nameWithoutExt}.json`;
};
