/**
 * QR History management via Local Storage.
 * Stores up to 10 recent QR code entries.
 */

const HISTORY_KEY = 'smart_qr_history';
const MAX_HISTORY = 10;

/**
 * Get all history entries from localStorage.
 * @returns {Array} Array of history items
 */
export function getHistory() {
  try {
    const data = localStorage.getItem(HISTORY_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

/**
 * Add a new entry to the history.
 * @param {{ content: string, type: string, qrDataUrl: string, color: string, bgColor: string, size: number, timestamp: number }} entry
 */
export function addToHistory(entry) {
  const history = getHistory();

  // Avoid duplicate consecutive entries
  if (history.length > 0 && history[0].content === entry.content && history[0].type === entry.type) {
    // Update existing top entry
    history[0] = { ...entry, timestamp: Date.now() };
  } else {
    history.unshift({ ...entry, timestamp: Date.now() });
  }

  // Keep only the last MAX_HISTORY entries
  const trimmed = history.slice(0, MAX_HISTORY);
  localStorage.setItem(HISTORY_KEY, JSON.stringify(trimmed));
  return trimmed;
}

/**
 * Remove a history entry by timestamp.
 * @param {number} timestamp
 * @returns {Array} Updated history
 */
export function removeFromHistory(timestamp) {
  const history = getHistory().filter(item => item.timestamp !== timestamp);
  localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
  return history;
}

/**
 * Clear all history.
 * @returns {Array} Empty array
 */
export function clearHistory() {
  localStorage.removeItem(HISTORY_KEY);
  return [];
}
