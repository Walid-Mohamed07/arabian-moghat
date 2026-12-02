'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Reorder, motion } from 'framer-motion';
import { useAppStore } from '@/store/useAppStore';
import { INITIAL_PRODUCTS, Product } from '@/data/products';
import {
  Gift,
  GripVertical,
  Plus,
  Trash2,
  ShoppingBag,
  Package,
  MoveRight,
} from 'lucide-react';
import { toast } from 'sonner';

export function GiftBoxBuilder() {
  const {
    lang,
    giftBoxSlots,
    addToGiftBox,
    removeFromGiftBox,
    reorderGiftBox,
    clearGiftBox,
    addToCart,
    setCartOpen,
  } = useAppStore();

  const [isDraggingOverZone, setIsDraggingOverZone] = useState(false);

  const eligibleProducts = INITIAL_PRODUCTS.slice(0, 6);

  const handleNativeDragStart = (e: React.DragEvent, product: Product) => {
    e.dataTransfer.setData('text/plain', product.id);
    e.dataTransfer.effectAllowed = 'copy';
  };

  const handleNativeDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDraggingOverZone(false);
    const productId = e.dataTransfer.getData('text/plain');
    const found = INITIAL_PRODUCTS.find((p) => p.id === productId);
    if (!found) return;

    const added = addToGiftBox(found);
    if (added) {
      toast.success(
        lang === 'ar'
          ? `تم وضع "${found.ar.name}" في صندوق الضيافة الملكي`
          : `Added "${found.en.name}" to your Royal Gift Box`
      );
    } else {
      toast.error(
        lang === 'ar'
          ? 'صندوق الضيافة يتسع لـ 4 عبوات كحد أقصى'
          : 'The Royal Gift Box holds a maximum of 4 boxes'
      );
    }
  };

  const rawTotal = giftBoxSlots.reduce((acc, p) => acc + p.priceEGP, 0);
  const bundleDiscount = giftBoxSlots.length >= 3 ? Math.round(rawTotal * 0.15) : 0;
  const finalBoxPrice = rawTotal - bundleDiscount;

  const handleAddCompleteBoxToCart = () => {
    if (giftBoxSlots.length === 0) {
      toast.error(
        lang === 'ar'
          ? 'اختر أو اسحب عبوة واحدة على الأقل إلى الصندوق'
          : 'Drag or add at least one product to the gift box first'
      );
      return;
    }

    giftBoxSlots.forEach((product) => {
      addToCart(product, 1);
    });
    toast.success(
      lang === 'ar'
        ? 'تمت إضافة صندوق الضيافة المخصص إلى سلة التسوق!'
        : 'Custom Royal Gift Box added to your cart!'
    );
    clearGiftBox();
    setCartOpen(true);
  };

  return (
    <section
      id="gift-box-builder"
      className="py-20 sm:py-28 bg-[#120E0A] border-b border-[#C8A464]/20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 gap-6">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#F5EFE6] mb-3 flex items-center gap-3">
              <Gift className="w-8 h-8 text-[#C8A464]" />
              <span>
                {lang === 'ar'
                  ? 'صمّم صندوق الضيافة الملكي (سحب وإفلات)'
                  : 'Interactive Drag & Drop Royal Gift Box Builder'}
              </span>
            </h2>
            <p className="text-sm sm:text-base text-[#D6C7B2] max-w-2xl">
              {lang === 'ar'
                ? 'اسحب عبوات المغات أو الأعشاب المفضلة لديك وأفلتها داخل الصندوق الملكي، أو أعد ترتيبها بالسحب. عند اختيار 3 عبوات أو أكثر تحصل فوراً على خصم 15% وتغليف ذهبي فاخر.'
                : 'Drag any package below into the Royal Mashrabiya Gift Tray—or reorder your chosen slots using smooth Framer Motion Drag & Drop. Fill 3+ slots to unlock an automatic 15% Heritage Box discount.'}
            </p>
          </div>

          <div className="flex items-center gap-3 self-start lg:self-auto">
            <span className="px-4 py-2 rounded-xl bg-[#1D160F] border border-[#C8A464]/40 text-xs font-semibold text-[#E6C786] tabular-nums">
              {lang === 'ar'
                ? `السعة: ${giftBoxSlots.length} / 4 عبوات`
                : `Slots Filled: ${giftBoxSlots.length} / 4 Boxes`}
            </span>
            {giftBoxSlots.length > 0 && (
              <button
                onClick={clearGiftBox}
                className="px-3.5 py-2 rounded-xl border border-red-900/50 bg-red-950/30 text-xs text-red-300 hover:bg-red-900/40 transition-colors cursor-pointer"
              >
                {lang === 'ar' ? 'إفراغ الصندوق' : 'Clear Box'}
              </button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Draggable Source Shelf */}
          <div className="lg:col-span-7 space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[#C8A464]">
              {lang === 'ar'
                ? '1. اسحب العبوة أو اضغط (+) لإضافتها للصندوق:'
                : '1. Drag a package card into the box (or tap +):'}
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {eligibleProducts.map((product) => {
                const t = product[lang];
                return (
                  <div
                    key={product.id}
                    draggable
                    onDragStart={(e) => handleNativeDragStart(e, product)}
                    className="group flex items-center gap-3.5 p-3.5 rounded-xl bg-[#18130E] border border-[#C8A464]/25 hover:border-[#C8A464] transition-all cursor-grab active:cursor-grabbing select-none"
                  >
                    <div className="relative w-16 h-16 rounded-lg overflow-hidden shrink-0 border border-[#C8A464]/30 bg-black">
                      <Image
                        src={product.image}
                        alt={t.name}
                        fill
                        sizes="64px"
                        className="object-cover"
                      />
                    </div>

                    <div className="flex-1 min-w-0">
                      <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-[#C8A464]/15 text-[#E6C786]">
                        {product.code}
                      </span>
                      <h4 className="text-sm font-bold text-[#F5EFE6] truncate mt-1">
                        {t.name}
                      </h4>
                      <p className="text-xs text-[#C8A464] font-semibold tabular-nums">
                        {product.priceEGP} {lang === 'ar' ? 'ج.م' : 'EGP'}
                      </p>
                    </div>

                    <button
                      onClick={() => {
                        const ok = addToGiftBox(product);
                        if (ok) {
                          toast.success(
                            lang === 'ar'
                              ? `أُضيف "${t.name}" للصندوق`
                              : `Added "${t.name}" to Gift Box`
                          );
                        } else {
                          toast.error(
                            lang === 'ar'
                              ? 'اكتمل الصندوق (4 عبوات كحد أقصى)'
                              : 'Gift Box is full (max 4 items)'
                          );
                        }
                      }}
                      aria-label={`Add ${t.name}`}
                      className="p-2.5 rounded-lg bg-[#C8A464]/15 text-[#E6C786] hover:bg-[#C8A464] hover:text-[#0A0806] transition-colors cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Drop Zone & Reorderable Gift Tray */}
          <div className="lg:col-span-5">
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setIsDraggingOverZone(true);
              }}
              onDragLeave={() => setIsDraggingOverZone(false)}
              onDrop={handleNativeDrop}
              className={`rounded-2xl p-6 transition-all border-2 ${
                isDraggingOverZone
                  ? 'border-[#E6C786] bg-[#241B12] scale-[1.01]'
                  : 'border-dashed border-[#C8A464]/45 bg-[#16110C]'
              }`}
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-bold text-[#E6C786] flex items-center gap-2">
                  <Package className="w-4 h-4" />
                  {lang === 'ar'
                    ? '2. صينية صندوق الضيافة (قابلة لإعادة الترتيب بالسحب)'
                    : '2. Your Royal Gift Tray (Drag to Reorder)'}
                </span>
                {giftBoxSlots.length >= 3 && (
                  <span className="px-2.5 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 text-xs font-semibold">
                    {lang === 'ar' ? 'خصم 15% مفعل!' : '15% OFF Unlocked!'}
                  </span>
                )}
              </div>

              {giftBoxSlots.length === 0 ? (
                <div className="py-12 px-4 text-center border border-[#C8A464]/15 rounded-xl bg-[#0F0C08]/70">
                  <Gift className="w-10 h-10 text-[#C8A464]/50 mx-auto mb-3" />
                  <p className="text-sm font-medium text-[#F5EFE6] mb-1">
                    {lang === 'ar'
                      ? 'اسحب العبوات وأفلتها هنا'
                      : 'Drag & Drop Packages Here'}
                  </p>
                  <p className="text-xs text-[#D6C7B2]/70">
                    {lang === 'ar'
                      ? 'اختر 3 أو 4 عبوات للحصول على خصم الباقة الملكية 15%'
                      : 'Select 3 or 4 boxes to receive 15% off your custom gift bundle'}
                  </p>
                </div>
              ) : (
                <Reorder.Group
                  axis="y"
                  values={giftBoxSlots}
                  onReorder={reorderGiftBox}
                  className="space-y-2.5 mb-6"
                >
                  {giftBoxSlots.map((slotItem, idx) => {
                    const t = slotItem[lang];
                    return (
                      <Reorder.Item
                        key={`${slotItem.id}-slot-${idx}`}
                        value={slotItem}
                        className="flex items-center gap-3 p-3 rounded-xl bg-[#201811] border border-[#C8A464]/35 cursor-grab active:cursor-grabbing"
                      >
                        <GripVertical className="w-4 h-4 text-[#C8A464]/70 shrink-0" />
                        <div className="relative w-11 h-11 rounded-lg overflow-hidden shrink-0 border border-[#C8A464]/30">
                          <Image
                            src={slotItem.image}
                            alt={t.name}
                            fill
                            sizes="44px"
                            className="object-cover"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-bold text-[#F5EFE6] truncate">
                            {t.name}
                          </p>
                          <p className="text-[11px] text-[#C8A464] tabular-nums">
                            {slotItem.priceEGP} {lang === 'ar' ? 'ج.م' : 'EGP'}
                          </p>
                        </div>
                        <button
                          onClick={() => removeFromGiftBox(idx)}
                          aria-label="Remove slot"
                          className="p-1.5 rounded-lg text-[#D6C7B2] hover:text-red-400 hover:bg-red-950/30 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </Reorder.Item>
                    );
                  })}
                </Reorder.Group>
              )}

              {/* Pricing Summary & Add Bundle CTA */}
              <div className="mt-5 pt-4 border-t border-[#C8A464]/20 space-y-2 text-sm">
                <div className="flex justify-between text-[#D6C7B2] tabular-nums">
                  <span>{lang === 'ar' ? 'قيمة العبوات:' : 'Boxes Subtotal:'}</span>
                  <span>
                    {rawTotal} {lang === 'ar' ? 'ج.م' : 'EGP'}
                  </span>
                </div>
                {bundleDiscount > 0 && (
                  <div className="flex justify-between text-emerald-400 font-medium tabular-nums">
                    <span>
                      {lang === 'ar' ? 'خصم صندوق الضيافة (15%):' : 'Royal Box Discount (15%):'}
                    </span>
                    <span>
                      -{bundleDiscount} {lang === 'ar' ? 'ج.م' : 'EGP'}
                    </span>
                  </div>
                )}
                <div className="flex justify-between text-base font-bold text-[#F5EFE6] pt-1 tabular-nums">
                  <span>{lang === 'ar' ? 'الإجمالي النهائي:' : 'Bundle Total:'}</span>
                  <span className="text-[#E6C786]">
                    {finalBoxPrice} {lang === 'ar' ? 'ج.م' : 'EGP'}
                  </span>
                </div>

                <button
                  onClick={handleAddCompleteBoxToCart}
                  className="w-full mt-4 py-3.5 px-5 rounded-xl bg-[#C8A464] text-[#0A0806] font-bold text-sm hover:bg-[#E6C786] transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>
                    {lang === 'ar'
                      ? 'اعتماد الصندوق وإضافته للسلة'
                      : 'Add Custom Gift Box to Cart'}
                  </span>
                  <MoveRight className="w-4 h-4 rtl:rotate-180" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
