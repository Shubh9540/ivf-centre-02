'use client';

import { FormEvent, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { IvfCentreContactData } from '@/types/templates.types';

interface ContactProps {
  data: IvfCentreContactData;
}

export function Contact({ data }: ContactProps) {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="w-full bg-[var(--color-bg-main)] py-16 lg:py-24">
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8 space-y-16">
        {/* Pre-Footer Lavender-Fade CTA Banner */}
        <div className="relative rounded-[20px] overflow-hidden min-h-[340px] lg:min-h-[380px] flex items-center">
          <Image
            src={data.bannerImage}
            alt={data.bannerImageAlt}
            fill
            unoptimized
            className="object-cover object-center"
          />

          {/* Soft Lavender Left-to-Right Gradient Overlay */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#A599C1] via-[#A599C1]/90 to-[#A599C1]/15"
          />

          <div className="relative z-10 p-8 sm:p-12 lg:p-16 max-w-xl">
            <h2 className="font-display-title text-3xl sm:text-4xl lg:text-[46px] leading-[1.24] tracking-[-0.02em] text-white">
              {data.bannerTitle}
            </h2>
            <p className="mt-4 text-[17px] leading-[1.6] text-white/95">
              {data.bannerSubtitle}
            </p>
            <div className="mt-8">
              <Link href="#visit-form" className="btn-pill-primary">
                {data.bannerCtaLabel}
              </Link>
            </div>
          </div>
        </div>

        {/* Consultation Request Form Card */}
        <div
          id="visit-form"
          className="rounded-[20px] bg-[var(--color-bg-soft)] border border-[var(--color-border)] p-8 sm:p-12 lg:p-14"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <span className="eyebrow-pill bg-[var(--color-rose)] border border-[var(--color-border)] text-[var(--color-heading)]">
                {data.formEyebrow}
              </span>
              <h3 className="font-display-title text-3xl sm:text-4xl leading-[1.24] text-[var(--color-heading)] mt-4">
                {data.formTitle}
              </h3>
              <p className="mt-4 text-[16px] leading-[1.65] text-[var(--color-text)]">
                {data.formDescription}
              </p>
            </div>

            <div className="lg:col-span-7">
              {submitted ? (
                <div className="rounded-[20px] bg-white border border-[var(--color-border)] p-8 text-center">
                  <h4 className="font-display-title text-2xl text-[var(--color-heading)]">
                    {data.successTitle}
                  </h4>
                  <p className="mt-2 text-[16px] text-[var(--color-text)]">
                    {data.successMessage}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="btn-pill-outline mt-6"
                  >
                    {data.resetLabel}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      type="text"
                      required
                      placeholder={data.namePlaceholder}
                      className="w-full rounded-[30px] bg-white border border-[var(--color-border)] px-5 py-3.5 text-[15px] text-[var(--color-heading)] placeholder:text-[var(--color-tertiary)] focus:outline-none focus:border-[var(--color-primary)]"
                    />
                    <input
                      type="email"
                      required
                      placeholder={data.emailPlaceholder}
                      className="w-full rounded-[30px] bg-white border border-[var(--color-border)] px-5 py-3.5 text-[15px] text-[var(--color-heading)] placeholder:text-[var(--color-tertiary)] focus:outline-none focus:border-[var(--color-primary)]"
                    />
                    <input
                      type="tel"
                      required
                      placeholder={data.phonePlaceholder}
                      className="w-full rounded-[30px] bg-white border border-[var(--color-border)] px-5 py-3.5 text-[15px] text-[var(--color-heading)] placeholder:text-[var(--color-tertiary)] focus:outline-none focus:border-[var(--color-primary)]"
                    />
                    <input
                      type="text"
                      placeholder={data.datePlaceholder}
                      className="w-full rounded-[30px] bg-white border border-[var(--color-border)] px-5 py-3.5 text-[15px] text-[var(--color-heading)] placeholder:text-[var(--color-tertiary)] focus:outline-none focus:border-[var(--color-primary)]"
                    />
                  </div>

                  <textarea
                    rows={3}
                    placeholder={data.messagePlaceholder}
                    className="w-full rounded-[20px] bg-white border border-[var(--color-border)] px-5 py-4 text-[15px] text-[var(--color-heading)] placeholder:text-[var(--color-tertiary)] focus:outline-none focus:border-[var(--color-primary)]"
                  />

                  <div>
                    <button type="submit" className="btn-pill-primary">
                      {data.submitLabel}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
