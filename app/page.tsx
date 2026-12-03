import type { ReactNode } from 'react';
import rawData from '@/data/templates.json';
import { IvfCentreTemplateData } from '@/types/templates.types';
import { Hero } from '@/components/sections/Hero';
import { AboutUs } from '@/components/sections/AboutUs';
import { WhyChooseUs } from '@/components/sections/WhyChooseUs';
import { Stats } from '@/components/sections/Stats';
import { Services } from '@/components/sections/Services';
import { Features } from '@/components/sections/Features';
import { Testimonials } from '@/components/sections/Testimonials';
import { Cta } from '@/components/sections/Cta';
import { Faq } from '@/components/sections/Faq';
import { Contact } from '@/components/sections/Contact';

export default function Home() {
  const data = rawData as IvfCentreTemplateData;
  const sections = data.categories.IvfCentre.sections;
  const order = data.pages.home.components;

  const sectionMap: Record<string, ReactNode> = {
    Hero: <Hero data={sections.Hero.variants.IvfCentreHero3} />,
    AboutUs: <AboutUs data={sections.AboutUs.variants.IvfCentreAboutUs3} />,
    WhyChooseUs: <WhyChooseUs data={sections.WhyChooseUs.variants.IvfCentreWhyChooseUs3} />,
    Stats: <Stats data={sections.Stats.variants.IvfCentreStats3} />,
    Services: <Services data={sections.Services.variants.IvfCentreServices3} />,
    Features: <Features data={sections.Features.variants.IvfCentreFeatures3} />,
    Testimonials: <Testimonials data={sections.Testimonials.variants.IvfCentreTestimonials3} />,
    Cta: <Cta data={sections.Cta.variants.IvfCentreCta3} />,
    Faq: <Faq data={sections.Faq.variants.IvfCentreFaq3} />,
    Contact: <Contact data={sections.Contact.variants.IvfCentreContact3} />,
  };

  return (
    <main className="flex min-h-screen w-full min-w-0 flex-col overflow-x-clip bg-[var(--color-bg-main)]">
      {order.map((item, idx) => (
        <div key={`${item.key}-${idx}`}>{sectionMap[item.key]}</div>
      ))}
    </main>
  );
}
