'use client';

import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function Login() {
  const router = useRouter();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();

    if (!username.trim() || !password.trim()) {
      setError('Please enter username and password');
      return;
    }

    if (loading) return;

    setError('');
    setLoading(true);

    timeoutRef.current = setTimeout(() => {
      localStorage.setItem('aegisx_auth', 'true');
      localStorage.setItem('aegisx_user', username);
      router.push('/');
    }, 600);
  };

  const handleGithubDemo = () => {
    if (loading) return;

    setLoading(true);

    timeoutRef.current = setTimeout(() => {
      localStorage.setItem('aegisx_auth', 'true');
      localStorage.setItem('aegisx_user', 'github_demo');
      router.push('/');
    }, 500);
  };

  return (
    <>
      <style>{`
        /* Base styles */
        .login-page {
          min-height: 100vh;
          background: linear-gradient(135deg, #0a0a0f, #0f0f1a);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 1.5rem;
          position: relative;
          overflow: hidden;
        }
        /* Background glow */
        .glow-1 {
          position: absolute;
          width: 400px;
          height: 400px;
          background: rgba(0, 212, 255, 0.1);
          border-radius: 50%;
          filter: blur(120px);
          top: 5rem;
          left: 5rem;
        }
        .glow-2 {
          position: absolute;
          width: 400px;
          height: 400px;
          background: rgba(123, 44, 191, 0.1);
          border-radius: 50%;
          filter: blur(120px);
          bottom: 5rem;
          right: 5rem;
        }
        /* Glass panel */
        .glass-panel {
          background: rgba(10, 10, 20, 0.6);
          backdrop-filter: blur(12px);
          border: 1px solid rgba(0, 212, 255, 0.3);
          border-radius: 1rem;
          box-shadow: 0 0 20px rgba(0, 212, 255, 0.1);
          transition: all 0.3s ease;
          width: 100%;
          max-width: 28rem;
          padding: 2rem;
          position: relative;
          z-index: 10;
        }
        .glass-panel:hover {
          border-color: rgba(0, 212, 255, 0.6);
          box-shadow: 0 0 30px rgba(0, 212, 255, 0.2);
        }
        /* Header */
        .text-center {
          text-align: center;
          margin-bottom: 2rem;
        }
        .gradient-text {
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
        .welcome-title {
          font-size: 1.875rem;
          font-weight: 700;
          margin-bottom: 0.5rem;
        }
        .subtitle {
          color: #9ca3af;
        }
        /* Error message */
        .error-message {
          margin-bottom: 1rem;
          padding: 0.75rem;
          background: rgba(255, 51, 102, 0.2);
          border: 1px solid rgba(255, 51, 102, 0.5);
          border-radius: 0.5rem;
          color: #ff9999;
          font-size: 0.875rem;
        }
        /* Form */
        .form-group {
          margin-bottom: 1.25rem;
        }
        .form-label {
          display: block;
          font-size: 0.875rem;
          font-weight: 500;
          margin-bottom: 0.5rem;
        }
        .form-input {
          width: 100%;
          padding: 0.5rem 1rem;
          background: rgba(0, 0, 0, 0.3);
          border: 1px solid #374151;
          border-radius: 0.5rem;
          color: white;
          transition: all 0.2s;
        }
        .form-input:focus {
          outline: none;
          border-color: #00d4ff;
          box-shadow: 0 0 0 1px #00d4ff;
        }
        /* Button */
        .signin-btn {
          width: 100%;
          padding: 0.5rem 1rem;
          background: linear-gradient(90deg, #00d4ff, #7b2cbf);
          border: none;
          border-radius: 0.5rem;
          font-weight: 600;
          color: white;
          cursor: pointer;
          transition: opacity 0.2s;
        }
        .signin-btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }
        .signin-btn:not(:disabled):hover {
          opacity: 0.9;
        }
        /* Divider */
        .divider {
          position: relative;
          margin: 1.5rem 0;
        }
        .divider-line {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
        }
        .divider-line hr {
          width: 100%;
          border-top: 1px solid #374151;
        }
        .divider-text {
          position: relative;
          display: flex;
          justify-content: center;
          font-size: 0.75rem;
        }
        .divider-text span {
          padding: 0 0.5rem;
          background: #141428;
          color: #9ca3af;
        }
        /* GitHub button */
        .github-btn {
          width: 100%;
          padding: 0.5rem 1rem;
          border: 1px solid #374151;
          border-radius: 0.5rem;
          font-weight: 600;
          background: transparent;
          color: white;
          cursor: pointer;
          transition: background 0.2s;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
        }
        .github-btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }
        .github-btn:not(:disabled):hover {
          background: rgba(255, 255, 255, 0.05);
        }
      `}</style>

      <div className="login-page">
        <div className="glow-1" />
        <div className="glow-2" />

        <div className="glass-panel">
          <div className="text-center">
            <h1 className="welcome-title gradient-text">Welcome Back</h1>
            <p className="subtitle">Sign in to access AEGIS-X</p>
          </div>

          {error && <div className="error-message">{error}</div>}

          <form onSubmit={handleLogin}>
            <div className="form-group">
              <label className="form-label">Username</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="form-input"
                placeholder="Enter username"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="form-input"
                placeholder="••••••"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="signin-btn"
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <div className="divider">
            <div className="divider-line"><hr /></div>
            <div className="divider-text"><span>OR</span></div>
          </div>

          <button
            onClick={handleGithubDemo}
            disabled={loading}
            className="github-btn"
          >
            <span>🐙</span> Continue with GitHub Demo
          </button>
        </div>
      </div>
    </>
  );
}