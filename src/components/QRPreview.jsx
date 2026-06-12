import { HiOutlineDownload, HiOutlineClipboardCopy } from 'react-icons/hi';
import toast from 'react-hot-toast';
import { downloadQRCode, buildFilename } from '../utils/qrHelpers.js';
import './QRPreview.css';

/**
 * Displays the generated QR code with download and copy actions.
 */
export default function QRPreview({ qrDataUrl, content, contentType }) {
  if (!qrDataUrl) {
    return (
      <div className="qr-preview qr-preview--empty" id="qr-preview">
        <div className="qr-preview__placeholder">
          <span className="qr-preview__placeholder-icon">⬡</span>
          <p className="qr-preview__placeholder-title">Your QR Code</p>
          <p className="qr-preview__placeholder-text">
            Enter content and click Generate to create your QR code
          </p>
        </div>
      </div>
    );
  }

  /** Handle QR download */
  const handleDownload = () => {
    const filename = buildFilename(contentType, content);
    downloadQRCode(qrDataUrl, filename);
    toast.success('QR code downloaded!', { icon: '📥' });
  };

  /** Handle copy content to clipboard */
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(content);
      toast.success('Copied to clipboard!', { icon: '📋' });
    } catch {
      toast.error('Failed to copy to clipboard.');
    }
  };

  /** Truncate display content */
  const displayContent = content.length > 60 ? content.slice(0, 57) + '...' : content;

  /** Type label */
  const typeLabels = { url: 'URL', text: 'Text', phone: 'Phone', email: 'Email' };

  return (
    <div className="qr-preview animate-fade-in-scale" id="qr-preview">
      {/* QR Image */}
      <div className="qr-preview__image-wrapper">
        <img
          src={qrDataUrl}
          alt={`QR code for ${contentType}: ${content}`}
          className="qr-preview__image"
          id="qr-image"
        />
      </div>

      {/* Content display */}
      <div className="qr-preview__content">
        <span className="qr-preview__type-badge">
          {typeLabels[contentType] || contentType}
        </span>
        <p className="qr-preview__text" title={content}>
          {displayContent}
        </p>
      </div>

      {/* Actions */}
      <div className="qr-preview__actions">
        <button
          className="qr-preview__action-btn qr-preview__action-btn--download"
          onClick={handleDownload}
          id="download-btn"
          title="Download QR code as PNG"
        >
          <HiOutlineDownload size={18} />
          <span>Download PNG</span>
        </button>

        <button
          className="qr-preview__action-btn qr-preview__action-btn--copy"
          onClick={handleCopy}
          id="copy-btn"
          title="Copy content to clipboard"
        >
          <HiOutlineClipboardCopy size={18} />
          <span>Copy</span>
        </button>
      </div>
    </div>
  );
}
