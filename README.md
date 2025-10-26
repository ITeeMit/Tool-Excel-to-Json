# Excel to JSON Converter PWA

A high-performance Progressive Web Application (PWA) for converting Excel files (XLSX, XLS) to JSON format. Built with React, Tailwind CSS, and optimized for fast client-side data processing.

## Features

### Core Functionality
- **Excel File Upload**: Drag-and-drop or browse to upload Excel files
- **Multi-Sheet Support**: Select one or multiple sheets to convert
- **Data Preview**: Preview your data before conversion with a clean table view
- **Customizable JSON Output**: Multiple formatting options to suit your needs
- **Instant Download**: Download converted JSON files or copy to clipboard

### PWA Features
- **Offline Ready**: Works without internet connection after first visit
- **Installable**: Install on mobile and desktop devices
- **Fast Performance**: Optimized with service workers and caching
- **Responsive Design**: Works seamlessly on all screen sizes

### Privacy & Security
- **100% Client-Side Processing**: All data processing happens in your browser
- **No Server Upload**: Your files never leave your device
- **Complete Privacy**: No data collection or tracking

## Tech Stack

- **Framework**: React 18
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Excel Processing**: SheetJS (xlsx)
- **PWA**: Vite PWA Plugin with Workbox
- **Icons**: Lucide React

## Installation

### Prerequisites
- Node.js 16+ and npm

### Setup

1. Clone the repository:
```bash
git clone <repository-url>
cd Tool-Excel-to-Json
```

2. Install dependencies:
```bash
npm install
```

3. Start development server:
```bash
npm run dev
```

4. Build for production:
```bash
npm run build
```

5. Preview production build:
```bash
npm run preview
```

## Usage

### Converting Excel to JSON

1. **Upload File**: Click or drag-and-drop your Excel file (.xlsx, .xls)
2. **Select Sheets**: Choose which sheets to convert
3. **Configure Options**: Use the sidebar to customize:
   - Trim whitespace
   - Include/exclude empty rows
   - JSON format (array or object)
   - Date format
   - Include sheet names
4. **Preview Data**: Review your data in the preview table
5. **Download**: Click download button or copy to clipboard

### Configuration Options

#### Data Processing
- **Trim Whitespace**: Remove leading/trailing spaces from data
- **Include Empty Rows**: Keep or remove rows with no data

#### JSON Format
- **Array Format**: `[{...}, {...}]` - Array of objects
- **Object Format**: `{sheetName: [...]}` - Object with sheet names as keys
- **Include Sheet Names**: Add sheet name metadata to output
- **Date Format**: Choose between ISO (YYYY-MM-DD) or US (MM/DD/YYYY)

## Project Structure

```
Tool-Excel-to-Json/
├── public/                 # Static assets
│   ├── icon-192x192.png   # PWA icon (small)
│   ├── icon-512x512.png   # PWA icon (large)
│   └── robots.txt         # SEO robots file
├── src/
│   ├── components/        # React components
│   │   ├── Header.jsx            # App header with navigation
│   │   ├── Sidebar.jsx           # Settings sidebar
│   │   ├── FileUpload.jsx        # File upload component
│   │   ├── SheetSelector.jsx     # Sheet selection UI
│   │   ├── DataPreview.jsx       # Data preview table
│   │   ├── JsonOutput.jsx        # JSON output display
│   │   ├── ErrorAlert.jsx        # Error notification
│   │   └── LoadingSpinner.jsx    # Loading indicator
│   ├── contexts/          # React contexts
│   │   └── AppContext.jsx        # Global app state
│   ├── utils/             # Utility functions
│   │   ├── excelParser.js        # Excel parsing logic
│   │   └── downloadHelper.js     # Download utilities
│   ├── App.jsx            # Main app component
│   ├── main.jsx           # App entry point
│   └── index.css          # Global styles
├── index.html             # HTML template
├── vite.config.js         # Vite + PWA configuration
├── tailwind.config.js     # Tailwind configuration
└── package.json           # Dependencies
```

## PWA Configuration

The app is configured as a PWA with:
- **Service Worker**: Automatic caching of static assets
- **Offline Support**: Full functionality without internet
- **Install Prompts**: Native install experience on supported devices
- **Web App Manifest**: Defines app metadata and appearance

### Installing the PWA

#### Desktop (Chrome/Edge)
1. Visit the app in your browser
2. Look for the install icon in the address bar
3. Click "Install" to add to your desktop

#### Mobile (iOS Safari)
1. Open the app in Safari
2. Tap the Share button
3. Select "Add to Home Screen"

#### Mobile (Android Chrome)
1. Open the app in Chrome
2. Tap the menu (three dots)
3. Select "Install app" or "Add to Home screen"

## File Size Limits

- Maximum file size: 50MB
- Supported formats: .xlsx, .xls, .xlsm

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Android)

## Performance Optimization

- **Code Splitting**: Optimized bundle sizes
- **Lazy Loading**: Components loaded on demand
- **Service Worker Caching**: Instant load on repeat visits
- **Efficient Excel Parsing**: Streaming and chunked processing
- **Memory Management**: Optimized for large files

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint (if configured)

### Adding New Features

1. Create component in `src/components/`
2. Add utility functions in `src/utils/`
3. Update context if needed in `src/contexts/`
4. Import and use in `App.jsx`

## Troubleshooting

### File Upload Issues
- Ensure file is valid Excel format (.xlsx, .xls)
- Check file size is under 50MB
- Try a different file to rule out corruption

### Conversion Errors
- Verify Excel file has valid data
- Check sheet names don't contain special characters
- Ensure cells contain supported data types

### PWA Not Installing
- Ensure HTTPS (required for PWA)
- Check browser supports PWA
- Clear browser cache and try again

## Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the MIT License.

## Credits

Built with:
- [React](https://react.dev/)
- [Vite](https://vitejs.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [SheetJS](https://sheetjs.com/)
- [Lucide Icons](https://lucide.dev/)
- [Vite PWA Plugin](https://vite-pwa-org.netlify.app/)

## Support

For issues, questions, or suggestions:
- Open an issue on GitHub
- Check existing documentation
- Review troubleshooting section

---

**Made with care for privacy and performance**
