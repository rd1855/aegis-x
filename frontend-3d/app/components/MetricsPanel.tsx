'use client';

import dynamic from 'next/dynamic';

const MotionDiv = dynamic(
  () => import('framer-motion').then((mod) => mod.motion.div),
  { ssr: false }
);

interface ScanResult {
  score: number;
  risk_level: 'HIGH' | 'MEDIUM' | 'LOW';
  total_issues: number;
}

interface Props {
  scanResult: ScanResult | null;
  loading: boolean;
}

export default function MetricsPanel({ scanResult, loading }: Props) {
  // Loading skeleton
  if (loading) {
    return (
      <>
        <style>{`
          .skeleton-panel {
            background: rgba(10, 10, 20, 0.6);
            backdrop-filter: blur(12px);
            border: 1px solid rgba(0, 212, 255, 0.3);
            border-radius: 16px;
            padding: 1.25rem;
            display: flex;
            flex-direction: column;
            gap: 1rem;
            box-shadow: 0 0 20px rgba(0, 212, 255, 0.1);
          }
          .skeleton-line {
            background: rgba(255, 255, 255, 0.05);
            border-radius: 0.25rem;
            animation: pulse 1.5s infinite;
          }
          @keyframes pulse {
            0%, 100% { opacity: 0.3; }
            50% { opacity: 0.6; }
          }
        `}</style>
        <div className="skeleton-panel">
          <div className="skeleton-line" style={{ height: '5rem' }} />
          <div className="skeleton-line" style={{ height: '3rem' }} />
          <div className="skeleton-line" style={{ height: '3rem' }} />
        </div>
      </>
    );
  }

  // Empty state
  if (!scanResult) {
    return (
      <>
        <style>{`
          .empty-panel {
            background: rgba(10, 10, 20, 0.6);
            backdrop-filter: blur(12px);
            border: 1px solid rgba(0, 212, 255, 0.3);
            border-radius: 16px;
            padding: 1.25rem;
            text-align: center;
            box-shadow: 0 0 20px rgba(0, 212, 255, 0.1);
          }
          .empty-icon {
            font-size: 3rem;
            margin-bottom: 0.75rem;
          }
          .empty-text {
            font-size: 0.875rem;
            color: #9ca3af;
          }
        `}</style>
        <div className="empty-panel">
          <div className="empty-icon">🔒</div>
          <p className="empty-text">Awaiting scan</p>
        </div>
      </>
    );
  }

  const riskColor =
    scanResult.risk_level === 'HIGH'
      ? '#f87171'
      : scanResult.risk_level === 'MEDIUM'
      ? '#fbbf24'
      : '#4ade80';

  return (
    <>
      <style>{`
        .metrics-panel {
          background: rgba(10, 10, 20, 0.6);
          backdrop-filter: blur(12px);
          border: 1px solid rgba(0, 212, 255, 0.3);
          border-radius: 16px;
          padding: 1.25rem;
          display: flex;
          flex-direction: column;
          gap: 1rem;
          box-shadow: 0 0 20px rgba(0, 212, 255, 0.1);
          transition: all 0.3s ease;
        }
        .metrics-panel:hover {
          border-color: rgba(0, 212, 255, 0.6);
          box-shadow: 0 0 30px rgba(0, 212, 255, 0.2);
        }
        .score-section {
          text-align: center;
        }
        .score-number {
          font-size: 3rem;
          font-weight: 800;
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
        .score-label {
          font-size: 0.75rem;
          color: #9ca3af;
          margin-top: 0.25rem;
        }
        .stats-row {
          display: flex;
          justify-content: space-between;
          font-size: 0.875rem;
          margin-bottom: 0.5rem;
        }
        .stat-label {
          color: #aaa;
        }
        .stat-value {
          font-weight: 700;
        }
        .progress-bar-bg {
          background: #374151;
          height: 0.5rem;
          border-radius: 0.25rem;
          overflow: hidden;
        }
        .progress-fill {
          height: 100%;
          background: linear-gradient(90deg, #00d4ff, #7b2cbf);
          border-radius: 0.25rem;
        }
      `}</style>

      <MotionDiv
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="metrics-panel"
      >
        <div className="score-section">
          <div className="score-number">{scanResult.score}%</div>
          <div className="score-label">SECURITY SCORE</div>
        </div>

        <div className="stats-row">
          <span className="stat-label">RISK LEVEL</span>
          <span className="stat-value" style={{ color: riskColor }}>
            {scanResult.risk_level}
          </span>
        </div>

        <div className="stats-row">
          <span className="stat-label">TOTAL ISSUES</span>
          <span className="stat-value" style={{ color: '#00d4ff' }}>
            {scanResult.total_issues}
          </span>
        </div>

        <div className="progress-bar-bg">
          <MotionDiv
            initial={{ width: 0 }}
            animate={{ width: `${scanResult.score}%` }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="progress-fill"
          />
        </div>
      </MotionDiv>
    </>
  );
}