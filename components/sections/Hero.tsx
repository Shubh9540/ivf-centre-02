import Image from 'next/image';
import Link from 'next/link';
import { FiArrowRight, FiHeart, FiPhone, FiShield, FiUser } from 'react-icons/fi';
import { IvfCentreHeroData, JourneyCardItem } from '@/types/templates.types';

interface HeroProps {
  data: IvfCentreHeroData;
}

function JourneyIcon({ icon }: { icon: JourneyCardItem['icon'] }) {
  switch (icon) {
    case 'female':
      return <FiHeart size={38} strokeWidth={1.5} className="text-[var(--color-primary)]" />;
    case 'male':
      return <FiUser size={38} strokeWidth={1.5} className="text-[var(--color-primary)]" />;
    default:
      return <FiShield size={38} strokeWidth={1.5} className="text-[var(--color-primary)]" />;
  }
}

export function Hero({ data }: HeroProps) {
  return (
    <>
      {/* Full-bleed Hero Banner with Bottom Concave Wave */}
      <section
        id="hero"
        className="relative w-full min-h-[600px] lg:min-h-[680px] flex items-center justify-center overflow-hidden"
      >
        <Image
          src={data.image}
          alt={data.imageAlt}
          fill
          unoptimized
          priority
          className="object-cover object-center"
        />

        {/* Warm Editorial Overlay */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#2D322C]/50 via-[#2D322C]/40 to-[#2D322C]/55"
        />

        {/* Decorative White Botanical Line-Art (Left) */}
        <svg
          aria-hidden="true"
          viewBox="0 0 180 320"
          fill="none"
          className="pointer-events-none hidden md:block absolute left-6 bottom-16 w-36 lg:w-44 text-white/30"
        >
          <path
            d="M35 300 C45 210, 80 140, 120 40"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M62 200 C25 180, 15 145, 45 130 C68 145, 70 175, 62 200 Z"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M84 140 C120 128, 145 95, 118 76 C95 88, 86 116, 84 140 Z"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </svg>

        {/* Decorative Warm Peach Leaves (Bottom Right) */}
        <svg
          aria-hidden="true"
          viewBox="0 0 220 220"
          fill="currentColor"
          className="pointer-events-none hidden md:block absolute right-8 bottom-14 w-36 lg:w-44 text-[var(--color-peach)]/55"
        >
          <path d="M160 190 C125 145, 130 85, 185 45 C200 100, 195 155, 160 190 Z" />
          <path d="M125 195 C80 175, 60 125, 95 90 C130 112, 138 158, 125 195 Z" opacity="0.65" />
        </svg>

        {/* Centered Hero Content */}
        <div className="relative z-10 max-w-[920px] mx-auto px-4 lg:px-8 pt-16 pb-28 text-center">
          <span className="eyebrow-pill bg-white text-[var(--color-heading)]">
            {data.badge}
          </span>

          <h1 className="font-display-title text-[44px] sm:text-[60px] lg:text-[76px] leading-[1.18] tracking-[-0.02em] text-white mt-6">
            {data.titlePrefix}{' '}
            <em className="italic font-light">{data.titleHighlight}</em>{' '}
            {data.titleSuffix}
          </h1>

          <p className="font-display-title text-lg sm:text-2xl text-white/95 mt-5 max-w-2xl mx-auto leading-snug">
            {data.subtitle}
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-6">
            <Link href={data.ctaHref} className="btn-pill-primary">
              {data.ctaLabel}
            </Link>

            <a
              href={data.phoneHref}
              className="inline-flex items-center gap-2.5 text-[15px] font-semibold text-white hover:text-[var(--color-peach)] transition-colors"
            >
              <FiPhone size={20} />
              <span>{data.phoneLabel}</span>
            </a>
          </div>
        </div>

        {/* Concave White Curved Bottom Wave */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-0 right-0 w-full overflow-hidden leading-none pointer-events-none"
        >
          <svg
            viewBox="0 0 1440 80"
            preserveAspectRatio="none"
            className="w-full h-12 sm:h-16 lg:h-20 fill-[var(--color-bg-main)]"
          >
            <path d="M0,0 C420,82 1020,82 1440,0 L1440,80 L0,80 Z" />
          </svg>
        </div>
      </section>

      {/* Begin Your Fertility Care — 3-Card Asymmetric Strip */}
      <section className="w-full bg-[var(--color-bg-main)] py-14 lg:py-20">
        <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-10">
            <div className="lg:col-span-4">
              <h2 className="font-display-title text-3xl sm:text-4xl lg:text-[46px] leading-[1.22] tracking-[-0.02em] text-[var(--color-heading)]">
                {data.journeyTitle}
              </h2>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-5">
              {data.journeyCards.map((card) => (
                <Link
                  key={card.id}
                  href={card.href}
                  className="group rounded-[20px] bg-[var(--color-bg-soft)] border border-[var(--color-border)] p-7 flex flex-col justify-between min-h-[184px] transition-transform duration-300 hover:scale-[1.02]"
                >
                  <div>
                    <div className="mb-5">
                      <JourneyIcon icon={card.icon} />
                    </div>
                    <h3 className="text-[17px] font-semibold text-[var(--color-heading)] leading-snug">
                      {card.title}
                    </h3>
                  </div>

                  <span className="mt-6 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--color-tertiary)] group-hover:text-[var(--color-heading)] transition-colors">
                    <span>{card.linkLabel}</span>
                    <FiArrowRight
                      size={18}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
