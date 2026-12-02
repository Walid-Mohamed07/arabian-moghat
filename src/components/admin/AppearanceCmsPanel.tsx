'use client';

import React from 'react';
import Link from 'next/link';
import {
  Palette,
  Type,
  Sparkles,
  RotateCcw,
  Check,
  Eye,
  Sun,
  Moon,
  Layers,
  Film,
} from 'lucide-react';
import {
  useAppStore,
  CmsFontFamily,
  CMS_FONT_STACK_MAP,
  FontStyleMode,
  BorderRadiusScale,
  HeroVariantType,
  AppearanceSettings,
} from '@/store/useAppStore';
import { toast } from 'sonner';

interface ColorPreset {
  id: string;
  nameAr: string;
  nameEn: string;
  descAr: string;
  descEn: string;
  colors: Pick<
    AppearanceSettings,
    | 'primaryColor'
    | 'secondaryColor'
    | 'heroCurtainColor'
    | 'darkBgColor'
    | 'darkCardColor'
    | 'lightBgColor'
    | 'lightCardColor'
  >;
}

const COLOR_PRESETS: ColorPreset[] = [
  {
    id: 'royal-gold',
    nameAr: 'الذهب الملكي العربي (الافتراضي)',
    nameEn: 'Arabian Royal Gold (Default)',
    descAr: 'درجات الذهب الدافئ مع خلفية التحميص الداكنة والورق الكريمي الفاخر.',
    descEn: 'Signature warm brass gold paired with deep espresso roast & ivory parchment.',
    colors: {
      primaryColor: '#C8A464',
      secondaryColor: '#E6C786',
      heroCurtainColor: '#D9822B',
      darkBgColor: '#0A0806',
      darkCardColor: '#14100C',
      lightBgColor: '#FAF6F0',
      lightCardColor: '#FFFFFF',
    },
  },
  {
    id: 'refinery-amber',
    nameAr: 'كهرمان المقهى المحمص (RefineryPro)',
    nameEn: 'Refinery Warm Amber & Roast',
    descAr: 'مستوحى من درجات الكهرمان البرتقالي الدافئ وحبوب القهوة المحمصة.',
    descEn: 'Inspired by RefineryPro warm amber accents and rich dark-roast café tones.',
    colors: {
      primaryColor: '#E08A2E',
      secondaryColor: '#F6B96E',
      heroCurtainColor: '#DF7A1C',
      darkBgColor: '#0C0A08',
      darkCardColor: '#17120C',
      lightBgColor: '#FBF5EC',
      lightCardColor: '#FFFFFF',
    },
  },
  {
    id: 'saffron-crimson',
    nameAr: 'الزعفران الإيراني المخملي',
    nameEn: 'Iranian Saffron & Copper',
    descAr: 'خيوط الزعفران النحاسية مع لمسة عنابية دافئة لطابع عطارة تراثي أصيل.',
    descEn: 'Fiery crimson-copper saffron threads with warm spiced apothecary undertones.',
    colors: {
      primaryColor: '#D96B38',
      secondaryColor: '#F4A67A',
      heroCurtainColor: '#C85224',
      darkBgColor: '#100806',
      darkCardColor: '#1C0F0C',
      lightBgColor: '#FCF4F0',
      lightCardColor: '#FFFFFF',
    },
  },
  {
    id: 'nile-botanical',
    nameAr: 'زمرد الأعشاب والواحة المصرية',
    nameEn: 'Pharaonic Botanical Emerald',
    descAr: 'درجات الأخضر العشبي الطبيعي مع النحاس الذهبي لإبراز نقاء الأعشاب.',
    descEn: 'Lush herbal emerald and deep forest surfaces celebrating pure natural botanicals.',
    colors: {
      primaryColor: '#4FA87C',
      secondaryColor: '#8EDBB4',
      heroCurtainColor: '#2E7D57',
      darkBgColor: '#060C09',
      darkCardColor: '#0E1914',
      lightBgColor: '#F2F9F5',
      lightCardColor: '#FFFFFF',
    },
  },
  {
    id: 'mocha-crema',
    nameAr: 'كريمة الموكا والحبهان',
    nameEn: 'Cairo Mocha Crema & Cardamom',
    descAr: 'ألوان الكراميل والقهوة بالحليب لمنح المتجر نعومة ودفئاً كلاسيكياً.',
    descEn: 'Velvety latte crema, toasted hazelnut, and warm cardamom bronze.',
    colors: {
      primaryColor: '#BC936D',
      secondaryColor: '#E5C4A1',
      heroCurtainColor: '#A37148',
      darkBgColor: '#0E0B09',
      darkCardColor: '#1A1410',
      lightBgColor: '#F7F2EC',
      lightCardColor: '#FFFFFF',
    },
  },
];

interface FontOptionItem {
  id: CmsFontFamily;
  name: string;
  badgeAr: string;
  badgeEn: string;
  sampleAr: string;
  sampleEn: string;
}

