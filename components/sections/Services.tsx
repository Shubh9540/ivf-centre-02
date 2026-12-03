'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  FiActivity,
  FiClipboard,
  FiDroplet,
  FiShield,
} from 'react-icons/fi';
import {
  IvfCentreServicesData,
  ServiceTabItem,
} from '@/types/templates.types';

interface ServicesProps {
  data: IvfCentreServicesData;
}

function renderTabIcon(icon: ServiceTabItem['icon'], active: boolean) {
  const colorClass = active
    ? 'text-[var(--color-primary)]'
    : 'text-[var(--color-accent)]';
  switch (icon) {
    case 'consult':
      return <FiClipboard size={34} strokeWidth={1.6} className={colorClass} />;
    case 'ivf':
      return <FiActivity size={34} strokeWidth={1.6} className={colorClass} />;
    case 'screening':
      return <FiShield size={34} strokeWidth={1.6} className={colorClass} />;
    default:
      return <FiDroplet size={34} strokeWidth={1.6} className={colorClass} />;
  }
}

export function Services({ data }: ServicesProps) {
  const [activeTabId, setActiveTabId] = useState<string>(data.tabs[0]?.id ?? '');

  const activeTab =
    data.tabs.find((t) => t.id === activeTabId) ?? data.tabs[0];

  return (
    <section id="services" className="w-full bg-[var(--color-bg-main)] py-16 lg:py-24">
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
        <h2 className="font-display-title text-center text-3xl sm:text-4xl lg:text-[52px] leading-[1.22] tracking-[-0.02em] text-[var(--color-heading)]">
          {data.title}
        </h2>

        {/* 4 Equal-Width Tabs */}
        <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 border-b border-[var(--color-border)]">
          {data.tabs.map((tab) => {
            const isActive = tab.id === activeTab?.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTabId(tab.id)}
                className={`relative pb-5 pt-3 px-4 flex flex-col items-center text-center gap-3 transition-colors ${
                  isActive
                    ? 'text-[var(--color-heading)]'
                    : 'text-[var(--color-tertiary)] hover:text-[var(--color-heading)]'
                }`}
              >
                {renderTabIcon(tab.icon, isActive)}
                <span className="text-[14px] sm:text-[15px] font-semibold leading-snug">
                  {tab.label}
                </span>
                <span
                  aria-hidden="true"
                  className={`absolute bottom-0 left-0 right-0 h-[3px] transition-colors ${
                    isActive ? 'bg-[var(--color-primary)]' : 'bg-transparent'
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Tab Content Panel */}
        {activeTab && (
          <div className="mt-10 rounded-[20px] bg-[var(--color-bg-soft)] border border-[var(--color-border)] p-6 sm:p-10 lg:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-12">
              <div className="lg:col-span-6">
                <div className="rounded-[20px] overflow-hidden border border-[var(--color-border)] bg-white">
                  <Image
                    src={activeTab.image}
                    alt={activeTab.imageAlt}
                    width={800}
                    height={600}
                    unoptimized
                    className="w-full h-auto object-cover aspect-[4/3]"
                  />
                </div>
              </div>

              <div className="lg:col-span-6">
                <h3 className="font-display-title text-2xl sm:text-3xl lg:text-[36px] leading-[1.25] text-[var(--color-heading)]">
                  {activeTab.heading}
                </h3>
                <p className="mt-4 text-[17px] leading-[1.65] text-[var(--color-text)]">
                  {activeTab.description}
                </p>
                <div className="mt-8">
                  <Link href={activeTab.ctaHref} className="btn-pill-outline">
                    {activeTab.ctaLabel}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
