'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const auth = localStorage.getItem('aegisx_auth');
    setIsLoggedIn(!!auth);
  }, []);

  if (pathname === '/login') return null;

  const links = [
    { href: '/', label: 'Home' },
    { href: '/password-analyzer', label: 'Password Analyzer' },
    { href: '/phishing-detector', label: 'Phishing Detector' },
    { href: '/encryption-tool', label: 'Encryption Tool' },
    { href: '/features', label: 'Features' },
    { href: '/about', label: 'About' },
  ];

  const isActive = (href: string) => {
    return pathname === href || pathname.startsWith(href + '/');
  };

  const handleLogout = () => {
    localStorage.clear();
    router.push('/login');
  };

  return (
    <nav className="navbar">
      <div className="logo">
        <Link href="/" className="logo-link">
          <span className="gradient-text">AEGIS-X</span>
        </Link>
        <span className="version">v2.0</span>
      </div>
      <div className="nav-links">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={`nav-link ${isActive(link.href) ? 'active' : ''}`}
          >
            {link.label}
          </Link>
        ))}
        {isLoggedIn ? (
          <button onClick={handleLogout} className="auth-button logout-btn">
            Logout
          </button>
        ) : (
          <Link href="/login" className="auth-button signin-btn">
            Sign In
          </Link>
        )}
      </div>
    </nav>
  );
}