'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Toaster } from 'sonner';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import { Navbar } from '@/components/Navbar';
import { StoreSection } from '@/components/StoreSection';
import { AllModalsAndDrawers } from '@/components/AllModalsAndDrawers';

export default function ApothecaryShopPage() {
  const { lang } = useAppStore();

  useEffect(() => {
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <div
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
      className="min-h-screen flex flex-col bg-[#0A0806] text-[#F5EFE6]"
    >
      <Toaster
        position={lang === 'ar' ? 'bottom-left' : 'bottom-right'}
        theme="dark"
        toastOptions={{
          style: {
            background: '#17120D',
            border: '1px solid rgba(200, 164, 100, 0.45)',
            color: '#F5EFE6',
          },
        }}
      />

      <Navbar />

      <main className="flex-1">
        {/* Top Breadcrumb Banner */}
        <div className="bg-[#120E0A] border-b border-[#C8A464]/20 py-4">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between text-xs text-[#D6C7B2]">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-[#E6C786] hover:underline"
            >
              {lang === 'ar' ? (
                <ArrowRight className="w-3.5 h-3.5" />
              ) : (
                <ArrowLeft className="w-3.5 h-3.5" />
              )}
              <span>
                {lang === 'ar' ? 'العودة إلى الصفحة الرئيسية' : 'Back to Homepage'}
              </span>
            </Link>
            <span>
              {lang === 'ar'
                ? 'العربية للمغات / المتجر الرسمي'
                : 'Arabian Moghat / Official Apothecary Shop'}
            </span>
          </div>
        </div>

        {/* Paginated Store Catalog */}
        <StoreSection />
      </main>

      <footer className="bg-[#070504] border-t border-[#C8A464]/25 py-10 text-xs text-[#D6C7B2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="relative w-9 h-9 rounded-lg overflow-hidden border border-[#C8A464]/50 bg-black">
              <Image
                src="/images/brand/logo-icon.jpg"
                alt="Arabian Moghat"
                fill
                sizes="36px"
                className="object-cover p-1"
              />
            </div>
            <span className="font-bold text-[#F5EFE6]">
              العربية للمغات • Arabian Moghat
            </span>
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
