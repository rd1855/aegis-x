'use client';

import { motion } from 'framer-motion';

const features = [
  {
    title: 'Repository Scanner',
    desc: 'Automatically clones and scans GitHub repositories for vulnerabilities using Bandit and TruffleHog.',
    icon: '🔎',
  },
  {
    title: 'AI-Powered Analysis',
    desc: 'Uses machine learning to prioritize risks and suggest contextual fixes.',
    icon: '🧠',
  },
  {
    title: '3D Threat Visualization',
    desc: 'Real-time 3D graph showing attack surface, dependencies, and threat paths.',
    icon: '🌐',
  },
  {
    title: 'Professional Reports',
    desc: 'Generate downloadable PDF reports with detailed findings and remediation steps.',
    icon: '📄',
  },
  {
    title: 'Live Log Terminal',
    desc: 'Real-time scan logs with terminal-style output for transparency.',
    icon: '🖥️',
  },
  {
    title: 'Authentication System',
    desc: 'Secure login and demo mode to protect your scans.',
    icon: '🔐',
  },
];

export default function FeaturesPage() {
  return (
    <>
      <style>{`
        .features-page {
          min-height: 100vh;
          background: linear-gradient(to bottom, #0a0a0f, #050508);
          padding: 4rem 1rem;
        }
        .features-container {
          max-width: 1280px;
          margin: 0 auto;
          width: 100%;
          padding: 0 1.5rem;
        }
        .features-header {
          text-align: center;
          margin-bottom: 4rem;
        }
        .features-title {
          font-size: 2.5rem;
          font-weight: 800;
          margin-bottom: 1rem;
          background: linear-gradient(135deg, #00d4ff, #7b2cbf, #ff0066);
          background-size: 200% 200%;
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          animation: gradientShift 3s ease infinite;
        }
        @keyframes gradientShift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .features-subtitle {
          color: #9ca3af;
          max-width: 42rem;
          margin: 0 auto;
        }
        .features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 1.5rem;
        }
        .feature-card {
          background: rgba(10, 10, 20, 0.6);
          backdrop-filter: blur(12px);
          border: 1px solid rgba(0, 212, 255, 0.3);
          border-radius: 16px;
          padding: 1.5rem;
          box-shadow: 0 0 20px rgba(0, 212, 255, 0.1);
          transition: all 0.3s ease;
          cursor: pointer;
        }
        .feature-card:hover {
          transform: scale(1.02);
          border-color: rgba(0, 212, 255, 0.6);
          box-shadow: 0 0 30px rgba(0, 212, 255, 0.2);
        }
        .feature-icon {
          font-size: 2.5rem;
          margin-bottom: 0.75rem;
        }
        .feature-title {
          font-size: 1.25rem;
          font-weight: 700;
          margin-bottom: 0.5rem;
          color: #fff;
        }
        .feature-desc {
          font-size: 0.875rem;
          color: #9ca3af;
          line-height: 1.5;
        }
        @media (max-width: 768px) {
          .features-title { font-size: 1.8rem; }
          .features-container { padding: 0 1rem; }
        }
      `}</style>

      <div className="features-page">
        <div className="features-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="features-header"
          >
            <h1 className="features-title">Features</h1>
            <p className="features-subtitle">
              Everything you need to secure your codebase in one platform.
            </p>
          </motion.div>

          <div className="features-grid">
            {features.map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.05 }}
                className="feature-card"
              >
                <div className="feature-icon">{feature.icon}</div>
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-desc">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}