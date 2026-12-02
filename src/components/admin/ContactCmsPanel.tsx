'use client';

import React, { useState } from 'react';
import { Reorder } from 'framer-motion';
import { toast } from 'sonner';
import {
  Phone,
  Mail,
  Save,
  ExternalLink,
  Trash2,
  MapPin,
  Plus,
  GripVertical,
  ArrowUp,
  ArrowDown,
  Eye,
  EyeOff,
  Globe,
} from 'lucide-react';
import {
  useAppStore,
  StoreBranch,
  INITIAL_CONTACT_ATTRIBUTES,
  ContactAttributePlatform,
} from '@/store/useAppStore';

export function ContactCmsPanel() {
  const {
    lang,
    contactSettings,
    updateContactAttribute,
    toggleContactAttributeEnabled,
    moveContactAttribute,
    reorderContactAttributes,
    addContactAttribute,
    deleteContactAttribute,
    updateBranch,
    addBranch,
    deleteBranch,
  } = useAppStore();

  const allAttributes =
    contactSettings.attributes && contactSettings.attributes.length > 0
      ? contactSettings.attributes
      : INITIAL_CONTACT_ATTRIBUTES;

  const directAttributes = allAttributes.filter((a) => a.group === 'direct');
  const socialAttributes = allAttributes.filter((a) => a.group === 'social');

  // Add New Attribute State
  const [newAttrGroup, setNewAttrGroup] = useState<'direct' | 'social'>('social');
  const [newAttrPlatform, setNewAttrPlatform] =
    useState<ContactAttributePlatform>('youtube');
  const [newAttrLabelAr, setNewAttrLabelAr] = useState('');
  const [newAttrLabelEn, setNewAttrLabelEn] = useState('');
  const [newAttrValue, setNewAttrValue] = useState('');

  // Add New Branch State
  const [newBranchNameAr, setNewBranchNameAr] = useState('');
  const [newBranchNameEn, setNewBranchNameEn] = useState('');
  const [newBranchDistrictAr, setNewBranchDistrictAr] = useState('');
  const [newBranchDistrictEn, setNewBranchDistrictEn] = useState('');
  const [newBranchMapsUrl, setNewBranchMapsUrl] = useState(
    'https://maps.app.goo.gl/Haemc4sW53asxRGR9'
  );
  const [newBranchCoords, setNewBranchCoords] = useState('30.0444,31.2357');
  const [newBranchPhone, setNewBranchPhone] = useState('+20 100 842 9910');

  const handleReorderDirect = (newDirectOrder: typeof directAttributes) => {
    reorderContactAttributes([...newDirectOrder, ...socialAttributes]);
  };

  const handleReorderSocial = (newSocialOrder: typeof socialAttributes) => {
    reorderContactAttributes([...directAttributes, ...newSocialOrder]);
  };

  const handleCreateAttribute = (e: React.FormEvent) => {
    e.preventDefault();
    addContactAttribute({
      group: newAttrGroup,
      platform: newAttrPlatform,
      labelAr: newAttrLabelAr || 'قناة تواصل جديدة',
      labelEn: newAttrLabelEn || 'New Contact Channel',
      value: newAttrValue,
      enabled: true,
    });
    setNewAttrLabelAr('');
    setNewAttrLabelEn('');
    setNewAttrValue('');
    toast.success(
      lang === 'ar'
        ? 'تمت إضافة قناة التواصل الجديدة إلى القائمة!'
        : 'Added new contact attribute to /#contact-us!'
    );
  };

  const handleCreateBranch = (e: React.FormEvent) => {
    e.preventDefault();
    const newBranch: StoreBranch = {
      id: `branch-${Date.now()}`,
      googleMapsUrl: newBranchMapsUrl,
      embedQuery: newBranchCoords,
      phone: newBranchPhone,
      whatsapp: newBranchPhone,
      hoursAr: 'يومياً من 10:00 صباحاً حتى 11:30 مساءً',
      hoursEn: 'Daily: 10:00 AM – 11:30 PM',
      ar: {
        name: newBranchNameAr || 'فرع جديد — العربية للمغات',
        district: newBranchDistrictAr || 'القاهرة',
        address: newBranchDistrictAr || 'فرع العربية للمغات المعتمد',
        badge: newBranchDistrictAr.split(' ')[0] || 'فرع جديد',
      },
      en: {
        name: newBranchNameEn || 'New Arabian Moghat Branch',
        district: newBranchDistrictEn || 'Cairo District',
        address: newBranchDistrictEn || 'Official Arabian Moghat Boutique',
        badge: newBranchDistrictEn.split(' ')[0] || 'New Branch',
      },
    };

    addBranch(newBranch);
    setNewBranchNameAr('');
    setNewBranchNameEn('');
    setNewBranchDistrictAr('');
    setNewBranchDistrictEn('');
    toast.success(
      lang === 'ar'
        ? 'تمت إضافة الفرع الجديد وتحديث قسم فروعنا والخريطة التفاعلية!'
        : 'New store branch added to Our Stores & Interactive Map!'
    );
  };

  return (
    <div className="space-y-8">
      {/* =====================================================================
          1. ADVANCED HOTLINES, EMAILS & SOCIAL MEDIA CONTROLLER (WITH YOUTUBE,
             DRAG-AND-DROP / BUTTON REORDERING, AND ENABLE/DISABLE TOGGLES)
          ===================================================================== */}
      <div className="p-6 sm:p-8 rounded-2xl bg-[#14100C] border border-[#C8A464]/35 space-y-8 shadow-lg">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#C8A464]/20 pb-5">
          <div className="space-y-1.5">
            <h2 className="text-xl font-bold text-[#F5EFE6]">
              {lang === 'ar'
                ? '1. التحكم الكامل في أرقام التواصل، الإيميلات، والسوشيال ميديا (/#contact-us)'
                : '1. Hotlines, Emails & Social Media Links Controller (/#contact-us)'}
            </h2>
            <p className="text-xs sm:text-sm text-[#D6C7B2]">
              {lang === 'ar'
                ? 'رتّب العناصر بالسحب والإفلات أو الأسهم (↑↓)، وفعّل أو أخفِ أي عنصر (بما في ذلك قناة يوتيوب)، أو أضف قنوات جديدة.'
                : 'Reorder attributes via Drag & Drop or Up/Down arrows, Enable/Disable any channel (including YouTube), or add custom links.'}
            </p>
          </div>

          <button
            onClick={() =>
              toast.success(
                lang === 'ar'
                  ? 'تم حفظ الترتيب وحالات التفعيل وتحديث قسم تواصل معنا!'
                  : 'Order, visibility & links synced to live /#contact-us!'
              )
            }
            className="px-5 py-3 rounded-xl bg-[#C8A464] text-[#0A0806] font-bold text-xs flex items-center gap-2 self-start cursor-pointer shrink-0"
          >
            <Save className="w-4 h-4" />
            <span>
              {lang === 'ar' ? 'حفظ ومزامنة مع الموقع' : 'Save & Sync to Site'}
            </span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Group A: Direct Phones & Emails (Reorderable + Enable/Disable) */}
          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#C8A464] flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <span>
                  {lang === 'ar'
                    ? 'أرقام الهواتف والبريد الإلكتروني (اسحب للترتيب)'
                    : 'Hotlines & Email Channels (Drag or Use Arrows to Order)'}
                </span>
              </h3>
              <span className="text-xs text-[#D6C7B2] tabular-nums">
                {directAttributes.filter((a) => a.enabled).length} /{' '}
                {directAttributes.length} {lang === 'ar' ? 'مفعل' : 'Active'}
              </span>
            </div>

            <Reorder.Group
              axis="y"
              values={directAttributes}
              onReorder={handleReorderDirect}
              className="space-y-3.5"
            >
              {directAttributes.map((attr, idx) => (
                <Reorder.Item
                  key={attr.id}
                  value={attr}
                  className={`p-4 rounded-2xl border transition-all space-y-3 ${
                    attr.enabled
                      ? 'bg-[#1A140E] border-[#C8A464]/35'
                      : 'bg-[#120E0A] border-[#C8A464]/15 opacity-60'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <GripVertical className="w-4 h-4 text-[#C8A464] cursor-grab active:cursor-grabbing shrink-0" />
                      <span className="px-2 py-0.5 rounded bg-[#C8A464]/20 text-[#E6C786] font-mono text-[10px] font-bold uppercase">
                        #{idx + 1} • {attr.platform}
                      </span>
                      <span className="text-xs font-bold text-[#F5EFE6] truncate">
                        {lang === 'ar' ? attr.labelAr : attr.labelEn}
                      </span>
                    </div>

                    {/* Order Arrows & Enable/Disable Toggle */}
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => moveContactAttribute(attr.id, 'up')}
                        disabled={idx === 0}
                        title="Move Up"
                        className="p-1.5 rounded-lg bg-[#0C0907] border border-[#C8A464]/25 text-[#D6C7B2] hover:text-[#F5EFE6] disabled:opacity-30 cursor-pointer"
                      >
                        <ArrowUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => moveContactAttribute(attr.id, 'down')}
                        disabled={idx === directAttributes.length - 1}
                        title="Move Down"
                        className="p-1.5 rounded-lg bg-[#0C0907] border border-[#C8A464]/25 text-[#D6C7B2] hover:text-[#F5EFE6] disabled:opacity-30 cursor-pointer"
                      >
                        <ArrowDown className="w-3.5 h-3.5" />
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          toggleContactAttributeEnabled(attr.id);
                          toast(
                            attr.enabled
                              ? lang === 'ar'
                                ? `تم إخفاء "${attr.labelAr}" من قسم تواصل معنا`
                                : `Hidden "${attr.labelEn}" from Contact Us`
                              : lang === 'ar'
                              ? `تم تفعيل وإظهار "${attr.labelAr}"`
                              : `Enabled "${attr.labelEn}" on Contact Us`
                          );
                        }}
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-bold flex items-center gap-1 cursor-pointer border ${
                          attr.enabled
                            ? 'bg-emerald-950/80 text-emerald-300 border-emerald-500/35'
                            : 'bg-red-950/60 text-red-300 border-red-500/35'
                        }`}
                      >
                        {attr.enabled ? (
                          <>
                            <Eye className="w-3 h-3" />
                            <span>{lang === 'ar' ? 'مفعل' : 'Enabled'}</span>
                          </>
                        ) : (
                          <>
                            <EyeOff className="w-3 h-3" />
                            <span>{lang === 'ar' ? 'مخفي' : 'Disabled'}</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => deleteContactAttribute(attr.id)}
                        className="p-1.5 rounded-lg bg-red-950/40 border border-red-900/40 text-red-300 hover:bg-red-900/50 cursor-pointer"
                        title="Delete Attribute"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div>
                      <label className="block text-[11px] text-[#D6C7B2] mb-1">
                        {lang === 'ar' ? 'العنوان / الوصف' : 'Label'}
                      </label>
                      <input
                        type="text"
                        value={lang === 'ar' ? attr.labelAr : attr.labelEn}
                        onChange={(e) =>
                          updateContactAttribute(
                            attr.id,
                            lang === 'ar'
                              ? { labelAr: e.target.value }
                              : { labelEn: e.target.value }
                          )
                        }
                        className="w-full px-3 py-2 rounded-xl bg-[#0C0907] border border-[#C8A464]/30 text-[#F5EFE6]"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] text-[#D6C7B2] mb-1">
                        {lang === 'ar' ? 'الرقم أو البريد الإلكتروني' : 'Number / Email Value'}
                      </label>
                      <input
                        type="text"
                        dir="ltr"
                        value={attr.value}
                        onChange={(e) =>
                          updateContactAttribute(attr.id, { value: e.target.value })
                        }
                        className="w-full px-3 py-2 rounded-xl bg-[#0C0907] border border-[#C8A464]/30 text-[#E6C786] font-mono"
                      />
                    </div>
                  </div>
                </Reorder.Item>
              ))}
            </Reorder.Group>
          </div>

          {/* Group B: Social Media Channels (Includes YouTube + Reorderable + Enable/Disable) */}
          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#C8A464] flex items-center gap-2">
                <Globe className="w-4 h-4" />
                <span>
                  {lang === 'ar'
                    ? 'منصات التواصل الاجتماعي (فيسبوك، إنستجرام، يوتيوب، واتساب، تيك توك)'
                    : 'Social Media Links (Facebook, Instagram, YouTube, WhatsApp, TikTok)'}
                </span>
              </h3>
              <span className="text-xs text-[#D6C7B2] tabular-nums">
                {socialAttributes.filter((a) => a.enabled).length} /{' '}
                {socialAttributes.length} {lang === 'ar' ? 'مفعل' : 'Active'}
              </span>
            </div>

            <Reorder.Group
              axis="y"
              values={socialAttributes}
              onReorder={handleReorderSocial}
              className="space-y-3.5"
            >
              {socialAttributes.map((attr, idx) => (
                <Reorder.Item
                  key={attr.id}
                  value={attr}
                  className={`p-4 rounded-2xl border transition-all space-y-3 ${
                    attr.enabled
                      ? 'bg-[#1A140E] border-[#C8A464]/35'
                      : 'bg-[#120E0A] border-[#C8A464]/15 opacity-60'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <GripVertical className="w-4 h-4 text-[#C8A464] cursor-grab active:cursor-grabbing shrink-0" />
                      <span className="px-2 py-0.5 rounded bg-[#C8A464]/20 text-[#E6C786] font-mono text-[10px] font-bold uppercase">
                        #{idx + 1} • {attr.platform}
                      </span>
                      <span className="text-xs font-bold text-[#F5EFE6] truncate">
                        {lang === 'ar' ? attr.labelAr : attr.labelEn}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => moveContactAttribute(attr.id, 'up')}
                        disabled={idx === 0}
                        title="Move Up"
                        className="p-1.5 rounded-lg bg-[#0C0907] border border-[#C8A464]/25 text-[#D6C7B2] hover:text-[#F5EFE6] disabled:opacity-30 cursor-pointer"
                      >
                        <ArrowUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => moveContactAttribute(attr.id, 'down')}
                        disabled={idx === socialAttributes.length - 1}
                        title="Move Down"
                        className="p-1.5 rounded-lg bg-[#0C0907] border border-[#C8A464]/25 text-[#D6C7B2] hover:text-[#F5EFE6] disabled:opacity-30 cursor-pointer"
                      >
                        <ArrowDown className="w-3.5 h-3.5" />
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          toggleContactAttributeEnabled(attr.id);
                          toast(
                            attr.enabled
                              ? lang === 'ar'
                                ? `تم إخفاء أيقونة "${attr.labelAr}"`
                                : `Hidden "${attr.labelEn}" icon`
                              : lang === 'ar'
                              ? `تم إظهار أيقونة "${attr.labelAr}"`
                              : `Enabled "${attr.labelEn}" icon`
                          );
                        }}
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-bold flex items-center gap-1 cursor-pointer border ${
                          attr.enabled
                            ? 'bg-emerald-950/80 text-emerald-300 border-emerald-500/35'
                            : 'bg-red-950/60 text-red-300 border-red-500/35'
                        }`}
                      >
                        {attr.enabled ? (
                          <>
                            <Eye className="w-3 h-3" />
                            <span>{lang === 'ar' ? 'مفعل' : 'Enabled'}</span>
                          </>
                        ) : (
                          <>
                            <EyeOff className="w-3 h-3" />
                            <span>{lang === 'ar' ? 'مخفي' : 'Disabled'}</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => deleteContactAttribute(attr.id)}
                        className="p-1.5 rounded-lg bg-red-950/40 border border-red-900/40 text-red-300 hover:bg-red-900/50 cursor-pointer"
                        title="Delete Social Link"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div>
                      <label className="block text-[11px] text-[#D6C7B2] mb-1">
                        {lang === 'ar' ? 'اسم المنصة' : 'Platform Label'}
                      </label>
                      <input
                        type="text"
                        value={lang === 'ar' ? attr.labelAr : attr.labelEn}
                        onChange={(e) =>
                          updateContactAttribute(
                            attr.id,
                            lang === 'ar'
                              ? { labelAr: e.target.value }
                              : { labelEn: e.target.value }
                          )
                        }
                        className="w-full px-3 py-2 rounded-xl bg-[#0C0907] border border-[#C8A464]/30 text-[#F5EFE6]"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] text-[#D6C7B2] mb-1">
                        {lang === 'ar' ? 'الرابط المباشر (URL)' : 'Destination URL'}
                      </label>
                      <input
                        type="url"
                        dir="ltr"
                        value={attr.value}
                        onChange={(e) =>
                          updateContactAttribute(attr.id, { value: e.target.value })
                        }
                        className="w-full px-3 py-2 rounded-xl bg-[#0C0907] border border-[#C8A464]/30 text-[#E6C786] font-mono"
                      />
                    </div>
                  </div>
                </Reorder.Item>
              ))}
            </Reorder.Group>
          </div>
        </div>

        {/* Add Custom Contact / Social Attribute Bar */}
        <form
          onSubmit={handleCreateAttribute}
          className="pt-6 border-t border-[#C8A464]/20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3.5 items-end text-xs"
        >
          <div>
            <label className="block text-[#D6C7B2] mb-1.5 font-medium">
              {lang === 'ar' ? 'القسم' : 'Section Group'}
            </label>
            <select
              value={newAttrGroup}
              onChange={(e) =>
                setNewAttrGroup(e.target.value as 'direct' | 'social')
              }
              className="w-full px-3 py-2.5 rounded-xl bg-[#0C0907] border border-[#C8A464]/30 text-[#F5EFE6]"
            >
              <option value="social">
                {lang === 'ar' ? 'منصة تواصل اجتماعي' : 'Social Media Icon'}
              </option>
              <option value="direct">
                {lang === 'ar' ? 'هاتف / بريد مباشر' : 'Direct Phone / Email'}
              </option>
            </select>
          </div>

          <div>
            <label className="block text-[#D6C7B2] mb-1.5 font-medium">
              {lang === 'ar' ? 'النوع / الأيقونة' : 'Platform Icon'}
            </label>
            <select
              value={newAttrPlatform}
              onChange={(e) =>
                setNewAttrPlatform(e.target.value as ContactAttributePlatform)
              }
              className="w-full px-3 py-2.5 rounded-xl bg-[#0C0907] border border-[#C8A464]/30 text-[#F5EFE6]"
            >
              <option value="youtube">YouTube</option>
              <option value="facebook">Facebook</option>
              <option value="instagram">Instagram</option>
              <option value="whatsapp">WhatsApp</option>
              <option value="tiktok">TikTok</option>
              <option value="phone">Phone Hotline</option>
              <option value="email">Email Address</option>
            </select>
          </div>

          <div>
            <label className="block text-[#D6C7B2] mb-1.5 font-medium">
              {lang === 'ar' ? 'العنوان (عربي)' : 'Label (Arabic)'}
            </label>
            <input
              type="text"
              required
              value={newAttrLabelAr}
              onChange={(e) => setNewAttrLabelAr(e.target.value)}
              placeholder="قناة يوتيوب الرسمية"
              className="w-full px-3 py-2.5 rounded-xl bg-[#0C0907] border border-[#C8A464]/30 text-[#F5EFE6]"
            />
          </div>

          <div>
            <label className="block text-[#D6C7B2] mb-1.5 font-medium">
              {lang === 'ar' ? 'العنوان (إنجليزي)' : 'Label (English)'}
            </label>
            <input
              type="text"
              required
              value={newAttrLabelEn}
              onChange={(e) => setNewAttrLabelEn(e.target.value)}
              placeholder="Official YouTube"
              className="w-full px-3 py-2.5 rounded-xl bg-[#0C0907] border border-[#C8A464]/30 text-[#F5EFE6]"
            />
          </div>

          <div>
            <label className="block text-[#D6C7B2] mb-1.5 font-medium">
              {lang === 'ar' ? 'الرابط أو الرقم' : 'URL / Number Value'}
            </label>
            <input
              type="text"
              required
              dir="ltr"
              value={newAttrValue}
              onChange={(e) => setNewAttrValue(e.target.value)}
              placeholder="https://youtube.com/@arabianmoghat"
              className="w-full px-3 py-2.5 rounded-xl bg-[#0C0907] border border-[#C8A464]/30 text-[#E6C786]"
            />
          </div>

          <button
            type="submit"
            className="py-2.5 px-4 rounded-xl bg-[#C8A464] text-[#0A0806] font-bold hover:bg-[#E6C786] flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>{lang === 'ar' ? 'إضافة عنصر' : 'Add Attribute'}</span>
          </button>
        </form>
      </div>

      {/* =====================================================================
          2. STORE BRANCHES & GOOGLE MAPS LOCATOR EDITOR
          ===================================================================== */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 space-y-5">
          <h2 className="text-xl font-bold text-[#F5EFE6] flex items-center gap-2">
            <MapPin className="w-5 h-5 text-[#C8A464]" />
            <span>
              {lang === 'ar'
                ? `2. إدارة الفروع وروابط خرائط جوجل (${contactSettings.branches.length} فروع)`
                : `2. Store Branches & Google Maps Locator (${contactSettings.branches.length} Branches)`}
            </span>
          </h2>

          {contactSettings.branches.map((branch) => (
            <div
              key={branch.id}
              className="p-6 rounded-2xl bg-[#14100C] border border-[#C8A464]/30 space-y-5 text-xs shadow-md"
            >
              <div className="flex items-center justify-between border-b border-[#C8A464]/15 pb-4">
                <span className="font-bold text-base text-[#E6C786]">
                  {branch[lang].name}
                </span>
                <div className="flex items-center gap-2.5">
                  <a
                    href={branch.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 rounded-xl bg-[#1C160F] border border-[#C8A464]/30 text-[#E6C786] flex items-center gap-1.5 font-semibold"
                  >
                    <span>Google Maps</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  {contactSettings.branches.length > 1 && (
                    <button
                      onClick={() => {
                        deleteBranch(branch.id);
                        toast(lang === 'ar' ? 'تم حذف الفرع' : 'Branch removed');
                      }}
                      className="p-2 rounded-xl bg-red-950/40 border border-red-900/40 text-red-300 hover:bg-red-900/50 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[#D6C7B2] mb-1.5 font-medium">
                    {lang === 'ar' ? 'اسم الفرع (عربي)' : 'Branch Name (Arabic)'}
                  </label>
                  <input
                    type="text"
                    value={branch.ar.name}
                    onChange={(e) =>
                      updateBranch(branch.id, {
                        ar: { ...branch.ar, name: e.target.value },
                      })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#0C0907] border border-[#C8A464]/30 text-[#F5EFE6]"
                  />
                </div>

                <div>
                  <label className="block text-[#D6C7B2] mb-1.5 font-medium">
                    {lang === 'ar' ? 'اسم الفرع (إنجليزي)' : 'Branch Name (English)'}
                  </label>
                  <input
                    type="text"
                    value={branch.en.name}
                    onChange={(e) =>
                      updateBranch(branch.id, {
                        en: { ...branch.en, name: e.target.value },
                      })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#0C0907] border border-[#C8A464]/30 text-[#F5EFE6]"
                  />
                </div>

                <div>
                  <label className="block text-[#D6C7B2] mb-1.5 font-medium">
                    {lang === 'ar'
                      ? 'رابط خرائط جوجل المباشر (Google Maps URL)'
                      : 'Clickable Google Maps URL'}
                  </label>
                  <input
                    type="url"
                    value={branch.googleMapsUrl}
                    onChange={(e) =>
                      updateBranch(branch.id, {
                        googleMapsUrl: e.target.value,
                      })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#0C0907] border border-[#C8A464]/30 text-[#E6C786]"
                  />
                </div>

                <div>
                  <label className="block text-[#D6C7B2] mb-1.5 font-medium">
                    {lang === 'ar'
                      ? 'إحداثيات صندوق الخريطة (Lat,Lng أو اسم المنطقة)'
                      : 'Map Embed Coordinates / Query'}
                  </label>
                  <input
                    type="text"
                    value={branch.embedQuery}
                    onChange={(e) =>
                      updateBranch(branch.id, {
                        embedQuery: e.target.value,
                      })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#0C0907] border border-[#C8A464]/30 text-[#F5EFE6]"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Add New Branch Card */}
        <div className="lg:col-span-4 p-6 sm:p-8 rounded-2xl bg-[#14100C] border border-[#C8A464]/35 space-y-5 shadow-lg">
          <h3 className="text-lg font-bold text-[#F5EFE6] flex items-center gap-2">
            <Plus className="w-5 h-5 text-[#C8A464]" />
            <span>
              {lang === 'ar'
                ? 'إضافة فرع جديد لقسم فروعنا والخريطة'
                : 'Add New Branch to Locator'}
            </span>
          </h3>
          <form onSubmit={handleCreateBranch} className="space-y-4 text-xs">
            <div>
              <label className="block text-[#D6C7B2] mb-1.5 font-medium">
                {lang === 'ar' ? 'اسم الفرع (عربي)' : 'Branch Name (AR)'}
              </label>
              <input
                type="text"
                required
                value={newBranchNameAr}
                onChange={(e) => setNewBranchNameAr(e.target.value)}
                placeholder="فرع الشيخ زايد — العربية للمغات"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#0C0907] border border-[#C8A464]/30 text-[#F5EFE6]"
              />
            </div>
            <div>
              <label className="block text-[#D6C7B2] mb-1.5 font-medium">
                {lang === 'ar' ? 'اسم الفرع (إنجليزي)' : 'Branch Name (EN)'}
              </label>
              <input
                type="text"
                required
                value={newBranchNameEn}
                onChange={(e) => setNewBranchNameEn(e.target.value)}
                placeholder="Sheikh Zayed Boutique"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#0C0907] border border-[#C8A464]/30 text-[#F5EFE6]"
              />
            </div>
            <div>
              <label className="block text-[#D6C7B2] mb-1.5 font-medium">
                {lang === 'ar' ? 'المنطقة / العنوان (عربي)' : 'District / Address (AR)'}
              </label>
              <input
                type="text"
                required
                value={newBranchDistrictAr}
                onChange={(e) => setNewBranchDistrictAr(e.target.value)}
                placeholder="الشيخ زايد • المحور المركزي"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#0C0907] border border-[#C8A464]/30 text-[#F5EFE6]"
              />
            </div>
            <div>
              <label className="block text-[#D6C7B2] mb-1.5 font-medium">
                {lang === 'ar'
                  ? 'المنطقة / العنوان (إنجليزي)'
                  : 'District / Address (EN)'}
              </label>
              <input
                type="text"
                required
                value={newBranchDistrictEn}
                onChange={(e) => setNewBranchDistrictEn(e.target.value)}
                placeholder="Sheikh Zayed • Central Axis"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#0C0907] border border-[#C8A464]/30 text-[#F5EFE6]"
              />
            </div>
            <div>
              <label className="block text-[#D6C7B2] mb-1.5 font-medium">
                Google Maps Link
              </label>
              <input
                type="url"
                required
                value={newBranchMapsUrl}
                onChange={(e) => setNewBranchMapsUrl(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#0C0907] border border-[#C8A464]/30 text-[#E6C786]"
              />
            </div>
            <div>
              <label className="block text-[#D6C7B2] mb-1.5 font-medium">
                {lang === 'ar'
                  ? 'الإحداثيات للخريطة المدمجة (Lat,Lng)'
                  : 'Embed Coordinates (Lat,Lng)'}
              </label>
              <input
                type="text"
                required
                value={newBranchCoords}
                onChange={(e) => setNewBranchCoords(e.target.value)}
                placeholder="30.0444,31.2357"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#0C0907] border border-[#C8A464]/30 text-[#F5EFE6]"
              />
            </div>
            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-[#C8A464] text-[#0A0806] font-bold hover:bg-[#E6C786] transition-colors cursor-pointer mt-2"
            >
              {lang === 'ar' ? '+ إضافة الفرع للموقع' : '+ Add Store Branch'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
