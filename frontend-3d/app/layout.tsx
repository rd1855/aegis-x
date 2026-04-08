import type { Metadata } from 'next';
import { Inter, Space_Mono } from 'next/font/google';
import './globals.css';
import Navbar from './components/Navbar';

// ✅ Optimized font loading (better than CSS import)
const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

const spaceMono = Space_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  weight: ['400', '700'],
});

export const metadata: Metadata = {
  title: 'AEGIS-X | AI Cyber Security Platform',
  description:
    '3D threat visualization, vulnerability scanning, and AI-powered remediation',
  keywords: ['cybersecurity', 'AI security', 'threat detection', 'devsecops'],
  authors: [{ name: 'AEGIS-X Team' }],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceMono.variable}`}>
      <body className="min-h-screen bg-[#0a0a0f] text-gray-200 antialiased">
        
        {/* 🔥 Background grid / glow layer */}
        <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_20%_20%,rgba(0,212,255,0.08),transparent_40%)]" />

        {/* Navbar */}
        <Navbar />

        {/* Main content */}
        <main className="container py-6">
          {children}
        </main>

      </body>
    </html>
  );
}