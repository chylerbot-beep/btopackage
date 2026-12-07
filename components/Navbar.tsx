'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navLinks = [
  { href: '/packages/3-room', label: '3-Room' },
  { href: '/packages/4-room', label: '4-Room' },
  { href: '/packages/5-room', label: '5-Room' },
  { href: '/price-guide', label: 'Price Guide' },
  { href: '/real-bto-costs', label: 'Real Costs' },
];

const mobileGuideLinks = [
  { href: '/ocs-guide', label: 'OCS-In vs Out' },
  { href: '/bto-defect-check', label: 'Defect Checklist' },
  { href: '/electrical-cost', label: 'Electrical Cost' },
  { href: '/bto-renovation-timeline', label: 'Reno Timeline' },
  { href: '/directory', label: 'HDB Directory' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  if (pathname.startsWith('/admin')) {
    return null;
  }

  return (
    <header className="sticky top-0 z-40 border-b border-[#E5E0D8] bg-white">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-[54px] max-w-7xl items-center justify-between gap-3 px-4"
      >
        <Link
          href="/"
          className="shrink-0 text-[18px] font-extrabold tracking-tight text-[#1B4332]"
          style={{ fontFamily: 'Bricolage Grotesque, sans-serif' }}
        >
          BTOPACKAGE.SG
        </Link>

        {/* Desktop links */}
        <div className="hidden items-center gap-5 md:flex">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`whitespace-nowrap text-[13px] font-semibold transition-colors ${
                  isActive ? 'text-[#1B4332] underline underline-offset-4' : 'text-[#1B4332] hover:text-[#2D6A4F]'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        {/* Mobile navigation pill */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="md:!hidden inline-flex !min-h-[38px] items-center gap-1.5 rounded-full border border-[#D1D5DB] bg-[#F9F7F4] !px-3.5 text-[13px] font-semibold text-[#1B4332] transition-colors hover:border-[#1B4332] hover:bg-[#F0F7F4]"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 18 18"
            className="h-4 w-4 shrink-0"
            fill="none"
          >
            {menuOpen ? (
              <path
                d="M4.5 4.5l9 9m0-9l-9 9"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            ) : (
              <path
                d="M3 5.25h12M3 9h12M3 12.75h12"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            )}
          </svg>
          <span>{menuOpen ? 'Close' : 'Menu'}</span>
        </button>
      </nav>

      {/* Mobile dropdown drawer */}
      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-[#E5E0D8] bg-white px-4 py-3 shadow-md md:hidden"
        >
          <div className="flex flex-wrap gap-2">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className={`inline-flex min-h-[40px] items-center rounded-full px-4 text-[13px] font-semibold transition-colors ${
                    isActive
                      ? 'bg-[#1B4332] !text-white'
                      : 'border border-[#E5E0D8] bg-[#F9F7F4] text-[#1B4332] hover:border-[#1B4332]'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
          <p className="mb-2 mt-3 text-[11px] font-semibold uppercase tracking-wide text-[#6B7280]">
            BTO Planning Guides
          </p>
          <div className="flex flex-wrap gap-2">
            {mobileGuideLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className={`inline-flex min-h-[36px] items-center rounded-full px-3.5 text-[12px] font-semibold transition-colors ${
                    isActive
                      ? 'bg-[#1B4332] !text-white'
                      : 'border border-[#E5E0D8] bg-white text-[#1B4332] hover:border-[#1B4332]'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
