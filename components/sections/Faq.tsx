'use client';

import { useState } from 'react';
import { FiMinus, FiPlus } from 'react-icons/fi';
import { IvfCentreFaqData } from '@/types/templates.types';

interface FaqProps {
  data: IvfCentreFaqData;
}

export function Faq({ data }: FaqProps) {
  const [openId, setOpenId] = useState<string>(data.items[0]?.id ?? '');

  return (
    <section
      id="faq"
      className="w-full bg-[var(--color-bg-soft)] py-16 lg:py-20 border-t border-[var(--color-border)]"
    >
      <div className="max-w-[900px] mx-auto px-4 lg:px-8">
        <h2 className="font-display-title text-center text-3xl sm:text-4xl lg:text-[44px] leading-[1.24] tracking-[-0.02em] text-[var(--color-heading)]">
          {data.faqTitle}
        </h2>

        <div className="mt-10 divide-y divide-[var(--color-border)] border-t border-b border-[var(--color-border)]">
          {data.items.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id} className="py-5">
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? '' : item.id)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 text-left"
                >
                  <span className="font-display-title text-xl sm:text-2xl leading-[1.35] text-[var(--color-heading)]">
                    {item.question}
                  </span>
                  <span
                    className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                      isOpen
                        ? 'bg-[var(--color-primary)] text-white'
                        : 'bg-white border border-[var(--color-border)] text-[var(--color-heading)]'
                    }`}
                  >
                    {isOpen ? <FiMinus size={18} /> : <FiPlus size={18} />}
                  </span>
                </button>

                {isOpen && (
                  <p className="mt-3 pr-10 text-[16px] leading-[1.65] text-[var(--color-text)]">
                    {item.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
