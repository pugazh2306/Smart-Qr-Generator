import { Toaster } from 'react-hot-toast';
import toast from 'react-hot-toast';
import { useTheme } from './hooks/useTheme.js';
import { useQRGenerator } from './hooks/useQRGenerator.js';
import Header from './components/Header.jsx';
import HeroSection from './components/HeroSection.jsx';
import QRForm from './components/QRForm.jsx';
import QRPreview from './components/QRPreview.jsx';
import HistoryPanel from './components/HistoryPanel.jsx';
import FeaturesSection from './components/FeaturesSection.jsx';
import AboutSection from './components/AboutSection.jsx';
import Footer from './components/Footer.jsx';
import './App.css';

/**
 * Root application component.
 * Composes the entire Smart QR Generator interface.
 */
export default function App() {
  const { isDark, toggleTheme } = useTheme();

  const {
    content, setContent,
    contentType, setContentType,
    qrColor, setQrColor,
    qrBgColor, setQrBgColor,
    qrSize, setQrSize,
    autoGenerate, setAutoGenerate,
    qrDataUrl, isGenerating, error,
    generate,
    regenerateFromHistory,
    removeHistoryItem,
    clearAllHistory,
    reset,
    history,
  } = useQRGenerator();

  /** Handle generate with toast notification */
  const handleGenerate = async () => {
    const result = await generate();
    if (result) {
      toast.success('QR code generated!', { icon: '✨' });
    }
  };

  /** Handle regenerate from history */
  const handleRegenerate = async (item) => {
    const result = await regenerateFromHistory(item);
    if (result) {
      toast.success('QR code regenerated from history!', { icon: '🔄' });
    }
  };

  /** Handle clear history */
  const handleClearHistory = () => {
    clearAllHistory();
    toast.success('History cleared!', { icon: '🗑️' });
  };

  return (
    <div className="app" id="app">
      {/* Toast Notifications */}
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          className: 'toast-custom',
          style: {
            background: isDark ? '#1e293b' : '#ffffff',
            color: isDark ? '#f1f5f9' : '#0f172a',
            border: `1px solid ${isDark ? 'rgba(148,163,184,0.1)' : 'rgba(148,163,184,0.2)'}`,
            boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
          },
        }}
      />

      {/* Header */}
      <Header isDark={isDark} toggleTheme={toggleTheme} />

      {/* Hero */}
      <HeroSection />

      {/* Generator Section */}
      <section className="generator" id="generator">
        <div className="container">
          <div className="generator__header">
            <span className="generator__badge">Generator</span>
            <h2 className="generator__title">Create Your QR Code</h2>
            <p className="generator__subtitle">
              Choose a content type, enter your data, and generate a QR code in seconds.
            </p>
          </div>

          <div className="generator__layout">
            {/* Left: Form */}
            <div className="generator__form-col">
              <div className="generator__card">
                <QRForm
                  content={content}
                  setContent={setContent}
                  contentType={contentType}
                  setContentType={setContentType}
                  qrColor={qrColor}
                  setQrColor={setQrColor}
                  qrBgColor={qrBgColor}
                  setQrBgColor={setQrBgColor}
                  qrSize={qrSize}
                  setQrSize={setQrSize}
                  autoGenerate={autoGenerate}
                  setAutoGenerate={setAutoGenerate}
                  onGenerate={handleGenerate}
                  onReset={reset}
                  isGenerating={isGenerating}
                  error={error}
                />
              </div>
            </div>

            {/* Right: Preview + History */}
            <div className="generator__preview-col">
              <QRPreview
                qrDataUrl={qrDataUrl}
                content={content}
                contentType={contentType}
              />

              <HistoryPanel
                history={history}
                onRegenerate={handleRegenerate}
                onRemove={removeHistoryItem}
                onClear={handleClearHistory}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <FeaturesSection />

      {/* About */}
      <AboutSection />

      {/* Footer */}
      <Footer />
    </div>
  );
}
