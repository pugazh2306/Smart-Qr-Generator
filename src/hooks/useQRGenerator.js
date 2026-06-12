import { useState, useCallback, useRef, useEffect } from 'react';
import { generateQRCode } from '../utils/qrHelpers.js';
import { validateContent } from '../utils/validation.js';
import { addToHistory, getHistory, removeFromHistory, clearHistory as clearHistoryStorage } from '../utils/history.js';

/**
 * Central hook managing all QR generator state and logic.
 */
export function useQRGenerator() {
  // --- Form state ---
  const [content, setContent] = useState('');
  const [contentType, setContentType] = useState('url');
  const [qrColor, setQrColor] = useState('#000000');
  const [qrBgColor, setQrBgColor] = useState('#ffffff');
  const [qrSize, setQrSize] = useState(300);
  const [autoGenerate, setAutoGenerate] = useState(false);

  // --- QR state ---
  const [qrDataUrl, setQrDataUrl] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState('');

  // --- History ---
  const [history, setHistory] = useState(() => getHistory());

  // --- Auto-generate debounce ref ---
  const debounceRef = useRef(null);

  /**
   * Generate a QR code from the current state.
   * @param {string} [overrideContent] - Optional content override (for history regeneration)
   * @param {string} [overrideType] - Optional type override
   * @returns {Promise<string|null>} The QR data URL or null on failure
   */
  const generate = useCallback(async (overrideContent, overrideType) => {
    const c = overrideContent ?? content;
    const t = overrideType ?? contentType;

    // Validate
    const { valid, message } = validateContent(c, t);
    if (!valid) {
      setError(message);
      return null;
    }

    setError('');
    setIsGenerating(true);

    try {
      const dataUrl = await generateQRCode(c.trim(), {
        color: qrColor,
        bgColor: qrBgColor,
        size: qrSize,
      });

      setQrDataUrl(dataUrl);

      // Add to history
      const updated = addToHistory({
        content: c.trim(),
        type: t,
        qrDataUrl: dataUrl,
        color: qrColor,
        bgColor: qrBgColor,
        size: qrSize,
      });
      setHistory(updated);

      return dataUrl;
    } catch (err) {
      setError('Failed to generate QR code. Please try again.');
      console.error('QR generation error:', err);
      return null;
    } finally {
      setIsGenerating(false);
    }
  }, [content, contentType, qrColor, qrBgColor, qrSize]);

  /**
   * Regenerate a QR code from a history entry.
   */
  const regenerateFromHistory = useCallback((entry) => {
    setContent(entry.content);
    setContentType(entry.type);
    if (entry.color) setQrColor(entry.color);
    if (entry.bgColor) setQrBgColor(entry.bgColor);
    if (entry.size) setQrSize(entry.size);
    // We generate after state settles via the return
    // Actually let's generate directly with overrides
    return generate(entry.content, entry.type);
  }, [generate]);

  /**
   * Remove a single history item.
   */
  const removeHistoryItem = useCallback((timestamp) => {
    const updated = removeFromHistory(timestamp);
    setHistory(updated);
  }, []);

  /**
   * Clear all history.
   */
  const clearAllHistory = useCallback(() => {
    const updated = clearHistoryStorage();
    setHistory(updated);
  }, []);

  /**
   * Reset the form.
   */
  const reset = useCallback(() => {
    setContent('');
    setQrDataUrl('');
    setError('');
  }, []);

  // --- Auto-generate effect ---
  useEffect(() => {
    if (!autoGenerate || !content.trim()) return;

    if (debounceRef.current) clearTimeout(debounceRef.current);

    debounceRef.current = setTimeout(() => {
      generate();
    }, 600);

    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [content, autoGenerate, generate]);

  return {
    // Form state
    content, setContent,
    contentType, setContentType,
    qrColor, setQrColor,
    qrBgColor, setQrBgColor,
    qrSize, setQrSize,
    autoGenerate, setAutoGenerate,

    // QR state
    qrDataUrl, isGenerating, error,

    // Actions
    generate,
    regenerateFromHistory,
    removeHistoryItem,
    clearAllHistory,
    reset,

    // History
    history,
  };
}
