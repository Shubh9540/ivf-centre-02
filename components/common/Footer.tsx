'use client';

import { FormEvent, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
} from 'react-icons/fa';
import { FooterData, SocialLinkItem } from '@/types/templates.types';

interface FooterProps {
  data: FooterData;
}

function FooterSocialIcon({ platform }: { platform: SocialLinkItem['platform'] }) {
  switch (platform) {
    case 'instagram':
      return <FaInstagram size={19} />;
    case 'facebook':
      return <FaFacebookF size={18} />;
    case 'linkedin':
      return <FaLinkedinIn size={18} />;
    default:
      return <FaYoutube size={19} />;
  }
}

export function Footer({ data }: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="w-full bg-[var(--color-bg-soft)] text-[var(--color-text)] pt-16 pb-10 border-t border-[var(--color-border)]">
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
          {/* Column 1: Logo & Contact Info */}
          <div className="lg:col-span-5 space-y-4">
            <Link href="/" className="inline-block -ml-3 sm:-ml-4">
              <Image
                src={data.logo}
                alt={data.logoAlt}
                width={260}
                height={84}
                unoptimized
                className="h-16 sm:h-20 lg:h-[84px] w-auto object-contain rounded-lg mix-blend-multiply"
              />
            </Link>

            <p className="text-[15px] leading-relaxed text-[var(--color-text)] max-w-xs">
              {data.address}
            </p>
            <p className="text-[14px] text-[var(--color-tertiary)]">
              {data.hours}
            </p>

            <div className="pt-2 space-y-1">
              <a
                href={data.phoneHref}
                className="block font-display-title text-2xl text-[var(--color-heading)] hover:text-[var(--color-tertiary)] transition-colors"
              >
                {data.phone}
              </a>
              <a
                href={data.emailHref}
                className="block text-[15px] text-[var(--color-text)] hover:text-[var(--color-heading)] transition-colors"
              >
                {data.email}
              </a>
            </div>
          </div>

          {/* Column 2: Clinic Links */}
          <div className="lg:col-span-3">
            <h3 className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[var(--color-tertiary)] mb-5">
              {data.quickLinksTitle}
            </h3>
            <ul className="space-y-3 text-[15px]">
              {data.quickLinks.map((item) => (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    className="text-[var(--color-text)] hover:text-[var(--color-heading)] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Newsletter & Social */}
          <div className="lg:col-span-4">
            <h3 className="font-display-title text-[24px] leading-[1.35] text-[var(--color-heading)] mb-5">
              {data.newsletterTitle}
            </h3>

            {subscribed ? (
              <div className="rounded-[20px] bg-[var(--color-rose)] border border-[var(--color-border)] px-5 py-4 text-[14px] text-[var(--color-heading)]">
                Thank you for subscribing. We will send our next monthly clinic note soon.
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={data.newsletterPlaceholder}
                  className="flex-1 rounded-[30px] bg-white border border-[var(--color-border)] px-5 py-3.5 text-[14px] text-[var(--color-heading)] placeholder:text-[var(--color-tertiary)] focus:outline-none focus:border-[var(--color-primary)]"
                />
                <button type="submit" className="btn-pill-primary shrink-0 px-7">
                  {data.newsletterButton}
                </button>
              </form>
            )}

            <div className="flex items-center gap-3 mt-6">
              {data.socialLinks.map((soc) => (
                <a
                  key={soc.id}
                  href={soc.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={soc.label}
                  className="w-11 h-11 rounded-full border border-[var(--color-border)] bg-white flex items-center justify-center text-[var(--color-heading)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] transition-colors"
                >
                  <FooterSocialIcon platform={soc.platform} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-14 pt-6 border-t border-[var(--color-border)] flex flex-col sm:flex-row items-center justify-center text-center gap-3 text-[13px] text-[var(--color-tertiary)]">
          <p>
            {data.copyright} | {data.poweredByPrefix}{' '}
            <a
              href={data.poweredByHref}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[var(--color-heading)] hover:text-[var(--color-primary)] underline underline-offset-2 transition-colors"
            >
              {data.poweredByLabel}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
