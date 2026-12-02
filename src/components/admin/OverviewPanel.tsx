'use client';

import React from 'react';
import Link from 'next/link';
import { toast } from 'sonner';
import {
  DollarSign,
  TrendingUp,
  Package,
  Users,
  AlertTriangle,
  ArrowUpRight,
  Clock,
  CheckCircle2,
  Truck,
} from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';

export function OverviewPanel() {
  const {
    lang,
    products,
    usersList,
    contactSettings,
    orders,
    updateOrderStatus,
    inventoryLogs,
  } = useAppStore();

  const totalRevenueEGP = orders.reduce((acc, o) => acc + o.totalEGP, 0);
  const totalStockUnits = products.reduce((acc, p) => acc + p.stockCount, 0);
  const totalInventoryValueEGP = products.reduce(
    (acc, p) => acc + p.priceEGP * p.stockCount,
    0
  );
  const lowStockProducts = products.filter((p) => p.stockCount <= 15);

  const categoryCounts = {
    moghat: products.filter((p) => p.category === 'moghat').length,
    slimming: products.filter((p) => p.category === 'slimming').length,
    drinks: products.filter((p) => p.category === 'drinks').length,
    bundles: products.filter((p) => p.category === 'bundles').length,
  };

  return (
    <div className="space-y-8">
      {/* 4 KPI Metric Cards with Balanced Padding & Spacing */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="p-6 rounded-2xl bg-[#14100C] border border-[#C8A464]/30 space-y-3 shadow-lg">
          <div className="flex items-center justify-between text-xs font-medium text-[#D6C7B2]">
            <span>{lang === 'ar' ? 'إجمالي إيرادات الطلبات' : 'Total Order Revenue'}</span>
            <div className="w-9 h-9 rounded-xl bg-[#C8A464]/15 flex items-center justify-center text-[#C8A464]">
              <DollarSign className="w-4 h-4" />
            </div>
          </div>
          <p className="text-3xl font-bold text-[#E6C786] tabular-nums">
            {totalRevenueEGP.toLocaleString()}{' '}
            <span className="text-sm font-normal text-[#D6C7B2]">
              {lang === 'ar' ? 'ج.م' : 'EGP'}
            </span>
          </p>
          <p className="text-xs text-emerald-400 flex items-center gap-1.5 pt-1">
            <TrendingUp className="w-4 h-4" />
            <span>
              {lang === 'ar'
                ? `عبر ${orders.length} طلبات مؤكدة`
                : `Across ${orders.length} verified orders`}
            </span>
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-[#14100C] border border-[#C8A464]/30 space-y-3 shadow-lg">
          <div className="flex items-center justify-between text-xs font-medium text-[#D6C7B2]">
            <span>
              {lang === 'ar' ? 'القيمة السوقية للمخزون' : 'Total Inventory Valuation'}
            </span>
            <div className="w-9 h-9 rounded-xl bg-[#C8A464]/15 flex items-center justify-center text-[#C8A464]">
              <Package className="w-4 h-4" />
            </div>
          </div>
          <p className="text-3xl font-bold text-[#F5EFE6] tabular-nums">
            {totalInventoryValueEGP.toLocaleString()}{' '}
            <span className="text-sm font-normal text-[#D6C7B2]">
              {lang === 'ar' ? 'ج.م' : 'EGP'}
            </span>
          </p>
          <div className="flex items-center justify-between text-xs text-[#D6C7B2] pt-1 tabular-nums">
            <span>
              {products.length} {lang === 'ar' ? 'صنف' : 'SKUs'} • {totalStockUnits}{' '}
              {lang === 'ar' ? 'عبوة' : 'units'}
            </span>
            <Link
              href="/admin/inventory"
              className="text-[#E6C786] hover:underline flex items-center gap-0.5"
            >
              <span>{lang === 'ar' ? 'إدارة' : 'Manage'}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-[#14100C] border border-[#C8A464]/30 space-y-3 shadow-lg">
          <div className="flex items-center justify-between text-xs font-medium text-[#D6C7B2]">
            <span>
              {lang === 'ar' ? 'المستخدمون والصلاحيات' : 'Seeded Users & Roles'}
            </span>
            <div className="w-9 h-9 rounded-xl bg-[#C8A464]/15 flex items-center justify-center text-[#C8A464]">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <p className="text-3xl font-bold text-[#F5EFE6] tabular-nums">
            {usersList.length}
          </p>
          <div className="flex items-center justify-between text-xs text-[#C8A464] pt-1">
            <span>
              {lang === 'ar'
                ? 'مدير نظام • مدير فرع • VIP'
                : 'Admin, Manager, VIP & Customer'}
            </span>
            <Link
              href="/admin/users"
              className="text-[#E6C786] hover:underline flex items-center gap-0.5"
            >
              <span>{lang === 'ar' ? 'الأدوار' : 'Roles'}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-[#14100C] border border-[#C8A464]/30 space-y-3 shadow-lg">
          <div className="flex items-center justify-between text-xs font-medium text-[#D6C7B2]">
            <span>
              {lang === 'ar' ? 'تنبيهات المخزون والفروع' : 'Low Stock & Store Branches'}
            </span>
            <div className="w-9 h-9 rounded-xl bg-amber-500/15 flex items-center justify-center text-amber-400">
              <AlertTriangle className="w-4 h-4" />
            </div>
          </div>
          <p className="text-3xl font-bold text-amber-400 tabular-nums">
            {lowStockProducts.length}{' '}
            <span className="text-xs font-normal text-[#D6C7B2]">
              {lang === 'ar' ? 'أصناف تحت الحد الأدنى' : 'low-stock SKUs'}
            </span>
          </p>
          <div className="flex items-center justify-between text-xs text-[#D6C7B2] pt-1">
            <span>
              {contactSettings.branches.length}{' '}
              {lang === 'ar' ? 'فروع نشطة' : 'active branches'}
            </span>
            <Link
              href="/admin/contact-cms"
              className="text-[#E6C786] hover:underline flex items-center gap-0.5"
            >
              <span>{lang === 'ar' ? 'الفروع' : 'Branches'}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Category Distribution & Live Orders Dispatch Table */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Category Performance Breakdown */}
        <div className="lg:col-span-5 p-6 sm:p-8 rounded-2xl bg-[#14100C] border border-[#C8A464]/30 space-y-6 shadow-lg">
          <div>
            <h2 className="text-lg font-bold text-[#F5EFE6]">
              {lang === 'ar'
                ? 'توزيع المنتجات حسب الفئة'
                : 'Catalog Distribution by Category'}
            </h2>
            <p className="text-xs text-[#D6C7B2] mt-1">
              {lang === 'ar'
                ? 'نسبة الأصناف النشطة في كل قسم داخل متجر العربية للمغات'
                : 'Breakdown of active SKUs across the 4 primary product lines'}
            </p>
          </div>

          <div className="space-y-5">
            {[
              {
                labelAr: 'المغات الملكي بالزعفران',
                labelEn: 'Royal Moghat Blends',
                count: categoryCounts.moghat,
                color: '#8B1E1E',
              },
              {
                labelAr: 'أعشاب وشاي التخسيس (73 / 25 / 99)',
                labelEn: 'Slimming & Detox (73 / 25 / 99)',
                count: categoryCounts.slimming,
                color: '#3C6E8F',
              },
              {
                labelAr: 'سوبيا 99 والمشروبات الفرعونية',
                labelEn: 'Sobya 99 & Pharaonic Drinks',
                count: categoryCounts.drinks,
                color: '#C8A464',
              },
              {
                labelAr: 'باقات التوفيروصناديق الضيافة',
                labelEn: 'Value & Hospitality Bundles',
                count: categoryCounts.bundles,
                color: '#6E3E29',
              },
            ].map((row, idx) => {
              const pct = Math.round(
                (row.count / Math.max(1, products.length)) * 100
              );
              return (
                <div key={idx} className="space-y-2">
                  <div className="flex justify-between text-xs sm:text-sm">
                    <span className="font-semibold text-[#F5EFE6]">
                      {lang === 'ar' ? row.labelAr : row.labelEn}
                    </span>
                    <span className="text-[#C8A464] font-mono tabular-nums">
                      {row.count} SKUs ({pct}%)
                    </span>
                  </div>
                  <div className="h-3 w-full rounded-full bg-[#0C0907] overflow-hidden border border-[#C8A464]/20">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${pct}%`,
                        backgroundColor: row.color,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Live Orders Control Table */}
        <div className="lg:col-span-7 p-6 sm:p-8 rounded-2xl bg-[#14100C] border border-[#C8A464]/30 space-y-6 shadow-lg">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-bold text-[#F5EFE6]">
                {lang === 'ar'
                  ? 'إدارة الطلبات وحالة الشحن (Idempotent Orders)'
                  : 'Customer Orders & Dispatch Queue'}
              </h2>
              <p className="text-xs text-[#D6C7B2] mt-1">
                {lang === 'ar'
                  ? 'كل طلب محمي بمفتاح Idempotency لمنع تكرار الخصم من المخزون.'
                  : 'Every order is guarded by an Idempotency Key and atomic stock deduction.'}
              </p>
            </div>
            <span className="px-3 py-1.5 rounded-xl bg-[#1C160F] border border-[#C8A464]/30 text-xs font-bold text-[#E6C786] tabular-nums self-start sm:self-auto">
              {orders.length} {lang === 'ar' ? 'طلبات' : 'Total Orders'}
            </span>
          </div>

          <div className="space-y-4 max-h-[380px] overflow-y-auto pe-1">
            {orders.map((ord) => (
              <div
                key={ord.id}
                className="p-5 rounded-2xl bg-[#1A140E] border border-[#C8A464]/25 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="px-2.5 py-0.5 rounded-md bg-[#C8A464]/20 font-mono font-bold text-xs text-[#E6C786]">
                      #{ord.id}
                    </span>
                    <span className="text-sm font-bold text-[#F5EFE6]">
                      {ord.customerName}
                    </span>
                    <span className="text-xs text-[#D6C7B2] tabular-nums">
                      • {ord.date}
                    </span>
                  </div>
                  <p className="text-xs text-[#D6C7B2] leading-relaxed">
                    {ord.address}
                  </p>
                  <p className="text-[11px] font-mono text-[#C8A464]/80">
                    Idempotency: {ord.idempotencyKey}
                  </p>
                </div>

                <div className="flex items-center gap-3 self-end sm:self-center shrink-0">
                  <div className="text-end tabular-nums">
                    <span className="text-base font-bold text-[#E6C786] block">
                      {ord.totalEGP} {lang === 'ar' ? 'ج.م' : 'EGP'}
                    </span>
                    <span className="text-[10px] uppercase text-[#D6C7B2]">
                      {ord.paymentMethod}
                    </span>
                  </div>

                  <select
                    aria-label="Order status"
                    value={ord.status}
                    onChange={(e) => {
                      updateOrderStatus(
                        ord.id,
                        e.target.value as 'processing' | 'shipped' | 'delivered'
                      );
                      toast.success(
                        lang === 'ar'
                          ? `تم تحديث حالة الطلب #${ord.id}`
                          : `Updated order #${ord.id} status`
                      );
                    }}
                    className="px-3.5 py-2.5 rounded-xl bg-[#0C0907] border border-[#C8A464]/35 text-xs font-semibold text-[#F5EFE6] cursor-pointer"
                  >
                    <option value="processing">
                      {lang === 'ar' ? 'قيد التجهيز' : 'Processing'}
                    </option>
                    <option value="shipped">
                      {lang === 'ar' ? 'خرج للتوصيل' : 'Shipped'}
                    </option>
                    <option value="delivered">
                      {lang === 'ar' ? 'تم التسليم' : 'Delivered'}
                    </option>
                  </select>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Atomic Inventory Audit Trail */}
      <div className="p-6 sm:p-8 rounded-2xl bg-[#14100C] border border-[#C8A464]/30 space-y-5 shadow-lg">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-bold text-[#F5EFE6] flex items-center gap-2">
              <Clock className="w-5 h-5 text-[#C8A464]" />
              <span>
                {lang === 'ar'
                  ? 'سجل حركات المخزون الذري (OCC Audit Log)'
                  : 'Atomic Inventory Mutation & OCC Version Audit Log'}
              </span>
            </h2>
            <p className="text-xs text-[#D6C7B2] mt-1">
              {lang === 'ar'
                ? 'يتتبع كل عملية خصم أو إضافة للمخزون مع رقم الإصدار (version) لمنع تضارب البيانات (Race Conditions).'
                : 'Tracks every stock change and Optimistic Concurrency Control (OCC) version increment.'}
            </p>
          </div>
          <Link
            href="/admin/architecture"
            className="text-xs font-bold text-[#E6C786] hover:underline flex items-center gap-1 self-start sm:self-auto"
          >
            <span>
              {lang === 'ar'
                ? 'اختبار محاكاة التضارب (Race Simulator)'
                : 'Run Race Condition Simulator'}
            </span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {inventoryLogs.slice(0, 6).map((log) => (
            <div
              key={log.id}
              className="p-4 rounded-xl bg-[#1A140E] border border-[#C8A464]/20 flex items-center justify-between gap-4 text-xs"
            >
              <div className="space-y-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-[#C8A464]/15 text-[#E6C786] font-mono font-bold">
                    {log.productCode}
                  </span>
                  <span className="px-2 py-0.5 rounded bg-[#0C0907] text-[#C8A464] font-mono">
                    v{log.version}
                  </span>
                  <span className="text-[11px] text-[#D6C7B2] tabular-nums">
                    {log.timestamp}
                  </span>
                </div>
                <p className="text-[#F5EFE6] font-medium truncate">{log.reason}</p>
                <p className="text-[11px] text-[#D6C7B2] font-mono">
                  Actor: {log.actorEmail}
                </p>
              </div>

              <div className="text-end font-mono tabular-nums shrink-0">
                <span className="text-[#D6C7B2] line-through block text-[11px]">
                  {log.previousStock}
                </span>
                <span className="text-sm font-bold text-[#E6C786]">
                  → {log.newStock}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
