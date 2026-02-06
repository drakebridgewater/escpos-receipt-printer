const sharp = require("sharp");

/**
 * Image processing utilities for thermal printer graphics
 */

// Thermal printer width in pixels (28 chars * ~14px per char at 203 DPI)
const PRINTER_WIDTH_PX = 384; // Standard 80mm thermal printer at 203 DPI
const PRINTER_DPI = 203;

/**
 * Process and convert image for thermal printer
 * @param {Buffer|string} imageInput - Image buffer or base64 string
 * @param {number} maxWidth - Maximum width in pixels (default: printer width)
 * @returns {Promise<Buffer>} Processed image buffer ready for printing
 */
async function processImageForPrinter(imageInput, maxWidth = PRINTER_WIDTH_PX) {
  let imageBuffer;

  // Handle base64 string input
  if (typeof imageInput === "string") {
    // Remove data URL prefix if present
    const base64Data = imageInput.includes(",")
      ? imageInput.split(",")[1]
      : imageInput;
    imageBuffer = Buffer.from(base64Data, "base64");
  } else {
    imageBuffer = imageInput;
  }

  // Process image with sharp
  const processed = await sharp(imageBuffer)
    .resize(maxWidth, null, {
      fit: "inside",
      withoutEnlargement: true,
    })
    .greyscale() // Convert to grayscale
    .normalize() // Enhance contrast
    .threshold(128) // Convert to 1-bit (black/white)
    .toBuffer();

  return processed;
}

/**
 * Convert image to bitmap format for ESC/POS printing
 * @param {Buffer} imageBuffer - Processed image buffer
 * @returns {Promise<Buffer>} Bitmap buffer for printer
 */
async function convertToBitmap(imageBuffer) {
  // Sharp already gives us a 1-bit image, but we may need to adjust format
  // The node-thermal-printer library handles the bitmap conversion
  return imageBuffer;
}

module.exports = {
  processImageForPrinter,
  convertToBitmap,
  PRINTER_WIDTH_PX,
  PRINTER_DPI,
};

