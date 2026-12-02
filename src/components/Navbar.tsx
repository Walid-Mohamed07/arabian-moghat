'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShoppingBag,
  Heart,
  Globe,
  Crown,
  Menu,
  X,
  LogIn,
  Store,
  PhoneCall,
  Sun,
  Moon,
  LayoutDashboard,
  Shield,
  Package,
  Users,
  MapPin,
  Server,
  AlertTriangle,
  Download,
  Palette,
} from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import { toast } from 'sonner';

export function Navbar() {
  const {
    lang,
    toggleLang,
    theme,
    toggleTheme,
    cart,
    favorites,
    isAuthenticated,
    user,
    products,
    orders,
    setCartOpen,
    setFavoritesOpen,
    setAuthModalOpen,
    setProfileModalOpen,
  } = useAppStore();

  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const totalCartItems = cart.reduce((acc, item) => acc + item.quantity, 0);
  const isStaff =
    isAuthenticated && (user?.role === 'admin' || user?.role === 'manager');
  const isInsideAdminRoute = pathname.startsWith('/admin');
  const lowStockCount = products.filter((p) => p.stockCount <= 15).length;
  const pendingOrdersCount = orders.filter((o) => o.status === 'processing').length;

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0C0907]/95 backdrop-blur-md border-b border-[#C8A464]/25 shadow-[0_10px_30px_rgba(0,0,0,0.5)]'
          : 'bg-transparent border-b border-transparent shadow-none'
      }`}
    >
      {/* PERSONALIZED EXECUTIVE TOP BAR: Only shown when logged in as System Admin or Branch Manager */}
      {isStaff && (
        <div className="bg-[#17120D] border-b border-[#C8A464]/25 py-1.5 px-4 sm:px-6 lg:px-8 text-[11px]">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#C8A464] text-[#0A0806] font-bold">
                <Shield className="w-3 h-3" />
                <span>
                  {user?.role === 'admin'
                    ? lang === 'ar'
                      ? 'وضع مدير النظام'
                      : 'ADMIN MODE'
                    : lang === 'ar'
                    ? 'وضع مدير الفرع'
                    : 'MANAGER MODE'}
                </span>
              </span>
              <span className="hidden sm:inline text-[#D6C7B2]">
                {lang === 'ar'
                  ? `الطلبات قيد التجهيز: ${pendingOrdersCount} • تنبيهات المخزون: ${lowStockCount}`
                  : `Pending Orders: ${pendingOrdersCount} • Low-Stock SKUs: ${lowStockCount}`}
              </span>
            </div>

            <div className="flex items-center gap-3">
              {isInsideAdminRoute ? (
                <Link
                  href="/shop"
                  className="text-[#E6C786] hover:underline font-semibold flex items-center gap-1"
                >
                  <Store className="w-3 h-3" />
                  <span>
                    {lang === 'ar'
                      ? 'الانتقال لواجهة المتجر (/shop)'
                      : 'Switch to Storefront (/shop)'}
                  </span>
                </Link>
              ) : (
                <Link
                  href="/admin"
                  className="text-[#E6C786] hover:underline font-semibold flex items-center gap-1"
                >
                  <LayoutDashboard className="w-3 h-3" />
                  <span>
                    {lang === 'ar'
                      ? 'فتح لوحة تحكم الإدارة (/admin)'
                      : 'Open Admin Console (/admin)'}
                  </span>
                </Link>
              )}
            </div>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between gap-3">
        {/* Brand Logo & Bilingual Identity (Always visible on Mobile & Desktop) */}
        <Link
          href="/"
          onClick={() => setMobileMenuOpen(false)}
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

        {/* PERSONALIZED DESKTOP NAVIGATION: Adapts to Admin Console vs. Customer Storefront */}
        {isStaff && isInsideAdminRoute ? (
          <nav className="hidden md:flex items-center gap-4 lg:gap-5 text-xs font-medium text-[#D6C7B2]">
            <Link
              href="/admin"
              className={`hover:text-[#E6C786] transition-colors py-1 flex items-center gap-1.5 ${
                pathname === '/admin' ? 'text-[#E6C786] font-bold' : ''
              }`}
            >
              <LayoutDashboard className="w-3.5 h-3.5 text-[#C8A464]" />
              <span>{lang === 'ar' ? 'التحليلات' : 'Analytics'}</span>
            </Link>
            <Link
              href="/admin/cms"
              className={`hover:text-[#E6C786] transition-colors py-1 flex items-center gap-1.5 ${
                pathname.startsWith('/admin/cms')
                  ? 'text-[#E6C786] font-bold'
                  : ''
              }`}
            >
              <Palette className="w-3.5 h-3.5 text-[#C8A464]" />
              <span>{lang === 'ar' ? 'المظهر والخطوط' : 'Appearance CMS'}</span>
            </Link>
            <Link
              href="/admin/inventory"
              className={`hover:text-[#E6C786] transition-colors py-1 flex items-center gap-1.5 ${
                pathname.startsWith('/admin/inventory')
                  ? 'text-[#E6C786] font-bold'
                  : ''
              }`}
            >
              <Package className="w-3.5 h-3.5 text-[#C8A464]" />
              <span>{lang === 'ar' ? 'المخزون' : 'Inventory'}</span>
              {lowStockCount > 0 && (
                <span className="px-1.5 py-0.2 rounded-full bg-amber-500/20 text-amber-300 text-[10px] font-mono">
                  {lowStockCount}
                </span>
              )}
            </Link>
            <Link
              href="/admin/users"
              className={`hover:text-[#E6C786] transition-colors py-1 flex items-center gap-1.5 ${
                pathname.startsWith('/admin/users')
                  ? 'text-[#E6C786] font-bold'
                  : ''
              }`}
            >
              <Users className="w-3.5 h-3.5 text-[#C8A464]" />
              <span>{lang === 'ar' ? 'المستخدمون' : 'Users & Roles'}</span>
            </Link>
            <Link
              href="/admin/contact-cms"
              className={`hover:text-[#E6C786] transition-colors py-1 flex items-center gap-1.5 ${
                pathname.startsWith('/admin/contact-cms')
                  ? 'text-[#E6C786] font-bold'
                  : ''
              }`}
            >
              <MapPin className="w-3.5 h-3.5 text-[#C8A464]" />
              <span>{lang === 'ar' ? 'الفروع والتواصل' : 'Branches CMS'}</span>
            </Link>
            <Link
              href="/admin/architecture"
              className={`hover:text-[#E6C786] transition-colors py-1 flex items-center gap-1.5 ${
                pathname.startsWith('/admin/architecture')
                  ? 'text-[#E6C786] font-bold'
                  : ''
              }`}
            >
              <Server className="w-3.5 h-3.5 text-[#C8A464]" />
              <span>{lang === 'ar' ? 'بنية النظام' : 'System Design'}</span>
            </Link>
          </nav>
        ) : (
          <nav className="hidden md:flex items-center gap-5 lg:gap-6 text-xs lg:text-sm font-medium text-[#D6C7B2]">
            <Link
              href="/"
              className={`hover:text-[#E6C786] transition-colors py-1 ${
                pathname === '/' ? 'text-[#E6C786] font-semibold' : ''
              }`}
            >
              {lang === 'ar' ? 'الرئيسية' : 'Home'}
            </Link>
            <Link
              href="/shop"
              className={`hover:text-[#E6C786] transition-colors py-1 flex items-center gap-1.5 ${
                pathname === '/shop' ? 'text-[#E6C786] font-semibold' : ''
              }`}
            >
              <Store className="w-3.5 h-3.5 text-[#C8A464]" />
              <span>{lang === 'ar' ? 'المتجر' : 'Apothecary Shop'}</span>
            </Link>
            <Link
              href="/#gift-box-builder"
              className="hover:text-[#E6C786] transition-colors py-1 flex items-center gap-1"
            >
              <Crown className="w-3.5 h-3.5 text-[#C8A464]" />
              <span>{lang === 'ar' ? 'صندوق الضيافة' : 'Gift Box'}</span>
            </Link>
            <Link
              href="/#our-stores"
              className="hover:text-[#E6C786] transition-colors py-1"
            >
              {lang === 'ar' ? 'فروعنا' : 'Our Stores'}
            </Link>
            <Link
              href="/#contact-us"
              className="hover:text-[#E6C786] transition-colors py-1"
            >
              {lang === 'ar' ? 'تواصل معنا' : 'Contact Us'}
            </Link>
            {isStaff && (
              <Link
                href="/admin"
                className="px-2.5 py-1 rounded-lg bg-[#1E1710] border border-[#C8A464]/50 text-[#E6C786] hover:bg-[#C8A464] hover:text-[#0A0806] transition-colors flex items-center gap-1 text-xs font-bold"
              >
                <LayoutDashboard className="w-3.5 h-3.5" />
                <span>{lang === 'ar' ? 'لوحة الإدارة' : 'Admin Console'}</span>
              </Link>
            )}
          </nav>
        )}

        {/* Desktop Compact Action Buttons (Hidden on Mobile — moved inside mobile sandwich menu) */}
        <div className="hidden md:flex items-center gap-1.5">
          {/* Compact PWA Install App Trigger */}
          <button
            onClick={() => {
              window.dispatchEvent(new CustomEvent('open-pwa-install'));
            }}
            title={
              lang === 'ar'
                ? 'تثبيت تطبيق العربية للمغات على جهازك (PWA)'
                : 'Install Arabian Moghat App (PWA)'
            }
            className="h-8 px-2.5 rounded-lg text-[11px] font-semibold border border-[#C8A464]/30 bg-[#16120E] text-[#E6C786] hover:bg-[#C8A464] hover:text-[#0A0806] transition-colors flex items-center gap-1 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span className="hidden xl:inline">
              {lang === 'ar' ? 'تثبيت التطبيق' : 'Install App'}
            </span>
          </button>

          {/* Compact Light / Dark Theme Icon Switcher */}
          <button
            onClick={() => {
              toggleTheme();
              toast.success(
                theme === 'dark'
                  ? lang === 'ar'
                    ? 'تم التبديل إلى الوضع النهاري (Light Mode)'
                    : 'Switched to Royal Alabaster Light Mode'
                  : lang === 'ar'
                  ? 'تم التبديل إلى الوضع الليلي (Dark Mode)'
                  : 'Switched to Obsidian Gold Dark Mode'
              );
            }}
            aria-label="Toggle Light/Dark Theme"
            className="h-8 w-8 rounded-lg border border-[#C8A464]/30 bg-[#16120E] text-[#E6C786] hover:bg-[#C8A464] hover:text-[#0A0806] transition-colors flex items-center justify-center cursor-pointer"
          >
            {theme === 'dark' ? (
              <Sun className="w-3.5 h-3.5" />
            ) : (
              <Moon className="w-3.5 h-3.5" />
            )}
          </button>

          {/* Compact Language Button */}
          <button
            onClick={() => {
              toggleLang();
              toast.success(
                lang === 'ar'
                  ? 'Switched to English (LTR)'
                  : 'تم التبديل إلى اللغة العربية (RTL)'
              );
            }}
            aria-label="Toggle language"
            className="h-8 px-2.5 rounded-lg text-[11px] font-semibold border border-[#C8A464]/30 bg-[#16120E] text-[#E6C786] hover:bg-[#C8A464] hover:text-[#0A0806] transition-colors flex items-center gap-1 cursor-pointer"
          >
            <Globe className="w-3.5 h-3.5" />
            <span>{lang === 'ar' ? 'EN' : 'عربي'}</span>
          </button>

          {/* Personalized Profile / Auth Button */}
          {isAuthenticated && user ? (
            <button
              onClick={() => setProfileModalOpen(true)}
              className="h-8 px-2.5 rounded-lg text-[11px] font-medium bg-[#1E1710] border border-[#C8A464]/60 text-[#E6C786] hover:bg-[#2A2016] transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              {isStaff ? (
                <Shield className="w-3.5 h-3.5 text-[#C8A464] shrink-0" />
              ) : (
                <Crown className="w-3.5 h-3.5 text-[#C8A464] shrink-0" />
              )}
              <span className="max-w-[85px] truncate">
                {user.name.split('/')[0].trim()}
              </span>
              <span className="px-1.5 py-0.2 rounded bg-[#C8A464]/20 text-[9px] font-mono uppercase text-[#E6C786]">
                {user.role}
              </span>
            </button>
          ) : (
            <Link
              href="/auth"
              className="h-8 px-2.5 rounded-lg text-[11px] font-medium bg-[#16120E] border border-[#C8A464]/30 text-[#D6C7B2] hover:border-[#C8A464] hover:text-[#F5EFE6] transition-colors flex items-center gap-1"
            >
              <LogIn className="w-3.5 h-3.5 text-[#C8A464]" />
              <span>{lang === 'ar' ? 'دخول / تسجيل' : 'Sign In'}</span>
            </Link>
          )}

          {/* Compact Favorites Trigger */}
          <button
            onClick={() => setFavoritesOpen(true)}
            aria-label={lang === 'ar' ? 'المفضلة' : 'Favorites'}
            className="relative h-8 w-8 rounded-lg bg-[#16120E] border border-[#C8A464]/30 text-[#F5EFE6] hover:border-[#C8A464] transition-colors flex items-center justify-center cursor-pointer"
          >
            <Heart
              className={`w-3.5 h-3.5 ${
                favorites.length > 0 ? 'fill-[#A62626] text-[#A62626]' : 'text-[#C8A464]'
              }`}
            />
            {favorites.length > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#8B1E1E] text-white text-[9px] font-bold flex items-center justify-center tabular-nums">
                {favorites.length}
              </span>
            )}
          </button>

          {/* Compact Cart Trigger */}
          <button
            onClick={() => setCartOpen(true)}
            aria-label={lang === 'ar' ? 'سلة التسوق' : 'Shopping Cart'}
            className="h-8 px-2.5 rounded-lg bg-[#C8A464] text-[#0A0806] font-bold text-[11px] hover:bg-[#E6C786] transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>{lang === 'ar' ? 'السلة' : 'Cart'}</span>
            <span className="px-1.5 py-0.2 rounded-full bg-[#0A0806] text-[#E6C786] text-[10px] font-bold tabular-nums">
              {totalCartItems}
            </span>
          </button>
        </div>

        {/* Mobile View: ONLY Logo and Sandwich Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle Menu"
          aria-expanded={mobileMenuOpen}
          className="md:hidden relative p-2 rounded-lg border border-[#C8A464]/35 bg-[#16120E] text-[#E6C786] hover:border-[#E6C786] transition-colors cursor-pointer"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          {(totalCartItems > 0 || favorites.length > 0) && !mobileMenuOpen && (
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-[#C8A464]" />
          )}
        </button>
      </div>

      {/* Mobile Sandwich Menu Drawer (Personalized for Staff vs. Customer) */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#120E0A] border-b border-[#C8A464]/30 overflow-hidden"
          >
            <div className="px-4 pt-3 pb-5 space-y-4">
              {/* Storefront Navigation Links */}
              <div className="space-y-1 text-sm">
                <Link
                  href="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-2.5 px-3 rounded-lg text-[#F5EFE6] hover:bg-[#1C150E]"
                >
                  {lang === 'ar' ? 'الرئيسية — رحلة الأصالة' : 'Home — Our Heritage'}
                </Link>
                <Link
                  href="/shop"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between py-2.5 px-3 rounded-lg text-[#E6C786] font-semibold bg-[#1A140D]"
                >
                  <span className="flex items-center gap-2">
                    <Store className="w-4 h-4 text-[#C8A464]" />
                    {lang === 'ar' ? 'المتجر والمنتجات' : 'Apothecary Shop'}
                  </span>
                </Link>
                <Link
                  href="/#gift-box-builder"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-2.5 px-3 rounded-lg text-[#F5EFE6] hover:bg-[#1C150E]"
                >
                  {lang === 'ar'
                    ? 'صندوق الضيافة الملكي (سحب وإفلات)'
                    : 'Custom Gift Box Builder'}
                </Link>
                <Link
                  href="/#our-stores"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-2.5 px-3 rounded-lg text-[#F5EFE6] hover:bg-[#1C150E]"
                >
                  {lang === 'ar' ? 'فروعنا ومواقعنا' : 'Our Stores'}
                </Link>
                <Link
                  href="/#contact-us"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-2 py-2.5 px-3 rounded-lg text-[#F5EFE6] hover:bg-[#1C150E]"
                >
                  <PhoneCall className="w-4 h-4 text-[#C8A464]" />
                  <span>{lang === 'ar' ? 'تواصل معنا' : 'Contact Us'}</span>
                </Link>

                {/* Personalized Admin Console Routes in Mobile Drawer when Staff is logged in */}
                {isStaff && (
                  <div className="pt-2 mt-2 border-t border-[#C8A464]/20 space-y-1">
                    <p className="px-3 py-1 text-[11px] font-bold uppercase text-[#C8A464]">
                      {lang === 'ar' ? 'مسارات لوحة الإدارة' : 'Executive Admin Routes'}
                    </p>
                    <Link
                      href="/admin"
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center gap-2 py-2 px-3 rounded-lg text-[#E6C786] hover:bg-[#1C150E]"
                    >
                      <LayoutDashboard className="w-4 h-4 text-[#C8A464]" />
                      <span>{lang === 'ar' ? 'التحليلات والطلبات' : 'Analytics & Orders'}</span>
                    </Link>
                    <Link
                      href="/admin/cms"
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center gap-2 py-2 px-3 rounded-lg text-[#E6C786] hover:bg-[#1C150E]"
                    >
                      <Palette className="w-4 h-4 text-[#C8A464]" />
                      <span>{lang === 'ar' ? 'المظهر والألوان والخطوط (CMS)' : 'Appearance & Fonts CMS'}</span>
                    </Link>
                    <Link
                      href="/admin/inventory"
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center gap-2 py-2 px-3 rounded-lg text-[#E6C786] hover:bg-[#1C150E]"
                    >
                      <Package className="w-4 h-4 text-[#C8A464]" />
                      <span>{lang === 'ar' ? 'إدارة المخزون' : 'Inventory System'}</span>
                    </Link>
                    <Link
                      href="/admin/users"
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center gap-2 py-2 px-3 rounded-lg text-[#E6C786] hover:bg-[#1C150E]"
                    >
                      <Users className="w-4 h-4 text-[#C8A464]" />
                      <span>{lang === 'ar' ? 'المستخدمون والأدوار' : 'Users & Roles'}</span>
                    </Link>
                    <Link
                      href="/admin/contact-cms"
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center gap-2 py-2 px-3 rounded-lg text-[#E6C786] hover:bg-[#1C150E]"
                    >
                      <MapPin className="w-4 h-4 text-[#C8A464]" />
                      <span>{lang === 'ar' ? 'إدارة الفروع والتواصل' : 'Branches CMS'}</span>
                    </Link>
                  </div>
                )}
              </div>

              {/* Compact Action Controls inside Mobile Sandwich Menu */}
              <div className="pt-3 border-t border-[#C8A464]/20 grid grid-cols-2 gap-2.5">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setCartOpen(true);
                  }}
                  className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-[#C8A464] text-[#0A0806] font-bold text-xs cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>
                    {lang === 'ar' ? 'السلة' : 'Cart'} ({totalCartItems})
                  </span>
                </button>

                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setFavoritesOpen(true);
                  }}
                  className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-[#1A140E] border border-[#C8A464]/35 text-[#F5EFE6] font-semibold text-xs cursor-pointer"
                >
                  <Heart
                    className={`w-4 h-4 ${
                      favorites.length > 0
                        ? 'fill-[#A62626] text-[#A62626]'
                        : 'text-[#C8A464]'
                    }`}
                  />
                  <span>
                    {lang === 'ar' ? 'المفضلة' : 'Favorites'} ({favorites.length})
                  </span>
                </button>

                {isAuthenticated && user ? (
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      setProfileModalOpen(true);
                    }}
                    className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-[#1E1710] border border-[#C8A464]/60 text-[#E6C786] font-semibold text-xs cursor-pointer"
                  >
                    <Crown className="w-3.5 h-3.5 text-[#C8A464]" />
                    <span className="truncate">{user.name.split('/')[0].trim()}</span>
                  </button>
                ) : (
                  <Link
                    href="/auth"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-[#16120E] border border-[#C8A464]/35 text-[#D6C7B2] font-semibold text-xs"
                  >
                    <LogIn className="w-3.5 h-3.5 text-[#C8A464]" />
                    <span>{lang === 'ar' ? 'تسجيل دخول' : 'Sign In'}</span>
                  </Link>
                )}

                <button
                  onClick={() => {
                    toggleLang();
                    setMobileMenuOpen(false);
                  }}
                  className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-[#16120E] border border-[#C8A464]/35 text-[#E6C786] font-semibold text-xs cursor-pointer"
                >
                  <Globe className="w-3.5 h-3.5" />
                  <span>{lang === 'ar' ? 'English (LTR)' : 'العربية (RTL)'}</span>
                </button>

                <button
                  onClick={() => {
                    toggleTheme();
                    setMobileMenuOpen(false);
                  }}
                  className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-[#16120E] border border-[#C8A464]/35 text-[#E6C786] font-semibold text-xs cursor-pointer"
                >
                  {theme === 'dark' ? (
                    <>
                      <Sun className="w-4 h-4 text-[#C8A464]" />
                      <span>
                        {lang === 'ar' ? 'الوضع النهاري' : 'Light Mode'}
                      </span>
                    </>
                  ) : (
                    <>
                      <Moon className="w-4 h-4 text-[#C8A464]" />
                      <span>
                        {lang === 'ar' ? 'الوضع الليلي' : 'Dark Mode'}
                      </span>
                    </>
                  )}
                </button>

                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    window.dispatchEvent(new CustomEvent('open-pwa-install'));
                  }}
                  className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-[#16120E] border border-[#C8A464]/35 text-[#E6C786] font-semibold text-xs cursor-pointer"
                >
                  <Download className="w-4 h-4 text-[#C8A464]" />
                  <span>{lang === 'ar' ? 'تثبيت التطبيق' : 'Install App'}</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
