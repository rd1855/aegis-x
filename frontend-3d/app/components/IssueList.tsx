'use client';

import { motion } from 'framer-motion';

interface Vulnerability {
  id: string;
  severity: 'HIGH' | 'MEDIUM' | 'LOW';
  title: string;
  description: string;
  file: string;
  line: number;
  fix: string;
}

interface IssueListProps {
  vulnerabilities: Vulnerability[];
}

export default function IssueList({ vulnerabilities }: IssueListProps) {
  // Empty state
  if (!vulnerabilities || vulnerabilities.length === 0) {
    return (
      <>
        <style>{`
          .empty-state {
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            text-align: center;
            height: 100%;
            padding: 1.25rem;
            background: rgba(10, 10, 20, 0.6);
            backdrop-filter: blur(12px);
            border: 1px solid rgba(0, 212, 255, 0.3);
            border-radius: 16px;
            box-shadow: 0 0 20px rgba(0, 212, 255, 0.1);
          }
          .empty-icon { font-size: 3rem; margin-bottom: 0.75rem; }
          .empty-text { color: #9ca3af; }
        `}</style>
        <div className="empty-state">
          <div className="empty-icon">✅</div>
          <p className="empty-text">No threats detected</p>
        </div>
      </>
    );
  }

  // Map severity to colors
  const getSeverityColors = (severity: string) => {
    switch (severity) {
      case 'HIGH':
        return { border: '#ff3366', bg: 'rgba(255,51,102,0.1)', badgeBg: 'rgba(255,51,102,0.3)', badgeText: '#ff9999' };
      case 'MEDIUM':
        return { border: '#ffaa44', bg: 'rgba(255,170,68,0.1)', badgeBg: 'rgba(255,170,68,0.3)', badgeText: '#ffcc88' };
      default:
        return { border: '#44ff88', bg: 'rgba(68,255,136,0.1)', badgeBg: 'rgba(68,255,136,0.3)', badgeText: '#aaffcc' };
    }
  };

  return (
    <>
      <style>{`
        .issue-list-container {
          background: rgba(10, 10, 20, 0.6);
          backdrop-filter: blur(12px);
          border: 1px solid rgba(0, 212, 255, 0.3);
          border-radius: 16px;
          padding: 0.75rem;
          height: 100%;
          overflow-y: auto;
          box-shadow: 0 0 20px rgba(0, 212, 255, 0.1);
        }
        .issue-list-header {
          font-size: 0.75rem;
          font-family: monospace;
          color: #00d4ff;
          margin-bottom: 0.75rem;
          position: sticky;
          top: 0;
          background: rgba(10, 10, 20, 0.8);
          backdrop-filter: blur(8px);
          padding: 0.5rem 0;
        }
        .issue-item {
          padding: 0.75rem;
          border-left: 4px solid;
          border-radius: 8px;
          margin-bottom: 0.75rem;
          transition: transform 0.2s, box-shadow 0.2s;
          cursor: pointer;
        }
        .issue-item:hover {
          transform: scale(1.02);
          box-shadow: 0 0 12px rgba(0, 212, 255, 0.2);
        }
        .issue-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 0.25rem;
        }
        .issue-title {
          font-size: 0.875rem;
          font-weight: 700;
          color: #fff;
        }
        .severity-badge {
          font-size: 0.7rem;
          padding: 0.125rem 0.5rem;
          border-radius: 9999px;
          font-weight: 600;
        }
        .issue-description {
          font-size: 0.75rem;
          color: #d1d5db;
          margin-top: 0.25rem;
        }
        .issue-location {
          font-size: 0.7rem;
          font-family: monospace;
          color: #9ca3af;
          margin-top: 0.5rem;
        }
        .issue-fix {
          font-size: 0.7rem;
          color: #4ade80;
          margin-top: 0.25rem;
          padding-top: 0.25rem;
          border-top: 1px solid #374151;
        }
      `}</style>

      <div className="issue-list-container">
        <div className="issue-list-header">
          🚨 THREAT INTELLIGENCE ({vulnerabilities.length})
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {vulnerabilities.map((v, i) => {
            const colors = getSeverityColors(v.severity);
            return (
              <motion.div
                key={v.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="issue-item"
                style={{
                  borderLeftColor: colors.border,
                  background: `linear-gradient(90deg, ${colors.bg}, transparent)`,
                }}
              >
                <div className="issue-header">
                  <span className="issue-title">{v.title}</span>
                  <span
                    className="severity-badge"
                    style={{
                      backgroundColor: colors.badgeBg,
                      color: colors.badgeText,
                    }}
                  >
                    {v.severity}
                  </span>
                </div>
                <p className="issue-description">{v.description}</p>
                <div className="issue-location">
                  📄 {v.file}:{v.line}
                </div>
                <div className="issue-fix">
                  🔧 {v.fix}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </>
  );
}