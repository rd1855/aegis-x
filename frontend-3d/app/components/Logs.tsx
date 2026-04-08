'use client';

import { useEffect, useRef } from 'react';

interface LogsProps {
  logs: string[];
}

export default function Logs({ logs }: LogsProps) {
  const logContainerRef = useRef<HTMLDivElement>(null);

  // ✅ Smooth auto-scroll
  useEffect(() => {
    logContainerRef.current?.scrollTo({
      top: logContainerRef.current.scrollHeight,
      behavior: 'smooth',
    });
  }, [logs]);

  return (
    <div className="glass-panel p-4 h-full flex flex-col">
      {/* Header */}
      <h3 className="text-sm font-semibold text-cyan-400 mb-2 flex items-center gap-2">
        🖥️ Live Scan Logs
        <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
      </h3>

      {/* Logs Container */}
      <div
        ref={logContainerRef}
        className="flex-1 h-32 overflow-y-auto font-mono text-xs space-y-1 bg-black/30 rounded p-2"
      >
        {logs.length === 0 ? (
          <p className="text-gray-500">Waiting for scan...</p>
        ) : (
          logs.map((log, idx) => (
            <div
              key={idx}
              className="text-gray-300 border-l-2 border-cyan-500 pl-2 hover:bg-white/5 transition"
            >
              {log}
            </div>
          ))
        )}
      </div>
    </div>
  );
}