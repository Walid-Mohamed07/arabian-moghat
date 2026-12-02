'use client';

import React, { useState } from 'react';
import { toast } from 'sonner';
import {
  Database,
  GitBranch,
  Zap,
  ShieldCheck,
  RefreshCw,
  CheckCircle2,
  XCircle,
  Layers,
} from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';

export function SystemArchitecturePanel() {
  const {
    lang,
    products,
    simulateConcurrentOrderRace,
    resetDatabaseToSeed,
  } = useAppStore();

  const [selectedRaceProductId, setSelectedRaceProductId] = useState(
    products[0]?.id || 'zafran-moghat-01'
  );
  const [raceOutput, setRaceOutput] = useState<{
    threadA: string;
    threadB: string;
  } | null>(null);

  const targetProd =
    products.find((p) => p.id === selectedRaceProductId) || products[0];

  const handleRunRaceSimulation = () => {
    if (!targetProd) return;
    const result = simulateConcurrentOrderRace(targetProd.id);
    setRaceOutput(result);
    toast.success(
      lang === 'ar'
        ? 'تم تنفيذ محاكاة التزاحم المتزامن (OCC Race Condition) ومنع البيع بالسالب!'
        : 'Executed Concurrent OCC Race Simulation — Overselling blocked!'
    );
  };

  return (
    <div className="space-y-8">
      {/* 1. Interactive Concurrency & Race Condition Simulator */}
      <div className="p-6 sm:p-8 rounded-2xl bg-[#14100C] border border-[#C8A464]/40 space-y-6 shadow-xl">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[#C8A464]/20 pb-5">
          <div className="space-y-1.5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#C8A464]/15 text-[#E6C786] text-xs font-bold">
              <Zap className="w-3.5 h-3.5" />
              <span>
                {lang === 'ar'
                  ? 'هندسة النظم: معالجة التزاحم (Race Conditions & OCC)'
                  : 'SYSTEM DESIGN: CONCURRENCY, IDEMPOTENCY & RACE CONDITION ENGINE'}
              </span>
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-[#F5EFE6]">
              {lang === 'ar'
                ? 'محاكي التزاحم المتزامن على المخزون (Optimistic Concurrency Control)'
                : 'Live Inventory Race Condition & OCC Version Simulator'}
            </h2>
            <p className="text-xs sm:text-sm text-[#D6C7B2] max-w-3xl leading-relaxed">
              {lang === 'ar'
                ? 'ماذا يحدث عندما يحاول عميلان شراء آخر عبوة مغات زعفران في نفس اللحظة (نفس الـ Millisecond)؟ يعتمد النظام على رقم إصدار السجل (version) في جدول المنتجات: العميل الأول ينجح ويرفع الإصدار إلى (v+1)، بينما يُرفض الطلب المتزامن الثاني (409 Conflict) لمنع البيع بالسالب.'
                : 'What happens when Buyer A and Buyer B click "Confirm Order" for the last remaining units at the exact same millisecond? Both threads read version=V. Thread A commits and increments version to V+1. Thread B fails the atomic WHERE version=V check (409 Conflict), preventing negative stock.'}
            </p>
          </div>

          <button
            onClick={() => {
              resetDatabaseToSeed();
              setRaceOutput(null);
              toast.success(
                lang === 'ar'
                  ? 'تمت إعادة ضبط قاعدة البيانات والمخزون إلى القيم الأولية (Seed Data)!'
                  : 'Reset database state to initial seeded values!'
              );
            }}
            className="px-4 py-3 rounded-xl bg-[#1C160F] border border-[#C8A464]/35 text-xs font-semibold text-[#E6C786] hover:border-[#E6C786] flex items-center gap-2 self-start cursor-pointer shrink-0"
          >
            <RefreshCw className="w-4 h-4" />
            <span>
              {lang === 'ar' ? 'إعادة ضبط البيانات (Re-Seed DB)' : 'Re-Seed Database'}
            </span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-5 space-y-4">
            <div>
              <label className="block text-xs font-medium text-[#D6C7B2] mb-2">
                {lang === 'ar'
                  ? 'اختر المنتج لاختبار طلبين متزامنين عليه:'
                  : 'Select Product SKU to test parallel checkout threads:'}
              </label>
              <select
                value={selectedRaceProductId}
                onChange={(e) => setSelectedRaceProductId(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-[#0C0907] border border-[#C8A464]/35 text-xs font-semibold text-[#F5EFE6]"
              >
                {products.slice(0, 6).map((p) => (
                  <option key={p.id} value={p.id}>
                    [{p.code}] {p[lang].name} — Stock: {p.stockCount} (v{p.version})
                  </option>
                ))}
              </select>
            </div>

            {targetProd && (
              <div className="p-4 rounded-xl bg-[#1A140E] border border-[#C8A464]/25 flex items-center justify-between text-xs font-mono">
                <span>SKU: {targetProd.code}</span>
                <span className="text-[#E6C786]">
                  Stock: {targetProd.stockCount} units
                </span>
                <span className="px-2 py-0.5 rounded bg-[#0C0907] text-[#C8A464]">
                  OCC v{targetProd.version}
                </span>
              </div>
            )}

            <button
              onClick={handleRunRaceSimulation}
              className="w-full py-3.5 px-5 rounded-xl bg-[#C8A464] text-[#0A0806] font-bold text-xs sm:text-sm hover:bg-[#E6C786] transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <Zap className="w-4 h-4" />
              <span>
                {lang === 'ar'
                  ? 'تشغيل محاكاة طلبين متزامنين في نفس اللحظة'
                  : 'Fire 2 Parallel Checkout Threads (Race Test)'}
              </span>
            </button>
          </div>

          <div className="lg:col-span-7">
            {raceOutput ? (
              <div className="space-y-3 text-xs font-mono">
                <div className="p-4 rounded-xl bg-emerald-950/40 border border-emerald-500/40 text-emerald-200 flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-emerald-300 mb-1">
                      THREAD A (Winner — Atomic SQL UPDATE Committed)
                    </p>
                    <p>{raceOutput.threadA}</p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-amber-950/40 border border-amber-500/40 text-amber-200 flex items-start gap-3">
                  <XCircle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-amber-300 mb-1">
                      THREAD B (Blocked by OCC Version Mismatch — Zero Overselling)
                    </p>
                    <p>{raceOutput.threadB}</p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="p-6 rounded-xl bg-[#0D0A07] border border-[#C8A464]/20 text-xs font-mono text-[#D6C7B2] space-y-2">
                <p className="text-[#E6C786] font-bold">
                  -- Atomic PostgreSQL Query Executed on Checkout:
                </p>
                <p>UPDATE &quot;Product&quot;</p>
                <p>
                  SET &quot;stockCount&quot; = &quot;stockCount&quot; - $qty,
                  &quot;version&quot; = &quot;version&quot; + 1
                </p>
                <p>
                  WHERE &quot;id&quot; = $productId AND &quot;stockCount&quot; &gt;= $qty
                  AND &quot;version&quot; = $expectedVersion;
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 2. Database Schema & Indexing Matrix + Dual Git Origin Config */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 p-6 sm:p-8 rounded-2xl bg-[#14100C] border border-[#C8A464]/35 space-y-5 shadow-lg">
          <div className="flex items-center gap-2.5">
            <Database className="w-5 h-5 text-[#C8A464]" />
            <h2 className="text-lg font-bold text-[#F5EFE6]">
              {lang === 'ar'
                ? 'جداول قاعدة البيانات والفهارس (PostgreSQL Tables & B-Tree Indexes)'
                : 'PostgreSQL Schema Tables & Indexing Strategy (prisma/schema.prisma)'}
            </h2>
          </div>

          <div className="space-y-3.5 text-xs">
            {[
              {
                table: 'User',
                fields: 'id, email (@unique), passwordHash, role (RBAC Enum), tier, points, active',
                indexes: '@@index([email]) • @@index([role, active]) • @@index([joinedDate(sort: Desc)])',
              },
              {
                table: 'Product',
                fields: 'id, code (@unique), category, priceEGP, stockCount, reservedStock, version (OCC)',
                indexes:
                  '@@index([category, inStock]) • @@index([isFeatured, priceEGP]) • @@index([stockCount])',
              },
              {
                table: 'Order & OrderItem',
                fields: 'id, orderCode (@unique), idempotencyKey (@unique), totalEGP, status, unitPriceEGP',
                indexes:
                  '@@index([userId, createdAt(sort: Desc)]) • @@index([status, createdAt(sort: Desc)])',
              },
              {
                table: 'InventoryAuditLog',
                fields: 'id, productId, previousStock, newStock, version, reason, actorEmail',
                indexes: '@@index([productId, createdAt(sort: Desc)])',
              },
            ].map((tbl) => (
              <div
                key={tbl.table}
                className="p-4 rounded-xl bg-[#1A140E] border border-[#C8A464]/25 space-y-1.5"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono font-bold text-sm text-[#E6C786]">
                    TABLE: {tbl.table}
                  </span>
                  <span className="px-2 py-0.5 rounded bg-[#0C0907] text-[#C8A464] font-mono text-[10px] flex items-center gap-1">
                    <Layers className="w-3 h-3" />
                    Indexed
                  </span>
                </div>
                <p className="text-[#F5EFE6] font-mono text-[11px]">{tbl.fields}</p>
                <p className="text-[#C8A464] font-mono text-[11px]">{tbl.indexes}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 p-6 sm:p-8 rounded-2xl bg-[#14100C] border border-[#C8A464]/35 space-y-5 shadow-lg">
          <div className="flex items-center gap-2.5">
            <GitBranch className="w-5 h-5 text-[#C8A464]" />
            <h2 className="text-lg font-bold text-[#F5EFE6]">
              {lang === 'ar'
                ? 'مستودعا Git (.env) وضمانات منطق التجارة الإلكترونية'
                : 'Dual Git Origins & E-Commerce Safeguards'}
            </h2>
          </div>

          <div className="space-y-3.5 text-xs text-[#D6C7B2] leading-relaxed">
            <div className="p-4 rounded-xl bg-[#1A140E] border border-[#C8A464]/25 space-y-1">
              <p className="font-bold text-[#E6C786] flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#C8A464]" />
                <span>1. Idempotency Key Protection</span>
              </p>
              <p>
                {lang === 'ar'
                  ? 'كل عملية إتمام طلب تولد مفتاح Idempotency فريد لمنع تكرار الطلب عند الضغط المزدوج أو ضعف الشبكة.'
                  : 'Every checkout generates a unique idempotencyKey so double-clicks or network retries never duplicate orders.'}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#1A140E] border border-[#C8A464]/25 space-y-1">
              <p className="font-bold text-[#E6C786] flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#C8A464]" />
                <span>2. OrderItem Price Snapshotting</span>
              </p>
              <p>
                {lang === 'ar'
                  ? 'يتم حفظ سعر العبوة وقت الشراء داخل (unitPriceEGP) حتى لا تتأثر الفواتير القديمة عند تغيير الأسعار لاحقاً.'
                  : 'Order items snapshot unitPriceEGP at purchase time so future admin price changes never corrupt historical revenue.'}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#0C0907] border border-[#C8A464]/25 font-mono text-[11px] text-[#E6C786] space-y-1">
              <p className="text-[#D6C7B2]"># Dual Git Remotes Ready:</p>
              <p>• .env.development → Testing Origin (Neon dev branch)</p>
              <p>• .env.production  → Production Live (Neon main pooled)</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
