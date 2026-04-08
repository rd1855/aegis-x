'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
// Note: Ensure Scene, MetricsPanel, and IssueList exist in your components folder
import Scene from './components/Scene';
import MetricsPanel from './components/MetricsPanel';
import IssueList from './components/IssueList';

const MOCK_RESULT = {
  score: 68,
  risk_level: 'MEDIUM',
  total_issues: 4,
  vulnerabilities: [
    { id: '1', severity: 'HIGH', title: 'Hardcoded API Key', description: 'AWS secret key found in config.py', file: 'config.py', line: 12, fix: 'Move to environment variables and rotate key', category: 'Hardcoded Secrets' },
    { id: '2', severity: 'MEDIUM', title: 'SQL Injection Risk', description: 'Unsanitized user input in query', file: 'db/queries.py', line: 45, fix: 'Use parameterized queries or an ORM', category: 'Injection' },
    { id: '3', severity: 'LOW', title: 'Outdated Library', description: 'requests==2.25.1 has known vulnerability', file: 'requirements.txt', line: 7, fix: 'Upgrade to requests>=2.31.0', category: 'Dependency Risk' },
    { id: '4', severity: 'HIGH', title: 'Insecure Deserialization', description: 'pickle.load on untrusted data', file: 'utils/serializer.py', line: 89, fix: 'Use JSON or safe serialization format', category: 'Deserialization' },
  ],
};