const UNIFIED_FONT_LIBRARY: FontOptionItem[] = [
  {
    id: 'instrument-serif',
    name: 'Instrument Serif (RefineryPro Hero)',
    badgeAr: 'خط هيرو RefineryPro الأصلي + أميري',
    badgeEn: 'RefineryPro Hero Serif + Amiri Arabic',
    sampleAr: 'العربية للمغات والزعفران الملكي',
    sampleEn: 'Hospitality With A Point Of View',
  },
  {
    id: 'instrument-sans',
    name: 'Instrument Sans (RefineryPro Sans)',
    badgeAr: 'سانس RefineryPro العصري + الإسكندرية',
    badgeEn: 'RefineryPro Geometric Sans + Alexandria',
    sampleAr: 'العربية للمغات والزعفران الملكي',
    sampleEn: 'Hospitality With A Point Of View',
  },
  {
    id: 'inter',
    name: 'Inter (RefineryPro Body & UI)',
    badgeAr: 'خط النصوص في RefineryPro + تجوّل',
    badgeEn: 'RefineryPro Body Sans + Tajawal',
    sampleAr: 'العربية للمغات والزعفران الملكي',
    sampleEn: 'Hospitality With A Point Of View',
  },
  {
    id: 'gabriela',
    name: 'Gabriela (RefineryPro Display)',
    badgeAr: 'سيريف زخرفي من RefineryPro + تجوّل',
    badgeEn: 'RefineryPro Decorative Serif',
    sampleAr: 'العربية للمغات والزعفران الملكي',
    sampleEn: 'Hospitality With A Point Of View',
  },
  {
    id: 'cairo',
    name: 'Cairo (خط القاهرة)',
    badgeAr: 'عربي وإنجليزي عصري متوازن',
    badgeEn: 'Bilingual Arabic & Latin Modern Sans',
    sampleAr: 'العربية للمغات والزعفران الملكي',
    sampleEn: 'Hospitality With A Point Of View',
  },
  {
    id: 'amiri',
    name: 'Amiri (الخط الأميري الملكي)',
    badgeAr: 'عربي وإنجليزي كلاسيكي فاخر',
    badgeEn: 'Bilingual Classical Royal Serif',
    sampleAr: 'العربية للمغات والزعفران الملكي',
    sampleEn: 'Hospitality With A Point Of View',
  },
  {
    id: 'tajawal',
    name: 'Tajawal (خط تجوّل)',
    badgeAr: 'عربي وإنجليزي ناعم وسريع القراءة',
    badgeEn: 'Bilingual Clean Humanist Sans',
    sampleAr: 'العربية للمغات والزعفران الملكي',
    sampleEn: 'Hospitality With A Point Of View',
  },
  {
    id: 'almarai',
    name: 'Almarai (خط المراعي)',
    badgeAr: 'واضح جداً لقوائم المقاهي والمنتجات',
    badgeEn: 'Crisp Café Menu & Packaging Arabic',
    sampleAr: 'العربية للمغات والزعفران الملكي',
    sampleEn: 'Hospitality With A Point Of View',
  },
  {
    id: 'alexandria',
    name: 'Alexandria (خط الإسكندرية)',
    badgeAr: 'عربي وإنجليزي هندسي جريء',
    badgeEn: 'Bilingual Bold Geometric Display',
    sampleAr: 'العربية للمغات والزعفران الملكي',
    sampleEn: 'Hospitality With A Point Of View',
  },
  {
    id: 'cormorant',
    name: 'Cormorant Garamond',
    badgeAr: 'سيريف فرنسي فاخر + أميري',
    badgeEn: 'High-Contrast Luxury French Serif',
    sampleAr: 'العربية للمغات والزعفران الملكي',
    sampleEn: 'Hospitality With A Point Of View',
  },
  {
    id: 'playfair',
    name: 'Playfair Display',
    badgeAr: 'عناوين المجلات الفاخرة + الإسكندرية',
    badgeEn: 'Editorial Magazine & Roastery Serif',
    sampleAr: 'العربية للمغات والزعفران الملكي',
    sampleEn: 'Hospitality With A Point Of View',
  },
  {
    id: 'jakarta',
    name: 'Plus Jakarta Sans',
    badgeAr: 'خط واجهات حديث + المراعي',
    badgeEn: 'Modern SaaS & E-Commerce UI Sans',
    sampleAr: 'العربية للمغات والزعفران الملكي',
    sampleEn: 'Hospitality With A Point Of View',
  },
];

const HERO_BG_OPTIONS = [
  {
    src: '/images/brand/store-interior.jpg',
    ar: 'مجلس المقهى التراثي (Store Interior)',
    en: 'Heritage Café Sanctuary (Store Interior)',
  },
  {
    src: '/images/brand/zafran-moghat.jpg',
    ar: 'مغات الزعفران الملكي (Royal Zafran Moghat)',
    en: 'Royal Saffron Moghat Ritual',
  },
  {
    src: '/images/brand/tea-99.jpg',
    ar: 'شاي الأعشاب المصري (TEA 99)',
    en: 'Botanical Tea 99 Infusion',
  },
  {
    src: '/images/brand/herbs-73.jpg',
    ar: 'خلطة الأعشاب الطبيعية (HERBS 73)',
    en: 'Apothecary Herbs 73 Blend',
  },
];

