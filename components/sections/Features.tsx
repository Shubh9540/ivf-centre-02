import Image from 'next/image';
import Link from 'next/link';
import { IvfCentreFeaturesData } from '@/types/templates.types';

interface FeaturesProps {
  data: IvfCentreFeaturesData;
}

export function Features({ data }: FeaturesProps) {
  return (
    <section id="features" className="w-full">
      {data.rows.map((row) => {
        const isBlush = row.theme === 'blush';
        const textPanel = (
          <div
            className={`flex flex-col justify-center px-8 sm:px-14 lg:px-20 py-16 lg:py-24 ${
              isBlush
                ? 'bg-[var(--color-blush)] text-[var(--color-heading)]'
                : 'bg-[var(--color-primary)] text-white'
            }`}
          >
            <div>
              <span className="eyebrow-pill bg-white text-[var(--color-heading)]">
                {row.badge}
              </span>
            </div>

            <h3
              className={`font-display-title text-3xl sm:text-4xl lg:text-[42px] leading-[1.24] tracking-[-0.02em] mt-5 ${
                isBlush ? 'text-[var(--color-heading)]' : 'text-white'
              }`}
            >
              {row.title}
            </h3>

            <div
              className={`mt-5 space-y-4 text-[17px] leading-[1.65] max-w-xl ${
                isBlush ? 'text-[var(--color-text)]' : 'text-white/95'
              }`}
            >
              {row.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            <div className="mt-8">
              <Link
                href={row.ctaHref}
                className={
                  isBlush
                    ? 'btn-pill-primary'
                    : 'inline-flex items-center justify-center rounded-[30px] bg-white border border-white px-9 py-4 text-[12px] font-bold uppercase tracking-[0.16em] text-[var(--color-heading)] hover:bg-[var(--color-bg-soft)] transition-colors'
                }
              >
                {row.ctaLabel}
              </Link>
            </div>
          </div>
        );

        const imagePanel = (
          <div className="relative min-h-[340px] lg:min-h-[500px] w-full">
            <Image
              src={row.image}
              alt={row.imageAlt}
              fill
              unoptimized
              className="object-cover"
            />
          </div>
        );

        return (
          <div
            key={row.id}
            id={row.id}
            className="grid grid-cols-1 lg:grid-cols-2"
          >
            {row.imagePosition === 'left' ? (
              <>
                {imagePanel}
                {textPanel}
              </>
            ) : (
              <>
                {textPanel}
                {imagePanel}
              </>
            )}
          </div>
        );
      })}
    </section>
  );
}

