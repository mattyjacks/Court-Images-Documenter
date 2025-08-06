# Court Images Documenter

A beautiful, professional web application for creating court-presentable image documentation with a tasteful pink theme.

## Features

- 🖼️ **Image Selection**: Select multiple images from your computer or drag & drop
- 📄 **Customizable Layout**: Choose 2, 4, 6, or 8 images per page
- 📝 **Custom Headers**: Three customizable header lines for case information
- 🎯 **Exhibit Numbers**: Automatic generation of random 10-character alphanumeric exhibit numbers (excluding 'I')
- 📋 **Court Format**: Generates 8.5" x 11" landscape pages at 300 DPI
- 💾 **PDF Export**: High-quality PDF generation for court presentation
- 🎨 **Beautiful UI**: Tasteful pink theme with professional appearance
- 💾 **Auto-Save**: Automatically saves your work in browser storage

## Quick Start

### Option 1: Python Server (Recommended)
1. Open a terminal/command prompt in the `code` folder
2. Run: `python server.py`
3. Your browser will open automatically to the application

### Option 2: Direct File Access
1. Simply open `index.html` in your web browser
2. Note: Some features may be limited due to browser security restrictions

## How to Use

1. **Set Document Headers**:
   - Enter case name, case number, date, or attorney information in the three header fields
   - These will appear at the top of each page

2. **Select Images**:
   - Click "Select Images" button or drag & drop images onto the page
   - Supports common image formats (JPG, PNG, GIF, WebP)
   - Images are automatically assigned random exhibit numbers

3. **Customize Layout**:
   - Choose how many images per page (2, 4, 6, or 8)
   - Images are intelligently arranged in a grid layout

4. **Generate PDF**:
   - Click "Generate PDF" to create a court-ready document
   - PDF will be in landscape format, 8.5" x 11" at 300 DPI
   - Automatically downloads with a descriptive filename

5. **Manage Images**:
   - Use "Clear All" to remove all images and start over
   - Your settings are automatically saved in browser storage

## Technical Details

- **Format**: 8.5" x 11" landscape orientation
- **Resolution**: 300 DPI equivalent for print quality
- **File Support**: JPG, PNG, GIF, WebP image formats
- **Browser Compatibility**: Modern browsers (Chrome, Firefox, Safari, Edge)
- **Dependencies**: Uses jsPDF and html2canvas libraries (loaded from CDN)

## File Structure

```
code/
├── index.html          # Main application page
├── styles.css          # Tasteful pink theme styles
├── script.js           # Application logic and functionality
├── server.py           # Optional Python server
└── README.md           # This documentation
```

## Features in Detail

### Exhibit Numbers
- Automatically generated 10-character codes
- Uses numbers (0-9) and uppercase letters (A-Z, excluding 'I')
- Each image gets a unique exhibit number
- Format: EX-[10 characters]

### Layout Intelligence
- Responsive grid system adapts to different image counts
- Images are scaled to fit optimally within their grid cells
- Maintains aspect ratios while maximizing visibility
- Professional spacing and alignment

### Court-Ready Output
- Clean, professional appearance suitable for legal proceedings
- Clear filename display below each image
- Page numbering (Page X of Y)
- Consistent formatting across all pages

## Browser Storage
The application automatically saves:
- Selected images and their exhibit numbers
- Header text settings
- Images per page preference
- Complete document state

Data persists between browser sessions until manually cleared.

## Troubleshooting

**Images not loading?**
- Ensure images are in supported formats (JPG, PNG, GIF, WebP)
- Try using the Python server instead of opening HTML directly

**PDF generation failing?**
- Check browser console for errors
- Ensure stable internet connection (for CDN libraries)
- Try with fewer/smaller images if memory issues occur

**Layout issues?**
- Refresh the page to reset the application
- Clear browser storage if persistent issues occur

## Support

This application is designed to be self-contained and user-friendly. All functionality is available through the web interface without requiring technical knowledge.

For best results:
- Use high-quality source images
- Keep filenames descriptive but not excessively long
- Test PDF output before important court presentations
