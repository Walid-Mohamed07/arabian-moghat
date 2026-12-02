'use client';

import React, { useEffect, useState, useCallback, useRef, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  useSpring,
} from 'framer-motion';
import { ArrowUpRight, RotateCcw } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';

/* ============================================================================
   HELPER: Exact Rotated Polygon Clip-Path Formula from refinerypro.framer.ai/hero
   function he(angleDeg) -> polygon(48.53% 44.53%, 55.46% 48.53%, 51.46% 55.46%, 44.53% 51.46%)
   ============================================================================ */
function getRefineryInitialPolygon(angleDeg: number): string {
  const rad = (angleDeg * Math.PI) / 180;
  const half = 8 / 2; // 4% half-size centered at (50%, 50%)
  const corners: [number, number][] = [
    [-half, -half],
    [half, -half],
    [half, half],
    [-half, half],
  ];
  return `polygon(${corners
    .map(([x, y]) => {
      const rx = x * Math.cos(rad) - y * Math.sin(rad);
      const ry = x * Math.sin(rad) + y * Math.cos(rad);
      return `${(50 + rx).toFixed(4)}% ${(50 + ry).toFixed(4)}%`;
    })
    .join(', ')})`;
}

const FULL_POLYGON = 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)';

/* ============================================================================
   VARIANT 1: EXACT REFINERYPRO.FRAMER.AI/HERO CHOREOGRAPHY
   - Stage 1 (centered): Word-by-word unblur & rise at viewport center (50%, 50%),
     followed by subtext unblur & rise.
   - Stage 2 (expanded): Background café photograph expands from rotated center diamond
     polygon clip-path to full screen while scaling 1.18 -> 1.0 with scroll parallax,
     AND the text container glides smoothly from viewport center (50%, 50%) to the
     bottom corner (48px inset).
   - Stage 3 (ctaShown): Pill CTA button unblurs & rises at the bottom corner,
     accompanied by bespoke animated Café & Botanical SVGs.
   ============================================================================ */
