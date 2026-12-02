'use client';

import React, { useRef } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useAppStore } from '@/store/useAppStore';
import { INITIAL_PRODUCTS } from '@/data/products';
import { ShoppingBag, Eye, Award, CheckCircle2 } from 'lucide-react';
import { toast } from 'sonner';

export function ScrollHeritageShowcase() {
  const { lang, addToCart, setSelectedProduct } = useAppStore();
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  // Parallax & Scroll-linked transforms
  const yParallaxSlow = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const yParallaxFast = useTransform(scrollYProgress, [0, 1], [110, -110]);
  const progressBarScale = useTransform(scrollYProgress, [0.1, 0.85], [0, 1]);

  const showcaseItems = INITIAL_PRODUCTS.slice(0, 4);

  const chapterColors: Record<string, { border: string; bg: string; tag: string }> = {
    'zafran-moghat-01': {
      border: 'border-[#8B1E1E]/60',
      bg: 'bg-[#8B1E1E]/15',
      tag: lang === 'ar' ? 'الأكثر مبيعاً • زعفران حر' : 'Flagship • Pure Saffron',
    },
    'herbs-73-02': {
      border: 'border-[#C8A464]/50',
      bg: 'bg-[#1F1F1F]/70',
      tag: lang === 'ar' ? 'HERBS 73 • حرق الدهون' : 'HERBS 73 • Metabolic Burn',
    },
    'seeds-25-03': {
      border: 'border-[#7A462E]/70',
      bg: 'bg-[#5C3422]/25',
      tag: lang === 'ar' ? 'SEEDS 25 • سد الشهية الطبيعي' : 'SEEDS 25 • Natural Satiety',
    },
    'tea-99-04': {
      border: 'border-[#3C6E8F]/70',
      bg: 'bg-[#3C6E8F]/20',
      tag: lang === 'ar' ? 'TEA 99 • شاي التخسيس والديتوكس' : 'TEA 99 • Botanical Detox Tea',
    },
  };

  return (
    <section
      id="story-scroll"
      ref={containerRef}
      className="relative py-24 sm:py-32 bg-[#0E0B08] border-y border-[#C8A464]/20 overflow-hidden"
    >
      {/* Vertical Scroll Progress Gold Line */}
      <div className="hidden lg:block absolute top-24 bottom-24 left-1/2 -translate-x-1/2 w-[1px] bg-[#C8A464]/15">
        <motion.div
          style={{ scaleY: progressBarScale, transformOrigin: 'top' }}
          className="w-full h-full bg-[#C8A464]"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Heading */}
        <div className="max-w-3xl mx-auto text-center mb-20">
          <h2 className="text-3xl sm:text-5xl font-bold text-[#F5EFE6] tracking-tight mb-5">
            {lang === 'ar'
              ? 'إرث الجذور الذهبية وتوليفات الرشاقة المصرية'
              : 'Four Signature Chapters of Egyptian Botanical Craft'}
          </h2>
          <p className="text-base sm:text-lg text-[#D6C7B2] leading-relaxed">
            {lang === 'ar'
              ? 'كل عبوة من العربية للمغات مصممة بنقش المشربية الأصيل لحفظ الزيوت العطرية الطيارة وجودة الأعشاب الطبيعية من أول ملعقة حتى آخر كوب.'
              : 'Every Arabian Moghat box is sealed behind our signature Mashrabiya lattice to lock in volatile essential oils, saffron threads, and stone-milled roots.'}
          </p>
        </div>

        {/* Scroll-Animated Chapters */}
        <div className="space-y-24 sm:space-y-32">
          {showcaseItems.map((product, index) => {
            const isEven = index % 2 === 0;
            const t = product[lang];
            const theme = chapterColors[product.id] || {
              border: 'border-[#C8A464]/40',
              bg: 'bg-[#1A140E]',
              tag: product.code,
            };

            return (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 48 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-90px' }}
                transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center ${
                  isEven ? '' : 'lg:[&>*:first-child]:order-2'
                }`}
              >
                {/* Product Photography Frame with Parallax */}
                <div className="lg:col-span-6 relative">
                  <motion.div
                    style={{ y: isEven ? yParallaxSlow : yParallaxFast }}
                    className={`relative rounded-2xl overflow-hidden border ${theme.border} bg-[#14100C] shadow-[0_24px_60px_rgba(0,0,0,0.75)] group`}
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden">
                      <Image
                        src={product.image}
                        alt={t.name}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0A0806] via-transparent to-transparent opacity-65" />
                    </div>

                    {/* Floating Heritage Code Pill */}
                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                      <span
                        className="px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase text-[#F5EFE6] backdrop-blur-md border border-white/15"
                        style={{ backgroundColor: `${product.accentColor}E6` }}
                      >
                        {theme.tag}
                      </span>
                      <span className="px-3 py-1 rounded-full text-xs font-mono bg-[#0A0806]/85 text-[#E6C786] border border-[#C8A464]/40 tabular-nums">
                        {product.weightGrams}g • {product.priceEGP}{' '}
                        {lang === 'ar' ? 'ج.م' : 'EGP'}
                      </span>
                    </div>
                  </motion.div>
                </div>

                {/* Product Narrative & Instant Add */}
                <div className="lg:col-span-6 space-y-6">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg border border-[#C8A464]/30 bg-[#17120D] text-[#E6C786] text-xs font-medium">
                    <Award className="w-3.5 h-3.5" />
                    <span>{product.code} — PREMIUM QUALITY</span>
                  </div>

                  <h3 className="text-2xl sm:text-4xl font-bold text-[#F5EFE6] leading-snug">
                    {t.name}
                  </h3>

                  <p className="text-sm sm:text-base font-medium text-[#C8A464]">
                    {t.subtitle}
                  </p>

                  <p className="text-sm sm:text-base text-[#D6C7B2] leading-relaxed">
                    {t.description}
                  </p>

                  {/* Benefits Checklist */}
                  <ul className="space-y-2.5 pt-1">
                    {t.benefits.map((benefit, bIdx) => (
                      <li
                        key={bIdx}
                        className="flex items-start gap-2.5 text-sm text-[#EAE0D2]"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#C8A464] shrink-0 mt-0.5" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Action Buttons */}
                  <div className="pt-4 flex flex-wrap items-center gap-3.5">
                    <button
                      onClick={() => {
                        addToCart(product, 1);
                        toast.success(
                          lang === 'ar'
                            ? `تمت إضافة "${t.name}" إلى سلة التسوق`
                            : `Added "${t.name}" to your cart`
                        );
                      }}
                      className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#C8A464] text-[#0A0806] font-bold text-sm hover:bg-[#E6C786] transition-colors cursor-pointer"
                    >
                      <ShoppingBag className="w-4 h-4" />
                      <span>
                        {lang === 'ar'
                          ? `أضف للسلة • ${product.priceEGP} ج.م`
                          : `Add to Cart • ${product.priceEGP} EGP`}
                      </span>
                    </button>

                    <button
                      onClick={() => setSelectedProduct(product)}
                      className="flex items-center gap-2 px-5 py-3.5 rounded-xl border border-[#C8A464]/40 bg-[#16120E] text-[#F5EFE6] hover:border-[#C8A464] text-sm font-medium transition-colors cursor-pointer"
                    >
                      <Eye className="w-4 h-4 text-[#C8A464]" />
                      <span>
                        {lang === 'ar'
                          ? 'المكونات وطريقة التحضير'
                          : 'Ingredients & Ritual'}
                      </span>
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
