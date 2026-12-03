import { FaStar } from 'react-icons/fa';
import { IvfCentreTestimonialsData } from '@/types/templates.types';

interface TestimonialsProps {
  data: IvfCentreTestimonialsData;
}

export function Testimonials({ data }: TestimonialsProps) {
  return (
    <section
      id="testimonials"
      className="w-full bg-[var(--color-bg-main)] py-16 lg:py-24"
    >
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="font-display-title text-3xl sm:text-4xl lg:text-[50px] leading-[1.22] tracking-[-0.02em] text-[var(--color-heading)]">
            {data.title}
          </h2>
          <p className="mt-3 text-[16px] text-[var(--color-tertiary)]">
            {data.subtitle}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {data.items.map((item) => (
            <div
              key={item.id}
              className="rounded-[20px] bg-[var(--color-bg-soft)] border border-[var(--color-border)] p-8 flex flex-col justify-between text-center"
            >
              <div>
                <div className="flex items-center justify-center gap-1.5 text-[var(--color-primary)] mb-5">
                  {Array.from({ length: item.rating }).map((_, sIdx) => (
                    <FaStar key={sIdx} size={20} />
                  ))}
                </div>
                <p className="text-[16px] leading-[1.65] text-[var(--color-text)]">
                  “{item.quote}”
                </p>
              </div>

              <p className="mt-6 font-display-title text-lg text-[var(--color-heading)]">
                {item.authorName}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
