import { LayoutType, PhotoData, FrameConfig, FilterType } from "../types";
import { LAYOUT_DETAILS } from "../constants";

// Helper to load an image source
const loadImage = (src: string): Promise<HTMLImageElement> => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
};

export const generateCompositeImage = async (
  photos: PhotoData[],
  layout: LayoutType,
  frame: FrameConfig,
  filter: FilterType,
  caption: string
): Promise<string> => {
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  
  if (!ctx) throw new Error("Could not get canvas context");

  // Canvas Settings based on standard high-res mobile width
  const WIDTH = 1200;
  const GAP = 40;
  const PADDING = 60;
  const BOTTOM_MARGIN = 180; // Space for logo/date/caption
  
  // Calculate layout dimensions
  const cols = LAYOUT_DETAILS[layout].cols;
  const rows = Math.ceil(photos.length / cols);
  
  // Image aspect ratio (4:3 standard webcam usually, but we crop to 1:1 or 3:4)
  // Let's standardize to 3:4 for strips, 1:1 for grids if possible, or keep 3:4 for all to simulate film.
  const IMG_ASPECT = 3 / 4; 
  
  // Calculate cell width
  const availableWidth = WIDTH - (PADDING * 2) - (GAP * (cols - 1));
  const cellWidth = availableWidth / cols;
  const cellHeight = cellWidth / IMG_ASPECT;
  
  // Set Canvas Height
  const totalImgHeight = (cellHeight * rows) + (GAP * (rows - 1));
  const HEIGHT = totalImgHeight + (PADDING * 2) + BOTTOM_MARGIN;

  canvas.width = WIDTH;
  canvas.height = HEIGHT;

  // Draw Frame Background
  ctx.fillStyle = frame.color;
  ctx.fillRect(0, 0, WIDTH, HEIGHT);

  // Draw Photos
  for (let i = 0; i < photos.length; i++) {
    const photo = photos[i];
    const img = await loadImage(photo.uri);

    const colIndex = i % cols;
    const rowIndex = Math.floor(i / cols);

    const x = PADDING + (colIndex * (cellWidth + GAP));
    const y = PADDING + (rowIndex * (cellHeight + GAP));

    // Create a temp canvas to apply filter before drawing
    const tempCanvas = document.createElement('canvas');
    tempCanvas.width = cellWidth;
    tempCanvas.height = cellHeight;
    const tempCtx = tempCanvas.getContext('2d');
    if (tempCtx) {
        // Draw image cropped/scaled to fill
        // Calculate source dimensions to cover
        const scale = Math.max(cellWidth / img.width, cellHeight / img.height);
        const xOffset = (cellWidth - img.width * scale) / 2;
        const yOffset = (cellHeight - img.height * scale) / 2;

        // Apply Filter via CSS-style filter string is not supported in standard Context2D easily
        // We mimic simple filters manually or use the raw pixels. 
        // Since this is MVP, we draw the raw image, and we assume the 'dataUrl' passed in 
        // MIGHT already have filters applied? No, the user wants to switch filters in editor.
        
        // Simple Filter Application using globalCompositeOperation or manual pixel manipulation
        // For best performance in MVP, we rely on the browser's filter for display, 
        // but for Export, we use simple Context2D filter property (supported in modern browsers)
        tempCtx.filter = filter;
        
        // We need to handle the Mirror effect if it was applied during capture? 
        // The capture logic usually saves what is seen. 
        
        tempCtx.drawImage(img, 0, 0, img.width, img.height, xOffset, yOffset, img.width * scale, img.height * scale);
        
        ctx.drawImage(tempCanvas, x, y);
    }
  }

  // Draw Caption / Metadata
  ctx.fillStyle = frame.textColor;
  ctx.textAlign = 'center';
  
  // Date
  const date = new Date().toLocaleDateString('en-US', { year: 'numeric', month: '2-digit', day: '2-digit' });
  ctx.font = 'bold 32px Courier New, monospace';
  ctx.fillText(date, WIDTH / 2, HEIGHT - BOTTOM_MARGIN + 60);

  // Caption
  if (caption) {
    ctx.font = 'italic 48px "Helvetica Neue", sans-serif';
    ctx.fillText(caption, WIDTH / 2, HEIGHT - BOTTOM_MARGIN + 130);
  }

  // Logo Brand (Small)
  ctx.font = '24px sans-serif';
  ctx.globalAlpha = 0.6;
  ctx.fillText("POCKETBOOTH", WIDTH / 2, HEIGHT - 40);

  return canvas.toDataURL('image/jpeg', 0.95);
};