export default function HomePage() {
  const [logs, setLogs] = useState<string[]>([]);
  const [scanResult, setScanResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [repoUrl, setRepoUrl] = useState('https://github.com/octocat/Hello-World');
  const logEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll logs
  useEffect(() => {
    logEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  const addLog = (msg: string) => {
    setLogs(prev => [...prev, `> ${msg}`]);
  };

  const handleScan = () => {
    setLoading(true);
    setScanResult(null);
    setLogs([]);
    
    // Terminal Sequence
    const sequence = [
      { msg: 'INITIALIZING AEGIS-X SCAN SEQUENCE...', delay: 0 },
      { msg: `TARGET: ${repoUrl}`, delay: 400 },
      { msg: 'CLONING REPOSITORY...', delay: 800 },
      { msg: '✓ REPOSITORY CLONED', delay: 1200 },
      { msg: 'RUNNING BANDIT STATIC ANALYSIS...', delay: 1600 },
      { msg: '✓ 4 PYTHON FILES SCANNED', delay: 2000 },
      { msg: 'CALCULATING RISK SCORE...', delay: 2400 },
    ];

    sequence.forEach(step => {
      setTimeout(() => addLog(step.msg), step.delay);
    });

    setTimeout(() => {
      addLog('✅ SCAN COMPLETE. 4 VULNERABILITIES DETECTED.');
      setScanResult(MOCK_RESULT);
      setLoading(false);
    }, 3000);
  };

  const getSeverityCounts = () => {
    const counts = { HIGH: 0, MEDIUM: 0, LOW: 0 };
    if (!scanResult?.vulnerabilities) return counts;
    scanResult.vulnerabilities.forEach((v: any) => {
      counts[v.severity as keyof typeof counts] += 1;
    });
    return counts;
  };

  // Get vulnerability counts per file
  const getFileCounts = () => {
    if (!scanResult?.vulnerabilities) return [];
    const fileMap = new Map<string, number>();
    scanResult.vulnerabilities.forEach((v: any) => {
      const fileName = v.file.split('/').pop() || v.file;
      fileMap.set(fileName, (fileMap.get(fileName) || 0) + 1);
    });
    return Array.from(fileMap.entries())
      .map(([file, count]) => ({ file, count }))
      .sort((a, b) => b.count - a.count);
  };

  // NEW: Get vulnerability counts per category for bar graph
  const getCategoryCounts = () => {
    if (!scanResult?.vulnerabilities) return [];
    const catMap = new Map<string, number>();
    scanResult.vulnerabilities.forEach((v: any) => {
      const category = v.category || 'Other';
      catMap.set(category, (catMap.get(category) || 0) + 1);
    });
    return Array.from(catMap.entries())
      .map(([category, count]) => ({ category, count }))
      .sort((a, b) => b.count - a.count);
  };

  const counts = getSeverityCounts();
  const fileCounts = getFileCounts();
  const categoryCounts = getCategoryCounts();
  const totalIssues = scanResult?.total_issues || 1;
  const getBarHeight = (cnt: number) => (cnt / totalIssues) * 80;
  const maxFileCount = Math.max(...fileCounts.map(f => f.count), 1);
  const maxCategoryCount = Math.max(...categoryCounts.map(c => c.count), 1);

  return (
    <div className="fixed inset-0 bg-black text-white overflow-hidden font-sans">
      {/* 1. Background Scene */}
      <div className="absolute inset-0 z-0">
        <Scene vulnerabilities={scanResult?.vulnerabilities || []} />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-transparent to-black/90 z-10 pointer-events-none" />

      {/* 2. UI Layer */}
      <div className="relative z-20 h-full flex flex-col p-6 pointer-events-auto">
        
        {/* Header */}
        <motion.header 
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="glass-panel px-6 py-4 flex justify-between items-center mb-6"
        >
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 bg-cyan-500 rounded-full animate-pulse shadow-[0_0_10px_#00d4ff]" />
            <span className="text-2xl font-black tracking-tighter gradient-text">AEGIS-X</span>
          </div>
          <div className="text-[10px] font-mono text-gray-400 uppercase tracking-[0.2em]">
            Status: <span className="text-cyan-400">{loading ? 'Scanning...' : 'Ready'}</span>
          </div>
        </motion.header>

        {/* Top Grid: Controls & Issues */}
        <div className="flex-1 grid grid-cols-12 gap-6 min-h-0">
          
          {/* Left Side: Input & Metrics */}
          <motion.aside 
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="col-span-3 flex flex-col gap-4 overflow-hidden"
          >
            <div className="glass-panel p-5">
              <label className="text-[10px] text-cyan-400 mb-2 block font-mono tracking-widest uppercase">Target Repo</label>
              <input
                type="text"
                value={repoUrl}
                onChange={(e) => setRepoUrl(e.target.value)}
                className="w-full bg-black/40 border border-white/10 rounded-md px-3 py-2 text-sm font-mono text-cyan-100 focus:outline-none focus:border-cyan-500/50"
              />
              <button
                onClick={handleScan}
                disabled={loading}
                className="w-full mt-4 py-3 bg-gradient-to-r from-cyan-600 to-purple-600 rounded-md font-bold text-xs uppercase tracking-widest hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-50"
              >
                {loading ? 'Initializing...' : 'Start System Scan'}
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto custom-scrollbar">
              <MetricsPanel scanResult={scanResult} loading={loading} />
            </div>
          </motion.aside>

          {/* Center: Open Space for 3D Scene */}
          <main className="col-span-6 relative pointer-events-none" />

          {/* Right Side: Issue Feed */}
          <motion.aside 
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="col-span-3 glass-panel overflow-hidden flex flex-col"
          >
            <div className="p-3 border-b border-white/5 bg-white/5 text-[10px] font-mono text-gray-400 tracking-widest">
              VULNERABILITY_FEED
            </div>
            <div className="flex-1 overflow-y-auto custom-scrollbar p-2">
              <IssueList vulnerabilities={scanResult?.vulnerabilities || []} />
            </div>
          </motion.aside>
        </div>

        {/* Bottom Section: Enhanced Analysis Graph & Terminal */}
        <div className="mt-6 grid grid-cols-12 gap-6 h-80">
          
          {/* Analysis View - Now with two graphs side by side */}
          <div className="col-span-7">
            <AnimatePresence>
              {scanResult && !loading && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="glass-panel h-full p-4 flex flex-col overflow-y-auto custom-scrollbar"
                >
                  {/* Top Section: Score Gauge and Severity Distribution */}
                  <div className="grid grid-cols-2 gap-6 mb-4 border-b border-white/10 pb-3">
                    {/* Gauge */}
                    <div className="flex flex-col items-center justify-center">
                      <span className="text-[10px] text-cyan-400 mb-2 font-mono">SECURITY_SCORE</span>
                      <div className="relative w-20 h-20">
                        <svg className="w-full h-full" viewBox="0 0 100 100">
                          <circle cx="50" cy="50" r="40" fill="none" stroke="#222" strokeWidth="8" />
                          <circle
                            cx="50" cy="50" r="40" fill="none"
                            stroke="url(#scoreGradient)"
                            strokeWidth="8"
                            strokeDasharray={`${(scanResult.score / 100) * 251} 251`}
                            strokeLinecap="round"
                            transform="rotate(-90 50 50)"
                            className="transition-all duration-1000"
                          />
                          <defs>
                            <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                              <stop offset="0%" stopColor="#00d4ff" />
                              <stop offset="100%" stopColor="#a855f7" />
                            </linearGradient>
                          </defs>
                          <text x="50" y="58" textAnchor="middle" fill="white" fontSize="20" fontWeight="bold" className="font-mono">
                            {scanResult.score}
                          </text>
                        </svg>
                      </div>
                    </div>

                    {/* Severity Distribution (Vertical Bars) */}
                    <div className="flex flex-col">
                      <span className="text-[10px] text-cyan-400 mb-2 font-mono text-center uppercase">Severity</span>
                      <div className="flex items-end justify-around flex-1 px-2">
                        {['HIGH', 'MEDIUM', 'LOW'].map((sev) => {
                          const count = counts[sev as keyof typeof counts];
                          const barHeight = getBarHeight(count);
                          const color = sev === 'HIGH' ? '#ff3366' : sev === 'MEDIUM' ? '#ffaa44' : '#44ff88';
                          return (
                            <div key={sev} className="flex flex-col items-center w-full">
                              <motion.div 
                                initial={{ height: 0 }}
                                animate={{ height: `${barHeight}%` }}
                                className="w-6 rounded-t-sm"
                                style={{ backgroundColor: color, boxShadow: `0 0 15px ${color}33` }}
                              />
                              <span className="text-[9px] mt-1 font-mono text-gray-500">{sev}</span>
                              <span className="text-[10px] font-mono text-gray-400">{count}</span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Bottom Section: Two Column Graphs */}
                  <div className="flex-1 grid grid-cols-2 gap-4 min-h-0">
                    {/* Left: File Density (Horizontal Bar Graph) */}
                    <div className="flex flex-col overflow-hidden">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-[9px] text-cyan-400 font-mono tracking-wider uppercase">By File</span>
                        <span className="text-[8px] text-gray-500 font-mono">issues</span>
                      </div>
                      <div className="space-y-1.5 overflow-y-auto custom-scrollbar pr-1">
                        {fileCounts.length > 0 ? (
                          fileCounts.map(({ file, count }) => {
                            const barWidth = (count / maxFileCount) * 100;
                            let barColor = 'bg-gradient-to-r from-yellow-500 to-orange-500';
                            if (count >= 2) barColor = 'bg-gradient-to-r from-red-500 to-red-600';
                            else if (count === 1) barColor = 'bg-gradient-to-r from-yellow-500 to-orange-500';
                            
                            return (
                              <div key={file} className="group">
                                <div className="flex justify-between text-[9px] font-mono mb-0.5">
                                  <span className="text-gray-300 truncate max-w-[80px]" title={file}>{file}</span>
                                  <span className="text-gray-400">{count}</span>
                                </div>
                                <div className="w-full h-4 bg-white/5 rounded-sm overflow-hidden">
                                  <motion.div
                                    initial={{ width: 0 }}
                                    animate={{ width: `${barWidth}%` }}
                                    transition={{ duration: 0.4, ease: "easeOut" }}
                                    className={`h-full ${barColor} rounded-sm`}
                                  />
                                </div>
                              </div>
                            );
                          })
                        ) : (
                          <div className="text-center text-gray-500 text-[10px] py-4">No data</div>
                        )}
                      </div>
                    </div>

                    {/* Right: NEW Vertical Bar Graph by Category */}
                    <div className="flex flex-col overflow-hidden">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-[9px] text-cyan-400 font-mono tracking-wider uppercase">By Category</span>
                        <span className="text-[8px] text-gray-500 font-mono">count</span>
                      </div>
                      <div className="flex-1 flex items-end justify-around gap-1 px-1">
                        {categoryCounts.length > 0 ? (
                          categoryCounts.map(({ category, count }) => {
                            const barHeightPercent = (count / maxCategoryCount) * 100;
                            // Color based on count severity
                            let barColor = '#44ff88';
                            if (count >= 2) barColor = '#ff3366';
                            else if (count === 1) barColor = '#ffaa44';
                            return (
                              <div key={category} className="flex flex-col items-center w-full h-full justify-end">
                                <motion.div
                                  initial={{ height: 0 }}
                                  animate={{ height: `${barHeightPercent}%` }}
                                  transition={{ duration: 0.5, ease: "easeOut" }}
                                  className="w-full max-w-[40px] rounded-t-sm"
                                  style={{ backgroundColor: barColor, boxShadow: `0 0 12px ${barColor}66` }}
                                />
                                <span className="text-[8px] mt-1 font-mono text-gray-400 text-center break-words max-w-[60px]">{category}</span>
                                <span className="text-[9px] font-mono text-gray-300">{count}</span>
                              </div>
                            );
                          })
                        ) : (
                          <div className="text-center text-gray-500 text-[10px] py-4 w-full">No categories</div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Graph Legend */}
                  <div className="flex gap-3 mt-2 pt-2 border-t border-white/5 text-[7px] font-mono text-gray-500 justify-center">
                    <div className="flex items-center gap-1">
                      <div className="w-2 h-2 rounded-sm bg-red-500"></div>
                      <span>High (≥2)</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <div className="w-2 h-2 rounded-sm bg-yellow-500"></div>
                      <span>Medium (1)</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <div className="w-2 h-2 rounded-sm bg-green-500"></div>
                      <span>Low</span>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Terminal View */}
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="col-span-5 glass-panel p-4 flex flex-col overflow-hidden bg-black/60"
          >
            <div className="flex justify-between items-center mb-2 border-b border-white/5 pb-1">
              <span className="text-[9px] text-cyan-500 font-mono">AEGIS_OS_TERMINAL</span>
              <span className="text-[9px] text-gray-600 font-mono italic">v2.0.4-stable</span>
            </div>
            <div className="flex-1 overflow-y-auto font-mono text-[11px] text-gray-400 space-y-1 custom-scrollbar">
              {logs.length === 0 ? (
                <div className="opacity-20">Awaiting system instructions...</div>
              ) : (
                logs.map((log, i) => (
                  <div key={i} className="flex gap-2">
                    <span className="text-cyan-900 select-none">[{i}]</span>
                    <span className={log.includes('✅') || log.includes('✓') ? 'text-green-400' : ''}>{log}</span>
                  </div>
                ))
              )}
              <div ref={logEndRef} />
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}