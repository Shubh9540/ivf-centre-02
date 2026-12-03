import Image from 'next/image';
import { FiCheck } from 'react-icons/fi';
import { IvfCentreWhyChooseUsData } from '@/types/templates.types';

interface WhyChooseUsProps {
  data: IvfCentreWhyChooseUsData;
}

export function WhyChooseUs({ data }: WhyChooseUsProps) {
  return (
    <section id="why-us" className="w-full bg-[var(--color-bg-main)] py-16 lg:py-24">
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-16">
          {/* Left: Heading + Divided Checklist */}
          <div className="lg:col-span-6">
            <h2 className="font-display-title text-3xl sm:text-4xl lg:text-[48px] leading-[1.24] tracking-[-0.02em] text-[var(--color-heading)]">
              {data.titlePrefix}{' '}
              <em className="italic font-light">{data.titleHighlight}</em>{' '}
              {data.titleSuffix}
            </h2>

            <ul className="mt-8 divide-y divide-[var(--color-border)] border-t border-b border-[var(--color-border)]">
              {data.items.map((item) => (
                <li key={item.id} className="py-4 flex items-start gap-4">
                  <span className="mt-1 w-5 h-5 rounded-full bg-[var(--color-accent)] text-white flex items-center justify-center shrink-0">
                    <FiCheck size={12} strokeWidth={2.5} />
                  </span>
                  <span className="text-[16px] leading-relaxed text-[var(--color-text)]">
                    {item.text}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: Portrait Photo with Pale Rose Blob & Peach Leaf */}
          <div className="lg:col-span-6 relative">
            <div
              aria-hidden="true"
              className="absolute -top-6 -left-6 w-48 h-48 rounded-[55%_45%_40%_60%/50%_60%_40%_50%] bg-[var(--color-rose)] pointer-events-none"
            />

            <svg
              aria-hidden="true"
              viewBox="0 0 120 120"
              fill="currentColor"
              className="absolute -bottom-6 -right-4 w-24 h-24 text-[var(--color-peach)]/70 pointer-events-none z-20"
            >
              <path d="M90 105 C50 92, 24 62, 18 20 C56 26, 86 58, 90 105 Z" />
            </svg>

            <div className="relative z-10 rounded-[20px] overflow-hidden border border-[var(--color-border)] bg-[var(--color-bg-soft)]">
              <Image
                src={data.image}
                alt={data.imageAlt}
                width={800}
                height={960}
                unoptimized
                className="w-full h-auto object-cover aspect-[4/5]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
