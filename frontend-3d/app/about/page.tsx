'use client';

import { motion } from 'framer-motion';

export default function AboutPage() {
  return (
    <>
      <style>{`
        .about-container {
          min-height: 100vh;
          background: linear-gradient(to bottom, #0a0a0f, #050508);
          padding: 4rem 1rem;
        }
        .about-card {
          max-width: 1024px;
          margin: 0 auto;
          background: rgba(10, 10, 20, 0.6);
          backdrop-filter: blur(12px);
          border: 1px solid rgba(0, 212, 255, 0.3);
          border-radius: 24px;
          padding: 2rem;
          box-shadow: 0 0 20px rgba(0, 212, 255, 0.1);
          transition: all 0.3s ease;
        }
        .about-card:hover {
          border-color: rgba(0, 212, 255, 0.6);
          box-shadow: 0 0 30px rgba(0, 212, 255, 0.2);
        }
        .about-title {
          font-size: 2.5rem;
          font-weight: 800;
          margin-bottom: 1.5rem;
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
        .about-text {
          color: #d1d5db;
          line-height: 1.6;
          margin-bottom: 1rem;
        }
        .section-title {
          font-size: 1.25rem;
          font-weight: 600;
          color: #00d4ff;
          margin-bottom: 0.5rem;
        }
        @media (max-width: 768px) {
          .about-card { padding: 1.5rem; }
          .about-title { font-size: 1.8rem; }
        }
      `}</style>

      <div className="about-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="about-card"
        >
          <h1 className="about-title">About AEGIS-X</h1>
          <div className="space-y-6">
            <p className="about-text">
              AEGIS-X is an AI-powered cyber security platform built to help developers and security teams
              identify, visualize, and remediate vulnerabilities in their codebases.
            </p>
            <p className="about-text">
              Traditional security scanners produce static reports that are hard to interpret.
              AEGIS-X brings your attack surface to life with interactive 3D visualizations,
              AI-driven risk analysis, and actionable fix suggestions.
            </p>
            <p className="about-text">
              Built with Next.js, Three.js, and FastAPI, AEGIS-X combines modern web technologies
              with industry-standard security tools like Bandit and TruffleHog.
            </p>
            <div className="pt-4">
              <h2 className="section-title">🛡️ Mission</h2>
              <p className="about-text">Make security accessible, visual, and proactive — not reactive.</p>
            </div>
            <div className="pt-2">
              <h2 className="section-title">⚡ Version</h2>
              <p className="about-text">Release 2.0 — Hackathon Edition</p>
            </div>
          </div>
        </motion.div>
      </div>
    </>
  );
}