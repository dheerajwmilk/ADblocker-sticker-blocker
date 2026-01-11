# Adblocker Detection Blocker

A browser extension that automatically removes "Adblocker detected" messages and popups from websites.

## How It Works

This extension scans web pages for elements that contain adblocker detection keywords (like "adblocker", "ad blocker", "disable adblock", etc.) in their:
- Text content
- CSS class names
- Element IDs
- Data attributes

When such elements are found, they are automatically removed or hidden from the page.

## Installation

### Brave Browser

1. Open Brave and navigate to `brave://extensions/` (or type `chrome://extensions/` in the address bar)
2. Enable "Developer mode" (toggle switch in the top right corner)
3. Click "Load unpacked" button
4. Navigate to and select the folder containing this extension (the folder with `manifest.json` and `content.js`)
5. The extension should now be active and working!

### Chrome/Edge (Chromium-based browsers)

1. Open your browser and navigate to `chrome://extensions/` (or `edge://extensions/` for Edge)
2. Enable "Developer mode" (toggle in the top right)
3. Click "Load unpacked"
4. Select the folder containing this extension
5. The extension should now be active!

### Firefox

1. Navigate to `about:debugging`
2. Click "This Firefox"
3. Click "Load Temporary Add-on"
4. Select the `manifest.json` file from this extension folder

## Features

- Automatically detects and removes adblocker warning messages
- Monitors for dynamically added elements (handles JavaScript-loaded content)
- Runs on all websites
- Lightweight and fast
- No data collection or external requests

## Files

- `manifest.json` - Extension configuration
- `content.js` - Main script that removes detection elements
- `README.md` - This file

## Note on Icons

The manifest references icon files (`icon16.png`, `icon48.png`, `icon128.png`). You can:
- Create your own icons (16x16, 48x48, 128x128 pixels)
- Remove the icons section from manifest.json if you don't want icons
- Use placeholder images

## Customization

You can customize the detection keywords by editing the `detectionKeywords` array in `content.js`.

## License

Free to use and modify.

