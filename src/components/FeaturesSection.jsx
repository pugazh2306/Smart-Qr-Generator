import {
  HiOutlineLightningBolt,
  HiOutlineColorSwatch,
  HiOutlineDeviceMobile,
  HiOutlineDownload,
  HiOutlineClipboardCopy,
  HiOutlineClock,
} from 'react-icons/hi';
import './FeaturesSection.css';

const FEATURES = [
  {
    icon: HiOutlineLightningBolt,
    title: 'Instant Generation',
    description: 'Generate QR codes in milliseconds with real-time preview and auto-generate mode.',
    color: 'var(--amber-500)',
    bg: 'rgba(245, 158, 11, 0.1)',
  },
  {
    icon: HiOutlineColorSwatch,
    title: 'Full Customization',
    description: 'Customize QR colors, background, and size to match your brand perfectly.',
    color: 'var(--primary-500)',
    bg: 'rgba(99, 102, 241, 0.1)',
  },
  {
    icon: HiOutlineDeviceMobile,
    title: 'Responsive Design',
    description: 'Works flawlessly on desktop, tablet, and mobile devices.',
    color: 'var(--accent-500)',
    bg: 'rgba(16, 185, 129, 0.1)',
  },
  {
    icon: HiOutlineDownload,
    title: 'Easy Download',
    description: 'Download your QR code as a high-quality PNG with smart file naming.',
    color: 'var(--rose-400)',
    bg: 'rgba(251, 113, 133, 0.1)',
  },
  {
    icon: HiOutlineClipboardCopy,
    title: 'Copy to Clipboard',
    description: 'Instantly copy your content to clipboard with one click.',
    color: '#8b5cf6',
    bg: 'rgba(139, 92, 246, 0.1)',
  },
  {
    icon: HiOutlineClock,
    title: 'Smart History',
    description: 'Auto-saves your last 10 QR codes. Regenerate any code from history instantly.',
    color: '#06b6d4',
    bg: 'rgba(6, 182, 212, 0.1)',
  },
];

/**
 * Features section showcasing app capabilities.
 */
export default function FeaturesSection() {
  return (
    <section className="features" id="features">
      <div className="container">
        <div className="features__header">
          <span className="features__badge">Features</span>
          <h2 className="features__title">Everything You Need</h2>
          <p className="features__subtitle">
            Powerful features to create, customize, and manage your QR codes effortlessly.
          </p>
        </div>

        <div className="features__grid">
          {FEATURES.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="features__card"
                style={{ animationDelay: `${index * 100}ms` }}
                id={`feature-card-${index}`}
              >
                <div
                  className="features__card-icon"
                  style={{ background: feature.bg, color: feature.color }}
                >
                  <Icon size={24} />
                </div>
                <h3 className="features__card-title">{feature.title}</h3>
                <p className="features__card-desc">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
