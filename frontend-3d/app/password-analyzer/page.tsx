'use client';

import { useState, useEffect } from 'react';

export default function PasswordAnalyzer() {
  const [password, setPassword] = useState('');
  const [strength, setStrength] = useState(0);
  const [feedback, setFeedback] = useState('');
  const [commonPasswords, setCommonPasswords] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  // Load Kaggle dataset (passwords.csv) from public folder
  useEffect(() => {
    const loadDataset = async () => {
      try {
        const response = await fetch('/data/passwords.csv');
        if (!response.ok) throw new Error('CSV not found');
        const text = await response.text();
        const lines = text.split('\n');
        const passwords: string[] = [];

        // Skip header if present
        const startIdx = lines[0].toLowerCase().includes('password') ? 1 : 0;

        for (let i = startIdx; i < lines.length; i++) {
          const line = lines[i].trim();
          if (line) {
            // CSV format: rank,password,category,...
            const parts = line.split(',');
            if (parts.length >= 2) {
              let pwd = parts[1].replace(/^"|"$/g, '').toLowerCase();
              if (pwd) passwords.push(pwd);
            }
          }
        }
        setCommonPasswords(passwords);
        console.log(`Loaded ${passwords.length} common passwords from Kaggle`);
      } catch (err) {
        console.error('Failed to load Kaggle dataset, using fallback', err);
        setCommonPasswords([
          '123456', 'password', '123456789', '12345', 'qwerty', 'abc123',
          'password1', 'admin', 'letmein', 'welcome', 'monkey', 'dragon'
        ]);
      } finally {
        setLoading(false);
      }
    };
    loadDataset();
  }, []);

  const analyzePassword = (pwd: string) => {
    setPassword(pwd);
    if (!pwd) {
      setStrength(0);
      setFeedback('Enter a password to analyze');
      return;
    }

    let score = 0;
    const details = [];

    // Length
    if (pwd.length >= 12) score += 30;
    else if (pwd.length >= 8) score += 20;
    else if (pwd.length >= 6) score += 10;
    else details.push('Use at least 8 characters');

    // Mixed case
    if (/[a-z]/.test(pwd) && /[A-Z]/.test(pwd)) score += 25;
    else details.push('Use uppercase & lowercase');

    // Numbers
    if (/\d/.test(pwd)) score += 25;
    else details.push('Add numbers');

    // Special characters
    if (/[^a-zA-Z0-9]/.test(pwd)) score += 20;
    else details.push('Use special characters (!@#$ etc.)');

    // Check against breached dataset
    const isCommon = commonPasswords.includes(pwd.toLowerCase());
    if (isCommon) {
      score = Math.min(score, 20);
      details.unshift('❌ This password appears in breached datasets!');
    }

    setStrength(score);

    let strengthText = '';
    if (score >= 80) strengthText = 'Strong ✅';
    else if (score >= 60) strengthText = 'Good ⚠️';
    else if (score >= 40) strengthText = 'Weak ⚠️';
    else strengthText = 'Very Weak ❌';

    setFeedback(`${strengthText}${details.length ? ' • ' + details.slice(0,3).join(' • ') : ''}`);
  };

  const getBarColor = () => {
    if (strength >= 80) return '#00d4ff';
    if (strength >= 60) return '#44ff88';
    if (strength >= 40) return '#ffaa44';
    return '#ff3366';
  };

  return (
    <>
      <style>{`
        .password-analyzer {
          min-height: calc(100vh - 90px);
          padding: 2rem 1rem;
          background: radial-gradient(circle at 20% 30%, rgba(0,212,255,0.05), transparent);
        }
        .pa-container {
          max-width: 1280px;
          margin: 0 auto;
          width: 100%;
          padding: 0 1.5rem;
        }
        .pa-header {
          text-align: center;
          margin-bottom: 2rem;
        }
        .pa-header h1 {
          font-size: 2.2rem;
          font-weight: 800;
          margin-bottom: 0.5rem;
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
        .pa-header p {
          color: #aaa;
        }
        .pa-card {
          max-width: 600px;
          margin: 0 auto;
          padding: 2rem;
          background: rgba(10, 10, 20, 0.6);
          backdrop-filter: blur(12px);
          border: 1px solid rgba(0, 212, 255, 0.3);
          border-radius: 24px;
          box-shadow: 0 0 20px rgba(0, 212, 255, 0.1);
          transition: all 0.3s ease;
        }
        .pa-card:hover {
          border-color: rgba(0, 212, 255, 0.6);
          box-shadow: 0 0 30px rgba(0, 212, 255, 0.2);
        }
        .input-group {
          margin-bottom: 1.5rem;
        }
        .input-group label {
          display: block;
          margin-bottom: 0.5rem;
          font-weight: 500;
          color: #00d4ff;
        }
        .password-input {
          width: 100%;
          padding: 0.8rem;
          background: rgba(0,0,0,0.6);
          border: 1px solid #333;
          border-radius: 12px;
          color: white;
          font-family: monospace;
          font-size: 1rem;
        }
        .password-input:focus {
          border-color: #00d4ff;
          outline: none;
        }
        .strength-meter {
          margin: 1.5rem 0;
        }
        .strength-bar-bg {
          height: 10px;
          background: #222;
          border-radius: 5px;
          overflow: hidden;
        }
        .strength-bar {
          height: 100%;
          transition: width 0.3s ease, background-color 0.3s;
        }
        .strength-feedback {
          margin-top: 0.5rem;
          font-size: 0.85rem;
          font-weight: 500;
          min-height: 2rem;
        }
        .dataset-loading, .dataset-info {
          text-align: center;
          font-size: 0.75rem;
          padding: 0.5rem;
          background: rgba(0,212,255,0.1);
          border-radius: 8px;
          margin: 1rem 0;
          color: #00d4ff;
        }
        .tips {
          margin-top: 2rem;
          padding-top: 1rem;
          border-top: 1px solid rgba(255,255,255,0.1);
        }
        .tips h3 {
          font-size: 1rem;
          margin-bottom: 0.5rem;
        }
        .tips ul {
          list-style: none;
          padding-left: 0;
        }
        .tips li {
          font-size: 0.8rem;
          color: #bbb;
          margin-bottom: 0.3rem;
          padding-left: 1rem;
          position: relative;
        }
        .tips li::before {
          content: '→';
          position: absolute;
          left: 0;
          color: #00d4ff;
        }
        @media (max-width: 600px) {
          .pa-card { padding: 1.5rem; }
          .pa-header h1 { font-size: 1.6rem; }
          .pa-container { padding: 0 1rem; }
        }
      `}</style>

      <div className="password-analyzer">
        <div className="pa-container">
          <div className="pa-header">
            <h1>🔐 Password Strength Analyzer</h1>
            <p>Powered by <strong>Kaggle's breached passwords dataset</strong> – checks against real compromised passwords</p>
          </div>

          <div className="pa-card">
            <div className="input-group">
              <label>Enter a password to test</label>
              <input
                type="text"
                value={password}
                onChange={(e) => analyzePassword(e.target.value)}
                placeholder="e.g., mySecureP@ssw0rd"
                className="password-input"
              />
            </div>

            <div className="strength-meter">
              <div className="strength-bar-bg">
                <div className="strength-bar" style={{ width: `${strength}%`, backgroundColor: getBarColor() }} />
              </div>
              <div className="strength-feedback">{feedback || ' '}</div>
            </div>

            {loading && <div className="dataset-loading">📊 Loading breached password dataset...</div>}
            {!loading && (
              <div className="dataset-info">
                ✅ Loaded {commonPasswords.length.toLocaleString()} common passwords from Kaggle
              </div>
            )}

            <div className="tips">
              <h3>📌 Strong password tips</h3>
              <ul>
                <li>At least 12 characters</li>
                <li>Mix uppercase, lowercase, numbers, symbols</li>
                <li>Avoid dictionary words or keyboard patterns (qwerty, 123456)</li>
                <li>Never reuse passwords across sites</li>
                <li>Use a password manager</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}