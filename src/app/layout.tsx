import type { Metadata, Viewport } from 'next';
import {
  Instrument_Serif,
  Instrument_Sans,
  Inter,
  Gabriela,
  Cairo,
  Amiri,
  Tajawal,
  Almarai,
  Alexandria,
  Cormorant_Garamond,
  Playfair_Display,
  Plus_Jakarta_Sans,
} from 'next/font/google';
import { ThemeSync } from '@/components/ThemeSync';
import { PwaInstallPrompt } from '@/components/PwaInstallPrompt';
import './globals.css';

// 1. Pre-installed RefineryPro Fonts (from https://refinerypro.framer.ai/hero)
const instrumentSerif = Instrument_Serif({
  variable: '--font-instrument-serif',
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  display: 'swap',
});

const instrumentSans = Instrument_Sans({
  variable: '--font-instrument-sans',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

const gabriela = Gabriela({
  variable: '--font-gabriela',
  subsets: ['latin'],
  weight: '400',
  display: 'swap',
});

// 2. Pre-installed Arabic & Bilingual Font Families for /admin/cms
const cairo = Cairo({
  variable: '--font-cairo',
  subsets: ['arabic', 'latin'],
  weight: ['400', '600', '700'],
  display: 'swap',
});

const amiri = Amiri({
  variable: '--font-amiri',
  subsets: ['arabic', 'latin'],
  weight: ['400', '700'],
  style: ['normal', 'italic'],
  display: 'swap',
});

const tajawal = Tajawal({
  variable: '--font-tajawal',
  subsets: ['arabic', 'latin'],
  weight: ['400', '500', '700'],
  display: 'swap',
});

const almarai = Almarai({
  variable: '--font-almarai',
  subsets: ['arabic'],
  weight: ['400', '700'],
  display: 'swap',
});

const alexandria = Alexandria({
  variable: '--font-alexandria',
  subsets: ['arabic', 'latin'],
  weight: ['400', '600', '700'],
  display: 'swap',
});

// 3. Pre-installed Editorial Display & Body Font Families
const cormorant = Cormorant_Garamond({
  variable: '--font-cormorant',
  subsets: ['latin'],
  weight: ['600', '700'],
  style: ['normal', 'italic'],
  display: 'swap',
});

const playfair = Playfair_Display({
  variable: '--font-playfair',
  subsets: ['latin'],
  weight: ['600', '700'],
  style: ['normal', 'italic'],
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  variable: '--font-jakarta',
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#0A0806' },
    { media: '(prefers-color-scheme: light)', color: '#FAF6F0' },
  ],
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'
  ),
  title: {
    default:
      'العربية للمغات | Arabian Moghat — Royal Egyptian Moghat & Herbal Café',
    template: '%s | العربية للمغات • Arabian Moghat',
  },
  description:
    'الموقع والمتجر الرسمي للعربية للمغات (Arabian Moghat). مغات الزعفران الملكي الفاخر، أعشاب التخسيس HERBS 73، بذور سد الشهية SEEDS 25، شاي TEA 99، وسوبيا 99 الفرعونية.',
  keywords: [
    'العربية للمغات',
    'Arabian Moghat',
    'مغات الزعفران',
    'Zafran Moghat',
    'HERBS 73',
    'SEEDS 25',
    'TEA 99',
    'سوبيا 99',
    'Sobya 99',
    'أعشاب تخسيس مصرية',
    'مغات بلدي',
  ],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'ar_EG',
    alternateLocale: 'en_US',
    siteName: 'العربية للمغات | Arabian Moghat',
    title:
      'العربية للمغات | Arabian Moghat — Royal Egyptian Moghat & Herbal Café',
    description:
      'المتجر الرسمي للعربية للمغات. مغات الزعفران الملكي، أعشاب التخسيس HERBS 73، بذور SEEDS 25، شاي TEA 99، وسوبيا 99 الفرعونية.',
    images: [
      {
        url: '/images/brand/zafran-moghat.jpg',
        width: 1200,
        height: 900,
        alt: 'العربية للمغات — مغات الزعفران الملكي',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'العربية للمغات | Arabian Moghat',
    description:
      'مغات الزعفران الملكي، أعشاب التخسيس HERBS 73، بذور SEEDS 25، شاي TEA 99، وسوبيا 99 الفرعونية.',
    images: ['/images/brand/zafran-moghat.jpg'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

// Synchronous pre-paint script that applies theme, language, custom CMS colors,
// and selected Header & Body font families BEFORE first paint (zero flash on refresh!)
const PRE_HYDRATION_THEME_SCRIPT = `
(function() {
  try {
    var fontStacks = {
      'instrument-serif': 'var(--font-instrument-serif), var(--font-amiri), Georgia, serif',
      'instrument-sans': 'var(--font-instrument-sans), var(--font-alexandria), system-ui, sans-serif',
      'inter': 'var(--font-inter), var(--font-tajawal), system-ui, sans-serif',
      'gabriela': 'var(--font-gabriela), var(--font-amiri), Georgia, serif',
      'cairo': 'var(--font-cairo), system-ui, sans-serif',
      'amiri': 'var(--font-amiri), Georgia, serif',
      'tajawal': 'var(--font-tajawal), system-ui, sans-serif',
      'almarai': 'var(--font-almarai), var(--font-instrument-sans), system-ui, sans-serif',
      'alexandria': 'var(--font-alexandria), system-ui, sans-serif',
      'cormorant': 'var(--font-cormorant), var(--font-amiri), Georgia, serif',
      'playfair': 'var(--font-playfair), var(--font-amiri), Georgia, serif',
      'jakarta': 'var(--font-jakarta), var(--font-cairo), system-ui, sans-serif'
    };
    var raw = localStorage.getItem('arabian-moghat-storage-v5');
    if (raw) {
      var parsed = JSON.parse(raw);
      var state = parsed && parsed.state;
      if (state) {
        var theme = state.theme === 'light' ? 'light' : 'dark';
        var lang = state.lang === 'en' ? 'en' : 'ar';
        var root = document.documentElement;
        root.setAttribute('data-theme', theme);
        root.lang = lang;
        root.dir = lang === 'ar' ? 'rtl' : 'ltr';
        root.style.colorScheme = theme;

        var app = state.appearanceSettings;
        if (app) {
          if (app.primaryColor) root.style.setProperty('--gold-primary', app.primaryColor);
          if (app.secondaryColor) root.style.setProperty('--gold-light', app.secondaryColor);
          if (app.heroCurtainColor) root.style.setProperty('--hero-curtain', app.heroCurtainColor);
          if (app.darkBgColor) root.style.setProperty('--custom-dark-bg', app.darkBgColor);
          if (app.darkCardColor) root.style.setProperty('--custom-dark-card', app.darkCardColor);
          if (app.lightBgColor) root.style.setProperty('--custom-light-bg', app.lightBgColor);
          if (app.lightCardColor) root.style.setProperty('--custom-light-card', app.lightCardColor);

          var hFont = app.headerFont || app.headingFont || 'instrument-serif';
          var bFont = app.bodyFont || app.arabicFont || 'cairo';
          root.style.setProperty('--cms-header-font', fontStacks[hFont] || fontStacks['instrument-serif']);
          root.style.setProperty('--cms-body-font', fontStacks[bFont] || fontStacks['cairo']);
          root.setAttribute('data-header-font', hFont);
          root.setAttribute('data-body-font', bFont);

          if (app.headingStyle) root.setAttribute('data-heading-style', app.headingStyle);
          if (app.borderRadius) root.setAttribute('data-radius-scale', app.borderRadius);
          if (app.fontScalePercent) root.style.fontSize = app.fontScalePercent + '%';
        }
        var bg = theme === 'light'
          ? ((app && app.lightBgColor) || '#FAF6F0')
          : ((app && app.darkBgColor) || '#0A0806');
        root.style.backgroundColor = bg;
      }
    }
  } catch (e) {}
})();
`;

const STRUCTURED_DATA_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'CafeOrCoffeeShop',
  name: 'العربية للمغات | Arabian Moghat',
  description:
    'Royal Egyptian Saffron Moghat Café & Apothecary, Botanical Slimming Blends (HERBS 73, SEEDS 25, TEA 99) & Pharaonic Sobya 99.',
  image: '/images/brand/logo-banner.jpg',
  telephone: '+201008429910',
  servesCuisine: 'Egyptian Traditional Beverages & Herbal Infusions',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Cairo',
    addressCountry: 'EG',
  },
  priceRange: '$$',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const allFontVariables = [
    instrumentSerif.variable,
    instrumentSans.variable,
    inter.variable,
    gabriela.variable,
    cairo.variable,
    amiri.variable,
    tajawal.variable,
    almarai.variable,
    alexandria.variable,
    cormorant.variable,
    playfair.variable,
    jakarta.variable,
  ].join(' ');

  const fontInlineVars = {
    '--font-instrument-serif': instrumentSerif.style.fontFamily,
    '--font-instrument-sans': instrumentSans.style.fontFamily,
    '--font-inter': inter.style.fontFamily,
    '--font-gabriela': gabriela.style.fontFamily,
    '--font-cairo': cairo.style.fontFamily,
    '--font-amiri': amiri.style.fontFamily,
    '--font-tajawal': tajawal.style.fontFamily,
    '--font-almarai': almarai.style.fontFamily,
    '--font-alexandria': alexandria.style.fontFamily,
    '--font-cormorant': cormorant.style.fontFamily,
    '--font-playfair': playfair.style.fontFamily,
    '--font-jakarta': jakarta.style.fontFamily,
  } as React.CSSProperties;

  return (
    <html
      lang="ar"
      dir="rtl"
      data-theme="dark"
      suppressHydrationWarning
      style={fontInlineVars}
      className={`${allFontVariables} h-full antialiased`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{ __html: PRE_HYDRATION_THEME_SCRIPT }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(STRUCTURED_DATA_JSON_LD),
          }}
        />
      </head>
      <body
        suppressHydrationWarning
        className="min-h-full flex flex-col bg-[#0A0806] text-[#F5EFE6]"
      >
        <ThemeSync />
        {children}
        <PwaInstallPrompt />
      </body>
    </html>
  );
}
