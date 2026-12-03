import Image from 'next/image';
import Link from 'next/link';
import { IvfCentreCtaData } from '@/types/templates.types';

interface CtaProps {
  data: IvfCentreCtaData;
}

export function Cta({ data }: CtaProps) {
  return (
    <section id="donor" className="w-full bg-[var(--color-bg-main)] pb-16 lg:pb-24">
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
        <div className="rounded-[20px] overflow-hidden border border-[var(--color-border)] grid grid-cols-1 lg:grid-cols-2">
          <div className="bg-[var(--color-rose)] p-8 sm:p-12 lg:p-16 flex flex-col justify-center">
            <div>
              <span className="eyebrow-pill bg-[var(--color-blush)] text-[var(--color-heading)]">
                {data.badge}
              </span>
            </div>

            <h3 className="font-display-title text-3xl sm:text-4xl lg:text-[46px] leading-[1.24] tracking-[-0.02em] text-[var(--color-heading)] mt-5">
              {data.titlePrefix}{' '}
              <em className="italic font-light">{data.titleHighlight}</em>
            </h3>

            <p className="mt-5 text-[17px] leading-[1.65] text-[var(--color-text)]">
              {data.description}
            </p>

            <div className="mt-8">
              <Link href={data.ctaHref} className="btn-pill-primary">
                {data.ctaLabel}
              </Link>
            </div>
          </div>

          <div className="relative min-h-[320px] lg:min-h-[440px]">
            <Image
              src={data.image}
              alt={data.imageAlt}
              fill
              unoptimized
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

