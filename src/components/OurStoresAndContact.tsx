'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
  MapPin,
  Store,
  ExternalLink,
  Phone,
  Mail,
  Clock,
  Send,
  Navigation,
  CheckCircle2,
} from 'lucide-react';
import {
  useAppStore,
  INITIAL_CONTACT_ATTRIBUTES,
  ContactAttributePlatform,
} from '@/store/useAppStore';
import { toast } from 'sonner';

function SocialPlatformSvg({ platform }: { platform: ContactAttributePlatform }) {
  switch (platform) {
    case 'facebook':
      return (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95z" />
        </svg>
      );
    case 'instagram':
      return (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
        </svg>
      );
    case 'youtube':
      return (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        </svg>
      );
    case 'whatsapp':
      return (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.42a8.225 8.225 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23-1.48 0-2.93-.39-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.188 8.188 0 0 1-1.26-4.38c.01-4.54 3.7-8.24 8.25-8.24M8.53 7.33c-.16 0-.43.06-.66.31-.22.25-.86.84-.86 2.05 0 1.21.88 2.38 1 2.54.12.17 1.71 2.73 4.22 3.72 2.08.82 2.51.66 2.96.62.45-.04 1.46-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.16-.48-.28-.25-.12-1.46-.72-1.69-.8-.22-.08-.39-.12-.55.12-.17.25-.64.8-.78.97-.14.16-.29.19-.54.06-.25-.12-1.04-.38-1.99-1.22-.74-.65-1.23-1.46-1.38-1.71-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.14.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.55-1.34-.76-1.84-.2-.48-.4-.41-.55-.41z" />
        </svg>
      );
    case 'tiktok':
      return (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M16.6 5.82s.51.5 0 0A4.278 4.278 0 0 1 15.54 3h-3.09v12.4a2.592 2.592 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48z" />
        </svg>
      );
    case 'email':
      return <Mail className="w-4 h-4" />;
    default:
      return <Phone className="w-4 h-4" />;
  }
}

