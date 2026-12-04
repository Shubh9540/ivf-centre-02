'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FiMenu, FiX } from 'react-icons/fi';
import { IvfCentreHeaderData } from '@/types/templates.types';

interface HeaderProps {
  data: IvfCentreHeaderData;
}

export function Header({ data }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string>('');

  useEffect(() => {
    const sectionLinks = data.navLinks.filter((l) => l.href.includes('#'));

    const updateActiveSection = () => {
      if (window.scrollY < 160) {
        setActiveHref('');
        return;
      }

      const offset = 180;
      let currentHref = '';

      for (const link of sectionLinks) {
        const id = link.href.split('#')[1];
        if (!id) continue;
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= offset && rect.bottom > offset) {
          currentHref = link.href;
        }
      }

      setActiveHref(currentHref);
    };

    updateActiveSection();
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    return () => window.removeEventListener('scroll', updateActiveSection);
  }, [data.navLinks]);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[var(--color-border)] bg-[var(--color-bg-soft)] shadow-sm">
      {/* Main Navigation Bar */}
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8 py-2.5 flex items-center justify-between gap-6">
        <Link
          href="/"
          onClick={() => setActiveHref('')}
          className="flex items-center shrink-0 -ml-3 sm:-ml-4"
        >
          <Image
            src={data.logo}
            alt={data.logoAlt}
            width={280}
            height={96}
            unoptimized
            priority
            className="h-16 sm:h-20 lg:h-[88px] w-auto object-contain rounded-lg mix-blend-multiply"
          />
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-4 xl:gap-6 text-[14px] xl:text-[15px] font-medium text-[var(--color-text)]"
        >
          {data.navLinks.map((link) => {
            const isActive = activeHref === link.href;
            return (
              <Link
                key={link.id}
                href={link.href}
                onClick={() => setActiveHref(link.href)}
                className={`whitespace-nowrap py-1.5 border-b-2 transition-colors ${
                  isActive
                    ? 'text-[var(--color-heading)] font-semibold border-[var(--color-primary)]'
                    : 'border-transparent hover:text-[var(--color-heading)]'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-4 shrink-0">
          <Link
            href={data.ctaHref}
            onClick={() => setActiveHref('')}
            className="inline-flex items-center justify-center rounded-[30px] bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] px-8 py-3.5 text-[12px] font-bold uppercase tracking-[0.16em] text-white transition-all whitespace-nowrap"
          >
            {data.ctaLabel}
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? data.closeMenuLabel : data.mobileMenuLabel}
          className="lg:hidden p-2 text-[var(--color-heading)] hover:text-[var(--color-tertiary)] transition-colors"
        >
          {mobileOpen ? <FiX size={28} /> : <FiMenu size={28} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[var(--color-border)] bg-[var(--color-bg-main)] px-4 py-5 space-y-4">
          <nav className="flex flex-col space-y-2 text-[15px] font-medium text-[var(--color-heading)]">
            {data.navLinks.map((link) => {
              const isActive = activeHref === link.href;
              return (
                <Link
                  key={link.id}
                  href={link.href}
                  onClick={() => {
                    setActiveHref(link.href);
                    setMobileOpen(false);
                  }}
                  className={`py-2 px-3 rounded-lg transition-colors ${
                    isActive
                      ? 'bg-[var(--color-rose)] font-semibold border-l-4 border-[var(--color-primary)]'
                      : 'hover:text-[var(--color-tertiary)]'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
          <Link
            href={data.ctaHref}
            onClick={() => setMobileOpen(false)}
            className="btn-pill-primary w-full text-center"
          >
            {data.ctaLabel}
          </Link>
        </div>
      )}
    </header>
  );
}
