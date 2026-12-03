import type { Metadata } from 'next';
import type { CSSProperties } from 'react';
import rawData from '@/data/templates.json';
import { IvfCentreTemplateData } from '@/types/templates.types';
import { Header } from '@/components/common/Header';
import { TopBar } from '@/components/common/TopBar';
import { Footer } from '@/components/common/Footer';
import './globals.css';

export const metadata: Metadata = {
  title: 'Concevia Fertility Center — Compassionate IVF & Reproductive Care',
  description:
    'Private fertility and IVF clinic offering personalized reproductive medicine, embryology care, and family-building support.',
};

function buildGoogleFontsUrl(bodyFont: string, displayFont: string): string {
  const body = encodeURIComponent(bodyFont);
  const display = encodeURIComponent(displayFont);
  return `https://fonts.googleapis.com/css2?family=${display}:ital,opsz,wght@0,9..144,300..500;1,9..144,300..500&family=${body}:wght@400;500;600;700&display=swap`;
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const data = rawData as IvfCentreTemplateData;
  const sections = data.categories.IvfCentre.sections;
  const bodyFont = data.common.theme.fontFamily;
  const displayFont = data.common.theme.displayFontFamily;
  const googleFontsHref = buildGoogleFontsUrl(bodyFont, displayFont);

  const fontStyle = {
    '--font-site': `'${bodyFont}', system-ui, sans-serif`,
    '--font-display-site': `'${displayFont}', Georgia, serif`,
    fontFamily: `'${bodyFont}', system-ui, sans-serif`,
  } as CSSProperties;

  return (
    <html lang="en" className="scroll-smooth overflow-x-clip w-full relative">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href={googleFontsHref} />
      </head>
      <body style={fontStyle} className="antialiased overflow-x-clip w-full relative">
        <TopBar data={data.common.TopBar} />
        <Header data={sections.Header.variants.IvfCentreHeader3} />
        {children}
        <Footer data={data.common.Footer} />
      </body>
    </html>
  );
}
