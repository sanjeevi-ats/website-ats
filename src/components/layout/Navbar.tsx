'use client';

import Link from 'next/link';
import { useState } from 'react';
import { usePathname } from 'next/navigation';
import logo from "../Assests/logo1.png"
const navLinks = [
      { label: 'Home', href: '/' },
    { label: 'Services', href: '/services' },
    { label: 'Technology', href: '/technology' },
    { label: 'Industries', href: '/industries' },
    { label: 'About', href: '/company' },
    { label: 'Contact', href: '/contact' },
];

function AnnouncementBar() {
    const [visible, setVisible] = useState(true);
    if (!visible) return null;

    return (
        <div className="announcement-bar px-4">
            <span>ATS is now accepting new client partnerships for 2026</span>

            <Link
                href="/contact"
                className="flex items-center gap-1 border border-white/40 rounded-full px-3 py-0.5 text-xs hover:bg-white/10 transition-colors whitespace-nowrap"
            >
                Get in Touch
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path d="M1 6h10M6 1l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            </Link>

            <button
                onClick={() => setVisible(false)}
                aria-label="Dismiss"
                className="absolute right-4 top-1/2 -translate-y-1/2 text-white/60 hover:text-white transition-colors"
            >
                ✕
            </button>
        </div>
    );
}

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const pathname = usePathname();

    return (
        <div className="sticky top-0 z-50">
            <AnnouncementBar />

            {/* ✅ MAIN NAVBAR — ALWAYS WHITE */}
          <nav className="bg-white shadow-sm transition-all duration-300">
  <div className="container-lg flex items-center justify-between h-16">

    {/* Logo */}
    
<Link href="/" className="flex items-center gap-2.5 shrink-0">
  <img
  src={logo.src}
  alt="ATS Logo"
  className="w-19 sm:w-27 md:w-29 object-contain"
/>
</Link>

    {/* Your other nav items here */}
  

     {/* Desktop Nav */}
<div className="hidden md:flex items-center gap-4">
  {navLinks.map((link) => {
    const isActive = pathname === link.href;

    return (
      <Link
        key={link.href}
        href={link.href}
        style={{ padding: '15px' }}
        className={`
          text-sm font-semibold rounded-lg transition-all duration-300 cursor-pointer
          ${
            isActive
              ? "bg-gradient-to-r from-purple-500 to-purple-400 text-white"
              : "text-black hover:bg-gradient-to-r from-orange-500 to-yellow-400 hover:text-white"
          }
        `}
      >
        {link.label}
      </Link>
    );
  })}
</div>

                    {/* CTA */}
               <div className="hidden md:block">
  <Link
    href="/contact"
    className="
      text-white
      rounded-xl
      text-base
      font-semibold
      transition-all
      duration-300
      cursor-pointer
      bg-purple-600
      hover:bg-gradient-to-r
      hover:from-orange-500
      hover:to-yellow-400
    "
    style={{ padding: '15px' }}
  >
    Let&apos;s Talk
  </Link>
</div>

                    {/* Mobile Hamburger */}
                    <button
                        className="md:hidden flex flex-col gap-1.5 p-2"
                        onClick={() => setMenuOpen(!menuOpen)}
                        aria-label="Toggle menu"
                    >
                        {[0, 1, 2].map((i) => (
                            <span
                                key={i}
                                className={`block w-5 h-0.5 bg-black transition-all duration-300 ${
                                    menuOpen
                                        ? i === 0
                                            ? 'rotate-45 translate-y-2'
                                            : i === 1
                                            ? 'opacity-0 scale-x-0'
                                            : '-rotate-45 -translate-y-2'
                                        : ''
                                }`}
                            />
                        ))}
                    </button>
                </div>

                {/* Mobile Menu */}
                <div className={`md:hidden overflow-hidden transition-all duration-300 ${menuOpen ? 'max-h-screen' : 'max-h-0'} bg-white border-t border-black/10`}>
                    <div className="container-lg flex flex-col py-4 gap-1">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                onClick={() => setMenuOpen(false)}
                                className={`px-4 py-3 rounded-lg text-sm font-semibold transition-colors ${
                                    pathname === link.href
                                        ? 'text-black bg-black/5'
                                        : 'text-black/70 hover:text-black'
                                }`}
                            >
                                {link.label}
                            </Link>
                        ))}
                     <Link
  href="/contact"
  className="bg-purple-600 hover:bg-purple-700 text-white px-12 py-5 rounded-2xl text-lg font-bold transition-all duration-200 shadow-md hover:shadow-lg"
>
  Let&apos;s Talk
</Link>
                    </div>
                </div>
            </nav>
        </div>
    );
}