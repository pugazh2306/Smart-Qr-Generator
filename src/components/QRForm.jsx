import { useState } from 'react';
import {
  HiOutlineGlobeAlt,
  HiOutlineDocumentText,
  HiOutlinePhone,
  HiOutlineMail,
  HiOutlineRefresh,
  HiOutlineAdjustments,
} from 'react-icons/hi';
import './QRForm.css';

/** Content type options */
const CONTENT_TYPES = [
  { value: 'url', label: 'URL', icon: HiOutlineGlobeAlt, placeholder: 'https://example.com' },
  { value: 'text', label: 'Text', icon: HiOutlineDocumentText, placeholder: 'Enter your text here...' },
  { value: 'phone', label: 'Phone', icon: HiOutlinePhone, placeholder: '+1 (555) 123-4567' },
  { value: 'email', label: 'Email', icon: HiOutlineMail, placeholder: 'hello@example.com' },
];

/**
 * QR Code input form with content type selector, customization panel, and auto-generate toggle.
 */
export default function QRForm({
  content,
  setContent,
  contentType,
  setContentType,
  qrColor,
  setQrColor,
  qrBgColor,
  setQrBgColor,
  qrSize,
  setQrSize,
  autoGenerate,
  setAutoGenerate,
  onGenerate,
  onReset,
  isGenerating,
  error,
}) {
  const [showCustomize, setShowCustomize] = useState(false);

  const activeType = CONTENT_TYPES.find(t => t.value === contentType);

  const handleSubmit = (e) => {
    e.preventDefault();
    onGenerate();
  };

  return (
    <form className="qr-form" onSubmit={handleSubmit} id="qr-form">
      {/* Content Type Selector */}
      <div className="qr-form__types" id="content-type-selector">
        {CONTENT_TYPES.map(({ value, label, icon: Icon }) => (
          <button
            key={value}
            type="button"
            className={`qr-form__type-btn ${contentType === value ? 'qr-form__type-btn--active' : ''}`}
            onClick={() => setContentType(value)}
            aria-pressed={contentType === value}
            id={`type-btn-${value}`}
          >
            <Icon size={18} />
            <span>{label}</span>
          </button>
        ))}
      </div>

      {/* Content Input */}
      <div className="qr-form__input-wrapper">
        <div className="qr-form__input-icon">
          {activeType && <activeType.icon size={20} />}
        </div>
        {contentType === 'text' ? (
          <textarea
            className="qr-form__input qr-form__textarea"
            id="qr-content-input"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder={activeType?.placeholder}
            rows={4}
            maxLength={2000}
            aria-label="QR code content"
          />
        ) : (
          <input
            className="qr-form__input"
            id="qr-content-input"
            type={contentType === 'email' ? 'email' : contentType === 'phone' ? 'tel' : 'text'}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder={activeType?.placeholder}
            aria-label="QR code content"
          />
        )}
      </div>

      {/* Error */}
      {error && (
        <div className="qr-form__error animate-fade-in" id="form-error" role="alert">
          <span>⚠️</span> {error}
        </div>
      )}

      {/* Customize Toggle */}
      <button
        type="button"
        className="qr-form__customize-toggle"
        onClick={() => setShowCustomize(!showCustomize)}
        id="customize-toggle"
      >
        <HiOutlineAdjustments size={18} />
        <span>{showCustomize ? 'Hide' : 'Show'} Customization</span>
        <span className={`qr-form__chevron ${showCustomize ? 'qr-form__chevron--open' : ''}`}>▾</span>
      </button>

      {/* Customization Panel */}
      {showCustomize && (
        <div className="qr-form__customize animate-fade-in" id="customize-panel">
          <div className="qr-form__customize-row">
            <label className="qr-form__label" htmlFor="qr-color">
              QR Color
              <input
                type="color"
                id="qr-color"
                value={qrColor}
                onChange={(e) => setQrColor(e.target.value)}
                className="qr-form__color-input"
              />
              <span className="qr-form__color-preview" style={{ background: qrColor }} />
              <span className="qr-form__color-hex">{qrColor}</span>
            </label>

            <label className="qr-form__label" htmlFor="qr-bg-color">
              Background
              <input
                type="color"
                id="qr-bg-color"
                value={qrBgColor}
                onChange={(e) => setQrBgColor(e.target.value)}
                className="qr-form__color-input"
              />
              <span className="qr-form__color-preview" style={{ background: qrBgColor }} />
              <span className="qr-form__color-hex">{qrBgColor}</span>
            </label>
          </div>

          <label className="qr-form__label qr-form__label--full" htmlFor="qr-size">
            Size: {qrSize}px
            <input
              type="range"
              id="qr-size"
              min={128}
              max={512}
              step={16}
              value={qrSize}
              onChange={(e) => setQrSize(Number(e.target.value))}
              className="qr-form__range"
            />
          </label>

          <label className="qr-form__toggle-label" htmlFor="auto-generate-toggle">
            <span>Auto-generate while typing</span>
            <div className="qr-form__toggle-switch">
              <input
                type="checkbox"
                id="auto-generate-toggle"
                checked={autoGenerate}
                onChange={(e) => setAutoGenerate(e.target.checked)}
              />
              <span className="qr-form__toggle-slider" />
            </div>
          </label>
        </div>
      )}

      {/* Action Buttons */}
      <div className="qr-form__actions">
        <button
          type="submit"
          className="qr-form__generate-btn"
          disabled={isGenerating}
          id="generate-btn"
        >
          {isGenerating ? (
            <>
              <span className="qr-form__spinner" />
              Generating...
            </>
          ) : (
            <>Generate QR Code</>
          )}
        </button>

        <button
          type="button"
          className="qr-form__reset-btn"
          onClick={onReset}
          title="Reset form"
          id="reset-btn"
        >
          <HiOutlineRefresh size={20} />
        </button>
      </div>
    </form>
  );
}
