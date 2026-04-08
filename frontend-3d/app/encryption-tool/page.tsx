'use client';

import { useState } from 'react';

export default function EncryptionTool() {
  const [file, setFile] = useState<File | null>(null);
  const [action, setAction] = useState<'encrypt' | 'decrypt'>('encrypt');
  const [password, setPassword] = useState('');
  const [status, setStatus] = useState('');
  const [lastProcessedFile, setLastProcessedFile] = useState<string | null>(null);
  const [lastAction, setLastAction] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const processFile = async () => {
    if (!file) {
      setStatus('❌ Please select a file');
      return;
    }
    if (!password) {
      setStatus('❌ Please enter a password');
      return;
    }
    if (password.length < 4) {
      setStatus('❌ Password should be at least 4 characters');
      return;
    }

    setIsProcessing(true);
    setStatus(`${action === 'encrypt' ? 'Encrypting' : 'Decrypting'}...`);

    try {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const content = e.target?.result as ArrayBuffer;
          const data = new Uint8Array(content);
          const key = new TextEncoder().encode(password);
          const result = new Uint8Array(data.length);

          // XOR encryption/decryption (same operation)
          for (let i = 0; i < data.length; i++) {
            result[i] = data[i] ^ key[i % key.length];
          }

          const blob = new Blob([result]);
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          const outputFileName = `${action === 'encrypt' ? 'encrypted_' : 'decrypted_'}${file.name}`;
          a.download = outputFileName;
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          URL.revokeObjectURL(url);
          
          setStatus(`✅ Done! File ${action}ed and downloaded as "${outputFileName}"`);
          setLastProcessedFile(file.name);
          setLastAction(action);
        } catch (err) {
          setStatus(`❌ Error processing file: ${err}`);
        } finally {
          setIsProcessing(false);
        }
      };
      reader.onerror = () => {
        setStatus('❌ Error reading file');
        setIsProcessing(false);
      };
      reader.readAsArrayBuffer(file);
    } catch (err) {
      setStatus(`❌ Unexpected error: ${err}`);
      setIsProcessing(false);
    }
  };

  const downloadReport = () => {
    if (!lastProcessedFile && !lastAction) {
      setStatus('❌ No encryption/decryption action recorded yet.');
      return;
    }
    
    const reportContent = `AEGIS-X Encryption Tool Report
================================
Date & Time: ${new Date().toLocaleString()}
Action: ${lastAction === 'encrypt' ? 'Encryption' : 'Decryption'}
File Name: ${lastProcessedFile || 'N/A'}
Status: ${status}
Password Used: ${password ? '********' : 'Not provided'}
Note: XOR encryption is for demonstration purposes only.
================================
AEGIS-X Cyber Security Platform`;
    
    const blob = new Blob([reportContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `encryption_report_${Date.now()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setStatus('📄 Report downloaded.');
  };

  return (
    <>
      <style>{`
        .encryption-tool {
          min-height: calc(100vh - 90px);
          padding: 2rem 1rem;
          background: radial-gradient(circle at 20% 30%, rgba(0,212,255,0.05), transparent);
        }
        .encryption-container {
          max-width: 1280px;
          margin: 0 auto;
          width: 100%;
          padding: 0 1.5rem;
        }
        .encryption-header {
          text-align: center;
          margin-bottom: 2rem;
        }
        .encryption-header h1 {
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
        .encryption-header p {
          color: #aaa;
        }
        .encryption-card {
          max-width: 500px;
          margin: 0 auto;
          padding: 2rem;
          background: rgba(10, 10, 20, 0.6);
          backdrop-filter: blur(12px);
          border: 1px solid rgba(0, 212, 255, 0.3);
          border-radius: 24px;
          box-shadow: 0 0 20px rgba(0, 212, 255, 0.1);
          transition: all 0.3s ease;
        }
        .encryption-card:hover {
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
        .input-group input {
          width: 100%;
          padding: 0.8rem;
          background: rgba(0,0,0,0.6);
          border: 1px solid #333;
          border-radius: 12px;
          color: white;
        }
        .input-group input:focus {
          border-color: #00d4ff;
          outline: none;
        }
        .button-group {
          display: flex;
          gap: 1rem;
          margin-bottom: 1rem;
        }
        .action-btn {
          flex: 1;
          padding: 0.7rem;
          background: rgba(0,0,0,0.6);
          border: 1px solid #333;
          border-radius: 8px;
          color: white;
          cursor: pointer;
          transition: 0.2s;
        }
        .action-btn.active {
          border-color: #00d4ff;
          background: rgba(0,212,255,0.2);
          color: #00d4ff;
        }
        .action-btn:hover {
          border-color: #00d4ff;
        }
        .action-buttons {
          display: flex;
          gap: 1rem;
          margin-top: 0.5rem;
        }
        .process-btn, .report-btn {
          flex: 1;
          padding: 0.8rem;
          border: none;
          border-radius: 12px;
          font-weight: bold;
          cursor: pointer;
          transition: 0.2s;
        }
        .process-btn {
          background: linear-gradient(90deg, #00d4ff, #7b2cbf);
          color: white;
        }
        .process-btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }
        .report-btn {
          background: rgba(0,212,255,0.2);
          border: 1px solid #00d4ff;
          color: #00d4ff;
        }
        .report-btn:hover {
          background: rgba(0,212,255,0.4);
          transform: translateY(-1px);
        }
        .status {
          margin-top: 1rem;
          text-align: center;
          font-size: 0.85rem;
          color: #44ff88;
          word-break: break-word;
        }
        @media (max-width: 600px) {
          .encryption-card { padding: 1.5rem; }
          .encryption-header h1 { font-size: 1.6rem; }
          .encryption-container { padding: 0 1rem; }
        }
      `}</style>

      <div className="encryption-tool">
        <div className="encryption-container">
          <div className="encryption-header">
            <h1>🔐 File Encryption Tool</h1>
            <p>Protect your files with password‑based encryption (XOR)</p>
          </div>

          <div className="encryption-card">
            <div className="input-group">
              <label>Select file</label>
              <input 
                type="file" 
                onChange={(e) => setFile(e.target.files?.[0] || null)} 
                disabled={isProcessing}
              />
            </div>

            <div className="input-group">
              <label>Password (min 4 characters)</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter encryption password"
                disabled={isProcessing}
              />
            </div>

            <div className="button-group">
              <button
                onClick={() => setAction('encrypt')}
                className={`action-btn ${action === 'encrypt' ? 'active' : ''}`}
                disabled={isProcessing}
              >
                Encrypt
              </button>
              <button
                onClick={() => setAction('decrypt')}
                className={`action-btn ${action === 'decrypt' ? 'active' : ''}`}
                disabled={isProcessing}
              >
                Decrypt
              </button>
            </div>

            <div className="action-buttons">
              <button onClick={processFile} className="process-btn" disabled={isProcessing}>
                {isProcessing ? 'PROCESSING...' : (action === 'encrypt' ? 'Encrypt File' : 'Decrypt File')}
              </button>
              <button onClick={downloadReport} className="report-btn" disabled={isProcessing}>
                📄 Download Report
              </button>
            </div>

            {status && <div className="status">{status}</div>}
          </div>
        </div>
      </div>
    </>
  );
}