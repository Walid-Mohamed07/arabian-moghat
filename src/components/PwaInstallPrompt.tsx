'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { Download, Smartphone, X, CheckCircle2 } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import { toast } from 'sonner';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

export function PwaInstallPrompt() {
  const { lang } = useAppStore();
  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [showBanner, setShowBanner] = useState(false);
  const [showGuideModal, setShowGuideModal] = useState(false);
  const [isInstalled, setIsInstalled] = useState(false);

  useEffect(() => {
    // Register PWA Service Worker
    if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js').catch(() => {
        // Non-blocking in dev mode
      });
    }

    // Check if already running as installed standalone PWA
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(display-mode: standalone)').matches
    ) {
      setIsInstalled(true);
    }

    const handleBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
      setShowBanner(true);
    };

    const handleCustomOpen = () => {
      if (deferredPrompt) {
        handleTriggerInstall();
      } else {
        setShowGuideModal(true);
      }
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstall);
    window.addEventListener('open-pwa-install', handleCustomOpen);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
      window.removeEventListener('open-pwa-install', handleCustomOpen);
    };
  }, [deferredPrompt]);

  const handleTriggerInstall = async () => {
    if (deferredPrompt) {
      await deferredPrompt.prompt();
      const choice = await deferredPrompt.userChoice;
      if (choice.outcome === 'accepted') {
        setIsInstalled(true);
        setShowBanner(false);
        toast.success(
          lang === 'ar'
            ? 'تم تثبيت تطبيق العربية للمغات على جهازك بنجاح!'
            : 'Arabian Moghat App installed on your device!'
        );
      }
      setDeferredPrompt(null);
    } else {
      setShowGuideModal(true);
    }
  };

  if (isInstalled && !showGuideModal) return null;

  return (
    <>
      {/* Floating Bottom Install Pill when browser fires beforeinstallprompt */}
      {showBanner && (
        <div className="fixed bottom-4 start-4 z-40 max-w-sm p-4 rounded-2xl bg-[#14100C] border border-[#C8A464]/50 shadow-2xl flex items-center gap-3.5">
          <div className="relative w-11 h-11 rounded-xl overflow-hidden border border-[#C8A464]/60 bg-black shrink-0">
            <Image
              src="/images/brand/logo-icon.jpg"
              alt="Arabian Moghat PWA"
              fill
              sizes="44px"
              className="object-cover p-1"
            />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-bold text-[#F5EFE6]">
              {lang === 'ar'
                ? 'تثبيت تطبيق العربية للمغات'
                : 'Install Arabian Moghat App'}
            </p>
            <p className="text-[11px] text-[#D6C7B2] truncate">
              {lang === 'ar'
                ? 'وصول سريع من الشاشة الرئيسية بدون متجر تطبيقات'
                : 'Add to your home screen for instant ordering'}
            </p>
          </div>
          <button
            onClick={handleTriggerInstall}
            className="px-3 py-2 rounded-xl bg-[#C8A464] text-[#0A0806] font-bold text-xs hover:bg-[#E6C786] cursor-pointer shrink-0 flex items-center gap-1"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{lang === 'ar' ? 'تثبيت' : 'Install'}</span>
          </button>
          <button
            onClick={() => setShowBanner(false)}
            aria-label="Dismiss install banner"
            className="p-1 text-[#D6C7B2] hover:text-[#F5EFE6] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Guided PWA Installation Modal (Works on iOS Safari, Chrome, Edge & Desktop) */}
      {showGuideModal && (
        <div
          onClick={() => setShowGuideModal(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-2xl bg-[#14100C] border border-[#C8A464]/50 p-6 sm:p-8 space-y-5 relative shadow-2xl"
          >
            <button
              onClick={() => setShowGuideModal(false)}
              className="absolute top-4 end-4 p-1.5 text-[#D6C7B2] hover:text-[#F5EFE6] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-2xl bg-[#C8A464]/20 border border-[#C8A464] flex items-center justify-center text-[#E6C786]">
                <Smartphone className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-[#F5EFE6]">
                  {lang === 'ar'
                    ? 'تثبيت تطبيق العربية للمغات (PWA)'
                    : 'Install Arabian Moghat Web App'}
                </h3>
                <p className="text-xs text-[#C8A464]">
                  {lang === 'ar'
                    ? 'يعمل كتطبيق أصلي على الموبايل والكمبيوتر مجاناً'
                    : 'Runs as a native standalone app on iOS, Android & Desktop'}
                </p>
              </div>
            </div>

            <div className="space-y-3 text-xs text-[#D6C7B2] leading-relaxed">
              <div className="p-3.5 rounded-xl bg-[#1A140E] border border-[#C8A464]/25 space-y-1">
                <p className="font-bold text-[#F5EFE6] flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#C8A464]" />
                  <span>
                    {lang === 'ar'
                      ? 'على متصفح Chrome / Edge (كمبيوتر أو أندرويد):'
                      : 'On Chrome / Edge (Android or Desktop):'}
                  </span>
                </p>
                <p>
                  {lang === 'ar'
                    ? 'اضغط على أيقونة التثبيت (Install App) في شريط العنوان أعلى المتصفح أو من القائمة اختر "Add to Home Screen".'
                    : 'Click the "Install Arabian Moghat" icon on the right side of your browser address bar, or tap "Add to Home Screen".'}
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-[#1A140E] border border-[#C8A464]/25 space-y-1">
                <p className="font-bold text-[#F5EFE6] flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#C8A464]" />
                  <span>
                    {lang === 'ar'
                      ? 'على أجهزة iPhone / iPad (Safari):'
                      : 'On iPhone / iPad (Safari):'}
                  </span>
                </p>
                <p>
                  {lang === 'ar'
                    ? 'اضغط على زر المشاركة (Share) أسفل الشاشة ثم اختر "إضافة إلى الشاشة الرئيسية (Add to Home Screen)".'
                    : 'Tap the Share button at the bottom of Safari and select "Add to Home Screen".'}
                </p>
              </div>
            </div>

            <button
              onClick={() => setShowGuideModal(false)}
              className="w-full py-3 rounded-xl bg-[#C8A464] text-[#0A0806] font-bold text-xs hover:bg-[#E6C786] cursor-pointer"
            >
              {lang === 'ar' ? 'حسناً، فهمت' : 'Got It'}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
