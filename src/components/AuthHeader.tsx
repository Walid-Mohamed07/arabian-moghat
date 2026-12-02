'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Globe, Sun, Moon } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import { toast } from 'sonner';

export function AuthHeader() {
  const { lang, toggleLang, theme, toggleTheme } = useAppStore();

  return (
    <header className="sticky top-0 z-40 bg-[#0C0907]/85 backdrop-blur-md border-b border-[#C8A464]/20 py-3">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3">
        {/* App Logo */}
        <Link
          href="/"
          className="flex items-center gap-3 group focus:outline-none"
        >
          <div className="relative w-10 h-10 rounded-xl overflow-hidden border border-[#C8A464]/60 bg-black shrink-0 group-hover:border-[#E6C786] transition-colors">
            <Image
              src="/images/brand/logo-icon.jpg"
              alt="Arabian Moghat Logo"
              fill
              sizes="40px"
              className="object-cover p-1"
            />
          </div>
          <div className="flex flex-col">
            <span className="text-base sm:text-lg font-bold text-[#F5EFE6] leading-tight tracking-tight">
              العربية للمغات
            </span>
            <span className="text-[10px] uppercase tracking-[0.18em] text-[#C8A464] font-serif">
              Arabian Moghat
            </span>
          </div>
        </Link>

        {/* Only Language & Light/Dark Mode Switchers */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              toggleTheme();
              toast.success(
                theme === 'dark'
                  ? lang === 'ar'
                    ? 'تم التبديل إلى الوضع النهاري (Light Mode)'
                    : 'Switched to Light Mode'
                  : lang === 'ar'
                    ? 'تم التبديل إلى الوضع الليلي (Dark Mode)'
                    : 'Switched to Dark Mode'
              );
            }}
            aria-label="Toggle Light/Dark Theme"
            className="h-9 w-9 rounded-xl border border-[#C8A464]/35 bg-[#16120E] text-[#E6C786] hover:bg-[#C8A464] hover:text-[#0A0806] transition-colors flex items-center justify-center cursor-pointer"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4" />
            ) : (
              <Moon className="w-4 h-4" />
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              toggleLang();
              toast.success(
                lang === 'ar'
                  ? 'Switched to English (LTR)'
                  : 'تم التبديل إلى اللغة العربية (RTL)'
              );
            }}
            aria-label="Toggle Language"
            className="h-9 px-3 rounded-xl text-xs font-semibold border border-[#C8A464]/35 bg-[#16120E] text-[#E6C786] hover:bg-[#C8A464] hover:text-[#0A0806] transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            <Globe className="w-3.5 h-3.5" />
            <span>{lang === 'ar' ? 'English' : 'العربية'}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
