# YouTube Transcript Extension

A simple browser extension that extracts and downloads YouTube video transcripts as a PDF from the page.

## Features

- Adds a popup to fetch and export the transcript
- Uses jsPDF to generate a PDF
- Works on youtube.com video pages

## Folder Structure

- `manifest.json` — Extension manifest
- `background.js` — Background/service worker logic
- `content.js` — Injected content script for page interaction
- `popup.html`, `popup.js` — Extension popup UI and logic
- `jspdf.umd.min.js` — Bundled jsPDF library
- `icons/` — Extension icons

## How to Load Locally (Chrome)

1. Go to chrome://extensions
2. Toggle on Developer mode (top-right)
3. Click "Load unpacked" and select this folder
4. Open a YouTube video page, click the extension icon, and use the popup

## How to Build/Run

No build step is required. Load the folder directly as an unpacked extension.

## Privacy

This extension runs locally in your browser and does not send transcript data to any external server.
