import { dictionaries } from './i18n';

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://whatsapp-ai-kit.vercel.app';

const en = dictionaries.en;

export const organization = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Akra AI',
  url: SITE_URL,
  description: en.meta.description,
  slogan: en.hero.headline,
  areaServed: 'Worldwide',
  contactPoint: [
    {
      '@type': 'ContactPoint',
      contactType: 'sales',
      url: 'https://wa.me/919717745568',
      availableLanguage: ['en', 'hi'],
    },
  ],
};

export const website = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Akra AI',
  url: SITE_URL,
};

export const service = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  serviceType: 'AI WhatsApp receptionist for home services & trades',
  provider: { '@type': 'Organization', name: 'Akra AI', url: SITE_URL },
  areaServed: ['IN', 'US', 'GB', 'AE', 'SA', 'BR'],
  description: en.offer.subtitle,
  offers: {
    '@type': 'AggregateOffer',
    priceCurrency: 'INR',
    lowPrice: '6000',
    highPrice: '15000',
    offerCount: '3',
  },
};

export const faqPage = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: en.faq.items.map((item) => ({
    '@type': 'Question',
    name: item.q,
    acceptedAnswer: { '@type': 'Answer', text: item.a },
  })),
};

export const homeStructuredData = [service, faqPage];
export const rootStructuredData = [organization, website];
