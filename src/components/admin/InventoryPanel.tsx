'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { toast } from 'sonner';
import {
  Plus,
  Trash2,
  Edit3,
  CheckCircle2,
  X,
  Search,
  Layers,
} from 'lucide-react';
import { useAppStore, InventoryProduct } from '@/store/useAppStore';
import { ProductCategory } from '@/data/products';

export function InventoryPanel() {
  const {
    lang,
    products,
    addProduct,
    updateProduct,
    deleteProduct,
  } = useAppStore();

  const [searchQuery, setSearchQuery] = useState('');
  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [showAddProductModal, setShowAddProductModal] = useState(false);

  // Add Product Form State
  const [newProdCode, setNewProdCode] = useState('MOGHAT-SP');
  const [newProdCategory, setNewProdCategory] = useState<ProductCategory>('moghat');
  const [newProdNameAr, setNewProdNameAr] = useState('');
  const [newProdNameEn, setNewProdNameEn] = useState('');
  const [newProdPrice, setNewProdPrice] = useState(390);
  const [newProdWeight, setNewProdWeight] = useState(500);
  const [newProdStock, setNewProdStock] = useState(40);
  const [newProdImage, setNewProdImage] = useState('/images/brand/zafran-moghat.jpg');

  const filteredProducts = products.filter((p) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      p.code.toLowerCase().includes(q) ||
      p.ar.name.toLowerCase().includes(q) ||
      p.en.name.toLowerCase().includes(q)
    );
  });

  const handleCreateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    const created: InventoryProduct = {
      id: `custom-prod-${Date.now()}`,
      code: newProdCode.toUpperCase(),
      category: newProdCategory,
      image: newProdImage,
      accentColor: '#C8A464',
      badgeColor: '#8B1E1E',
      priceEGP: Number(newProdPrice),
      weightGrams: Number(newProdWeight),
      stockCount: Number(newProdStock),
      reservedStock: 0,
      version: 1,
      inStock: Number(newProdStock) > 0,
      rating: 5.0,
      reviewsCount: 1,
      isFeatured: true,
      ar: {
        name: newProdNameAr || 'منتج جديد من العربية للمغات',
        subtitle: 'بريميوم كواليتي — تحضير وتعبئة العربية للمغات',
        description: 'منتج مضاف عبر لوحة تحكم الإدارة بجودة العربية للمغات المعتمدة.',
        benefits: ['مكونات طبيعية 100%', 'تغليف محكم يحفظ الطزاجة'],
        ingredients: ['أعشاب وجذور طبيعية منتقاة'],
        preparation: 'يحضر حسب الإرشادات المرفقة على العبوة.',
        origin: 'مصر — العربية للمغات',
      },
      en: {
        name: newProdNameEn || 'New Arabian Moghat Creation',
        subtitle: 'Premium Quality — Packed by Arabian Moghat',
        description: 'Custom apothecary product added via the Admin Inventory System.',
        benefits: ['100% Pure Egyptian Botanicals', 'Aroma-sealed luxury box'],
        ingredients: ['Hand-selected Grade-A Herbs & Roots'],
        preparation: 'Prepare as instructed on the box seal.',
        origin: 'Egypt — Arabian Moghat',
      },
    };

    addProduct(created);
    setShowAddProductModal(false);
    setNewProdNameAr('');
    setNewProdNameEn('');
    toast.success(
      lang === 'ar'
        ? `تمت إضافة المنتج "${created.ar.name}" إلى المتجر والمخزون!`
        : `Added "${created.en.name}" to live store inventory!`
    );
  };

  return (
    <div className="space-y-8">
      {/* Top Toolbar Card with Generous Padding */}
      <div className="p-6 sm:p-8 rounded-2xl bg-[#14100C] border border-[#C8A464]/30 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-lg">
        <div className="space-y-1.5">
          <h2 className="text-xl font-bold text-[#F5EFE6]">
            {lang === 'ar'
              ? `نظام إدارة المنتجات والمخزون (${products.length} صنف)`
              : `Item & Inventory Management System (${products.length} SKUs)`}
          </h2>
          <p className="text-xs sm:text-sm text-[#D6C7B2]">
            {lang === 'ar'
              ? 'كل تعديل يزيد رقم إصدار السجل (OCC Version) تلقائياً لمنع تضارب التحديثات المتزامنة.'
              : 'Every stock or price edit increments the Optimistic Concurrency Control (OCC) version counter.'}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
          <div className="relative min-w-[240px]">
            <Search className="w-4 h-4 text-[#C8A464] absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                lang === 'ar' ? 'ابحث بالكود أو الاسم...' : 'Filter by SKU or name...'
              }
              className="w-full ps-10 pe-4 py-2.5 rounded-xl bg-[#0C0907] border border-[#C8A464]/30 text-xs text-[#F5EFE6] focus:outline-none focus:border-[#E6C786]"
            />
          </div>

          <button
            onClick={() => setShowAddProductModal(true)}
            className="px-5 py-3 rounded-xl bg-[#C8A464] text-[#0A0806] font-bold text-xs hover:bg-[#E6C786] flex items-center justify-center gap-2 cursor-pointer shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>
              {lang === 'ar' ? 'إضافة منتج جديد للمتجر' : 'Add New Product SKU'}
            </span>
          </button>
        </div>
      </div>

      {/* Inventory Cards Grid with Refined Spacing */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredProducts.map((item) => {
          const t = item[lang];
          const isEditing = editingProductId === item.id;

          return (
            <div
              key={item.id}
              className="p-6 rounded-2xl bg-[#14100C] border border-[#C8A464]/25 hover:border-[#C8A464]/60 transition-all flex flex-col justify-between gap-5 shadow-md"
            >
              <div className="flex items-start gap-4">
                <div className="relative w-20 h-20 rounded-xl overflow-hidden shrink-0 border border-[#C8A464]/35 bg-black">
                  <Image
                    src={item.image}
                    alt={t.name}
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                </div>

                <div className="flex-1 min-w-0 space-y-1.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-md bg-[#C8A464]/15 text-[#E6C786] font-mono text-[11px] font-bold">
                        {item.code}
                      </span>
                      <span className="px-2 py-0.5 rounded-md bg-[#0C0907] border border-[#C8A464]/25 text-[#C8A464] font-mono text-[10px] flex items-center gap-1">
                        <Layers className="w-3 h-3" />
                        v{item.version}
                      </span>
                    </div>

                    <span
                      className={`px-2.5 py-0.5 rounded-md text-[11px] font-bold ${
                        item.stockCount > 15
                          ? 'bg-emerald-950/80 text-emerald-300 border border-emerald-500/30'
                          : item.stockCount > 0
                          ? 'bg-amber-950/80 text-amber-300 border border-amber-500/30'
                          : 'bg-red-950/80 text-red-300 border border-red-500/30'
                      }`}
                    >
                      {item.stockCount > 0
                        ? lang === 'ar'
                          ? `المخزون: ${item.stockCount} عبوة`
                          : `Stock: ${item.stockCount} units`
                        : lang === 'ar'
                        ? 'نفد المخزون (0)'
                        : 'Out of Stock (0)'}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-[#F5EFE6] leading-snug">
                    {t.name}
                  </h3>
                  <p className="text-xs text-[#C8A464] font-semibold tabular-nums">
                    {item.priceEGP} {lang === 'ar' ? 'ج.م' : 'EGP'} • {item.weightGrams}{' '}
                    {lang === 'ar' ? 'جرام' : 'g'}
                  </p>
                </div>
              </div>

              {/* Inline Editor or Quick Actions */}
              {isEditing ? (
                <div className="p-4 rounded-xl bg-[#1B150E] border border-[#C8A464]/45 space-y-4 text-xs">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[#D6C7B2] mb-1.5 font-medium">
                        {lang === 'ar' ? 'السعر (ج.م)' : 'Unit Price (EGP)'}
                      </label>
                      <input
                        type="number"
                        value={item.priceEGP}
                        onChange={(e) =>
                          updateProduct(
                            item.id,
                            { priceEGP: Number(e.target.value) },
                            'Admin Inline Price Adjustment'
                          )
                        }
                        className="w-full px-3 py-2 rounded-lg bg-[#0C0907] border border-[#C8A464]/35 text-[#F5EFE6] tabular-nums"
                      />
                    </div>
                    <div>
                      <label className="block text-[#D6C7B2] mb-1.5 font-medium">
                        {lang === 'ar' ? 'كمية المخزون' : 'Warehouse Stock'}
                      </label>
                      <input
                        type="number"
                        value={item.stockCount}
                        onChange={(e) =>
                          updateProduct(
                            item.id,
                            { stockCount: Math.max(0, Number(e.target.value)) },
                            'Admin Inline Stock Adjustment'
                          )
                        }
                        className="w-full px-3 py-2 rounded-lg bg-[#0C0907] border border-[#C8A464]/35 text-[#F5EFE6] tabular-nums"
                      />
                    </div>
                  </div>

                  <div className="flex justify-end gap-2">
                    <button
                      onClick={() => {
                        setEditingProductId(null);
                        toast.success(
                          lang === 'ar'
                            ? `تم تحديث المخزون والإصدار (v${item.version})`
                            : `Inventory updated (OCC v${item.version})`
                        );
                      }}
                      className="px-4 py-2 rounded-lg bg-[#C8A464] text-[#0A0806] font-bold flex items-center gap-1.5 cursor-pointer"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>{lang === 'ar' ? 'اعتماد التعديل' : 'Commit Update'}</span>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="pt-4 border-t border-[#C8A464]/15 flex items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      onClick={() => {
                        updateProduct(
                          item.id,
                          { stockCount: item.stockCount + 10 },
                          'Quick Restock (+10 units)'
                        );
                        toast.success(
                          lang === 'ar'
                            ? `تمت إضافة 10 عبوات إلى "${t.name}"`
                            : `Added +10 units to ${t.name}`
                        );
                      }}
                      className="px-3 py-1.5 rounded-xl bg-[#1C160F] border border-[#C8A464]/30 text-xs font-semibold text-[#E6C786] hover:bg-[#C8A464] hover:text-[#0A0806] transition-colors cursor-pointer tabular-nums"
                    >
                      +10 {lang === 'ar' ? 'عبوات' : 'Stock'}
                    </button>
                    <button
                      onClick={() =>
                        updateProduct(
                          item.id,
                          { stockCount: item.stockCount > 0 ? 0 : 25 },
                          item.stockCount > 0
                            ? 'Marked Out of Stock'
                            : 'Restocked to 25 units'
                        )
                      }
                      className="px-3 py-1.5 rounded-xl bg-[#1C160F] border border-[#C8A464]/30 text-xs text-[#D6C7B2] hover:text-[#F5EFE6] transition-colors cursor-pointer"
                    >
                      {item.stockCount > 0
                        ? lang === 'ar'
                          ? 'إيقاف التوفر'
                          : 'Mark Sold Out'
                        : lang === 'ar'
                        ? 'إعادة التوفير (25)'
                        : 'Restock (25)'}
                    </button>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setEditingProductId(item.id)}
                      className="p-2.5 rounded-xl bg-[#1C160F] border border-[#C8A464]/30 text-[#E6C786] hover:bg-[#C8A464] hover:text-[#0A0806] transition-colors cursor-pointer"
                      title="Edit Price & Stock"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => {
                        deleteProduct(item.id);
                        toast(
                          lang === 'ar'
                            ? 'تم حذف المنتج من الكتالوج'
                            : 'Removed product SKU from catalog'
                        );
                      }}
                      className="p-2.5 rounded-xl bg-red-950/30 border border-red-900/40 text-red-300 hover:bg-red-900/50 transition-colors cursor-pointer"
                      title="Delete SKU"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Modal for Adding New Product SKU */}
      {showAddProductModal && (
        <div
          onClick={() => setShowAddProductModal(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-2xl bg-[#14100C] border border-[#C8A464]/50 p-6 sm:p-8 space-y-5 relative shadow-2xl"
          >
            <button
              onClick={() => setShowAddProductModal(false)}
              className="absolute top-5 end-5 p-1.5 text-[#D6C7B2] hover:text-[#F5EFE6] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-xl font-bold text-[#F5EFE6]">
              {lang === 'ar' ? 'إضافة منتج جديد إلى المتجر' : 'Add New Product to Store'}
            </h3>

            <form onSubmit={handleCreateProduct} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[#D6C7B2] mb-1.5">SKU Code</label>
                  <input
                    type="text"
                    required
                    value={newProdCode}
                    onChange={(e) => setNewProdCode(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#0C0907] border border-[#C8A464]/30 text-[#F5EFE6]"
                  />
                </div>
                <div>
                  <label className="block text-[#D6C7B2] mb-1.5">
                    {lang === 'ar' ? 'الفئة' : 'Category'}
                  </label>
                  <select
                    value={newProdCategory}
                    onChange={(e) =>
                      setNewProdCategory(e.target.value as ProductCategory)
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#0C0907] border border-[#C8A464]/30 text-[#F5EFE6]"
                  >
                    <option value="moghat">Royal Moghat</option>
                    <option value="slimming">Slimming & Detox</option>
                    <option value="drinks">Sobya 99 & Drinks</option>
                    <option value="bundles">Value Bundles</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[#D6C7B2] mb-1.5">
                  {lang === 'ar' ? 'اسم المنتج (عربي)' : 'Product Name (Arabic)'}
                </label>
                <input
                  type="text"
                  required
                  value={newProdNameAr}
                  onChange={(e) => setNewProdNameAr(e.target.value)}
                  placeholder="مغات ملكي بالسمن البلدي والمكسرات"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#0C0907] border border-[#C8A464]/30 text-[#F5EFE6]"
                />
              </div>

              <div>
                <label className="block text-[#D6C7B2] mb-1.5">
                  {lang === 'ar' ? 'اسم المنتج (إنجليزي)' : 'Product Name (English)'}
                </label>
                <input
                  type="text"
                  required
                  value={newProdNameEn}
                  onChange={(e) => setNewProdNameEn(e.target.value)}
                  placeholder="Royal Ghee & Nut Moghat Reserve"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#0C0907] border border-[#C8A464]/30 text-[#F5EFE6]"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-[#D6C7B2] mb-1.5">
                    {lang === 'ar' ? 'السعر (ج.م)' : 'Price (EGP)'}
                  </label>
                  <input
                    type="number"
                    required
                    value={newProdPrice}
                    onChange={(e) => setNewProdPrice(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#0C0907] border border-[#C8A464]/30 text-[#F5EFE6]"
                  />
                </div>
                <div>
                  <label className="block text-[#D6C7B2] mb-1.5">
                    {lang === 'ar' ? 'الوزن (جرام)' : 'Weight (g)'}
                  </label>
                  <input
                    type="number"
                    required
                    value={newProdWeight}
                    onChange={(e) => setNewProdWeight(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#0C0907] border border-[#C8A464]/30 text-[#F5EFE6]"
                  />
                </div>
                <div>
                  <label className="block text-[#D6C7B2] mb-1.5">
                    {lang === 'ar' ? 'كمية المخزون' : 'Initial Stock'}
                  </label>
                  <input
                    type="number"
                    required
                    value={newProdStock}
                    onChange={(e) => setNewProdStock(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#0C0907] border border-[#C8A464]/30 text-[#F5EFE6]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[#D6C7B2] mb-1.5">
                  {lang === 'ar' ? 'صورة العبوة' : 'Package Image'}
                </label>
                <select
                  value={newProdImage}
                  onChange={(e) => setNewProdImage(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#0C0907] border border-[#C8A464]/30 text-[#F5EFE6]"
                >
                  <option value="/images/brand/zafran-moghat.jpg">
                    Zafran Moghat Package
                  </option>
                  <option value="/images/brand/herbs-73.jpg">HERBS 73 Package</option>
                  <option value="/images/brand/seeds-25.jpg">SEEDS 25 Package</option>
                  <option value="/images/brand/tea-99.jpg">TEA 99 Package</option>
                  <option value="/images/brand/store-interior.jpg">
                    Sobya 99 / Store Counter
                  </option>
                  <option value="/images/brand/logo-banner.jpg">
                    Classic Golden Logo Box
                  </option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-[#C8A464] text-[#0A0806] font-bold hover:bg-[#E6C786] transition-colors cursor-pointer mt-2"
              >
                {lang === 'ar'
                  ? 'حفظ وإضافة المنتج إلى المتجر'
                  : 'Save & Publish Product to Shop'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