export function AppearanceCmsPanel() {
  const {
    lang,
    theme,
    toggleTheme,
    appearanceSettings,
    updateAppearanceSettings,
    resetAppearanceSettings,
  } = useAppStore();

  const isRTL = lang === 'ar';
  const activeHeaderFont =
    appearanceSettings.headerFont ||
    appearanceSettings.headingFont ||
    'instrument-serif';
  const activeBodyFont =
    appearanceSettings.bodyFont ||
    appearanceSettings.arabicFont ||
    'cairo';
  const activeHeroVariant: HeroVariantType =
    appearanceSettings.heroVariant || 'refinery-cinema';

  const handleApplyPreset = (preset: ColorPreset) => {
    updateAppearanceSettings({
      presetId: preset.id,
      ...preset.colors,
    });
    toast.success(
      isRTL
        ? `تم تطبيق ثيم "${preset.nameAr}" على كامل الموقع`
        : `Applied "${preset.nameEn}" across the entire web app`
    );
  };

  const handleReset = () => {
    resetAppearanceSettings();
    toast.success(
      isRTL
        ? 'تمت استعادة إعدادات المظهر والخطوط والهيرو الافتراضية'
        : 'Restored default appearance, colors, fonts, and hero settings'
    );
  };

  return (
    <div className="space-y-8">
      {/* Top Executive Studio Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-[#14100C] border border-[#C8A464]/35 shadow-xl flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#C8A464]/15 text-[#E6C786] text-xs font-bold">
            <Palette className="w-3.5 h-3.5" />
            <span>
              {isRTL
                ? 'استوديو المظهر المتصل بكامل التطبيق (/admin/cms)'
                : 'FULL-APP CONNECTED APPEARANCE, FONTS & HERO CMS'}
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#F5EFE6]">
            {isRTL
              ? 'الألوان، خطوط العناوين والنصوص، والتبديل بين تصميمَي الهيرو'
              : 'Global Theme Colors, Header & Body Fonts, and Dual Hero Switcher'}
          </h2>
          <p className="text-xs sm:text-sm text-[#D6C7B2] max-w-3xl leading-relaxed">
            {isRTL
              ? 'جميع الألوان والخطوط المختارة هنا تنعكس فوراً على كافة صفحات ومكونات الموقع (العناوين h1-h6، والفقرات p و span والأزرار والبطاقات).'
              : 'Every color preset and font selection below is bound globally to all headings (h1-h6), paragraphs (p, span, buttons, links), cards, and surfaces across the entire web app.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={toggleTheme}
            className="px-4 py-2.5 rounded-xl bg-[#1C160F] border border-[#C8A464]/35 text-xs font-semibold text-[#E6C786] hover:border-[#E6C786] flex items-center gap-2 cursor-pointer transition-colors"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="w-4 h-4" />
                <span>{isRTL ? 'تجربة الوضع النهاري' : 'Test Light Mode'}</span>
              </>
            ) : (
              <>
                <Moon className="w-4 h-4" />
                <span>{isRTL ? 'تجربة الوضع الليلي' : 'Test Dark Mode'}</span>
              </>
            )}
          </button>

          <Link
            href="/"
            className="px-4 py-2.5 rounded-xl bg-[#C8A464] text-[#0A0806] text-xs font-bold hover:bg-[#E6C786] flex items-center gap-2 transition-colors"
          >
            <Eye className="w-4 h-4" />
            <span>{isRTL ? 'معاينة الهيرو الحي (/)' : 'Preview Live Hero (/)'}</span>
          </Link>

          <button
            type="button"
            onClick={handleReset}
            className="px-4 py-2.5 rounded-xl bg-red-950/50 border border-red-500/40 text-red-200 hover:bg-red-900/60 text-xs font-semibold flex items-center gap-2 cursor-pointer transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            <span>{isRTL ? 'استعادة الافتراضي' : 'Reset Defaults'}</span>
          </button>
        </div>
      </div>

      {/* =====================================================================
          SECTION 1: CURATED THEME PRESETS & CUSTOM COLOR PICKERS (FULL-APP CONNECTED)
      ===================================================================== */}
      <div className="p-6 sm:p-8 rounded-3xl bg-[#14100C] border border-[#C8A464]/25 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#C8A464]/15 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#C8A464]/15 border border-[#C8A464]/40 flex items-center justify-center text-[#E6C786]">
              <Palette className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg sm:text-xl font-bold text-[#F5EFE6]">
                {isRTL
                  ? '١. باليتات الألوان المتصلة بكامل الموقع (Curated Color Theme Presets & Palette Studio)'
                  : '1. Curated Color Theme Presets & Custom Palette Studio (Full-App Connected)'}
              </h3>
              <p className="text-xs text-[#D6C7B2]">
                {isRTL
                  ? 'تغيير الثيم أو أي لون هنا يغير ألوان الخلفيات، البطاقات، الأزرار، الحدود، والأيقونات في كل صفحات التطبيق.'
                  : 'Selecting a preset or custom color recolors all backgrounds, cards, borders, badges, and buttons across every page.'}
              </p>
            </div>
          </div>
        </div>

        {/* 5 Curated Color Theme Preset Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {COLOR_PRESETS.map((preset) => {
            const isSelected = appearanceSettings.presetId === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => handleApplyPreset(preset)}
                className={`text-start p-4 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between gap-4 ${
                  isSelected
                    ? 'bg-[#1E1710] border-[#C8A464] ring-2 ring-[#C8A464]/40 shadow-lg'
                    : 'bg-[#0E0B08] border-[#C8A464]/20 hover:border-[#C8A464]/50'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center -space-x-1.5 rtl:space-x-reverse">
                      <span
                        className="w-6 h-6 rounded-full border border-white/25 shadow"
                        style={{ backgroundColor: preset.colors.heroCurtainColor }}
                        title="Hero Curtain"
                      />
                      <span
                        className="w-6 h-6 rounded-full border border-white/25 shadow"
                        style={{ backgroundColor: preset.colors.primaryColor }}
                        title="Primary Accent"
                      />
                      <span
                        className="w-6 h-6 rounded-full border border-white/25 shadow"
                        style={{ backgroundColor: preset.colors.secondaryColor }}
                        title="Secondary Accent"
                      />
                      <span
                        className="w-6 h-6 rounded-full border border-white/25 shadow"
                        style={{ backgroundColor: preset.colors.darkBgColor }}
                        title="Dark Surface"
                      />
                    </div>
                    {isSelected && (
                      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#C8A464] text-[#0A0806]">
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      </span>
                    )}
                  </div>

                  <div>
                    <h4 className="text-sm font-bold text-[#F5EFE6]">
                      {isRTL ? preset.nameAr : preset.nameEn}
                    </h4>
                    <p className="mt-1 text-[11px] text-[#D6C7B2] leading-relaxed">
                      {isRTL ? preset.descAr : preset.descEn}
                    </p>
                  </div>
                </div>

                <span className="text-[10px] font-mono uppercase tracking-wider text-[#E6C786]">
                  {preset.colors.primaryColor} • {preset.colors.darkBgColor}
                </span>
              </button>
            );
          })}
        </div>

        {/* Individual Custom Color Pickers */}
        <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              key: 'primaryColor' as const,
              labelAr: 'اللون الأساسي للأزرار والحدود (Primary)',
              labelEn: 'Primary Brand Accent (Buttons & Borders)',
            },
            {
              key: 'secondaryColor' as const,
              labelAr: 'اللون الثانوي للعناوين المضيئة (Secondary)',
              labelEn: 'Secondary Highlight Accent',
            },
            {
              key: 'heroCurtainColor' as const,
              labelAr: 'لون ستارة وإضاءة الهيرو (Hero Glow/Curtain)',
              labelEn: 'Hero Curtain & Spotlight Color',
            },
            {
              key: 'darkBgColor' as const,
              labelAr: 'خلفية الموقع في الوضع الليلي (Dark BG)',
              labelEn: 'Dark Mode Page Background',
            },
            {
              key: 'darkCardColor' as const,
              labelAr: 'لون البطاقات في الوضع الليلي (Dark Cards)',
              labelEn: 'Dark Mode Cards & Panels Surface',
            },
            {
              key: 'lightBgColor' as const,
              labelAr: 'خلفية الموقع في الوضع النهاري (Light BG)',
              labelEn: 'Light Mode Page Background',
            },
            {
              key: 'lightCardColor' as const,
              labelAr: 'لون البطاقات في الوضع النهاري (Light Cards)',
              labelEn: 'Light Mode Cards & Panels Surface',
            },
          ].map((item) => {
            const value = appearanceSettings[item.key];
            return (
              <div
                key={item.key}
                className="p-4 rounded-2xl bg-[#0E0B08] border border-[#C8A464]/20 flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <label className="block text-xs font-bold text-[#F5EFE6] truncate">
                    {isRTL ? item.labelAr : item.labelEn}
                  </label>
                  <input
                    type="text"
                    value={value}
                    dir="ltr"
                    onChange={(e) =>
                      updateAppearanceSettings({
                        presetId: 'custom',
                        [item.key]: e.target.value,
                      })
                    }
                    className="mt-1.5 w-28 px-2.5 py-1 rounded-lg bg-[#17120D] border border-[#C8A464]/30 text-xs font-mono text-[#E6C786] focus:outline-none focus:border-[#C8A464]"
                  />
                </div>
                <input
                  type="color"
                  value={value}
                  onChange={(e) =>
                    updateAppearanceSettings({
                      presetId: 'custom',
                      [item.key]: e.target.value,
                    })
                  }
                  className="w-11 h-11 rounded-xl border border-[#C8A464]/40 bg-transparent cursor-pointer shrink-0"
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* =====================================================================
          SECTION 2: SIMPLIFIED 2-SET PRE-INSTALLED FONT FAMILIES STUDIO
          - Set 1: Headers Font Family (h1, h2, h3, h4, h5, h6)
          - Set 2: Paragraphs, Spans & Body Text Font Family (p, span, a, button, li, input)
      ===================================================================== */}
      <div className="p-6 sm:p-8 rounded-3xl bg-[#14100C] border border-[#C8A464]/25 space-y-8">
        <div className="flex items-center gap-3 border-b border-[#C8A464]/15 pb-4">
          <div className="w-10 h-10 rounded-xl bg-[#C8A464]/15 border border-[#C8A464]/40 flex items-center justify-center text-[#E6C786]">
            <Type className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg sm:text-xl font-bold text-[#F5EFE6]">
              {isRTL
                ? '٢. استوديو الخطوط المبسط والمتصل بكامل الموقع (عناوين Headers + نصوص p / span)'
                : '2. Simplified Pre-Installed Font Families Studio (Headers Set + Paragraphs/Spans Set)'}
            </h3>
            <p className="text-xs text-[#D6C7B2]">
              {isRTL
                ? 'اختر عائلة الخط لجميع العناوين (h1–h6)، وعائلة الخط لجميع الفقرات والنصوص (p, span, buttons, links) — بما في ذلك خطوط RefineryPro الأصلية (Instrument Serif & Instrument Sans & Inter & Gabriela).'
                : 'Select one font family for all Headers (h1–h6) and one font family for all Paragraphs, Spans & UI elements (p, span, a, button, li)—including RefineryPro’s Instrument Serif, Instrument Sans, Inter & Gabriela.'}
            </p>
          </div>
        </div>

        {/* SET 1: HEADERS FONT FAMILY (h1, h2, h3, h4, h5, h6) */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h4 className="text-sm sm:text-base font-bold text-[#E6C786]">
              {isRTL
                ? 'المجموعة الأولى: عائلة خطوط العناوين الرئيسية والفرعية (Headers: h1, h2, h3, h4, h5, h6)'
                : 'Set 1: Headers Font Family (Applies to all h1, h2, h3, h4, h5, h6 & Display Titles)'}
            </h4>
            <span className="px-3 py-1 rounded-full bg-[#C8A464]/15 text-[#E6C786] text-xs font-mono">
              {isRTL ? 'الخط النشط للعناوين:' : 'Active Header Font:'} {activeHeaderFont}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {UNIFIED_FONT_LIBRARY.map((font) => {
              const isSelected = activeHeaderFont === font.id;
              const stack = CMS_FONT_STACK_MAP[font.id];
              return (
                <button
                  key={`header-${font.id}`}
                  type="button"
                  data-cms-font-preview="true"
                  onClick={() => {
                    updateAppearanceSettings({
                      headerFont: font.id,
                      headingFont: font.id,
                    });
                    toast.success(
                      isRTL
                        ? `تم تطبيق خط العناوين: ${font.name}`
                        : `Header font updated to ${font.name}`
                    );
                  }}
                  style={
                    {
                      fontFamily: stack,
                      '--preview-font-stack': stack,
                    } as React.CSSProperties
                  }
                  className={`text-start p-4 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between gap-2.5 ${
                    isSelected
                      ? 'bg-[#1E1710] border-[#C8A464] ring-2 ring-[#C8A464]/40 shadow-lg'
                      : 'bg-[#0E0B08] border-[#C8A464]/20 hover:border-[#C8A464]/50'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      data-cms-font-preview="true"
                      style={
                    {
                      fontFamily: stack,
                      '--preview-font-stack': stack,
                    } as React.CSSProperties
                  }
                      className="text-xs font-bold text-[#E6C786] truncate"
                    >
                      {font.name}
                    </span>
                    {isSelected && (
                      <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#C8A464] text-[#0A0806] shrink-0">
                        <Check className="w-3 h-3 stroke-[3]" />
                      </span>
                    )}
                  </div>

                  <div className="space-y-1">
                    <p
                      data-cms-font-preview="true"
                      style={
                    {
                      fontFamily: stack,
                      '--preview-font-stack': stack,
                    } as React.CSSProperties
                  }
                      className="text-base sm:text-lg font-bold text-[#F5EFE6] leading-snug"
                    >
                      {font.sampleAr}
                    </p>
                    <p
                      data-cms-font-preview="true"
                      style={
                    {
                      fontFamily: stack,
                      '--preview-font-stack': stack,
                    } as React.CSSProperties
                  }
                      className="text-sm font-semibold text-[#F5EFE6]/90 leading-snug"
                      dir="ltr"
                    >
                      {font.sampleEn}
                    </p>
                  </div>

                  <span className="text-[10px] text-[#D6C7B2]">
                    {isRTL ? font.badgeAr : font.badgeEn}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* SET 2: PARAGRAPHS, SPANS & BODY TEXT FONT FAMILY (p, span, a, button, li, input) */}
        <div className="space-y-3 pt-4 border-t border-[#C8A464]/15">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h4 className="text-sm sm:text-base font-bold text-[#E6C786]">
              {isRTL
                ? 'المجموعة الثانية: عائلة خطوط الفقرات والنصوص والأزرار (Body Text: p, span, a, button, li, input)'
                : 'Set 2: Paragraphs, Spans & UI Text Font Family (Applies to all p, span, a, button, li, input)'}
            </h4>
            <span className="px-3 py-1 rounded-full bg-[#C8A464]/15 text-[#E6C786] text-xs font-mono">
              {isRTL ? 'الخط النشط للنصوص:' : 'Active Body Font:'} {activeBodyFont}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {UNIFIED_FONT_LIBRARY.map((font) => {
              const isSelected = activeBodyFont === font.id;
              const stack = CMS_FONT_STACK_MAP[font.id];
              return (
                <button
                  key={`body-${font.id}`}
                  type="button"
                  data-cms-font-preview="true"
                  onClick={() => {
                    updateAppearanceSettings({
                      bodyFont: font.id,
                      arabicFont: font.id,
                    });
                    toast.success(
                      isRTL
                        ? `تم تطبيق خط النصوص والفقرات (p / span): ${font.name}`
                        : `Body, <p> & <span> font updated to ${font.name}`
                    );
                  }}
                  style={
                    {
                      fontFamily: stack,
                      '--preview-font-stack': stack,
                    } as React.CSSProperties
                  }
                  className={`text-start p-4 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between gap-2.5 ${
                    isSelected
                      ? 'bg-[#1E1710] border-[#C8A464] ring-2 ring-[#C8A464]/40 shadow-lg'
                      : 'bg-[#0E0B08] border-[#C8A464]/20 hover:border-[#C8A464]/50'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      data-cms-font-preview="true"
                      style={
                    {
                      fontFamily: stack,
                      '--preview-font-stack': stack,
                    } as React.CSSProperties
                  }
                      className="text-xs font-bold text-[#E6C786] truncate"
                    >
                      {font.name}
                    </span>
                    {isSelected && (
                      <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#C8A464] text-[#0A0806] shrink-0">
                        <Check className="w-3 h-3 stroke-[3]" />
                      </span>
                    )}
                  </div>

                  <div className="space-y-1">
                    <p
                      data-cms-font-preview="true"
                      style={
                    {
                      fontFamily: stack,
                      '--preview-font-stack': stack,
                    } as React.CSSProperties
                  }
                      className="text-xs sm:text-sm text-[#F5EFE6] leading-relaxed"
                    >
                      قهوة ومغات بالزعفران الحر بتحميص يدوي منذ ١٩٥٢.
                    </p>
                    <p
                      data-cms-font-preview="true"
                      style={
                    {
                      fontFamily: stack,
                      '--preview-font-stack': stack,
                    } as React.CSSProperties
                  }
                      className="text-xs text-[#F5EFE6]/85 leading-relaxed"
                      dir="ltr"
                    >
                      Slow-roasted Saffron Moghat & botanical infusions • 280 EGP
                    </p>
                  </div>

                  <span className="text-[10px] text-[#D6C7B2]">
                    {isRTL ? font.badgeAr : font.badgeEn}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Typography Style, Size Scale & Corner Radius Controls */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-[#C8A464]/15">
          {/* Heading Font Style */}
          <div className="p-4 rounded-2xl bg-[#0E0B08] border border-[#C8A464]/20 space-y-2.5">
            <label className="block text-xs font-bold text-[#E6C786]">
              {isRTL ? 'نمط تشكيل العناوين (Header Style)' : 'Header Font Style'}
            </label>
            <div className="space-y-1.5">
              {(
                [
                  {
                    id: 'italic-serif',
                    ar: 'مائل تحريري (RefineryPro Italic)',
                    en: 'RefineryPro Editorial Italic (Default)',
                  },
                  {
                    id: 'normal',
                    ar: 'قياسي مستقيم (Normal)',
                    en: 'Standard Upright',
                  },
                  {
                    id: 'uppercase-tracked',
                    ar: 'أحرف كبيرة متباعدة (Tracked Caps)',
                    en: 'Wide-Tracked Uppercase',
                  },
                ] as { id: FontStyleMode; ar: string; en: string }[]
              ).map((st) => (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => updateAppearanceSettings({ headingStyle: st.id })}
                  className={`w-full px-3 py-2 rounded-xl text-xs font-semibold flex items-center justify-between cursor-pointer transition-colors ${
                    appearanceSettings.headingStyle === st.id
                      ? 'bg-[#C8A464] text-[#0A0806] font-bold'
                      : 'bg-[#17120D] text-[#D6C7B2] hover:text-[#F5EFE6]'
                  }`}
                >
                  <span>{isRTL ? st.ar : st.en}</span>
                  {appearanceSettings.headingStyle === st.id && (
                    <Check className="w-3.5 h-3.5" />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Global Font Size Scale */}
          <div className="p-4 rounded-2xl bg-[#0E0B08] border border-[#C8A464]/20 space-y-2.5">
            <label className="block text-xs font-bold text-[#E6C786]">
              {isRTL ? 'حجم الخط العام للموقع (Global Font Scale)' : 'Global Font Size Scale'}
            </label>
            <div className="space-y-1.5">
              {[
                { scale: 95, ar: 'مدمج (95%)', en: 'Compact (95%)' },
                {
                  scale: 100,
                  ar: 'مثالي قياسي (100%)',
                  en: 'Default Standard (100%)',
                },
                {
                  scale: 105,
                  ar: 'مريح وكبير (105%)',
                  en: 'Spacious & Large (105%)',
                },
              ].map((item) => (
                <button
                  key={item.scale}
                  type="button"
                  onClick={() =>
                    updateAppearanceSettings({ fontScalePercent: item.scale })
                  }
                  className={`w-full px-3 py-2 rounded-xl text-xs font-semibold flex items-center justify-between cursor-pointer transition-colors ${
                    appearanceSettings.fontScalePercent === item.scale
                      ? 'bg-[#C8A464] text-[#0A0806] font-bold'
                      : 'bg-[#17120D] text-[#D6C7B2] hover:text-[#F5EFE6]'
                  }`}
                >
                  <span>{isRTL ? item.ar : item.en}</span>
                  {appearanceSettings.fontScalePercent === item.scale && (
                    <Check className="w-3.5 h-3.5" />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Border Radius Scale */}
          <div className="p-4 rounded-2xl bg-[#0E0B08] border border-[#C8A464]/20 space-y-2.5">
            <label className="block text-xs font-bold text-[#E6C786]">
              {isRTL ? 'انحناء الحواف والبطاقات (Corner Radius)' : 'Card & Button Corner Style'}
            </label>
            <div className="space-y-1.5">
              {(
                [
                  {
                    id: 'sharp',
                    ar: 'حواف كلاسيكية حادة (Sharp)',
                    en: 'Architectural Sharp',
                  },
                  {
                    id: 'rounded',
                    ar: 'حواف متوسطة (Balanced)',
                    en: 'Balanced Rounded',
                  },
                  {
                    id: 'plush',
                    ar: 'حواف ناعمة دائرية (Framer Plush)',
                    en: 'Framer Plush (Default)',
                  },
                ] as { id: BorderRadiusScale; ar: string; en: string }[]
              ).map((br) => (
                <button
                  key={br.id}
                  type="button"
                  onClick={() => updateAppearanceSettings({ borderRadius: br.id })}
                  className={`w-full px-3 py-2 rounded-xl text-xs font-semibold flex items-center justify-between cursor-pointer transition-colors ${
                    appearanceSettings.borderRadius === br.id
                      ? 'bg-[#C8A464] text-[#0A0806] font-bold'
                      : 'bg-[#17120D] text-[#D6C7B2] hover:text-[#F5EFE6]'
                  }`}
                >
                  <span>{isRTL ? br.ar : br.en}</span>
                  {appearanceSettings.borderRadius === br.id && (
                    <Check className="w-3.5 h-3.5" />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* =====================================================================
          SECTION 3: DUAL HERO SWITCHER & CHOREOGRAPHY CUSTOMIZER
          Switch between:
          1. 'refinery-cinema' (Exact https://refinerypro.framer.ai/hero polygon clip-path & center-to-corner glide)
          2. 'curtain-cards' (3-Panel Curtain-to-Fanned-3D-Cards Hero from uploaded video)
      ===================================================================== */}
      <div className="p-6 sm:p-8 rounded-3xl bg-[#14100C] border border-[#C8A464]/25 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#C8A464]/15 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#C8A464]/15 border border-[#C8A464]/40 flex items-center justify-center text-[#E6C786]">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg sm:text-xl font-bold text-[#F5EFE6]">
                {isRTL
                  ? '٣. التبديل بين تصميمَي الهيرو وتخصيص الحركة والنصوص (Dual Hero Switcher)'
                  : '3. Dual Hero Architecture Switcher & Choreography Customizer'}
              </h3>
              <p className="text-xs text-[#D6C7B2]">
                {isRTL
                  ? 'اختر بين الهيرو السينمائي المطابق لموقع refinerypro.framer.ai/hero أو هيرو الستارة الثلاثية وبطاقات الـ 3D SVG.'
                  : 'Switch live between the exact refinerypro.framer.ai/hero Polygon Reveal Hero and the 3-Panel Curtain & 3D Café SVG Cards Hero.'}
              </p>
            </div>
          </div>

          <label className="inline-flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-[#0E0B08] border border-[#C8A464]/30 cursor-pointer">
            <input
              type="checkbox"
              checked={appearanceSettings.enableHeroCurtainAnimation}
              onChange={(e) =>
                updateAppearanceSettings({
                  enableHeroCurtainAnimation: e.target.checked,
                })
              }
              className="w-4 h-4 accent-[#C8A464] rounded cursor-pointer"
            />
            <span className="text-xs font-bold text-[#F5EFE6]">
              {isRTL
                ? 'تفعيل الحركة السينمائية عند فتح الصفحة'
                : 'Enable Hero Entrance Animation'}
            </span>
          </label>
        </div>

        {/* 2-Card Hero Variant Selector */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Option 1: RefineryPro Cinematic Polygon & Center-to-Corner Hero */}
          <button
            type="button"
            onClick={() => {
              updateAppearanceSettings({ heroVariant: 'refinery-cinema' });
              toast.success(
                isRTL
                  ? 'تم تفعيل هيرو RefineryPro السينمائي (Polygon Reveal & Center-to-Corner)'
                  : 'Activated RefineryPro Cinematic Polygon & Center-to-Corner Hero'
              );
            }}
            className={`text-start p-5 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between gap-4 ${
              activeHeroVariant === 'refinery-cinema'
                ? 'bg-[#1E1710] border-[#C8A464] ring-2 ring-[#C8A464]/40 shadow-xl'
                : 'bg-[#0E0B08] border-[#C8A464]/20 hover:border-[#C8A464]/50'
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#C8A464]/15 border border-[#C8A464]/40 flex items-center justify-center text-[#E6C786]">
                  <Film className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#E6C786]">
                    HERO VARIANT 1 • REFINERYPRO.FRAMER.AI/HERO
                  </span>
                  <h4 className="text-base sm:text-lg font-bold text-[#F5EFE6]">
                    {isRTL
                      ? 'الهيرو السينمائي (RefineryPro Polygon & Center-to-Corner)'
                      : 'RefineryPro Cinematic Polygon & Corner Glide Hero'}
                  </h4>
                </div>
              </div>
              {activeHeroVariant === 'refinery-cinema' && (
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#C8A464] text-[#0A0806] shrink-0">
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                </span>
              )}
            </div>

            <p className="text-xs text-[#D6C7B2] leading-relaxed">
              {isRTL
                ? 'يبدأ بظهور كلمات العنوان كلمة تلو الأخرى مع تلاشي الضبابية (Blur) في منتصف الشاشة تماماً، ثم تنفتح صورة المقهى من معين هندسي مائل في المركز لتملأ الشاشة بينما ينزلق النص بسلاسة إلى الزاوية السفلية مع زر الدعوة الدائري وختم المقهى المتحرك (SVG).'
                : 'Starts with staggered blurred word-by-word Instrument Serif typography dead-center in the viewport, then expands the café photograph from a rotated center diamond clip-path to full screen while smoothly gliding the headline to the bottom corner.'}
            </p>
          </button>

          {/* Option 2: 3-Panel Curtain & Fanned 3D Café SVG Cards Hero */}
          <button
            type="button"
            onClick={() => {
              updateAppearanceSettings({ heroVariant: 'curtain-cards' });
              toast.success(
                isRTL
                  ? 'تم تفعيل هيرو الستارة الثلاثية وبطاقات الـ 3D SVG'
                  : 'Activated 3-Panel Curtain & Fanned 3D Café SVG Cards Hero'
              );
            }}
            className={`text-start p-5 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between gap-4 ${
              activeHeroVariant === 'curtain-cards'
                ? 'bg-[#1E1710] border-[#C8A464] ring-2 ring-[#C8A464]/40 shadow-xl'
                : 'bg-[#0E0B08] border-[#C8A464]/20 hover:border-[#C8A464]/50'
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#C8A464]/15 border border-[#C8A464]/40 flex items-center justify-center text-[#E6C786]">
                  <Layers className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#E6C786]">
                    HERO VARIANT 2 • 3-PANEL CURTAIN & 3D SVG CARDS
                  </span>
                  <h4 className="text-base sm:text-lg font-bold text-[#F5EFE6]">
                    {isRTL
                      ? 'هيرو الستارة الثلاثية والبطاقات المروحية (3D Café SVG Cards)'
                      : '3-Panel Curtain & Fanned 3D Café SVG Story Cards'}
                  </h4>
                </div>
              </div>
              {activeHeroVariant === 'curtain-cards' && (
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#C8A464] text-[#0A0806] shrink-0">
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                </span>
              )}
            </div>

            <p className="text-xs text-[#D6C7B2] leading-relaxed">
              {isRTL
                ? 'يبدأ بثلاثة أعمدة لونية كاملة الارتفاع تتقلص وتنحني لتشكل قوساً من ٣ بطاقات مروحية (-6°، 0°، +6°)، ثم تنقلب ثلاثية الأبعاد (3D Flip) لتكشف عن رسومات SVG متحركة لفنجان المغات، هاون الزعفران، وفانوس المقهى التراثي.'
                : 'Starts with 3 full-height tonal curtain columns that shrink and fan out into a 3-card arc (-6°, 0°, +6°) before flipping 180° in 3D to reveal bespoke animated Café & Apothecary SVGs.'}
            </p>
          </button>
        </div>

        {/* RefineryPro Hero Background Scene & Polygon Angle Controls */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2 p-4 rounded-2xl bg-[#0E0B08] border border-[#C8A464]/20 space-y-2.5">
            <label className="block text-xs font-bold text-[#E6C786]">
              {isRTL
                ? 'صورة المشهد السينمائي للهيرو (Hero Café Scene Image)'
                : 'RefineryPro Hero Background Café Scene'}
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {HERO_BG_OPTIONS.map((img) => (
                <button
                  key={img.src}
                  type="button"
                  onClick={() => updateAppearanceSettings({ heroBgImage: img.src })}
                  className={`px-3 py-2.5 rounded-xl text-xs font-semibold flex items-center justify-between cursor-pointer transition-colors ${
                    (appearanceSettings.heroBgImage ||
                      '/images/brand/store-interior.jpg') === img.src
                      ? 'bg-[#C8A464] text-[#0A0806] font-bold'
                      : 'bg-[#17120D] text-[#D6C7B2] hover:text-[#F5EFE6]'
                  }`}
                >
                  <span className="truncate">{isRTL ? img.ar : img.en}</span>
                  {(appearanceSettings.heroBgImage ||
                    '/images/brand/store-interior.jpg') === img.src && (
                    <Check className="w-3.5 h-3.5 shrink-0" />
                  )}
                </button>
              ))}
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[#0E0B08] border border-[#C8A464]/20 space-y-2.5">
            <div className="flex items-center justify-between">
              <label className="block text-xs font-bold text-[#E6C786]">
                {isRTL
                  ? 'زاوية انفتاح الصورة (Polygon Reveal Angle)'
                  : 'Polygon Clip-Path Reveal Angle'}
              </label>
              <span className="text-xs font-mono text-[#F5EFE6]">
                {appearanceSettings.heroRevealAngle ?? 30}°
              </span>
            </div>
            <input
              type="range"
              min={-30}
              max={30}
              step={2}
              value={appearanceSettings.heroRevealAngle ?? 30}
              onChange={(e) =>
                updateAppearanceSettings({
                  heroRevealAngle: Number(e.target.value),
                })
              }
              className="w-full accent-[#C8A464] cursor-pointer"
            />
            <div className="flex justify-between text-[10px] font-mono text-[#D6C7B2]">
              <span>-30°</span>
              <span>0°</span>
              <span>+30° (RefineryPro Default)</span>
            </div>
          </div>
        </div>

        {/* Bilingual Hero Text Editors */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Arabic Hero Copy */}
          <div className="p-5 rounded-2xl bg-[#0E0B08] border border-[#C8A464]/20 space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-[#E6C786]">
              {isRTL ? 'النصوص العربية للهيرو' : 'Arabic Hero Copy (RTL)'}
            </span>
            <div className="space-y-3">
              <div>
                <label className="block text-xs text-[#D6C7B2] mb-1">
                  {isRTL ? 'الجزء الأول من العنوان (عربي)' : 'Headline Part 1 (Arabic)'}
                </label>
                <input
                  type="text"
                  dir="rtl"
                  value={appearanceSettings.heroTitleLine1Ar}
                  onChange={(e) =>
                    updateAppearanceSettings({ heroTitleLine1Ar: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#17120D] border border-[#C8A464]/30 text-sm text-[#F5EFE6] focus:outline-none focus:border-[#C8A464]"
                />
              </div>
              <div>
                <label className="block text-xs text-[#D6C7B2] mb-1">
                  {isRTL ? 'الجزء الثاني من العنوان (عربي)' : 'Headline Part 2 (Arabic)'}
                </label>
                <input
                  type="text"
                  dir="rtl"
                  value={appearanceSettings.heroTitleLine2Ar}
                  onChange={(e) =>
                    updateAppearanceSettings({ heroTitleLine2Ar: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#17120D] border border-[#C8A464]/30 text-sm text-[#E6C786] font-bold focus:outline-none focus:border-[#C8A464]"
                />
              </div>
              <div>
                <label className="block text-xs text-[#D6C7B2] mb-1">
                  {isRTL ? 'الوصف الفرعي (عربي)' : 'Hero Subtext (Arabic)'}
                </label>
                <textarea
                  rows={2}
                  dir="rtl"
                  value={appearanceSettings.heroSubtitleAr}
                  onChange={(e) =>
                    updateAppearanceSettings({ heroSubtitleAr: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#17120D] border border-[#C8A464]/30 text-xs text-[#F5EFE6] focus:outline-none focus:border-[#C8A464]"
                />
              </div>
              <div>
                <label className="block text-xs text-[#D6C7B2] mb-1">
                  {isRTL ? 'نص زر الدعوة (CTA عربي)' : 'Pill CTA Button Label (Arabic)'}
                </label>
                <input
                  type="text"
                  dir="rtl"
                  value={appearanceSettings.heroCtaAr}
                  onChange={(e) =>
                    updateAppearanceSettings({ heroCtaAr: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#17120D] border border-[#C8A464]/30 text-xs font-bold text-[#F5EFE6] focus:outline-none focus:border-[#C8A464]"
                />
              </div>
            </div>
          </div>

          {/* English Hero Copy */}
          <div className="p-5 rounded-2xl bg-[#0E0B08] border border-[#C8A464]/20 space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-[#E6C786]">
              {isRTL ? 'النصوص الإنجليزية للهيرو' : 'English Hero Copy (LTR)'}
            </span>
            <div className="space-y-3">
              <div>
                <label className="block text-xs text-[#D6C7B2] mb-1">
                  {isRTL ? 'الجزء الأول من العنوان (إنجليزي)' : 'Headline Part 1 (English)'}
                </label>
                <input
                  type="text"
                  dir="ltr"
                  value={appearanceSettings.heroTitleLine1En}
                  onChange={(e) =>
                    updateAppearanceSettings({ heroTitleLine1En: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#17120D] border border-[#C8A464]/30 text-sm text-[#F5EFE6] focus:outline-none focus:border-[#C8A464]"
                />
              </div>
              <div>
                <label className="block text-xs text-[#D6C7B2] mb-1">
                  {isRTL ? 'الجزء الثاني من العنوان (إنجليزي)' : 'Headline Part 2 (English)'}
                </label>
                <input
                  type="text"
                  dir="ltr"
                  value={appearanceSettings.heroTitleLine2En}
                  onChange={(e) =>
                    updateAppearanceSettings({ heroTitleLine2En: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#17120D] border border-[#C8A464]/30 text-sm text-[#E6C786] font-bold focus:outline-none focus:border-[#C8A464]"
                />
              </div>
              <div>
                <label className="block text-xs text-[#D6C7B2] mb-1">
                  {isRTL ? 'الوصف الفرعي (إنجليزي)' : 'Hero Subtext (English)'}
                </label>
                <textarea
                  rows={2}
                  dir="ltr"
                  value={appearanceSettings.heroSubtitleEn}
                  onChange={(e) =>
                    updateAppearanceSettings({ heroSubtitleEn: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#17120D] border border-[#C8A464]/30 text-xs text-[#F5EFE6] focus:outline-none focus:border-[#C8A464]"
                />
              </div>
              <div>
                <label className="block text-xs text-[#D6C7B2] mb-1">
                  {isRTL ? 'نص زر الدعوة (CTA إنجليزي)' : 'Pill CTA Button Label (English)'}
                </label>
                <input
                  type="text"
                  dir="ltr"
                  value={appearanceSettings.heroCtaEn}
                  onChange={(e) =>
                    updateAppearanceSettings({ heroCtaEn: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#17120D] border border-[#C8A464]/30 text-xs font-bold text-[#F5EFE6] focus:outline-none focus:border-[#C8A464]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