function RefineryCinemaHero() {
  const { lang, appearanceSettings } = useAppStore();
  const isRTL = lang === 'ar';
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLElement | null>(null);

  const [wordsVisible, setWordsVisible] = useState(false);
  const [imageRevealed, setImageRevealed] = useState(false);
  const [ctaVisible, setCtaVisible] = useState(false);
  const [animKey, setAnimKey] = useState(0);

  const titleLine1 = isRTL
    ? appearanceSettings.heroTitleLine1Ar
    : appearanceSettings.heroTitleLine1En;
  const titleLine2 = isRTL
    ? appearanceSettings.heroTitleLine2Ar
    : appearanceSettings.heroTitleLine2En;
  const fullTitle = `${titleLine1} ${titleLine2}`.trim();
  const subtitle = isRTL
    ? appearanceSettings.heroSubtitleAr
    : appearanceSettings.heroSubtitleEn;
  const ctaLabel = isRTL
    ? appearanceSettings.heroCtaAr
    : appearanceSettings.heroCtaEn;

  const primaryColor = appearanceSettings.primaryColor || '#C8A464';
  const curtainColor = appearanceSettings.heroCurtainColor || '#D9822B';
  const darkBg = appearanceSettings.darkBgColor || '#0A0806';
  const revealAngle = appearanceSettings.heroRevealAngle ?? 30;
  const bgImage =
    '/images/brand/Wallpaper4.jpg' || appearanceSettings.heroBgImage;

  const words = useMemo(
    () => fullTitle.split(/\s+/).filter(Boolean),
    [fullTitle]
  );

  // Exact timing constants from refinerypro.framer.ai/hero bundle:
  // delay = 0.15s, stagger = 0.14s, wordDuration (q) = 0.65s, pause (J) = 0.30s, subtextDuration (Y) = 0.55s
  // revealDuration (D) = 1.35s, moveDuration (O) = 0.90s
  const stagger = 0.13;
  const wordDuration = 0.65;
  const pauseBeforeSubtext = 0.25;
  const subtextDuration = 0.55;
  const totalWordStagger = Math.max(0, words.length - 1) * stagger;
  const subtextDelay = wordDuration + totalWordStagger + pauseBeforeSubtext;
  const revealTriggerTime = subtextDelay + subtextDuration;
  const revealDuration = 1.35;
  const moveDuration = 0.95;

  const runChoreography = useCallback(() => {
    if (prefersReducedMotion || !appearanceSettings.enableHeroCurtainAnimation) {
      setWordsVisible(true);
      setImageRevealed(true);
      setCtaVisible(true);
      return;
    }

    setWordsVisible(false);
    setImageRevealed(false);
    setCtaVisible(false);

    const t1 = setTimeout(() => {
      setWordsVisible(true);
    }, 150);

    const t2 = setTimeout(() => {
      setImageRevealed(true);
    }, (0.15 + revealTriggerTime) * 1000);

    const t3 = setTimeout(() => {
      setCtaVisible(true);
    }, (0.15 + revealTriggerTime + Math.max(revealDuration, moveDuration) * 0.78) * 1000);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [
    prefersReducedMotion,
    appearanceSettings.enableHeroCurtainAnimation,
    revealTriggerTime,
    revealDuration,
    moveDuration,
  ]);

  useEffect(() => {
    const cleanup = runChoreography();
    return cleanup;
  }, [runChoreography, animKey]);

  // Scroll parallax on the background image (exact stiffness: 90, damping: 28, mass: 0.45 from RefineryPro)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });
  const rawParallaxY = useTransform(scrollYProgress, [0, 1], [-36, 36]);
  const smoothParallaxY = useSpring(rawParallaxY, {
    stiffness: 90,
    damping: 28,
    mass: 0.45,
  });

  const initialPolygon = useMemo(
    () => getRefineryInitialPolygon(revealAngle),
    [revealAngle]
  );

  return (
    <section
      id="hero"
      ref={containerRef}
      style={{ backgroundColor: darkBg }}
      className="relative h-[100svh] min-h-[680px] w-full overflow-hidden isolate select-none text-white"
    >
      {/* =====================================================================
          BACKGROUND CAFÉ SVG AMBIENCE (Visible on the dark canvas before clip-path expands)
      ===================================================================== */}
      <div className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center overflow-hidden">
        <div
          className="w-[620px] h-[620px] rounded-full blur-[150px] opacity-20 transition-opacity duration-1000"
          style={{
            background: `radial-gradient(circle, ${curtainColor} 0%, ${primaryColor} 45%, transparent 72%)`,
          }}
        />
        {/* Subtle Rotating Botanical Compass SVG Watermark */}
        <motion.svg
          viewBox="0 0 240 240"
          fill="none"
          animate={{ rotate: 360 }}
          transition={{ duration: 90, repeat: Infinity, ease: 'linear' }}
          className="w-[440px] h-[440px] sm:w-[560px] sm:h-[560px] opacity-[0.07]"
          aria-hidden="true"
        >
          <circle
            cx="120"
            cy="120"
            r="110"
            stroke={primaryColor}
            strokeWidth="0.8"
            strokeDasharray="4 6"
          />
          <circle
            cx="120"
            cy="120"
            r="82"
            stroke={primaryColor}
            strokeWidth="0.8"
          />
          <path
            d="M120 10L128 112L230 120L128 128L120 230L112 128L10 120L112 112L120 10Z"
            stroke={primaryColor}
            strokeWidth="0.9"
          />
        </motion.svg>
      </div>

      {/* =====================================================================
          LAYER 1: ROTATED POLYGON CLIP-PATH FULL-BLEED CAFÉ PHOTOGRAPH REVEAL
          (Expands from center 8% rotated diamond to 100% full viewport while scaling 1.18 -> 1)
      ===================================================================== */}
      <motion.div
        key={`clip-${animKey}`}
        initial={{ opacity: 0, clipPath: initialPolygon }}
        animate={
          imageRevealed
            ? { opacity: 1, clipPath: FULL_POLYGON }
            : { opacity: 0, clipPath: initialPolygon }
        }
        transition={{
          opacity: { duration: revealDuration * 0.65, ease: [0.16, 1, 0.3, 1] },
          clipPath: { duration: revealDuration, ease: [0.16, 1, 0.3, 1] },
        }}
        className="absolute inset-0 z-10 overflow-hidden"
      >
        <motion.div
          initial={{ scale: 1.18 }}
          animate={{ scale: imageRevealed ? 1 : 1.18 }}
          transition={{ duration: revealDuration, ease: [0.16, 1, 0.3, 1] }}
          style={{ y: ctaVisible ? smoothParallaxY : 0 }}
          className="relative w-full h-full"
        >
          <Image
            src={bgImage}
            alt="Arabian Moghat Heritage Café & Apothecary"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          {/* Rich Warm Espresso & Golden Vignette Overlay */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(10,7,5,0.52) 0%, rgba(10,7,5,0.28) 42%, rgba(8,5,3,0.86) 100%)',
            }}
          />
        </motion.div>
      </motion.div>

      {/* =====================================================================
          LAYER 2: BLURRED CONTRAST MASK BEHIND BOTTOM-CORNER TEXT
          (Exact RefineryPro mask: blur(77px), border-radius: 9999px)
      ===================================================================== */}
      <motion.div
        key={`mask-${animKey}`}
        initial={{ opacity: 0, scale: 0.85 }}
        animate={
          imageRevealed
            ? { opacity: 0.55, scale: 1 }
            : { opacity: 0, scale: 0.85 }
        }
        transition={{ duration: revealDuration, ease: [0.16, 1, 0.3, 1] }}
        className={`pointer-events-none absolute bottom-10 z-10 w-[820px] max-w-[92vw] h-52 rounded-full bg-black blur-[77px] ${isRTL ? 'right-6 sm:right-12' : 'left-6 sm:left-12'
          }`}
      />

      {/* =====================================================================
          LAYER 3: FLOATING ANIMATED CAFÉ & BOTANICAL SVG SEAL (Opposite Corner)
      ===================================================================== */}
      <motion.div
        key={`seal-${animKey}`}
        initial={{ opacity: 0, scale: 0.85, y: 16 }}
        animate={
          ctaVisible
            ? { opacity: 1, scale: 1, y: 0 }
            : { opacity: 0, scale: 0.85, y: 16 }
        }
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className={`hidden lg:flex items-center gap-4 absolute bottom-12 z-20 rounded-full border border-white/15 bg-black/45 backdrop-blur-xl px-5 py-3 shadow-[0_20px_50px_rgba(0,0,0,0.6)] ${isRTL ? 'left-12' : 'right-12'
          }`}
      >
        {/* Animated Steaming Arabian Finjan Cup SVG */}
        <svg
          viewBox="0 0 56 56"
          fill="none"
          className="w-11 h-11 shrink-0"
          aria-hidden="true"
        >
          <circle
            cx="28"
            cy="28"
            r="26"
            stroke={primaryColor}
            strokeOpacity="0.4"
            strokeWidth="1"
            strokeDasharray="3 3"
          />
          <motion.path
            d="M23 19C23 15 26 14 25 10"
            stroke={primaryColor}
            strokeWidth="1.6"
            strokeLinecap="round"
            animate={{ y: [1, -2, 1], opacity: [0.35, 1, 0.35] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.path
            d="M29 18C29 14 32 13 31 9"
            stroke="#FFF6E5"
            strokeWidth="1.6"
            strokeLinecap="round"
            animate={{ y: [2, -2, 2], opacity: [0.4, 1, 0.4] }}
            transition={{
              duration: 2.9,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: 0.4,
            }}
          />
          <path
            d="M16 23H40L37.5 34C36.4 39 32.5 42 28 42C23.5 42 19.6 39 18.5 34L16 23Z"
            fill="rgba(20,14,9,0.85)"
            stroke={primaryColor}
            strokeWidth="1.8"
          />
          <path
            d="M39 26H42C44.2 26 46 27.8 46 30C46 32.2 44.2 34 42 34H37.8"
            stroke={primaryColor}
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M14 44.5C20 46.5 36 46.5 42 44.5"
            stroke="#FFF6E5"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>

        <div className="text-start">
          <span
            className="block text-[10px] font-bold uppercase tracking-[0.22em]"
            style={{ color: primaryColor }}
          >
            {isRTL ? 'مقهى وعطارة منذ ١٩٥٢' : 'CAIRO HERITAGE CAFÉ • EST. 1952'}
          </span>
          <p className="text-xs text-white/85 font-medium">
            {isRTL
              ? 'مغات بالزعفران الحر • سوبيا فرعونية • أعشاب طبيعية'
              : 'Royal Saffron Moghat • Pharaonic Sobya • Wild Herbs'}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setAnimKey((k) => k + 1)}
          title={isRTL ? 'إعادة حركة الهيرو' : 'Replay Hero Animation'}
          aria-label={isRTL ? 'إعادة حركة الهيرو' : 'Replay Hero Animation'}
          className="ms-1 w-8 h-8 rounded-full border border-white/15 bg-white/10 hover:bg-white/20 flex items-center justify-center text-white/80 hover:text-white transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
      </motion.div>

      {/* =====================================================================
          LAYER 4: REFINERYPRO CENTER-TO-BOTTOM-CORNER TEXT & WORD-BY-WORD REVEAL
          - Starts at viewport center: left: 50%, top: 50%, x: -50%, y: -50%
          - Glides at imageRevealed=true to bottom corner: left/right: 48px, bottom: 48px
      ===================================================================== */}
      <motion.div
        key={`text-block-${animKey}`}
        initial={{
          left: '50%',
          top: '50%',
          bottom: 'auto',
          right: 'auto',
          x: '-50%',
          y: '-50%',
        }}
        animate={
          imageRevealed
            ? isRTL
              ? {
                left: 'auto',
                right: 'clamp(24px, 4vw, 56px)',
                top: 'auto',
                bottom: 'clamp(36px, 6vh, 60px)',
                x: '0%',
                y: '0%',
              }
              : {
                left: 'clamp(24px, 4vw, 56px)',
                right: 'auto',
                top: 'auto',
                bottom: 'clamp(36px, 6vh, 60px)',
                x: '0%',
                y: '0%',
              }
            : {
              left: '50%',
              top: '50%',
              bottom: 'auto',
              right: 'auto',
              x: '-50%',
              y: '-50%',
            }
        }
        transition={{
          duration: moveDuration,
          ease: [0.16, 1, 0.3, 1],
        }}
        className="absolute z-20 w-[820px] max-w-[calc(100%-48px)] flex flex-col gap-4 pointer-events-none"
      >
        {/* Top Ornamental Café Badge with SVG Flourish */}
        <motion.div
          initial={{ opacity: 0, y: 16, filter: 'blur(8px)' }}
          animate={
            wordsVisible
              ? { opacity: 1, y: 0, filter: 'blur(0px)' }
              : { opacity: 0, y: 16, filter: 'blur(8px)' }
          }
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center gap-2 self-start"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className="w-4 h-4 shrink-0"
            style={{ color: primaryColor }}
            aria-hidden="true"
          >
            <path
              d="M12 2L14.6 9.4L22 12L14.6 14.6L12 22L9.4 14.6L2 12L9.4 9.4L12 2Z"
              stroke="currentColor"
              strokeWidth="1.8"
              fill="currentColor"
              fillOpacity="0.25"
            />
          </svg>
          <span
            className="text-xs font-semibold uppercase tracking-[0.2em]"
            style={{ color: primaryColor }}
          >
            {isRTL
              ? 'العربية للمغات • تحميص وعطارة ملكية'
              : 'ARABIAN MOGHAT • ARTISANAL CAFÉ & APOTHECARY'}
          </span>
        </motion.div>

        {/* Word-by-Word Blurred Title Entrance (Instrument Serif / Selected Header Font) */}
        <motion.h1
          initial={{ scale: 1 }}
          animate={{ scale: imageRevealed ? 0.92 : 1 }}
          transition={{
            duration: moveDuration,
            ease: [0.16, 1, 0.3, 1],
          }}
          style={{
            transformOrigin: isRTL ? 'right center' : 'left center',
          }}
          className="font-serif-display flex flex-wrap items-baseline justify-start text-4xl sm:text-6xl md:text-[4.25rem] leading-[1.02] tracking-[-0.03em] text-white"
        >
          {words.map((word, idx) => (
            <motion.span
              key={`${word}-${idx}-${animKey}`}
              initial={{
                opacity: 0,
                y: 30,
                filter: 'blur(10px)',
                scale: 0.985,
              }}
              animate={
                wordsVisible
                  ? {
                    opacity: 1,
                    y: 0,
                    filter: 'blur(0px)',
                    scale: 1,
                  }
                  : {
                    opacity: 0,
                    y: 30,
                    filter: 'blur(10px)',
                    scale: 0.985,
                  }
              }
              transition={{
                delay: idx * stagger,
                duration: wordDuration,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="inline-block me-[0.26em] text-white"
            >
              {word}
            </motion.span>
          ))}
        </motion.h1>

        {/* Subtext Entrance (Unblurs right after title words complete) */}
        <motion.p
          initial={{ opacity: 0, y: 18, filter: 'blur(8px)' }}
          animate={
            wordsVisible
              ? { opacity: 1, y: 0, filter: 'blur(0px)' }
              : { opacity: 0, y: 18, filter: 'blur(8px)' }
          }
          transition={{
            delay: subtextDelay,
            duration: subtextDuration,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="text-base sm:text-lg md:text-[20px] leading-[1.45] text-white/85 max-w-2xl font-normal"
        >
          {subtitle}
        </motion.p>

        {/* Pill CTA Button Entrance (Unblurs once image expands & text settles at bottom corner) */}
        <motion.div
          initial={{ opacity: 0, y: 14, filter: 'blur(8px)' }}
          animate={
            ctaVisible
              ? { opacity: 1, y: 0, filter: 'blur(0px)' }
              : { opacity: 0, y: 14, filter: 'blur(8px)' }
          }
          transition={{
            duration: 0.7,
            ease: [0.22, 1, 0.36, 1],
          }}
          style={{ pointerEvents: ctaVisible ? 'auto' : 'none' }}
          className="pt-1 flex flex-wrap items-center gap-3.5"
        >
          <Link
            href="/shop"
            className="inline-flex items-center justify-center gap-2 rounded-[100px] bg-white text-[#111111] hover:bg-[#F5EFE6] px-6 py-4 text-sm sm:text-base font-medium leading-none transition-transform duration-200 hover:-translate-y-0.5 shadow-[0_14px_34px_rgba(0,0,0,0.45)]"
          >
            <span>{ctaLabel}</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>

          <a
            href="#our-story"
            className="inline-flex items-center justify-center gap-2 rounded-[100px] border border-white/25 bg-black/35 hover:bg-black/55 backdrop-blur-md text-white px-5 py-4 text-xs sm:text-sm font-medium leading-none transition-all"
          >
            <span>{isRTL ? 'تراثنا منذ ١٩٥٢' : 'Our Heritage'}</span>
          </a>

          <button
            type="button"
            onClick={() => setAnimKey((k) => k + 1)}
            title={isRTL ? 'إعادة حركة الهيرو' : 'Replay Hero Animation'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-white/20 bg-black/40 text-white/85 hover:text-white cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </motion.div>
      </motion.div>
    </section>
  );
}

/* ============================================================================
   VARIANT 2: 3-PANEL CURTAIN & FANNED 3D CAFÉ SVG CARDS HERO (Optional in /admin/cms)
   ============================================================================ */
type CurtainHeroPhase = 'curtain' | 'fanned' | 'flipped';

interface StoryCardData {
  id: string;
  image: string;
  badgeAr: string;
  badgeEn: string;
  titleAr: string;
  titleEn: string;
  descAr: string;
  descEn: string;
  fanRotate: number;
  fanY: number;
  fanX: number;
  zIndex: number;
  flipDelay: number;
  curtainShade: string;
  svgType: 'cup' | 'mortar' | 'lantern';
}

const STORY_CARDS: StoryCardData[] = [
  {
    id: 'roast-ritual',
    image: '/images/brand/zafran-moghat.jpg',
    badgeAr: '٠١ • طقوس التحميص',
    badgeEn: '01 • ROAST RITUAL',
    titleAr: 'فنجان المغات الملكي',
    titleEn: 'The Royal Moghat Cup',
    descAr:
      'تحميص بطيء على النار الهادئة لجذور المغات البلدي مع السمن العربي والمكسرات الفاخرة.',
    descEn:
      'Slow-simmered wild roots infused with pure clarified butter, toasted nuts, and golden warmth.',
    fanRotate: -6,
    fanY: 22,
    fanX: 18,
    zIndex: 10,
    flipDelay: 0.05,
    curtainShade: 'brightness(0.84)',
    svgType: 'cup',
  },
  {
    id: 'apothecary-craft',
    image: '/images/brand/store-interior.jpg',
    badgeAr: '٠٢ • خزانة العطارة',
    badgeEn: '02 • APOTHECARY CRAFT',
    titleAr: 'توليفة الزعفران والأعشاب',
    titleEn: 'Saffron & Botanical Alchemy',
    descAr:
      'خيوط الزعفران الإيراني والأعشاب الطبيعية المنتقاة يدوياً بموازين العطارة المصرية الأصيلة.',
    descEn:
      'Hand-selected crimson saffron threads and pure botanicals ground fresh in brass mortars.',
    fanRotate: 0,
    fanY: 0,
    fanX: 0,
    zIndex: 20,
    flipDelay: 0.18,
    curtainShade: 'brightness(1)',
    svgType: 'mortar',
  },
  {
    id: 'cairo-sanctuary',
    image: '/images/brand/tea-99.jpg',
    badgeAr: '٠٣ • مجلس الضيافة',
    badgeEn: '03 • CAIRO SANCTUARY',
    titleAr: 'دفء المقهى التراثي',
    titleEn: 'Heritage Café Sanctuary',
    descAr:
      'من قلب القاهرة منذ ١٩٥٢، نصنع تجربة ضيافة دافئة تجمع بين عبق الماضي وفخامة الحاضر.',
    descEn:
      'Born in Cairo since 1952, crafting an intimate sanctuary where heritage meets modern ritual.',
    fanRotate: 6,
    fanY: 22,
    fanX: -18,
    zIndex: 30,
    flipDelay: 0.34,
    curtainShade: 'brightness(1.12)',
    svgType: 'lantern',
  },
];

function CafeCardSvg({
  type,
  primaryColor,
}: {
  type: 'cup' | 'mortar' | 'lantern';
  primaryColor: string;
}) {
  if (type === 'cup') {
    return (
      <svg
        viewBox="0 0 140 140"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-24 h-24 sm:w-28 sm:h-28 drop-shadow-[0_10px_25px_rgba(0,0,0,0.65)]"
        aria-hidden="true"
      >
        <circle
          cx="70"
          cy="72"
          r="56"
          stroke={primaryColor}
          strokeOpacity="0.24"
          strokeWidth="1"
          strokeDasharray="3 5"
        />
        <circle
          cx="70"
          cy="72"
          r="46"
          stroke={primaryColor}
          strokeOpacity="0.4"
          strokeWidth="1.2"
        />
        <motion.path
          d="M54 46C54 38 60 35 58 27C56 20 62 16 62 12"
          stroke={primaryColor}
          strokeWidth="2"
          strokeLinecap="round"
          initial={{ pathLength: 0.3, opacity: 0.3, y: 4 }}
          animate={{
            pathLength: [0.3, 1, 0.3],
            opacity: [0.3, 0.95, 0.3],
            y: [4, -4, 4],
          }}
          transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.path
          d="M70 43C70 34 76 30 73 21C70 14 76 10 76 6"
          stroke="#FFF3D6"
          strokeWidth="2.2"
          strokeLinecap="round"
          initial={{ pathLength: 0.4, opacity: 0.4, y: 3 }}
          animate={{
            pathLength: [0.4, 1, 0.4],
            opacity: [0.4, 1, 0.4],
            y: [3, -5, 3],
          }}
          transition={{
            duration: 2.9,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 0.4,
          }}
        />
        <motion.path
          d="M85 46C85 39 90 35 88 27C86 20 91 16 91 12"
          stroke={primaryColor}
          strokeWidth="1.8"
          strokeLinecap="round"
          initial={{ pathLength: 0.3, opacity: 0.25, y: 4 }}
          animate={{
            pathLength: [0.3, 1, 0.3],
            opacity: [0.25, 0.85, 0.25],
            y: [4, -3, 4],
          }}
          transition={{
            duration: 3.7,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 0.8,
          }}
        />
        <path
          d="M40 56H100L94 84C91.5 96.5 81 104 70 104C59 104 48.5 96.5 46 84L40 56Z"
          fill="rgba(18, 13, 9, 0.78)"
          stroke={primaryColor}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <ellipse
          cx="70"
          cy="56"
          rx="30"
          ry="6.5"
          fill="rgba(34, 24, 15, 0.95)"
          stroke="#FFF3D6"
          strokeWidth="1.6"
        />
        <ellipse
          cx="70"
          cy="56.5"
          rx="23"
          ry="3.8"
          fill={primaryColor}
          fillOpacity="0.65"
        />
        <path
          d="M98 63H105C111 63 115 67.5 115 73.5C115 79.5 110 84.5 103 84.5H94.5"
          stroke={primaryColor}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M45 73C53 77 61 77 70 73C79 77 87 77 95 73"
          stroke="#FFF3D6"
          strokeOpacity="0.65"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <path
          d="M32 108C45 113 95 113 108 108"
          stroke={primaryColor}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (type === 'mortar') {
    return (
      <svg
        viewBox="0 0 140 140"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-24 h-24 sm:w-28 sm:h-28 drop-shadow-[0_10px_25px_rgba(0,0,0,0.65)]"
        aria-hidden="true"
      >
        <circle
          cx="70"
          cy="72"
          r="56"
          stroke={primaryColor}
          strokeOpacity="0.28"
          strokeWidth="1"
          strokeDasharray="4 4"
        />
        <path d="M70 10L73 17L70 24L67 17L70 10Z" fill={primaryColor} fillOpacity="0.85" />
        <motion.path
          d="M70 55C63 40 48 33 40 35C44 45 56 53 70 55Z"
          fill={primaryColor}
          fillOpacity="0.28"
          stroke={primaryColor}
          strokeWidth="1.5"
          animate={{ rotate: [-2, 3, -2] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.path
          d="M70 55C77 40 92 33 100 35C96 45 84 53 70 55Z"
          fill={primaryColor}
          fillOpacity="0.28"
          stroke={primaryColor}
          strokeWidth="1.5"
          animate={{ rotate: [2, -3, 2] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        />
        <path
          d="M84 30L68 64"
          stroke="#FFF3D6"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path
          d="M38 62H102L93 95C90 103 81 107 70 107C59 107 50 103 47 95L38 62Z"
          fill="rgba(18, 13, 9, 0.82)"
          stroke={primaryColor}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d="M34 62H106"
          stroke="#FFF3D6"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <path
          d="M54 107L48 116H92L86 107"
          fill="rgba(34, 24, 15, 0.9)"
          stroke={primaryColor}
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 140 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-24 h-24 sm:w-28 sm:h-28 drop-shadow-[0_10px_25px_rgba(0,0,0,0.65)]"
      aria-hidden="true"
    >
      <circle
        cx="70"
        cy="72"
        r="56"
        stroke={primaryColor}
        strokeOpacity="0.25"
        strokeWidth="1"
        strokeDasharray="3 5"
      />
      <path
        d="M42 112V66C42 47 55 34 70 26C85 34 98 47 98 66V112"
        fill="rgba(18, 13, 9, 0.72)"
        stroke={primaryColor}
        strokeWidth="2.2"
      />
      <line x1="70" y1="35" x2="70" y2="52" stroke={primaryColor} strokeWidth="1.6" />
      <motion.g
        animate={{ y: [-1.5, 2, -1.5] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <path
          d="M60 52H80L84 68L70 84L56 68L60 52Z"
          fill="rgba(34, 24, 15, 0.9)"
          stroke={primaryColor}
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <circle cx="70" cy="66" r="6" fill={primaryColor} fillOpacity="0.45" />
        <path d="M70 59C73 63 74 66 70 71C66 66 67 63 70 59Z" fill="#FFF3D6" />
      </motion.g>
      <path d="M34 112H106" stroke={primaryColor} strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

function CurtainCardsHero() {
  const { lang, appearanceSettings } = useAppStore();
  const isRTL = lang === 'ar';
  const prefersReducedMotion = useReducedMotion();

  const [phase, setPhase] = useState<CurtainHeroPhase>('curtain');
  const [animKey, setAnimKey] = useState(0);

  const runSequence = useCallback(() => {
    if (prefersReducedMotion || !appearanceSettings.enableHeroCurtainAnimation) {
      setPhase('flipped');
      return;
    }

    setPhase('curtain');
    const fanTimer = setTimeout(() => {
      setPhase('fanned');
    }, 320);

    const flipTimer = setTimeout(() => {
      setPhase('flipped');
    }, 1080);

    return () => {
      clearTimeout(fanTimer);
      clearTimeout(flipTimer);
    };
  }, [prefersReducedMotion, appearanceSettings.enableHeroCurtainAnimation]);

  useEffect(() => {
    const cleanup = runSequence();
    return cleanup;
  }, [runSequence, animKey]);

  const titleLine1 = isRTL
    ? appearanceSettings.heroTitleLine1Ar
    : appearanceSettings.heroTitleLine1En;
  const titleLine2 = isRTL
    ? appearanceSettings.heroTitleLine2Ar
    : appearanceSettings.heroTitleLine2En;
  const subtitle = isRTL
    ? appearanceSettings.heroSubtitleAr
    : appearanceSettings.heroSubtitleEn;
  const ctaLabel = isRTL
    ? appearanceSettings.heroCtaAr
    : appearanceSettings.heroCtaEn;

  const curtainColor = appearanceSettings.heroCurtainColor || '#D9822B';
  const primaryColor = appearanceSettings.primaryColor || '#C8A464';
  const darkBg = appearanceSettings.darkBgColor || '#0A0806';

  return (
    <section
      id="hero"
      style={{ backgroundColor: darkBg }}
      className="relative min-h-[100svh] w-full overflow-hidden flex flex-col justify-between text-[#FBF7F0] select-none"
    >
      {/* Atmospheric Radial Spotlight */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <div
          className="absolute -top-32 left-1/2 -translate-x-1/2 w-[980px] h-[540px] rounded-full blur-[135px] opacity-35 transition-colors duration-700"
          style={{
            background: `radial-gradient(circle, ${curtainColor} 0%, ${primaryColor} 38%, transparent 72%)`,
          }}
        />
      </div>

      {/* Top Centered Editorial Headline, Subtitle & Glowing Pill CTA */}
      <div className="relative z-20 mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8 pt-28 sm:pt-32 lg:pt-36 pb-6 text-center flex flex-col items-center">
        <motion.div
          key={`badge-${animKey}`}
          initial={{ opacity: 0, y: 18, scale: 0.94 }}
          animate={
            phase === 'curtain'
              ? { opacity: 0, y: 18, scale: 0.94 }
              : { opacity: 1, y: 0, scale: 1 }
          }
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
          className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.04] backdrop-blur-md px-4 py-1.5 mb-5"
        >
          <span className="text-[11px] sm:text-xs font-semibold tracking-[0.18em] uppercase text-[#F5EBE1]/90">
            {isRTL
              ? 'مقهى وعطارة العربية للمغات • منذ ١٩٥٢'
              : 'ARABIAN MOGHAT CAFÉ & APOTHECARY • EST. 1952'}
          </span>
          <button
            type="button"
            onClick={() => setAnimKey((prev) => prev + 1)}
            title={isRTL ? 'إعادة عرض الحركة' : 'Replay Hero Animation'}
            className="ms-1 inline-flex h-5 w-5 items-center justify-center rounded-full bg-white/10 text-[#F5EBE1]/75 hover:bg-white/20 hover:text-white transition-colors cursor-pointer"
          >
            <RotateCcw className="w-2.5 h-2.5" />
          </button>
        </motion.div>

        <motion.h1
          key={`title-${animKey}`}
          initial={{ opacity: 0, y: 26 }}
          animate={
            phase === 'curtain' ? { opacity: 0, y: 26 } : { opacity: 1, y: 0 }
          }
          transition={{ duration: 0.78, ease: [0.22, 1, 0.36, 1], delay: 0.18 }}
          className="font-serif-display font-bold tracking-tight text-[#FBF7F0] text-3xl sm:text-5xl md:text-6xl lg:text-[4.15rem] leading-[1.12] max-w-4xl"
        >
          <span className="block">{titleLine1}</span>
          <span
            className="mt-1.5 inline-flex flex-wrap items-center justify-center gap-x-3"
            style={{ color: primaryColor }}
          >
            <span>{titleLine2}</span>
          </span>
        </motion.h1>

        <motion.p
          key={`subtitle-${animKey}`}
          initial={{ opacity: 0, y: 20 }}
          animate={
            phase === 'curtain' ? { opacity: 0, y: 20 } : { opacity: 1, y: 0 }
          }
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1], delay: 0.28 }}
          className="mt-4 sm:mt-5 max-w-xl sm:max-w-2xl text-sm sm:text-base md:text-lg text-[#D6C7B2]/85 leading-relaxed font-normal"
        >
          {subtitle}
        </motion.p>

        <motion.div
          key={`cta-${animKey}`}
          initial={{ opacity: 0, y: 18, scale: 0.95 }}
          animate={
            phase === 'curtain'
              ? { opacity: 0, y: 18, scale: 0.95 }
              : { opacity: 1, y: 0, scale: 1 }
          }
          transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1], delay: 0.38 }}
          className="mt-6 sm:mt-7 flex flex-wrap items-center justify-center gap-4"
        >
          <Link
            href="/shop"
            className="group relative inline-flex items-center gap-2.5 rounded-full px-7 sm:px-8 py-3.5 text-sm sm:text-base font-bold text-[#140D07] transition-all duration-300 hover:scale-[1.03]"
            style={{
              background: `linear-gradient(135deg, #FFE4B5 0%, ${curtainColor} 55%, ${primaryColor} 100%)`,
              boxShadow: `0 12px 38px -6px ${curtainColor}80`,
            }}
          >
            <span>{ctaLabel}</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>

      {/* 3-Panel Curtain -> 3 Fanned Story Cards Arc */}
      <div
        className={`relative z-30 w-full transition-all duration-700 ${phase === 'curtain'
          ? 'fixed inset-0 h-screen w-screen pointer-events-none'
          : 'mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pb-10 sm:pb-14 pt-2'
          }`}
      >
        <div
          className={
            phase === 'curtain'
              ? 'grid grid-cols-3 w-full h-full gap-0'
              : 'grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-5 items-center justify-items-center'
          }
          style={{ perspective: '1600px' }}
        >
          {STORY_CARDS.map((card, idx) => {
            const isFlipped = phase === 'flipped';
            const isCurtain = phase === 'curtain';

            return (
              <motion.div
                key={`${card.id}-${animKey}`}
                layout
                initial={false}
                animate={
                  isCurtain
                    ? {
                      rotateZ: 0,
                      y: 0,
                      x: 0,
                      scale: 1,
                      borderRadius: '0px',
                    }
                    : {
                      rotateZ: card.fanRotate,
                      y: card.fanY,
                      x: isRTL ? -card.fanX : card.fanX,
                      scale: 1,
                      borderRadius: '28px',
                    }
                }
                whileHover={
                  isFlipped
                    ? {
                      y: card.fanY - 14,
                      rotateZ: card.fanRotate * 0.35,
                      scale: 1.03,
                      zIndex: 40,
                    }
                    : undefined
                }
                transition={{
                  layout: { duration: 0.88, ease: [0.22, 1, 0.36, 1] },
                  rotateZ: { duration: 0.88, ease: [0.22, 1, 0.36, 1] },
                  y: { duration: 0.88, ease: [0.22, 1, 0.36, 1] },
                  x: { duration: 0.88, ease: [0.22, 1, 0.36, 1] },
                }}
                style={{
                  zIndex: card.zIndex,
                  transformStyle: 'preserve-3d',
                }}
                className={
                  isCurtain
                    ? 'w-full h-full'
                    : 'w-full max-w-[350px] sm:max-w-[360px] h-[360px] sm:h-[395px]'
                }
              >
                <motion.div
                  initial={false}
                  animate={{ rotateY: isFlipped ? 180 : 0 }}
                  transition={{
                    duration: 0.85,
                    ease: [0.22, 1, 0.36, 1],
                    delay: isFlipped ? card.flipDelay : 0,
                  }}
                  style={{ transformStyle: 'preserve-3d' }}
                  className="relative w-full h-full"
                >
                  {/* Front Curtain Face */}
                  <div
                    style={{
                      backfaceVisibility: 'hidden',
                      WebkitBackfaceVisibility: 'hidden',
                      backgroundColor: curtainColor,
                      filter: card.curtainShade,
                      borderRadius: isCurtain ? '0px' : '28px',
                    }}
                    className="absolute inset-0 w-full h-full overflow-hidden flex flex-col items-center justify-center text-[#1B1108] shadow-[0_24px_60px_rgba(0,0,0,0.55)] border border-white/15"
                  >
                    <span className="text-xs font-bold tracking-[0.25em] uppercase opacity-40">
                      0{idx + 1}
                    </span>
                  </div>

                  {/* Back Flipped Story Card Face */}
                  <div
                    style={{
                      backfaceVisibility: 'hidden',
                      WebkitBackfaceVisibility: 'hidden',
                      transform: 'rotateY(180deg)',
                      borderRadius: '28px',
                    }}
                    className="group absolute inset-0 w-full h-full overflow-hidden rounded-[28px] border border-white/15 bg-[#120D09] shadow-[0_28px_70px_-12px_rgba(0,0,0,0.85)] flex flex-col justify-between p-6 sm:p-7"
                  >
                    <div className="absolute inset-0 z-0 overflow-hidden">
                      <Image
                        src={card.image}
                        alt={isRTL ? card.titleAr : card.titleEn}
                        fill
                        sizes="(max-width: 768px) 90vw, 360px"
                        className="object-cover object-center opacity-40 scale-105 transition-transform duration-700 group-hover:scale-110"
                      />
                      <div
                        className="absolute inset-0"
                        style={{
                          background:
                            'linear-gradient(180deg, rgba(10,7,5,0.45) 0%, rgba(12,8,5,0.68) 48%, rgba(8,5,3,0.96) 100%)',
                        }}
                      />
                    </div>

                    <div className="relative z-10 flex items-center justify-between">
                      <span className="inline-flex items-center rounded-full border border-white/15 bg-black/45 backdrop-blur-md px-3 py-1 text-[10px] font-bold tracking-[0.16em] uppercase text-[#F5EBE1]/85">
                        {isRTL ? card.badgeAr : card.badgeEn}
                      </span>
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: curtainColor }}
                      />
                    </div>

                    <div className="relative z-10 my-auto flex items-center justify-center py-2">
                      <CafeCardSvg type={card.svgType} primaryColor={primaryColor} />
                    </div>

                    <div className="relative z-10 text-center">
                      <h2 className="font-serif-display text-xl sm:text-2xl font-bold text-[#FBF7F0] tracking-tight">
                        {isRTL ? card.titleAr : card.titleEn}
                      </h2>
                      <p className="mt-2 text-xs sm:text-[13px] leading-relaxed text-[#D6C7B2]/85 line-clamp-2">
                        {isRTL ? card.descAr : card.descEn}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ============================================================================
   MAIN HERO EXPORT: Switches dynamically between Variant 1 ('refinery-cinema')
   and Variant 2 ('curtain-cards') controlled from /admin/cms
   ============================================================================ */
export function HeroSection() {
  const { appearanceSettings } = useAppStore();
  const variant = appearanceSettings?.heroVariant || 'refinery-cinema';

  if (variant === 'curtain-cards') {
    return <CurtainCardsHero />;
  }

  return <RefineryCinemaHero />;
}

export default HeroSection;
