import Image from 'next/image';
import Link from 'next/link';
import { IvfCentreAboutUsData } from '@/types/templates.types';

interface AboutUsProps {
  data: IvfCentreAboutUsData;
}

export function AboutUs({ data }: AboutUsProps) {
  return (
    <section
      id="about"
      className="w-full bg-[var(--color-bg-soft)] py-16 lg:py-24 overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-16">
          {/* Left: Rounded Photo with Organic Peach Blob & Accent */}
          <div className="lg:col-span-6 relative">
            <div
              aria-hidden="true"
              className="absolute -bottom-6 -left-6 w-52 h-52 rounded-[42%_58%_62%_38%/45%_40%_60%_55%] bg-[var(--color-blush)] pointer-events-none"
            />

            <svg
              aria-hidden="true"
              viewBox="0 0 80 80"
              fill="none"
              className="absolute -top-5 -right-4 w-16 h-16 text-[var(--color-peach)] pointer-events-none"
            >
              <path
                d="M16 58 C22 36, 42 22, 64 16 M30 64 C40 48, 52 38, 68 34"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>

            <div className="relative z-10 rounded-[20px] overflow-hidden border border-[var(--color-border)] bg-white">
              <Image
                src={data.image}
                alt={data.imageAlt}
                width={900}
                height={675}
                unoptimized
                className="w-full h-auto object-cover aspect-[4/3]"
              />
            </div>
          </div>

          {/* Right: Editorial Copy */}
          <div className="lg:col-span-6">
            <span className="eyebrow-pill bg-[var(--color-rose)] border border-[var(--color-border)] text-[var(--color-heading)]">
              {data.eyebrow}
            </span>

            <h2 className="font-display-title text-3xl sm:text-4xl lg:text-[48px] leading-[1.24] tracking-[-0.02em] text-[var(--color-heading)] mt-5">
              {data.titlePrefix}{' '}
              <em className="italic font-light">{data.titleHighlight}</em>{' '}
              {data.titleSuffix}
            </h2>

            <p className="mt-6 text-[17px] leading-[1.65] text-[var(--color-text)]">
              {data.description}
            </p>

            <div className="mt-8">
              <Link href={data.ctaHref} className="btn-pill-primary">
                {data.ctaLabel}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
