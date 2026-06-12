/**
 * QR Code generation utility using the `qrcode` library.
 */
import QRCode from 'qrcode';

/**
 * Generate a QR code as a Data URL (base64 PNG).
 * @param {string} content - The content to encode
 * @param {object} options - Customization options
 * @param {string} options.color - Foreground color (hex)
 * @param {string} options.bgColor - Background color (hex)
 * @param {number} options.size - Width/height in pixels
 * @returns {Promise<string>} Data URL of the generated QR code
 */
export async function generateQRCode(content, { color = '#000000', bgColor = '#ffffff', size = 300 } = {}) {
  const dataUrl = await QRCode.toDataURL(content, {
    width: size,
    margin: 2,
    color: {
      dark: color,
      light: bgColor,
    },
    errorCorrectionLevel: 'H',
  });
  return dataUrl;
}

/**
 * Download a data URL as a PNG file.
 * @param {string} dataUrl - The data URL
 * @param {string} filename - Desired file name (without extension)
 */
export function downloadQRCode(dataUrl, filename = 'qrcode') {
  const link = document.createElement('a');
  link.href = dataUrl;
  link.download = `${filename}.png`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

/**
 * Build a sensible filename from content type and content.
 * @param {string} type - Content type (url, text, phone, email)
 * @param {string} content - The content value
 * @returns {string} Sanitised filename
 */
export function buildFilename(type, content) {
  const prefix = `qr_${type}`;
  // Take first 30 chars, replace non-alphanumeric with underscore
  const safe = content.slice(0, 30).replace(/[^a-zA-Z0-9]/g, '_').replace(/_+/g, '_').replace(/^_|_$/g, '');
  return `${prefix}_${safe || 'code'}`;
}
