export interface NavLinkItem {
  id: string;
  label: string;
  href: string;
}

export interface SocialLinkItem {
  id: string;
  platform: 'facebook' | 'instagram' | 'linkedin' | 'youtube';
  label: string;
  href: string;
}

export interface FooterData {
  logo: string;
  logoAlt: string;
  address: string;
  hours: string;
  phone: string;
  phoneHref: string;
  email: string;
  emailHref: string;
  quickLinksTitle: string;
  quickLinks: NavLinkItem[];
  newsletterTitle: string;
  newsletterPlaceholder: string;
  newsletterButton: string;
  socialLinks: SocialLinkItem[];
  copyright: string;
  poweredByPrefix: string;
  poweredByLabel: string;
  poweredByHref: string;
}

export interface TopBarData {
  address: string;
  hours: string;
  phone: string;
  phoneHref: string;
  socialLinks: SocialLinkItem[];
}

export interface IvfCentreHeaderData {
  logo: string;
  logoAlt: string;
  navLinks: NavLinkItem[];
  ctaLabel: string;
  ctaHref: string;
  mobileMenuLabel: string;
  closeMenuLabel: string;
}

export interface JourneyCardItem {
  id: string;
  icon: 'female' | 'male' | 'couples';
  title: string;
  linkLabel: string;
  href: string;
}

export interface IvfCentreHeroData {
  badge: string;
  titlePrefix: string;
  titleHighlight: string;
  titleSuffix: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
  phoneLabel: string;
  phoneHref: string;
  image: string;
  imageAlt: string;
  journeyTitle: string;
  journeyCards: JourneyCardItem[];
}

export interface IvfCentreAboutUsData {
  eyebrow: string;
  titlePrefix: string;
  titleHighlight: string;
  titleSuffix: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  image: string;
  imageAlt: string;
}

export interface WhyChooseCheckItem {
  id: string;
  text: string;
}

export interface SuccessHighlightStat {
  id: string;
  value: string;
  label: string;
  sublabel: string;
}

export interface SuccessRateBar {
  id: string;
  ageLabel: string;
  percentage: number;
}

export interface IvfCentreWhyChooseUsData {
  titlePrefix: string;
  titleHighlight: string;
  titleSuffix: string;
  items: WhyChooseCheckItem[];
  image: string;
  imageAlt: string;
}

export interface IvfCentreStatsData {
  statsEyebrow: string;
  statsTitle: string;
  highlights: SuccessHighlightStat[];
  breakdownTitle: string;
  breakdown: SuccessRateBar[];
}

export interface ServiceTabItem {
  id: string;
  icon: 'consult' | 'ivf' | 'screening' | 'preservation';
  label: string;
  heading: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  image: string;
  imageAlt: string;
}

export interface CheckerRowItem {
  id: string;
  badge: string;
  title: string;
  paragraphs: string[];
  ctaLabel: string;
  ctaHref: string;
  image: string;
  imageAlt: string;
  theme: 'blush' | 'olive';
  imagePosition: 'left' | 'right';
}

export interface IvfCentreServicesData {
  title: string;
  tabs: ServiceTabItem[];
}

export interface IvfCentreFeaturesData {
  rows: CheckerRowItem[];
}

export interface TestimonialItem {
  id: string;
  quote: string;
  authorName: string;
  rating: number;
}

export interface IvfCentreTestimonialsData {
  title: string;
  subtitle: string;
  items: TestimonialItem[];
}

export interface IvfCentreCtaData {
  badge: string;
  titlePrefix: string;
  titleHighlight: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  image: string;
  imageAlt: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface IvfCentreFaqData {
  faqTitle: string;
  items: FaqItem[];
}

export interface IvfCentreContactData {
  bannerTitle: string;
  bannerSubtitle: string;
  bannerCtaLabel: string;
  bannerImage: string;
  bannerImageAlt: string;
  formEyebrow: string;
  formTitle: string;
  formDescription: string;
  namePlaceholder: string;
  emailPlaceholder: string;
  phonePlaceholder: string;
  datePlaceholder: string;
  messagePlaceholder: string;
  submitLabel: string;
  successTitle: string;
  successMessage: string;
  resetLabel: string;
}

export interface HomeComponentEntry {
  key:
    | 'Hero'
    | 'AboutUs'
    | 'WhyChooseUs'
    | 'Stats'
    | 'Services'
    | 'Features'
    | 'Testimonials'
    | 'Cta'
    | 'Faq'
    | 'Contact';
  component: string;
}

export interface IvfCentreTemplateData {
  common: {
    theme: {
      fontFamily: string;
      displayFontFamily: string;
    };
    TopBar: TopBarData;
    Footer: FooterData;
  };
  categories: {
    IvfCentre: {
      sections: {
        Header: {
          variants: {
            IvfCentreHeader3: IvfCentreHeaderData;
          };
        };
        Hero: {
          variants: {
            IvfCentreHero3: IvfCentreHeroData;
          };
        };
        AboutUs: {
          variants: {
            IvfCentreAboutUs3: IvfCentreAboutUsData;
          };
        };
        WhyChooseUs: {
          variants: {
            IvfCentreWhyChooseUs3: IvfCentreWhyChooseUsData;
          };
        };
        Stats: {
          variants: {
            IvfCentreStats3: IvfCentreStatsData;
          };
        };
        Services: {
          variants: {
            IvfCentreServices3: IvfCentreServicesData;
          };
        };
        Features: {
          variants: {
            IvfCentreFeatures3: IvfCentreFeaturesData;
          };
        };
        Testimonials: {
          variants: {
            IvfCentreTestimonials3: IvfCentreTestimonialsData;
          };
        };
        Cta: {
          variants: {
            IvfCentreCta3: IvfCentreCtaData;
          };
        };
        Faq: {
          variants: {
            IvfCentreFaq3: IvfCentreFaqData;
          };
        };
        Contact: {
          variants: {
            IvfCentreContact3: IvfCentreContactData;
          };
        };
      };
    };
  };
  pages: {
    home: {
      components: HomeComponentEntry[];
    };
  };
}
