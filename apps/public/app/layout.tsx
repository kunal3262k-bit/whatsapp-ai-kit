import type { Metadata } from 'next';
import { cookies, headers } from 'next/headers';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import Nav from '../components/Nav';
import Footer from '../components/Footer';
import CountryModal from '../components/CountryModal';
import MobileCta from '../components/MobileCta';
import JsonLd from '../components/JsonLd';
import { AppProvider } from '../components/AppProvider';
import { dictionaries } from '../lib/i18n';
import { getCountry, isLocale, isRtl, isCountryCode } from '../lib/countries';
import { rootStructuredData, SITE_URL } from '../lib/structured-data';

const sans = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const mono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export function generateMetadata(): Metadata {
  const cookieStore = cookies();
  const headerStore = headers();

  const chosen = cookieStore.get('akra_country')?.value;
  const detected = headerStore.get('x-akra-country');
  const country = getCountry(chosen || detected);
  const preferred = cookieStore.get('akra_locale')?.value;
  const locale =
    isLocale(preferred) && country.locales.includes(preferred) ? preferred : country.locale;
  const meta = dictionaries[locale].meta;

  return {
    metadataBase: new URL(SITE_URL),
    title: { default: meta.title, template: '%s · Akra AI' },
    description: meta.description,
    applicationName: 'Akra AI',
    alternates: { canonical: '/' },
    openGraph: {
      type: 'website',
      siteName: 'Akra AI',
      title: meta.title,
      description: meta.description,
      url: '/',
      locale,
    },
    twitter: {
      card: 'summary_large_image',
      title: meta.title,
      description: meta.description,
    },
    robots: { index: true, follow: true },
  };
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const cookieStore = cookies();
  const headerStore = headers();

  const chosen = cookieStore.get('akra_country')?.value;
  const detected = headerStore.get('x-akra-country');
  const country = getCountry(chosen || detected);
  const geo = isCountryCode(detected) ? detected : null;

  const preferred = cookieStore.get('akra_locale')?.value;
  const locale =
    isLocale(preferred) && country.locales.includes(preferred) ? preferred : country.locale;

  const chosenFlag = cookieStore.get('akra_chosen')?.value === '1';
  const dir = isRtl(locale) ? 'rtl' : 'ltr';

  return (
    <html lang={locale} dir={dir} className={`${sans.variable} ${mono.variable}`}>
      <body className="font-sans">
        <JsonLd data={rootStructuredData} />
        <AppProvider
          initialCountry={country.code}
          initialLocale={locale}
          initialChosen={chosenFlag}
          geoCountry={geo}
        >
          <Nav />
          <div className="pb-24 sm:pb-0">
            {children}
            <Footer />
          </div>
          <CountryModal />
          <MobileCta />
        </AppProvider>
      </body>
    </html>
  );
}