export function OurStoresAndContact() {
  const { lang, contactSettings } = useAppStore();
  const branches = contactSettings.branches;
  const [shouldLoadMapIframe, setShouldLoadMapIframe] = useState(false);
  const mapContainerRef = React.useRef<HTMLDivElement | null>(null);

  React.useEffect(() => {
    const el = mapContainerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShouldLoadMapIframe(true);
          observer.disconnect();
        }
      },
      { rootMargin: '250px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const allAttributes =
    contactSettings.attributes && contactSettings.attributes.length > 0
      ? contactSettings.attributes
      : INITIAL_CONTACT_ATTRIBUTES;

  // Strictly respect admin custom ordering & enabled toggle state
  const enabledDirectAttributes = allAttributes.filter(
    (a) => a.group === 'direct' && a.enabled
  );
  const enabledSocialAttributes = allAttributes.filter(
    (a) => a.group === 'social' && a.enabled
  );

  const [selectedBranchId, setSelectedBranchId] = useState<string>(
    branches[0]?.id || 'flagship-main'
  );
  const [contactName, setContactName] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [contactMessage, setContactMessage] = useState('');

  const activeBranch =
    branches.find((b) => b.id === selectedBranchId) || branches[0];

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success(
      lang === 'ar'
        ? 'تم إرسال رسالتك إلى فريق العربية للمغات بنجاح! سنتواصل معك قريباً.'
        : 'Your message has been sent to Arabian Moghat! Our team will contact you shortly.'
    );
    setContactName('');
    setContactPhone('');
    setContactMessage('');
  };

  if (!activeBranch) return null;

  return (
    <>
      {/* 1. OUR STORES SECTION */}
      <section
        id="our-stores"
        className="py-20 sm:py-28 bg-[#0E0B08] border-t border-[#C8A464]/20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Store Interior Photo */}
            <div className="lg:col-span-6 relative rounded-2xl overflow-hidden border border-[#C8A464]/45 shadow-2xl">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src="/images/brand/store-interior.jpg"
                  alt="فروع العربية للمغات — Arabian Moghat Our Stores"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0806]/90 via-transparent to-transparent" />
                <div className="absolute bottom-4 start-4 end-4 flex items-center justify-between">
                  <span className="px-3.5 py-1.5 rounded-xl bg-[#0A0806]/85 border border-[#C8A464]/45 text-xs font-bold text-[#E6C786]">
                    {lang === 'ar'
                      ? 'فروع العربية للمغات الرسمية'
                      : 'Arabian Moghat Official Boutiques'}
                  </span>
                </div>
              </div>
            </div>

            {/* Our Stores Info & Clickable Locations */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-[#1A140E] border border-[#C8A464]/35 text-xs text-[#E6C786]">
                <Store className="w-4 h-4 text-[#C8A464]" />
                <span>{lang === 'ar' ? 'فروعنا ومواقعنا' : 'Our Stores & Locations'}</span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-bold text-[#F5EFE6] leading-snug">
                {lang === 'ar'
                  ? 'تفضل بزيارة فروع العربية للمغات'
                  : 'Visit Our Arabian Moghat Stores'}
              </h2>

              <p className="text-sm sm:text-base text-[#D6C7B2] leading-relaxed">
                {lang === 'ar'
                  ? 'يسعدنا استقبالكم في فروعنا لتجربة الضيافة الأصيلة والحصول على منتجاتنا الطازجة يومياً. اضغط على أي فرع لفتحه مباشرة في خرائط جوجل أو لعرض موقعه في صندوق الخريطة أدناه.'
                  : 'Visit our physical boutiques to experience authentic Egyptian hospitality and freshly sealed botanical tins. Click any location below to navigate directly via Google Maps.'}
              </p>

              {/* Clickable Branch Location Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                {branches.map((branch) => {
                  const t = branch[lang];
                  const isSelected = branch.id === activeBranch.id;

                  return (
                    <div
                      key={branch.id}
                      onClick={() => setSelectedBranchId(branch.id)}
                      className={`p-4 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between gap-4 ${
                        isSelected
                          ? 'bg-[#1D160F] border-[#E6C786] shadow-[0_10px_28px_rgba(200,164,100,0.16)]'
                          : 'bg-[#14100C] border-[#C8A464]/25 hover:border-[#C8A464]'
                      }`}
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <span className="px-2.5 py-0.5 rounded-md bg-[#C8A464]/20 text-[#E6C786] text-[10px] font-bold">
                            {t.badge}
                          </span>
                          <span className="text-[11px] text-[#C8A464] flex items-center gap-1">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            {isSelected
                              ? lang === 'ar'
                                ? 'معروض بالخريطة'
                                : 'Active on Map'
                              : lang === 'ar'
                              ? 'عرض بالخريطة'
                              : 'Preview Map'}
                          </span>
                        </div>

                        <h3 className="text-sm font-bold text-[#F5EFE6]">{t.name}</h3>
                        <p className="text-xs text-[#C8A464] font-medium">{t.district}</p>
                        <p className="text-xs text-[#D6C7B2] leading-relaxed">
                          {t.address}
                        </p>
                      </div>

                      <div className="pt-2 border-t border-[#C8A464]/15 flex items-center justify-between gap-2">
                        <a
                          href={branch.googleMapsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="w-full py-2.5 px-3 rounded-xl bg-[#C8A464] text-[#0A0806] font-bold text-xs hover:bg-[#E6C786] transition-colors flex items-center justify-center gap-1.5"
                        >
                          <MapPin className="w-3.5 h-3.5" />
                          <span>
                            {lang === 'ar'
                              ? 'افتح الموقع في خرائط جوجل'
                              : 'Open in Google Maps'}
                          </span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CONTACT US SECTION (Renders Admin-Ordered & Enabled Attributes Dynamically) */}
      <section
        id="contact-us"
        className="py-20 sm:py-28 bg-[#0A0806] border-t border-[#C8A464]/20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-14">
            <h2 className="text-3xl sm:text-5xl font-bold text-[#F5EFE6] tracking-tight mb-4">
              {lang === 'ar' ? 'تواصل مع العربية للمغات' : 'Contact Us & Branch Locator'}
            </h2>
            <p className="text-sm sm:text-base text-[#D6C7B2]">
              {lang === 'ar'
                ? 'نحن هنا لخدمتكم والإجابة عن استفساراتكم وطلبات الجملة والتوزيع، مع خريطة تفاعلية تعكس موقع الفرع المختار.'
                : 'Reach out for customer care, wholesale distribution inquiries, or explore our interactive branch map box below.'}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Ordered Contact Attributes, Social Media Icons & Map Box */}
            <div className="lg:col-span-7 space-y-6">
              {/* Dynamically Ordered & Enabled Direct Contact Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {enabledDirectAttributes.map((attr) => {
                  const isEmail = attr.platform === 'email';
                  const href = isEmail
                    ? `mailto:${attr.value}`
                    : `tel:${attr.value.replace(/\s+/g, '')}`;

                  return (
                    <div
                      key={attr.id}
                      className="p-5 rounded-2xl bg-[#14100C] border border-[#C8A464]/25 space-y-2"
                    >
                      <div className="w-9 h-9 rounded-xl bg-[#C8A464]/15 border border-[#C8A464]/40 flex items-center justify-center text-[#E6C786]">
                        {isEmail ? (
                          <Mail className="w-4 h-4" />
                        ) : (
                          <Phone className="w-4 h-4" />
                        )}
                      </div>
                      <h3 className="text-sm font-bold text-[#F5EFE6]">
                        {lang === 'ar' ? attr.labelAr : attr.labelEn}
                      </h3>
                      <p
                        className="text-xs font-mono text-[#D6C7B2] hover:text-[#E6C786] tabular-nums"
                        dir="ltr"
                      >
                        <a href={href}>{attr.value}</a>
                      </p>
                    </div>
                  );
                })}

                {/* Working Hours */}
                <div className="p-5 rounded-2xl bg-[#14100C] border border-[#C8A464]/25 space-y-2">
                  <div className="w-9 h-9 rounded-xl bg-[#C8A464]/15 border border-[#C8A464]/40 flex items-center justify-center text-[#E6C786]">
                    <Clock className="w-4 h-4" />
                  </div>
                  <h3 className="text-sm font-bold text-[#F5EFE6]">
                    {lang === 'ar' ? 'مواعيد العمل الرسمية' : 'Boutique Working Hours'}
                  </h3>
                  <p className="text-xs text-[#D6C7B2]">
                    {lang === 'ar' ? activeBranch.hoursAr : activeBranch.hoursEn}
                  </p>
                </div>

                {/* Ordered & Enabled Social Media Channels (Includes YouTube!) */}
                {enabledSocialAttributes.length > 0 && (
                  <div className="p-5 rounded-2xl bg-[#14100C] border border-[#C8A464]/25 space-y-3">
                    <h3 className="text-sm font-bold text-[#F5EFE6]">
                      {lang === 'ar'
                        ? 'تابعنا على منصات التواصل'
                        : 'Connect on Social Media'}
                    </h3>
                    <div className="flex flex-wrap items-center gap-2.5">
                      {enabledSocialAttributes.map((soc) => (
                        <a
                          key={soc.id}
                          href={soc.value}
                          target="_blank"
                          rel="noopener noreferrer"
                          title={lang === 'ar' ? soc.labelAr : soc.labelEn}
                          aria-label={lang === 'ar' ? soc.labelAr : soc.labelEn}
                          className="w-10 h-10 rounded-xl bg-[#1C160F] border border-[#C8A464]/35 text-[#E6C786] hover:bg-[#C8A464] hover:text-[#0A0806] transition-colors flex items-center justify-center"
                        >
                          <SocialPlatformSvg platform={soc.platform} />
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Dynamic Branch Map View Box with Pointer Triangle */}
              <div className="rounded-2xl bg-[#14100C] border border-[#C8A464]/35 overflow-hidden shadow-xl">
                <div className="p-3 bg-[#1A140E] border-b border-[#C8A464]/25 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    {branches.map((branch) => {
                      const active = branch.id === activeBranch.id;
                      return (
                        <button
                          key={branch.id}
                          onClick={() => setSelectedBranchId(branch.id)}
                          className={`relative px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                            active
                              ? 'bg-[#C8A464] text-[#0A0806]'
                              : 'bg-[#0C0907] text-[#D6C7B2] hover:text-[#F5EFE6]'
                          }`}
                        >
                          {branch[lang].badge}
                          {active && (
                            <span
                              aria-hidden="true"
                              className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[7px] border-t-[#C8A464]"
                            />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  <a
                    href={activeBranch.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E6C786] hover:underline"
                  >
                    <Navigation className="w-3.5 h-3.5" />
                    <span>
                      {lang === 'ar' ? 'الانتقال إلى خرائط جوجل' : 'Navigate in Google Maps'}
                    </span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>

                {/* Embedded Interactive Map Reflecting Selected Branch (Lazy-loaded on scroll for 95+ Lighthouse Performance) */}
                <div
                  ref={mapContainerRef}
                  className="relative h-60 w-full bg-[#0D0A07] flex items-center justify-center"
                >
                  {shouldLoadMapIframe ? (
                    <iframe
                      key={activeBranch.id + activeBranch.embedQuery}
                      title={activeBranch[lang].name}
                      src={`https://www.google.com/maps?q=${encodeURIComponent(
                        activeBranch.embedQuery
                      )}&hl=${lang}&z=14&output=embed`}
                      className="w-full h-full border-0 opacity-90 contrast-105"
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  ) : (
                    <button
                      type="button"
                      onClick={() => setShouldLoadMapIframe(true)}
                      className="px-4 py-2 rounded-xl bg-[#1A140E] border border-[#C8A464]/35 text-xs text-[#E6C786] cursor-pointer"
                    >
                      {lang === 'ar'
                        ? 'جاري تحميل الخريطة التفاعلية...'
                        : 'Loading Interactive Branch Map...'}
                    </button>
                  )}
                  <div className="absolute bottom-3 start-3 end-3 sm:end-auto sm:max-w-xs p-3 rounded-xl bg-[#0C0907]/95 backdrop-blur-md border border-[#C8A464]/50 shadow-lg">
                    <p className="text-xs font-bold text-[#E6C786] flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#C8A464] shrink-0" />
                      <span className="truncate">{activeBranch[lang].name}</span>
                    </p>
                    <p className="text-[11px] text-[#D6C7B2] mt-0.5">
                      {activeBranch[lang].district}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Direct Message Form */}
            <div className="lg:col-span-5">
              <form
                onSubmit={handleContactSubmit}
                className="p-6 sm:p-8 rounded-2xl bg-[#14100C] border border-[#C8A464]/35 space-y-4 shadow-xl"
              >
                <h3 className="text-xl font-bold text-[#F5EFE6]">
                  {lang === 'ar' ? 'أرسل لنا رسالة مباشرة' : 'Send Us a Direct Inquiry'}
                </h3>
                <p className="text-xs text-[#D6C7B2]">
                  {lang === 'ar'
                    ? 'للاستفسار عن الطلبات الخاصة أو التوزيع التجاري في مصر والخليج.'
                    : 'For bespoke gift orders, corporate hospitality, or distribution inquiries.'}
                </p>

                <div>
                  <label className="block text-xs font-medium text-[#D6C7B2] mb-1.5">
                    {lang === 'ar' ? 'الاسم الكامل' : 'Full Name'}
                  </label>
                  <input
                    type="text"
                    required
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder={lang === 'ar' ? 'أدخل اسمك' : 'Your full name'}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#0C0907] border border-[#C8A464]/30 text-sm text-[#F5EFE6] focus:outline-none focus:border-[#E6C786]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#D6C7B2] mb-1.5">
                    {lang === 'ar' ? 'رقم الهاتف أو واتساب' : 'Phone or WhatsApp Number'}
                  </label>
                  <input
                    type="tel"
                    required
                    value={contactPhone}
                    onChange={(e) => setContactPhone(e.target.value)}
                    placeholder="+20 100 000 0000"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#0C0907] border border-[#C8A464]/30 text-sm text-[#F5EFE6] focus:outline-none focus:border-[#E6C786]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#D6C7B2] mb-1.5">
                    {lang === 'ar' ? 'الفرع الأقرب إليك' : 'Preferred Branch'}
                  </label>
                  <select
                    value={activeBranch.id}
                    onChange={(e) => setSelectedBranchId(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#0C0907] border border-[#C8A464]/30 text-xs text-[#F5EFE6] focus:outline-none focus:border-[#E6C786]"
                  >
                    {branches.map((b) => (
                      <option key={b.id} value={b.id}>
                        {b[lang].name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#D6C7B2] mb-1.5">
                    {lang === 'ar' ? 'رسالتك أو استفسارك' : 'Your Message'}
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={contactMessage}
                    onChange={(e) => setContactMessage(e.target.value)}
                    placeholder={
                      lang === 'ar'
                        ? 'اكتب تفاصيل استفسارك هنا...'
                        : 'How can Arabian Moghat help you?'
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#0C0907] border border-[#C8A464]/30 text-sm text-[#F5EFE6] focus:outline-none focus:border-[#E6C786]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-[#C8A464] text-[#0A0806] font-bold text-sm hover:bg-[#E6C786] transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>{lang === 'ar' ? 'إرسال الرسالة' : 'Send Message'}</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
