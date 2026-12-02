'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence, Reorder } from 'framer-motion';
import {
  X,
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  Crown,
  Heart,
  CheckCircle2,
  Lock,
  MapPin,
  Phone,
  LogOut,
  GripVertical,
  ShieldCheck,
  PackageCheck,
  CreditCard,
  Truck,
  Wallet,
  Shield,
  LayoutDashboard,
} from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import { toast } from 'sonner';

export function AllModalsAndDrawers() {
  const {
    lang,
    // Product Quick View
    selectedProduct,
    setSelectedProduct,
    // Cart
    cart,
    isCartOpen,
    setCartOpen,
    addToCart,
    removeFromCart,
    updateQuantity,
    reorderCart,
    // Favorites
    favorites,
    isFavoritesOpen,
    setFavoritesOpen,
    toggleFavorite,
    reorderFavorites,
    // Auth & Profile
    isAuthenticated,
    user,
    usersList,
    orders,
    isAuthModalOpen,
    setAuthModalOpen,
    isProfileModalOpen,
    setProfileModalOpen,
    authenticateWithPassword,
    quickSwitchPersona,
    logout,
    updateUserProfile,
    // Checkout
    isCheckoutModalOpen,
    setCheckoutModalOpen,
    placeOrderAtomic,
  } = useAppStore();

  // Local Login Form State (Phone Number is mandatory)
  const [loginPhone, setLoginPhone] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);

  // Local Checkout State + Idempotency Key & Mutex Lock
  const [checkoutAddress, setCheckoutAddress] = useState(
    user?.address || 'شارع التسعين الشمالي، التجمع الخامس، القاهرة'
  );
  const [checkoutPhone, setCheckoutPhone] = useState(
    user?.phone || '+20 100 842 9910'
  );
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'card' | 'instapay'>(
    'cod'
  );
  const [idempotencyKey, setIdempotencyKey] = useState('');
  const [isSubmittingOrder, setIsSubmittingOrder] = useState(false);

  // Generate a fresh Idempotency Key whenever the Checkout Modal opens
  useEffect(() => {
    if (isCheckoutModalOpen) {
      setIdempotencyKey(
        `idem-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
      );
      setIsSubmittingOrder(false);
      if (user?.address) setCheckoutAddress(user.address);
      if (user?.phone) setCheckoutPhone(user.phone);
    }
  }, [isCheckoutModalOpen, user]);

  // Cart Calculations
  const subtotal = cart.reduce(
    (acc, item) => acc + item.product.priceEGP * item.quantity,
    0
  );
  const hasVipDiscount =
    isAuthenticated &&
    (user?.role === 'vip' || user?.role === 'admin' || user?.role === 'manager');
  const vipDiscount = hasVipDiscount ? Math.round(subtotal * 0.1) : 0;
  const shipping = subtotal > 600 || subtotal === 0 ? 0 : 45;
  const finalTotal = subtotal - vipDiscount + shipping;

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    try {
      const res = await fetch('/api/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'login',
          phone: loginPhone,
          password: loginPassword,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.authenticated) {
        const msg =
          (lang === 'ar' ? data.messageAr : data.messageEn) ||
          'Authentication failed';
        setAuthError(msg);
        toast.error(msg);
        return;
      }
      useAppStore.getState().setAuthenticatedUser(data.user);
      toast.success(
        lang === 'ar'
          ? `مرحباً بك "${data.user.name}"!`
          : `Welcome back, ${data.user.name}!`
      );
    } catch {
      toast.error('Server connection error');
    }
  };

  const handleCheckoutSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0 || isSubmittingOrder) return;

    setIsSubmittingOrder(true);

    // Execute Atomic Checkout with Idempotency & OCC Stock Verification
    const result = placeOrderAtomic(
      checkoutAddress,
      paymentMethod,
      idempotencyKey
    );

    if (!result.success) {
      setIsSubmittingOrder(false);
      const errMsg =
        lang === 'ar' ? result.errorMessageAr : result.errorMessageEn;
      toast.error(errMsg || 'Checkout conflict occurred.');
      return;
    }

    setIsSubmittingOrder(false);
    setCheckoutModalOpen(false);
    setCartOpen(false);
    toast.success(
      lang === 'ar'
        ? `تم تأكيد طلبك الذري بنجاح رقم #${result.order?.id} (Idempotency Verified)!`
        : `Order #${result.order?.id} confirmed atomically (OCC & Idempotency Verified)!`
    );
  };

  return (
    <>
      {/* 1. PRODUCT QUICK VIEW MODAL */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div
            key="product-detail-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProduct(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 overflow-y-auto"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0, y: 16 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl rounded-2xl bg-[#14100C] border border-[#C8A464]/45 overflow-hidden shadow-2xl my-8"
            >
              <button
                onClick={() => setSelectedProduct(null)}
                aria-label="Close modal"
                className="absolute top-4 end-4 z-10 w-9 h-9 rounded-full bg-[#0A0806]/85 border border-[#C8A464]/40 text-[#F5EFE6] flex items-center justify-center hover:bg-[#C8A464] hover:text-[#0A0806] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-12">
                <div className="md:col-span-5 relative aspect-square md:aspect-auto bg-black">
                  <Image
                    src={selectedProduct.image}
                    alt={selectedProduct[lang].name}
                    fill
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>

                <div className="md:col-span-7 p-6 sm:p-8 space-y-5">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-1 rounded text-xs font-mono font-bold bg-[#C8A464]/20 text-[#E6C786]">
                      {selectedProduct.code}
                    </span>
                    <span className="text-xs text-[#D6C7B2] tabular-nums">
                      {selectedProduct.weightGrams}g • ★ {selectedProduct.rating}
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold text-[#F5EFE6]">
                    {selectedProduct[lang].name}
                  </h3>

                  <p className="text-sm text-[#D6C7B2] leading-relaxed">
                    {selectedProduct[lang].description}
                  </p>

                  {/* Ingredients Pills */}
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-[#C8A464] mb-2">
                      {lang === 'ar' ? 'المكونات الطبيعية:' : 'Natural Ingredients:'}
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedProduct[lang].ingredients.map((ing, i) => (
                        <span
                          key={i}
                          className="px-2.5 py-1 rounded-lg bg-[#1E1710] border border-[#C8A464]/25 text-xs text-[#F5EFE6]"
                        >
                          {ing}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Preparation Ritual */}
                  <div className="p-3.5 rounded-xl bg-[#0D0A07] border border-[#C8A464]/20">
                    <h4 className="text-xs font-bold text-[#E6C786] mb-1">
                      {lang === 'ar' ? 'طريقة التحضير المثالية:' : 'Traditional Preparation:'}
                    </h4>
                    <p className="text-xs text-[#D6C7B2] leading-relaxed">
                      {selectedProduct[lang].preparation}
                    </p>
                  </div>

                  <div className="pt-2 flex items-center justify-between gap-4">
                    <div className="tabular-nums">
                      <span className="text-2xl font-bold text-[#E6C786]">
                        {selectedProduct.priceEGP}
                      </span>{' '}
                      <span className="text-xs text-[#D6C7B2]">
                        {lang === 'ar' ? 'ج.م' : 'EGP'}
                      </span>
                    </div>

                    <button
                      onClick={() => {
                        const ok = addToCart(selectedProduct, 1);
                        if (ok) {
                          toast.success(
                            lang === 'ar'
                              ? `تمت إضافة "${selectedProduct.ar.name}" للسلة`
                              : `Added "${selectedProduct.en.name}" to Cart`
                          );
                          setSelectedProduct(null);
                        } else {
                          toast.error(
                            lang === 'ar'
                              ? 'الكمية المطلوبة تتجاوز المخزون المتاح حالياً'
                              : 'Requested quantity exceeds available warehouse stock'
                          );
                        }
                      }}
                      className="flex-1 py-3.5 px-6 rounded-xl bg-[#C8A464] text-[#0A0806] font-bold text-sm hover:bg-[#E6C786] transition-colors flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <ShoppingBag className="w-4 h-4" />
                      <span>
                        {lang === 'ar' ? 'إضافة إلى سلة التسوق' : 'Add to Shopping Cart'}
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. SHOPPING CART DRAWER */}
      <AnimatePresence>
        {isCartOpen && (
          <motion.div
            key="cart-drawer-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex justify-end"
          >
            <motion.aside
              initial={{ x: lang === 'ar' ? '-100%' : '100%' }}
              animate={{ x: 0 }}
              exit={{ x: lang === 'ar' ? '-100%' : '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 260 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md bg-[#120E0A] border-s border-[#C8A464]/30 h-full flex flex-col justify-between p-6 overflow-y-auto"
            >
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-[#C8A464]/20">
                  <div className="flex items-center gap-2.5">
                    <ShoppingBag className="w-5 h-5 text-[#C8A464]" />
                    <h3 className="text-lg font-bold text-[#F5EFE6]">
                      {lang === 'ar' ? 'سلة التسوق الملكية' : 'Your Apothecary Cart'}
                    </h3>
                  </div>
                  <button
                    onClick={() => setCartOpen(false)}
                    className="p-2 rounded-lg text-[#D6C7B2] hover:text-[#F5EFE6] cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {cart.length === 0 ? (
                  <div className="py-20 text-center space-y-3">
                    <ShoppingBag className="w-12 h-12 text-[#C8A464]/40 mx-auto" />
                    <p className="text-base font-bold text-[#F5EFE6]">
                      {lang === 'ar' ? 'سلة التسوق فارغة حالياً' : 'Your cart is currently empty'}
                    </p>
                    <p className="text-xs text-[#D6C7B2]">
                      {lang === 'ar'
                        ? 'أضف مغات الزعفران أو أعشاب الرشاقة للبدء.'
                        : 'Explore our Royal Zafran Moghat or Slimming Herbs to begin.'}
                    </p>
                  </div>
                ) : (
                  <div className="mt-4">
                    <p className="text-[11px] text-[#C8A464] mb-3 flex items-center gap-1.5">
                      <GripVertical className="w-3.5 h-3.5" />
                      {lang === 'ar'
                        ? 'يمكنك سحب المنتجات لإعادة ترتيب أولويات سلتك'
                        : 'Drag items up or down to reorder your cart'}
                    </p>

                    <Reorder.Group
                      axis="y"
                      values={cart}
                      onReorder={reorderCart}
                      className="space-y-3"
                    >
                      {cart.map((item) => {
                        const t = item.product[lang];
                        return (
                          <Reorder.Item
                            key={item.product.id}
                            value={item}
                            className="flex items-center gap-3 p-3 rounded-xl bg-[#1A140E] border border-[#C8A464]/25 cursor-grab active:cursor-grabbing"
                          >
                            <GripVertical className="w-4 h-4 text-[#C8A464]/60 shrink-0" />
                            <div className="relative w-14 h-14 rounded-lg overflow-hidden shrink-0 border border-[#C8A464]/30">
                              <Image
                                src={item.product.image}
                                alt={t.name}
                                fill
                                sizes="56px"
                                className="object-cover"
                              />
                            </div>
                            <div className="flex-1 min-w-0">
                              <h4 className="text-xs font-bold text-[#F5EFE6] truncate">
                                {t.name}
                              </h4>
                              <p className="text-xs text-[#E6C786] font-semibold tabular-nums mt-0.5">
                                {item.product.priceEGP * item.quantity}{' '}
                                {lang === 'ar' ? 'ج.م' : 'EGP'}
                              </p>
                              <div className="flex items-center gap-2 mt-2">
                                <button
                                  onClick={() =>
                                    updateQuantity(item.product.id, item.quantity - 1)
                                  }
                                  className="w-6 h-6 rounded bg-[#0C0907] border border-[#C8A464]/30 flex items-center justify-center text-xs text-[#F5EFE6] cursor-pointer"
                                >
                                  <Minus className="w-3 h-3" />
                                </button>
                                <span className="text-xs font-bold text-[#F5EFE6] tabular-nums">
                                  {item.quantity}
                                </span>
                                <button
                                  onClick={() =>
                                    updateQuantity(item.product.id, item.quantity + 1)
                                  }
                                  className="w-6 h-6 rounded bg-[#0C0907] border border-[#C8A464]/30 flex items-center justify-center text-xs text-[#F5EFE6] cursor-pointer"
                                >
                                  <Plus className="w-3 h-3" />
                                </button>
                              </div>
                            </div>
                            <button
                              onClick={() => removeFromCart(item.product.id)}
                              className="p-1.5 text-[#D6C7B2] hover:text-red-400 cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </Reorder.Item>
                        );
                      })}
                    </Reorder.Group>
                  </div>
                )}
              </div>

              {cart.length > 0 && (
                <div className="pt-4 border-t border-[#C8A464]/25 space-y-3">
                  {!hasVipDiscount && (
                    <div className="p-3 rounded-xl bg-[#1E1710] border border-[#C8A464]/40 flex items-center justify-between gap-2">
                      <span className="text-xs text-[#E6C786]">
                        {lang === 'ar'
                          ? 'سجّل دخولك كعضو VIP للحصول على خصم فوري 10%!'
                          : 'Sign in as VIP to unlock 10% instant discount!'}
                      </span>
                      <button
                        onClick={() => {
                          setCartOpen(false);
                          setAuthModalOpen(true);
                        }}
                        className="px-2.5 py-1 rounded bg-[#C8A464] text-[#0A0806] text-xs font-bold shrink-0 cursor-pointer"
                      >
                        {lang === 'ar' ? 'دخول' : 'Sign In'}
                      </button>
                    </div>
                  )}

                  <div className="space-y-1.5 text-xs text-[#D6C7B2] tabular-nums">
                    <div className="flex justify-between">
                      <span>{lang === 'ar' ? 'المجموع الفرعي:' : 'Subtotal:'}</span>
                      <span>
                        {subtotal} {lang === 'ar' ? 'ج.م' : 'EGP'}
                      </span>
                    </div>
                    {vipDiscount > 0 && (
                      <div className="flex justify-between text-emerald-400 font-semibold">
                        <span>
                          {lang === 'ar' ? 'خصم عضوية VIP (10%):' : 'VIP Member Discount (10%):'}
                        </span>
                        <span>
                          -{vipDiscount} {lang === 'ar' ? 'ج.م' : 'EGP'}
                        </span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span>{lang === 'ar' ? 'الشحن السريع:' : 'Express Delivery:'}</span>
                      <span>
                        {shipping === 0
                          ? lang === 'ar'
                            ? 'مجاني'
                            : 'FREE'
                          : `${shipping} EGP`}
                      </span>
                    </div>
                    <div className="flex justify-between text-base font-bold text-[#F5EFE6] pt-2 border-t border-[#C8A464]/15">
                      <span>{lang === 'ar' ? 'الإجمالي:' : 'Total:'}</span>
                      <span className="text-[#E6C786]">
                        {finalTotal} {lang === 'ar' ? 'ج.م' : 'EGP'}
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      setCartOpen(false);
                      setCheckoutModalOpen(true);
                    }}
                    className="w-full py-3.5 rounded-xl bg-[#C8A464] text-[#0A0806] font-bold text-sm hover:bg-[#E6C786] transition-colors cursor-pointer"
                  >
                    {lang === 'ar' ? 'المتابعة لإتمام الطلب الذري' : 'Proceed to Atomic Checkout'}
                  </button>
                </div>
              )}
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 3. FAVORITES DRAWER */}
      <AnimatePresence>
        {isFavoritesOpen && (
          <motion.div
            key="favorites-drawer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setFavoritesOpen(false)}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex justify-end"
          >
            <motion.aside
              initial={{ x: lang === 'ar' ? '-100%' : '100%' }}
              animate={{ x: 0 }}
              exit={{ x: lang === 'ar' ? '-100%' : '100%' }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md bg-[#120E0A] border-s border-[#C8A464]/30 h-full flex flex-col p-6 overflow-y-auto"
            >
              <div className="flex items-center justify-between pb-4 border-b border-[#C8A464]/20">
                <div className="flex items-center gap-2">
                  <Heart className="w-5 h-5 text-[#A62626] fill-[#A62626]" />
                  <h3 className="text-lg font-bold text-[#F5EFE6]">
                    {lang === 'ar' ? 'قائمة المفضلة' : 'Saved Favorites'}
                  </h3>
                </div>
                <button
                  onClick={() => setFavoritesOpen(false)}
                  className="p-2 text-[#D6C7B2] hover:text-[#F5EFE6] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {favorites.length === 0 ? (
                <div className="py-20 text-center space-y-3">
                  <Heart className="w-12 h-12 text-[#C8A464]/35 mx-auto" />
                  <p className="text-base font-bold text-[#F5EFE6]">
                    {lang === 'ar' ? 'لا توجد منتجات في المفضلة' : 'No saved favorites yet'}
                  </p>
                </div>
              ) : (
                <Reorder.Group
                  axis="y"
                  values={favorites}
                  onReorder={reorderFavorites}
                  className="space-y-3 mt-4"
                >
                  {favorites.map((fav) => {
                    const t = fav[lang];
                    return (
                      <Reorder.Item
                        key={fav.id}
                        value={fav}
                        className="flex items-center gap-3 p-3 rounded-xl bg-[#1A140E] border border-[#C8A464]/25 cursor-grab"
                      >
                        <GripVertical className="w-4 h-4 text-[#C8A464]/60" />
                        <div className="relative w-12 h-12 rounded-lg overflow-hidden shrink-0">
                          <Image
                            src={fav.image}
                            alt={t.name}
                            fill
                            sizes="48px"
                            className="object-cover"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="text-xs font-bold text-[#F5EFE6] truncate">
                            {t.name}
                          </h4>
                          <p className="text-xs text-[#C8A464] tabular-nums">
                            {fav.priceEGP} {lang === 'ar' ? 'ج.م' : 'EGP'}
                          </p>
                        </div>
                        <button
                          onClick={() => {
                            const ok = addToCart(fav, 1);
                            if (ok) {
                              toast.success(
                                lang === 'ar' ? 'أُضيف إلى السلة' : 'Moved to Cart'
                              );
                            } else {
                              toast.error(
                                lang === 'ar'
                                  ? 'نفد المخزون المتاح'
                                  : 'Out of available stock'
                              );
                            }
                          }}
                          className="px-3 py-1.5 rounded-lg bg-[#C8A464] text-[#0A0806] text-xs font-bold cursor-pointer"
                        >
                          {lang === 'ar' ? '+ للسلة' : '+ Cart'}
                        </button>
                        <button
                          onClick={() => toggleFavorite(fav)}
                          className="p-1.5 text-[#D6C7B2] hover:text-red-400 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </Reorder.Item>
                    );
                  })}
                </Reorder.Group>
              )}
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 4. RBAC AUTHENTICATION MODAL (With 4 Seeded Users & Role Verification) */}
      <AnimatePresence>
        {isAuthModalOpen && (
          <motion.div
            key="auth-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setAuthModalOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 overflow-y-auto"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-2xl bg-[#15100C] border border-[#C8A464]/50 p-6 sm:p-8 shadow-2xl relative my-8"
            >
              <button
                onClick={() => setAuthModalOpen(false)}
                className="absolute top-4 end-4 p-2 text-[#D6C7B2] hover:text-[#F5EFE6] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-3 mb-5">
                <div className="w-11 h-11 rounded-xl bg-[#C8A464]/20 border border-[#C8A464] flex items-center justify-center text-[#E6C786]">
                  <Crown className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[#F5EFE6]">
                    {lang === 'ar'
                      ? 'بوابة الدخول والصلاحيات (RBAC Authentication)'
                      : 'Role-Based Account Authentication'}
                  </h3>
                  <p className="text-xs text-[#C8A464]">
                    {lang === 'ar'
                      ? 'اختر أحد الحسابات المغذاة في قاعدة البيانات أو أدخل بياناتك'
                      : 'Select a seeded database persona below or sign in with credentials'}
                  </p>
                </div>
              </div>

              {/* Link to Full Customer Registration Page */}
              <div className="mb-5 p-3.5 rounded-xl bg-[#1A140E] border border-[#C8A464]/30 flex items-center justify-between gap-2 text-xs">
                <span className="text-[#D6C7B2]">
                  {lang === 'ar' ? 'ليس لديك حساب بعد؟' : "Don't have an account yet?"}
                </span>
                <Link
                  href="/auth"
                  onClick={() => setAuthModalOpen(false)}
                  className="text-[#E6C786] font-bold hover:underline"
                >
                  {lang === 'ar' ? 'إنشاء حساب جديد ←' : 'Create Account →'}
                </Link>
              </div>

              {authError && (
                <div className="mb-4 p-3 rounded-xl bg-red-950/60 border border-red-500/40 text-xs text-red-200">
                  {authError}
                </div>
              )}

              <form onSubmit={handleLoginSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-[#D6C7B2] mb-1.5">
                    {lang === 'ar' ? 'رقم الهاتف *' : 'Phone Number *'}
                  </label>
                  <input
                    type="tel"
                    required
                    dir="ltr"
                    value={loginPhone}
                    onChange={(e) => setLoginPhone(e.target.value)}
                    placeholder="+20 100 000 0000"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#0C0907] border border-[#C8A464]/35 text-sm text-[#F5EFE6] font-mono focus:outline-none focus:border-[#E6C786]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#D6C7B2] mb-1.5">
                    {lang === 'ar' ? 'كلمة المرور' : 'Password'}
                  </label>
                  <input
                    type="text"
                    required
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#0C0907] border border-[#C8A464]/35 text-sm text-[#F5EFE6] font-mono focus:outline-none focus:border-[#E6C786]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-[#C8A464] text-[#0A0806] font-bold text-sm hover:bg-[#E6C786] transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Lock className="w-4 h-4" />
                  <span>
                    {lang === 'ar'
                      ? 'تسجيل الدخول وتطبيق الصلاحيات'
                      : 'Sign In & Apply Role Permissions'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    quickSwitchPersona('guest');
                  }}
                  className="w-full py-2.5 rounded-xl border border-[#C8A464]/25 text-xs text-[#D6C7B2] hover:text-[#F5EFE6] cursor-pointer"
                >
                  {lang === 'ar' ? 'المتابعة كزائر (Guest)' : 'Continue Browsing as Guest'}
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 5. USER PROFILE & ORDER HISTORY MODAL */}
      <AnimatePresence>
        {isProfileModalOpen && user && (
          <motion.div
            key="profile-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setProfileModalOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 overflow-y-auto"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl rounded-2xl bg-[#14100C] border border-[#C8A464]/45 p-6 sm:p-8 shadow-2xl relative my-8"
            >
              <button
                onClick={() => setProfileModalOpen(false)}
                className="absolute top-4 end-4 p-2 text-[#D6C7B2] hover:text-[#F5EFE6] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Profile Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#C8A464]/20">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-[#C8A464] text-[#0A0806] flex items-center justify-center font-bold text-xl">
                    {user.role === 'admin' || user.role === 'manager' ? (
                      <Shield className="w-7 h-7" />
                    ) : (
                      <Crown className="w-7 h-7" />
                    )}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-[#C8A464]/20 text-[#E6C786] text-[11px] font-semibold">
                        {user.tier}
                      </span>
                      <span className="px-2 py-0.5 rounded bg-[#0C0907] border border-[#C8A464]/30 text-[10px] font-mono uppercase text-[#C8A464]">
                        ROLE: {user.role}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-[#F5EFE6] mt-1">{user.name}</h3>
                    <p className="text-xs text-[#D6C7B2]">{user.email}</p>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-[#1D160F] border border-[#C8A464]/35 text-center tabular-nums">
                  <span className="block text-xs text-[#D6C7B2]">
                    {lang === 'ar' ? 'نقاط الولاء الذهبية' : 'Golden Loyalty Points'}
                  </span>
                  <span className="text-xl font-bold text-[#E6C786]">
                    {user.points} {lang === 'ar' ? 'نقطة' : 'pts'}
                  </span>
                </div>
              </div>

              {/* Admin Quick Access Banner if user is Admin or Manager */}
              {(user.role === 'admin' || user.role === 'manager') && (
                <div className="my-4 p-4 rounded-xl bg-[#1C160F] border border-[#C8A464]/45 flex items-center justify-between gap-3">
                  <div className="text-xs">
                    <p className="font-bold text-[#E6C786]">
                      {lang === 'ar'
                        ? 'حسابك يمتلك صلاحية الوصول للوحة الإدارة'
                        : 'Your account has Executive Admin Console privileges'}
                    </p>
                    <p className="text-[#D6C7B2]">
                      {lang === 'ar'
                        ? 'يمكنك إدارة المخزون والطلبات والمستخدمين والفروع.'
                        : 'Manage inventory, orders, users, and branch settings.'}
                    </p>
                  </div>
                  <Link
                    href="/admin"
                    onClick={() => setProfileModalOpen(false)}
                    className="px-4 py-2 rounded-xl bg-[#C8A464] text-[#0A0806] font-bold text-xs flex items-center gap-1.5 shrink-0"
                  >
                    <LayoutDashboard className="w-3.5 h-3.5" />
                    <span>{lang === 'ar' ? 'لوحة الإدارة' : 'Open Admin'}</span>
                  </Link>
                </div>
              )}

              {/* Editable Delivery Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-5 border-b border-[#C8A464]/20">
                <div>
                  <label className="block text-xs text-[#C8A464] mb-1 flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5" />
                    {lang === 'ar' ? 'رقم الهاتف:' : 'Phone Number:'}
                  </label>
                  <input
                    type="text"
                    value={user.phone}
                    onChange={(e) => updateUserProfile({ phone: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg bg-[#0C0907] border border-[#C8A464]/30 text-xs text-[#F5EFE6]"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#C8A464] mb-1 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5" />
                    {lang === 'ar' ? 'عنوان التوصيل المعتمد:' : 'Default Delivery Address:'}
                  </label>
                  <input
                    type="text"
                    value={user.address}
                    onChange={(e) => updateUserProfile({ address: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg bg-[#0C0907] border border-[#C8A464]/30 text-xs text-[#F5EFE6]"
                  />
                </div>
              </div>

              {/* Recent Orders */}
              <div className="py-5">
                <h4 className="text-sm font-bold text-[#F5EFE6] mb-3 flex items-center gap-2">
                  <PackageCheck className="w-4 h-4 text-[#C8A464]" />
                  <span>{lang === 'ar' ? 'سجل طلباتك' : 'Your Order History'}</span>
                </h4>
                <div className="space-y-2.5 max-h-48 overflow-y-auto">
                  {orders.map((ord) => (
                    <div
                      key={ord.id}
                      className="flex items-center justify-between p-3 rounded-xl bg-[#1B150E] border border-[#C8A464]/20 text-xs tabular-nums"
                    >
                      <div>
                        <span className="font-mono font-bold text-[#E6C786]">
                          #{ord.id}
                        </span>
                        <span className="text-[#D6C7B2] mx-2">• {ord.date}</span>
                        <p className="text-[11px] text-[#D6C7B2]/80 mt-0.5">
                          {ord.address}
                        </p>
                      </div>
                      <div className="text-end">
                        <span className="font-bold text-[#F5EFE6] block">
                          {ord.totalEGP} {lang === 'ar' ? 'ج.م' : 'EGP'}
                        </span>
                        <span className="px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 text-[10px]">
                          {ord.status === 'delivered'
                            ? lang === 'ar'
                              ? 'تم التوصيل'
                              : 'Delivered'
                            : lang === 'ar'
                            ? 'قيد التجهيز'
                            : 'Processing'}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Switch Back to Guest Mode */}
              <div className="pt-3 flex items-center justify-between">
                <button
                  onClick={() => {
                    logout();
                    toast(
                      lang === 'ar'
                        ? 'تم تسجيل الخروج والعودة لوضع الزائر'
                        : 'Signed out. Switched back to Guest mode.'
                    );
                  }}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-red-900/50 bg-red-950/30 text-xs text-red-300 hover:bg-red-900/50 transition-colors cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                  <span>
                    {lang === 'ar'
                      ? 'تسجيل الخروج (وضع الزائر)'
                      : 'Sign Out (Guest State)'}
                  </span>
                </button>

                <button
                  onClick={() => {
                    toast.success(
                      lang === 'ar' ? 'تم حفظ بيانات الملف الشخصي' : 'Profile changes saved'
                    );
                    setProfileModalOpen(false);
                  }}
                  className="px-6 py-2.5 rounded-xl bg-[#C8A464] text-[#0A0806] font-bold text-xs cursor-pointer"
                >
                  {lang === 'ar' ? 'حفظ وإغلاق' : 'Save & Close'}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 6. ATOMIC & IDEMPOTENT CHECKOUT MODAL */}
      <AnimatePresence>
        {isCheckoutModalOpen && (
          <motion.div
            key="checkout-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCheckoutModalOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 overflow-y-auto"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-2xl bg-[#15100C] border border-[#C8A464]/50 p-6 sm:p-8 shadow-2xl relative my-8"
            >
              <button
                onClick={() => setCheckoutModalOpen(false)}
                className="absolute top-4 end-4 p-2 text-[#D6C7B2] hover:text-[#F5EFE6] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <h3 className="text-xl font-bold text-[#F5EFE6] mb-1">
                {lang === 'ar'
                  ? 'إتمام الطلب الذري — العربية للمغات'
                  : 'Atomic Checkout — Arabian Moghat'}
              </h3>
              <p className="text-xs text-[#C8A464] mb-4">
                {hasVipDiscount
                  ? lang === 'ar'
                    ? 'توصيل VIP سريع مع خصم العضوية 10% وحماية ضد تضارب المخزون'
                    : 'VIP Priority Dispatch with 10% Member Savings & OCC Stock Lock'
                  : lang === 'ar'
                  ? 'الطلب كزائر — محمي بمفتاح Idempotency لمنع تكرار الخصم'
                  : 'Guest Checkout — Protected by Idempotency & OCC Stock Guard'}
              </p>

              {/* Idempotency Token Badge */}
              <div className="mb-4 px-3 py-2 rounded-xl bg-[#0C0907] border border-[#C8A464]/25 flex items-center justify-between text-[11px] font-mono text-[#D6C7B2]">
                <span>Idempotency-Key:</span>
                <span className="text-[#E6C786]">{idempotencyKey}</span>
              </div>

              <form onSubmit={handleCheckoutSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs text-[#D6C7B2] mb-1">
                    {lang === 'ar' ? 'عنوان التوصيل بالتفصيل' : 'Full Delivery Address'}
                  </label>
                  <input
                    type="text"
                    required
                    value={checkoutAddress}
                    onChange={(e) => setCheckoutAddress(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#0C0907] border border-[#C8A464]/35 text-sm text-[#F5EFE6]"
                  />
                </div>

                <div>
                  <label className="block text-xs text-[#D6C7B2] mb-1">
                    {lang === 'ar' ? 'رقم الموبايل للتواصل' : 'Mobile Phone Number'}
                  </label>
                  <input
                    type="tel"
                    required
                    value={checkoutPhone}
                    onChange={(e) => setCheckoutPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#0C0907] border border-[#C8A464]/35 text-sm text-[#F5EFE6]"
                  />
                </div>

                <div>
                  <label className="block text-xs text-[#D6C7B2] mb-2">
                    {lang === 'ar' ? 'وسيلة الدفع المفضلة' : 'Payment Method'}
                  </label>
                  <div className="grid grid-cols-3 gap-2.5 text-xs">
                    {[
                      {
                        id: 'cod',
                        ar: 'الدفع عند الاستلام',
                        en: 'Cash on Delivery',
                        icon: Truck,
                      },
                      {
                        id: 'instapay',
                        ar: 'إنستا باي / محفظة',
                        en: 'InstaPay / Wallet',
                        icon: Wallet,
                      },
                      {
                        id: 'card',
                        ar: 'بطاقة بنكية',
                        en: 'Credit Card',
                        icon: CreditCard,
                      },
                    ].map((pm) => {
                      const Icon = pm.icon;
                      const active = paymentMethod === pm.id;
                      return (
                        <button
                          key={pm.id}
                          type="button"
                          onClick={() =>
                            setPaymentMethod(pm.id as 'cod' | 'card' | 'instapay')
                          }
                          className={`p-3 rounded-xl border flex flex-col items-center gap-1.5 text-center cursor-pointer transition-all ${
                            active
                              ? 'bg-[#C8A464]/20 border-[#E6C786] text-[#F5EFE6] font-bold'
                              : 'bg-[#0C0907] border-[#C8A464]/25 text-[#D6C7B2]'
                          }`}
                        >
                          <Icon className="w-4 h-4 text-[#C8A464]" />
                          <span>{lang === 'ar' ? pm.ar : pm.en}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-[#0C0907] border border-[#C8A464]/25 space-y-1.5 text-xs tabular-nums">
                  <div className="flex justify-between text-[#D6C7B2]">
                    <span>{lang === 'ar' ? 'عدد المنتجات:' : 'Items:'}</span>
                    <span>{cart.reduce((a, b) => a + b.quantity, 0)}</span>
                  </div>
                  {vipDiscount > 0 && (
                    <div className="flex justify-between text-emerald-400">
                      <span>{lang === 'ar' ? 'خصم VIP:' : 'VIP Discount:'}</span>
                      <span>
                        -{vipDiscount} {lang === 'ar' ? 'ج.م' : 'EGP'}
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between text-base font-bold text-[#E6C786] pt-1 border-t border-[#C8A464]/15">
                    <span>{lang === 'ar' ? 'المبلغ المطلوب:' : 'Total Due:'}</span>
                    <span>
                      {finalTotal} {lang === 'ar' ? 'ج.م' : 'EGP'}
                    </span>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmittingOrder}
                  className="w-full py-3.5 rounded-xl bg-[#C8A464] text-[#0A0806] font-bold text-sm hover:bg-[#E6C786] disabled:opacity-50 transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>
                    {isSubmittingOrder
                      ? lang === 'ar'
                        ? 'جاري التحقق من المخزون...'
                        : 'Verifying Atomic Stock...'
                      : lang === 'ar'
                      ? `تأكيد الطلب الآن (${finalTotal} ج.م)`
                      : `Confirm Order (${finalTotal} EGP)`}
                  </span>
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
