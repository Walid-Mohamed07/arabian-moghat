'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Toaster } from 'sonner';
import {
  LayoutDashboard,
  Package,
  Users,
  MapPin,
  Server,
  Shield,
  ShoppingBag,
  AlertTriangle,
  Palette,
} from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import { Navbar } from '@/components/Navbar';
import { AllModalsAndDrawers } from '@/components/AllModalsAndDrawers';

const ADMIN_ROUTES = [
  {
    href: '/admin',
    ar: 'التحليلات والطلبات',
    en: 'Analytics & Orders',
    icon: LayoutDashboard,
    exact: true,
  },
  {
    href: '/admin/cms',
    ar: 'المظهر والألوان والخطوط (CMS)',
    en: 'Appearance & Fonts CMS',
    icon: Palette,
    exact: false,
  },
  {
    href: '/admin/inventory',
    ar: 'إدارة المنتجات والمخزون',
    en: 'Inventory & Products',
    icon: Package,
    exact: false,
  },
  {
    href: '/admin/users',
    ar: 'المستخدمون والصلاحيات',
    en: 'Users & Roles (RBAC)',
    icon: Users,
    exact: false,
  },
  {
    href: '/admin/contact-cms',
    ar: 'إدارة التواصل والفروع',
    en: 'Contact & Branches CMS',
    icon: MapPin,
    exact: false,
  },
  {
    href: '/admin/architecture',
    ar: 'تصميم النظام وقاعدة البيانات',
    en: 'System Design & DB Schema',
    icon: Server,
    exact: false,
  },
];

export function AdminShell({ children }: { children: React.ReactNode }) {
  const {
    lang,
    theme,
    user,
    products,
    orders,
    setAuthenticatedUser,
  } = useAppStore();

  const pathname = usePathname();
  const router = useRouter();

  // Server proxy (src/proxy.ts) already redirects unauthorized requests at the HTTP edge.
  // Always keep {children} mounted in the layout JSX tree so Next.js 16 Instant Navigation
  // validation never drops the child segment (/admin/users, /admin/inventory, etc.).
  useEffect(() => {
    let active = true;
    fetch('/api/auth', { method: 'GET' })
      .then((res) => res.json())
      .then((data) => {
        if (!active) return;
        if (
          data &&
          data.authenticated &&
          data.user &&
          (data.user.role === 'admin' || data.user.role === 'manager')
        ) {
          setAuthenticatedUser(data.user);
        } else {
          router.replace('/');
        }
      })
      .catch(() => {});

    return () => {
      active = false;
    };
  }, [router, setAuthenticatedUser]);

  const lowStockCount = products.filter((p) => p.stockCount <= 15).length;
  const pendingOrdersCount = orders.filter((o) => o.status === 'processing').length;

  return (
    <div
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
      className="min-h-screen flex flex-col bg-[#0A0806] text-[#F5EFE6]"
    >
      <Toaster
        position={lang === 'ar' ? 'bottom-left' : 'bottom-right'}
        theme={theme}
        toastOptions={{
          style: {
            background: '#17120D',
            border: '1px solid rgba(200, 164, 100, 0.45)',
            color: '#F5EFE6',
          },
        }}
      />

      <Navbar />

      <main className="flex-1 py-10 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Executive Admin Header Card */}
          <div className="p-6 sm:p-8 rounded-3xl bg-[#14100C] border border-[#C8A464]/35 shadow-xl flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#C8A464]/15 text-[#E6C786] text-xs font-bold">
                  <Shield className="w-3.5 h-3.5" />
                  <span>
                    {user?.role === 'manager'
                      ? lang === 'ar'
                        ? 'صلاحية فرع: مدير فرع (BRANCH MANAGER)'
                        : 'SCOPED ACCESS: BRANCH MANAGER'
                      : lang === 'ar'
                      ? 'صلاحية كاملة: مدير النظام (SYSTEM ADMIN)'
                      : 'FULL ACCESS: SYSTEM ADMIN'}
                  </span>
                </span>
                {user?.phone && (
                  <span className="text-xs text-[#D6C7B2] font-mono" dir="ltr">
                    {user.phone}
                  </span>
                )}
              </div>

              <h1 className="text-2xl sm:text-4xl font-bold text-[#F5EFE6] tracking-tight">
                {lang === 'ar'
                  ? 'مركز الإدارة والتحكم — العربية للمغات'
                  : 'Arabian Moghat — Executive Back-Office'}
              </h1>

              <p className="text-xs sm:text-sm text-[#D6C7B2] max-w-2xl leading-relaxed">
                {lang === 'ar'
                  ? 'كل قسم يعمل على مسار مستقل (App Router) مع تصفح فوري (Instant Navigation)، وحماية ضد تضارب المخزون (OCC) وتزامن مع PostgreSQL.'
                  : 'Each module runs on its own dedicated Next.js App Router path with Instant Navigation, Optimistic Concurrency Control (OCC), and PostgreSQL sync.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              {lowStockCount > 0 && (
                <Link
                  href="/admin/inventory"
                  className="px-4 py-2.5 rounded-xl bg-amber-950/60 border border-amber-500/40 text-amber-300 text-xs font-semibold flex items-center gap-2"
                >
                  <AlertTriangle className="w-4 h-4" />
                  <span>
                    {lang === 'ar'
                      ? `${lowStockCount} تنبيهات مخزون`
                      : `${lowStockCount} Low Stock`}
                  </span>
                </Link>
              )}

              <Link
                href="/shop"
                className="px-4 py-2.5 rounded-xl bg-[#1C160F] border border-[#C8A464]/35 text-xs font-semibold text-[#E6C786] hover:border-[#E6C786] flex items-center gap-2 transition-colors"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>
                  {lang === 'ar' ? 'معاينة المتجر (/shop)' : 'Preview Shop'}
                </span>
              </Link>

              <Link
                href="/#contact-us"
                className="px-4 py-2.5 rounded-xl bg-[#C8A464] text-[#0A0806] text-xs font-bold hover:bg-[#E6C786] flex items-center gap-2 transition-colors"
              >
                <MapPin className="w-4 h-4" />
                <span>
                  {lang === 'ar' ? 'معاينة الفروع' : 'Live #contact-us'}
                </span>
              </Link>
            </div>
          </div>

          {/* App Router Sub-Navigation Bar */}
          <nav
            aria-label="Admin Modules"
            className="p-2 rounded-2xl bg-[#14100C] border border-[#C8A464]/25 flex items-center gap-2 overflow-x-auto no-scrollbar"
          >
            {ADMIN_ROUTES.map((route) => {
              const Icon = route.icon;
              const isActive = route.exact
                ? pathname === route.href
                : pathname.startsWith(route.href);

              return (
                <Link
                  key={route.href}
                  href={route.href}
                  className={`px-5 py-3 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap flex items-center gap-2.5 transition-all ${
                    isActive
                      ? 'bg-[#C8A464] text-[#0A0806] shadow-md'
                      : 'text-[#D6C7B2] hover:bg-[#1C160F] hover:text-[#F5EFE6]'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{lang === 'ar' ? route.ar : route.en}</span>
                  {route.href === '/admin' && pendingOrdersCount > 0 && (
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-mono tabular-nums ${
                        isActive
                          ? 'bg-[#0A0806] text-[#E6C786]'
                          : 'bg-[#C8A464]/20 text-[#E6C786]'
                      }`}
                    >
                      {pendingOrdersCount}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Active Route Page Content (Always rendered for Next.js 16 Instant Navigation) */}
          <div className="pt-2">{children}</div>
        </div>
      </main>

      <AllModalsAndDrawers />
    </div>
  );
}
