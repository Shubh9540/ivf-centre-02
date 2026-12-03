'use client';

import { useEffect, useRef, useState } from 'react';
import { IvfCentreStatsData } from '@/types/templates.types';

interface StatsProps {
  data: IvfCentreStatsData;
}

function AnimatedStatValue({
  value,
  active,
}: {
  value: string;
  active: boolean;
}) {
  const match = value.match(/^(\d+)(.*)$/);
  const hasMatch = Boolean(match);
  const target = match ? parseInt(match[1], 10) : 0;
  const suffix = match ? match[2] : '';
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!active || !hasMatch) return;

    let frameId = 0;
    const duration = 1100;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(target * eased));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [active, target, hasMatch]);

  if (!hasMatch) return <>{value}</>;
  return (
    <>
      {active ? display : 0}
      {suffix}
    </>
  );
}

export function Stats({ data }: StatsProps) {
  const statsRef = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = statsRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="outcomes"
      ref={statsRef}
      className="w-full bg-[var(--color-bg-main)] py-14 lg:py-20 border-t border-[var(--color-border)]"
    >
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="eyebrow-pill bg-[var(--color-rose)] border border-[var(--color-border)] text-[var(--color-heading)]">
            {data.statsEyebrow}
          </span>
          <h3 className="font-display-title text-3xl sm:text-4xl lg:text-[42px] leading-[1.24] tracking-[-0.02em] text-[var(--color-heading)] mt-4">
            {data.statsTitle}
          </h3>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {data.highlights.map((stat) => (
            <div
              key={stat.id}
              className="lg:col-span-3 flex flex-col justify-center text-center lg:text-left px-4 py-6"
            >
              <span className="font-display-title text-5xl sm:text-6xl lg:text-[66px] leading-none text-[var(--color-primary)]">
                <AnimatedStatValue value={stat.value} active={inView} />
              </span>
              <p className="mt-3 text-[17px] font-semibold text-[var(--color-heading)] leading-snug">
                {stat.label}
              </p>
              <span className="mt-1 text-[13px] text-[var(--color-tertiary)]">
                {stat.sublabel}
              </span>
            </div>
          ))}

          <div className="lg:col-span-6 rounded-[20px] bg-[var(--color-bg-soft)] border border-[var(--color-border)] p-6 sm:p-8 flex flex-col sm:flex-row gap-6 items-start sm:items-center">
            <div className="sm:w-1/3">
              <h4 className="font-display-title text-xl leading-[1.35] text-[var(--color-heading)]">
                {data.breakdownTitle}
              </h4>
            </div>

            <div className="flex-1 w-full space-y-2.5">
              {data.breakdown.map((bar, idx) => (
                <div
                  key={bar.id}
                  className="relative h-9 w-full rounded-full bg-white border border-[var(--color-border)]/70 overflow-hidden flex items-center"
                >
                  <div
                    className="absolute inset-y-0 left-0 rounded-full bg-[var(--color-peach)] transition-all duration-1000 ease-out"
                    style={{
                      width: inView ? `${bar.percentage}%` : '0%',
                      transitionDelay: `${idx * 90}ms`,
                    }}
                  />
                  <div className="relative z-10 w-full px-4 flex items-center justify-between text-[13px] font-semibold text-[var(--color-heading)]">
                    <span>{bar.ageLabel}</span>
                    <span>
                      <AnimatedStatValue
                        value={`${bar.percentage}%`}
                        active={inView}
                      />
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

