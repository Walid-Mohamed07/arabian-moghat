'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { Toaster } from 'sonner';
import { ShoppingBag, MoveRight } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import { SplashScreen } from '@/components/SplashScreen';
import { Navbar } from '@/components/Navbar';
import { HeroSection } from '@/components/HeroSection';

// Lazy-load below-the-fold sections & modals to reduce initial JS bundle & Total Blocking Time
const ScrollHeritageShowcase = dynamic(() =>
  import('@/components/ScrollHeritageShowcase').then(
    (m) => m.ScrollHeritageShowcase
  )
);
const GiftBoxBuilder = dynamic(() =>
  import('@/components/GiftBoxBuilder').then((m) => m.GiftBoxBuilder)
);
const OurStoresAndContact = dynamic(() =>
  import('@/components/OurStoresAndContact').then((m) => m.OurStoresAndContact)
);
const AllModalsAndDrawers = dynamic(() =>
  import('@/components/AllModalsAndDrawers').then((m) => m.AllModalsAndDrawers)
);

export default function ArabianMoghatHome() {
  const { lang, theme } = useAppStore();

  return (
    <div
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
      className="min-h-screen flex flex-col bg-[#0A0806] text-[#F5EFE6] selection:bg-[#C8A464] selection:text-[#0A0806]"
    >
      <Toaster
        position={lang === 'ar' ? 'bottom-left' : 'bottom-right'}
        theme={theme}
        toastOptions={{
          style: {
            background: '#17120D',
            border: '1px solid rgba(200, 164, 100, 0.45)',
            color: '#F5EFE6',
          },
        }}
      />

      {/* Fast GPU-Composited Splash Screen */}
      <SplashScreen />

      {/* Top Sticky Navigation (Fused with Hero at scrollY=0, gains border & shadow on scroll) */}
      <Navbar />

      <main className="flex-1">
        {/* BESPOKE LUXURY HERO SECTION (With Live 3-Style Switcher) */}
        <HeroSection />

        {/* SCROLL ANIMATION HERITAGE SHOWCASE */}
        <ScrollHeritageShowcase />

        {/* DEDICATED APOTHECARY SHOP CALLOUT BANNER */}
        <section className="py-16 bg-[#0B0907] border-b border-[#C8A464]/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-r from-[#17120D] via-[#1E1710] to-[#14100C] border border-[#C8A464]/40 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="space-y-2 text-center md:text-start">
                <h2 className="text-2xl sm:text-4xl font-bold text-[#F5EFE6]">
                  {lang === 'ar'
                    ? 'تصفح جميع المنتجات والأحجام العائلية في صفحة المتجر'
                    : 'Explore Our Full Product Line & Family Reserves'}
                </h2>
                <p className="text-sm text-[#D6C7B2] max-w-xl">
                  {lang === 'ar'
                    ? 'انتقل إلى صفحة المتجر المخصصة للبحث الفوري والتصفية حسب الفئة والتنقل بين الصفحات.'
                    : 'Visit our dedicated Apothecary Shop page with debounced search, category filters, and pagination.'}
                </p>
              </div>

              <Link
                href="/shop"
                className="px-7 py-4 rounded-xl bg-[#C8A464] text-[#0A0806] font-bold text-sm hover:bg-[#E6C786] transition-colors flex items-center gap-2.5 shrink-0 shadow-lg"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>
                  {lang === 'ar'
                    ? 'الذهاب إلى صفحة المتجر'
                    : 'Go to Apothecary Shop'}
                </span>
                <MoveRight className="w-4 h-4 rtl:rotate-180" />
              </Link>
            </div>
          </div>
        </section>

        {/* INTERACTIVE DRAG & DROP CUSTOM GIFT BOX BUILDER */}
        <GiftBoxBuilder />

        {/* OUR STORES + CONTACT US (With Deferred Google Maps Iframe) */}
        <OurStoresAndContact />
      </main>

      {/* FOOTER */}
      <footer className="bg-[#070504] border-t border-[#C8A464]/25 py-12 text-xs text-[#D6C7B2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="relative w-10 h-10 rounded-lg overflow-hidden border border-[#C8A464]/50 bg-black">
              <Image
                src="/images/brand/logo-icon.jpg"
                alt="Arabian Moghat"
                fill
                sizes="40px"
                className="object-cover p-1"
              />
            </div>
            <div>
              <p className="font-bold text-sm text-[#F5EFE6]">
                العربية للمغات • Arabian Moghat
              </p>
              <p className="text-[11px] text-[#C8A464]">
                PREMIUM QUALITY EGYPTIAN MOGHAT & HERBS
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <Link href="/" className="hover:text-[#E6C786] transition-colors">
              {lang === 'ar' ? 'الرئيسية' : 'Home'}
            </Link>
            <Link href="/shop" className="hover:text-[#E6C786] transition-colors">
              {lang === 'ar' ? 'المتجر' : 'Apothecary Shop'}
            </Link>
            <a
              href="#gift-box-builder"
              className="hover:text-[#E6C786] transition-colors"
            >
              {lang === 'ar' ? 'صندوق الضيافة' : 'Gift Box Builder'}
            </a>
            <a
              href="#our-stores"
              className="hover:text-[#E6C786] transition-colors"
            >
              {lang === 'ar' ? 'فروعنا' : 'Our Stores'}
            </a>
            <a
              href="#contact-us"
              className="hover:text-[#E6C786] transition-colors"
            >
              {lang === 'ar' ? 'تواصل معنا' : 'Contact Us'}
            </a>
          </div>

          <p className="text-[11px] text-[#D6C7B2]/70">
            © 2026 Arabian Moghat (العربية للمغات). All rights reserved.
          </p>
        </div>
      </footer>

      <AllModalsAndDrawers />
    </div>
  );
}
