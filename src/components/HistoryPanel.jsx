import {
  HiOutlineTrash,
  HiOutlineRefresh,
  HiOutlineClock,
  HiOutlineGlobeAlt,
  HiOutlineDocumentText,
  HiOutlinePhone,
  HiOutlineMail,
} from 'react-icons/hi';
import './HistoryPanel.css';

/** Icons per content type */
const TYPE_ICONS = {
  url: HiOutlineGlobeAlt,
  text: HiOutlineDocumentText,
  phone: HiOutlinePhone,
  email: HiOutlineMail,
};

/**
 * History sidebar/section showing last 10 generated QR codes.
 */
export default function HistoryPanel({ history, onRegenerate, onRemove, onClear }) {
  if (!history || history.length === 0) {
    return (
      <aside className="history" id="history-panel">
        <div className="history__header">
          <div className="history__title-row">
            <HiOutlineClock size={20} />
            <h3 className="history__title">History</h3>
          </div>
        </div>
        <div className="history__empty">
          <span className="history__empty-icon">📋</span>
          <p>No QR codes generated yet.</p>
          <p className="history__empty-sub">Your recent QR codes will appear here.</p>
        </div>
      </aside>
    );
  }

  /** Format timestamp */
  const formatTime = (ts) => {
    const d = new Date(ts);
    const now = new Date();
    const diff = now - d;

    if (diff < 60000) return 'Just now';
    if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`;
    if (diff < 86400000) return `${Math.floor(diff / 3600000)}h ago`;
    return d.toLocaleDateString();
  };

  return (
    <aside className="history" id="history-panel">
      <div className="history__header">
        <div className="history__title-row">
          <HiOutlineClock size={20} />
          <h3 className="history__title">History</h3>
          <span className="history__count">{history.length}</span>
        </div>
        {history.length > 0 && (
          <button
            className="history__clear-btn"
            onClick={onClear}
            title="Clear all history"
            id="clear-history-btn"
          >
            <HiOutlineTrash size={16} />
            <span>Clear</span>
          </button>
        )}
      </div>

      <ul className="history__list">
        {history.map((item, index) => {
          const Icon = TYPE_ICONS[item.type] || HiOutlineDocumentText;
          const displayContent = item.content.length > 35
            ? item.content.slice(0, 32) + '...'
            : item.content;

          return (
            <li
              key={item.timestamp}
              className="history__item animate-fade-in"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="history__item-icon">
                <Icon size={16} />
              </div>

              <div className="history__item-info">
                <span className="history__item-content" title={item.content}>
                  {displayContent}
                </span>
                <span className="history__item-meta">
                  {item.type.toUpperCase()} · {formatTime(item.timestamp)}
                </span>
              </div>

              <div className="history__item-actions">
                <button
                  className="history__item-btn history__item-btn--regen"
                  onClick={() => onRegenerate(item)}
                  title="Regenerate this QR code"
                  id={`regen-${item.timestamp}`}
                >
                  <HiOutlineRefresh size={15} />
                </button>
                <button
                  className="history__item-btn history__item-btn--remove"
                  onClick={() => onRemove(item.timestamp)}
                  title="Remove from history"
                  id={`remove-${item.timestamp}`}
                >
                  <HiOutlineTrash size={15} />
                </button>
              </div>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}
