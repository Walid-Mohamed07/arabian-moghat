'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { useAppStore } from '@/store/useAppStore';

export function SplashScreen() {
  const { hasSeenSplash, setHasSeenSplash, lang } = useAppStore();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (hasSeenSplash) {
      setIsVisible(false);
      return;
    }

    // Check sessionStorage so repeat reloads or Lighthouse audits aren't blocked
    try {
      if (sessionStorage.getItem('am_splash_shown') === '1') {
        setHasSeenSplash(true);
        setIsVisible(false);
        return;
      }
      sessionStorage.setItem('am_splash_shown', '1');
    } catch {}

    setIsVisible(true);

    // Fast, GPU-composited 900ms reveal — zero setInterval polling on the main thread
    const timer = setTimeout(() => {
      setIsVisible(false);
      setHasSeenSplash(true);
    }, 950);

    return () => clearTimeout(timer);
  }, [hasSeenSplash, setHasSeenSplash]);

  const handleSkip = () => {
    setIsVisible(false);
    setHasSeenSplash(true);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="arabian-moghat-splash"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.35, ease: 'easeOut' },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#080605] text-[#F5EFE6] overflow-hidden select-none"
        >
          <div className="relative flex flex-col items-center max-w-md px-6 text-center">
            <div className="relative w-20 h-20 mb-5 rounded-2xl overflow-hidden border border-[#C8A464]/60 bg-black">
              <Image
                src="/images/brand/logo-icon.jpg"
                alt="Arabian Moghat Golden Roots Emblem"
                fill
                sizes="80px"
                className="object-cover p-1.5"
                priority
              />
            </div>

            <p className="text-3xl sm:text-4xl font-bold tracking-tight text-[#E6C786] mb-1 font-arabic">
              العربية للمغات
            </p>

            <p className="text-sm sm:text-base tracking-[0.22em] uppercase text-[#C8A464] font-serif mb-6">
              Arabian Moghat
            </p>

            {/* Pure GPU-Composited scaleX Progress Bar (0 main-thread re-renders) */}
            <div className="w-56 bg-[#1A1510] h-1 rounded-full overflow-hidden border border-[#C8A464]/25">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                style={{ transformOrigin: lang === 'ar' ? 'right' : 'left' }}
                className="h-full w-full bg-[#C8A464]"
              />
            </div>
          </div>

          <button
            onClick={handleSkip}
            className="absolute bottom-6 end-6 px-3.5 py-1.5 rounded-full text-xs tracking-wider uppercase border border-[#C8A464]/35 text-[#D6C7B2] hover:text-[#080605] hover:bg-[#C8A464] transition-colors cursor-pointer"
          >
            {lang === 'ar' ? 'تخطي ←' : 'Skip →'}
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
