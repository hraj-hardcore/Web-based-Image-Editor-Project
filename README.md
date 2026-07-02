# Chromafy Web Image Editor

A lightweight, client-side image editor built with vanilla HTML, CSS and JavaScript.

## Overview

Chavvi Web Image Editor lets users upload an image, tweak visual filters in real-time, apply named presets, reset changes, and download the edited image — all in the browser using the HTML5 Canvas API.

## Features

- Upload local images (image/\*)
- Real-time filter adjustments (brightness, saturation, inversion, contrast, opacity, hue-rotation, blur, grayscale, sepia)
- One-click named presets (vintage, blackWhite, warm, cool, dreamy, dramatic, faded, cyberpunk, retro, softGlow, horror)
- Reset to defaults and download edited image as PNG
- Responsive canvas sizing and lightweight code (no build step)

## Usage

1. Open `index.html` in a modern browser.
2. Click **Upload Image** and select an image file.
3. Adjust filter sliders in the right-hand panel to preview changes live.
4. Click a preset button to apply a saved combination of filters.
5. Use **Reset** to restore defaults or **Download** to save the edited image as `edited-image.png`.

## File map

- `index.html` — App entrypoint and UI structure
- `script.js` — Core application logic: image loading, canvas drawing, filters, presets, download
- `style.css` — Component styles and layout
- `theme.css` — CSS variables (theme tokens) used across the UI

## How it works (brief)

- The uploaded image is drawn onto an HTML `<canvas>` element.
- Filters are implemented using `CanvasRenderingContext2D.filter` composed from the current slider values.
- Presets set multiple filter values at once and re-render the canvas.
- The canvas `toDataURL()` method is used to generate the downloadable image.

## Development

- No build tools required. Open `index.html` in a browser to run locally.
- Recommended: use a local static server for faster iteration (e.g., `npx http-server` or `python -m http.server`).

## Extending

- Add more presets by editing the `presets` object in `script.js`.
- Add new filter controls by extending the `filters` object and creating corresponding UI elements.

## Issues & Contributions

If you find bugs or want improvements, open an issue or submit a PR with clear reproduction steps.
