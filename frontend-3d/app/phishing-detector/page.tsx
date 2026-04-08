'use client';

import { useState, useEffect } from 'react';

export default function PhishingDetector() {
  const [url, setUrl] = useState('');
  const [result, setResult] = useState<{ isPhishing: boolean; reasons: string[] } | null>(null);
  const [phishingDataset, setPhishingDataset] = useState<string[]>([]);
  const [datasetLoaded, setDatasetLoaded] = useState(false);
  const [loading, setLoading] = useState(true);

  // Load phishing dataset from CSV
  useEffect(() => {
    const loadDataset = async () => {
      try {
        const response = await fetch('/data/phishing-urls.csv');
        if (!response.ok) throw new Error('Dataset not found');
        const text = await response.text();
        const lines = text.split('\n');
        const urls: string[] = [];
        // Skip header (first line)
        for (let i = 1; i < lines.length; i++) {
          const line = lines[i].trim();
          if (line) {
            const urlPart = line.split(',')[0];
            if (urlPart) urls.push(urlPart.toLowerCase());
          }
        }
        setPhishingDataset(urls);
        console.log(`Loaded ${urls.length} phishing URLs from dataset`);
      } catch (err) {
        console.error('Failed to load phishing dataset:', err);
        // Fallback with common phishing patterns
        setPhishingDataset([
          'bit.ly/fake', 'tinyurl.com/scam', 'login-verify.tk', 'secure-login.ga',
          'paypal-verification.ml', 'appleid-verify.cf'
        ]);
      } finally {
        setDatasetLoaded(true);
        setLoading(false);
      }
    };
    loadDataset();
  }, []);

  const checkUrl = (input: string) => {
    setUrl(input);
    if (!input) {
      setResult(null);
      return;
    }

    const reasons: string[] = [];
    let isPhishing = false;
    const lowerUrl = input.toLowerCase();

    // Rule-based checks
    if (lowerUrl.includes('bit.ly') || lowerUrl.includes('tinyurl') || lowerUrl.includes('shorturl')) {
      reasons.push('URL shortener – can hide real destination');
      isPhishing = true;
    }
    if (lowerUrl.match(/[0-9]+\.[0-9]+\.[0-9]+\.[0-9]+/)) {
      reasons.push('Uses IP address instead of domain name');
      isPhishing = true;
    }
    if ((lowerUrl.match(/-/g) || []).length > 2) {
      reasons.push('Multiple hyphens – common in fake domains');
      isPhishing = true;
    }
    if (lowerUrl.includes('login') || lowerUrl.includes('verify') || lowerUrl.includes('secure')) {
      reasons.push('Contains suspicious keyword (login/verify/secure)');
      isPhishing = true;
    }
    if (lowerUrl.includes('.tk') || lowerUrl.includes('.ml') || lowerUrl.includes('.ga') || lowerUrl.includes('.cf')) {
      reasons.push('Suspicious top-level domain (.tk, .ml, .ga, .cf)');
      isPhishing = true;
    }
    if (lowerUrl.length > 75) {
      reasons.push('Very long URL – often used to hide malicious intent');
      isPhishing = true;
    }
    // Check for common typosquatting
    if (lowerUrl.includes('g00gle') || lowerUrl.includes('faceb00k') || lowerUrl.includes('micros0ft')) {
      reasons.push('Typosquatting detected (numbers replacing letters)');
      isPhishing = true;
    }

    // Dataset match (exact)
    if (datasetLoaded && phishingDataset.includes(lowerUrl)) {
      reasons.push('⚠️ Exact match with known phishing database');
      isPhishing = true;
    }

    if (reasons.length === 0) {
      reasons.push('No obvious phishing indicators – but always stay cautious.');
    }

    setResult({ isPhishing, reasons });
  };

  return (
    <>
      <style>{`
        .pd-container {
          min-height: calc(100vh - 90px);
          padding: 2rem 1rem;
          background: radial-gradient(circle at 20% 30%, rgba(0,212,255,0.05), transparent);
        }
        .pd-wrapper {
          max-width: 1280px;
          margin: 0 auto;
          width: 100%;
          padding: 0 1.5rem;
        }
        .pd-header {
          text-align: center;
          margin-bottom: 2rem;
        }
        .pd-header h1 {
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
        .pd-header p {
          color: #aaa;
        }
        .pd-card {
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
        .pd-card:hover {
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
        .url-input {
          width: 100%;
          padding: 0.8rem;
          background: rgba(0,0,0,0.6);
          border: 1px solid #333;
          border-radius: 12px;
          color: white;
          font-family: monospace;
          font-size: 1rem;
        }
        .url-input:focus {
          border-color: #00d4ff;
          outline: none;
        }
        .result {
          padding: 1rem;
          border-radius: 12px;
          margin: 1.5rem 0;
        }
        .result.phish {
          background: rgba(255,51,102,0.1);
          border: 1px solid #ff3366;
        }
        .result.safe {
          background: rgba(68,255,136,0.1);
          border: 1px solid #44ff88;
        }
        .result-icon {
          font-size: 2rem;
          text-align: center;
        }
        .result-title {
          font-weight: bold;
          text-align: center;
          margin: 0.5rem 0;
        }
        .reasons {
          list-style: none;
          padding-left: 1rem;
          margin: 0;
        }
        .reasons li {
          font-size: 0.85rem;
          margin: 0.3rem 0;
          position: relative;
        }
        .reasons li::before {
          content: '•';
          color: #00d4ff;
          position: absolute;
          left: -0.8rem;
        }
        .dataset-info {
          text-align: center;
          font-size: 0.7rem;
          color: #00d4ff;
          margin-top: 1rem;
          padding: 0.25rem;
          background: rgba(0,212,255,0.1);
          border-radius: 8px;
        }
        .phishing-tips {
          margin-top: 2rem;
          padding-top: 1rem;
          border-top: 1px solid rgba(255,255,255,0.1);
        }
        .phishing-tips h3 {
          font-size: 1rem;
          margin-bottom: 0.5rem;
        }
        .phishing-tips ul {
          list-style: none;
          padding-left: 0;
        }
        .phishing-tips li {
          font-size: 0.8rem;
          color: #bbb;
          margin-bottom: 0.3rem;
          padding-left: 1rem;
          position: relative;
        }
        .phishing-tips li::before {
          content: '→';
          position: absolute;
          left: 0;
          color: #00d4ff;
        }
        @media (max-width: 600px) {
          .pd-card { padding: 1.5rem; }
          .pd-header h1 { font-size: 1.6rem; }
          .pd-wrapper { padding: 0 1rem; }
        }
      `}</style>

      <div className="pd-container">
        <div className="pd-wrapper">
          <div className="pd-header">
            <h1>🎣 Phishing URL Detector</h1>
            <p>Rule‑based analysis + <strong>dataset of known phishing URLs</strong></p>
          </div>

          <div className="pd-card">
            <div className="input-group">
              <label>Enter a URL to test</label>
              <input
                type="text"
                value={url}
                onChange={(e) => checkUrl(e.target.value)}
                placeholder="https://example.com/login"
                className="url-input"
              />
            </div>

            {result && (
              <div className={`result ${result.isPhishing ? 'phish' : 'safe'}`}>
                <div className="result-icon">{result.isPhishing ? '⚠️' : '✅'}</div>
                <div className="result-title">
                  {result.isPhishing ? 'Potential Phishing URL' : 'Looks Safe'}
                </div>
                <ul className="reasons">
                  {result.reasons.map((r, i) => (
                    <li key={i}>{r}</li>
                  ))}
                </ul>
              </div>
            )}

            {!loading && datasetLoaded && (
              <div className="dataset-info">
                📊 Loaded {phishingDataset.length} known phishing URLs from dataset
              </div>
            )}

            <div className="phishing-tips">
              <h3>📌 How to stay safe</h3>
              <ul>
                <li>Hover over links before clicking</li>
                <li>Check for misspellings in domain names (e.g., go0gle.com)</li>
                <li>Never enter credentials on unexpected pop-ups</li>
                <li>Use a password manager – it won't auto-fill on fake sites</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}