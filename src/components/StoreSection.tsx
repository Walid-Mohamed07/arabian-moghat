'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Heart,
  ShoppingBag,
  Star,
  SlidersHorizontal,
  X,
  Eye,
  Crown,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import { ProductCategory } from '@/data/products';
import { toast } from 'sonner';

export function ProductSkeleton() {
  return (
    <div className="rounded-2xl bg-[#16110C] border border-[#C8A464]/20 overflow-hidden animate-pulse">
      <div className="aspect-[4/3] w-full bg-[#221A12]" />
      <div className="p-5 space-y-3.5">
        <div className="flex justify-between">
          <div className="h-4 w-20 bg-[#2A2016] rounded" />
          <div className="h-4 w-14 bg-[#2A2016] rounded" />
        </div>
        <div className="h-6 w-3/4 bg-[#2A2016] rounded" />
        <div className="h-4 w-full bg-[#221A12] rounded" />
        <div className="h-4 w-2/3 bg-[#221A12] rounded" />
        <div className="pt-3 flex items-center justify-between">
          <div className="h-7 w-24 bg-[#2A2016] rounded" />
          <div className="h-10 w-32 bg-[#2A2016] rounded-xl" />
        </div>
      </div>
    </div>
  );
}

const ITEMS_PER_PAGE = 6;

export function StoreSection() {
  const {
    lang,
    products,
    addToCart,
    favorites,
    toggleFavorite,
    setSelectedProduct,
    isAuthenticated,
  } = useAppStore();

  // Filter, Sort & Pagination States
  const [activeCategory, setActiveCategory] = useState<ProductCategory | 'all'>('all');
  const [searchInput, setSearchInput] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [isLoadingPage, setIsLoadingPage] = useState(false);
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc'>('featured');
  const [currentPage, setCurrentPage] = useState(1);

  // Debounced Search Effect (350ms debounce with skeleton transition)
  useEffect(() => {
    if (searchInput !== debouncedQuery) {
      setIsLoadingPage(true);
    }
    const timer = setTimeout(() => {
      setDebouncedQuery(searchInput.trim());
      setCurrentPage(1);
      setIsLoadingPage(false);
    }, 350);

    return () => clearTimeout(timer);
  }, [searchInput, debouncedQuery]);

  // Filtered and sorted products from dynamic Admin-managed store
  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        if (activeCategory !== 'all' && p.category !== activeCategory) {
          return false;
        }
        if (debouncedQuery) {
          const q = debouncedQuery.toLowerCase();
          const matchAr =
            p.ar.name.toLowerCase().includes(q) ||
            p.ar.subtitle.toLowerCase().includes(q) ||
            p.ar.description.toLowerCase().includes(q);
          const matchEn =
            p.en.name.toLowerCase().includes(q) ||
            p.en.subtitle.toLowerCase().includes(q) ||
            p.code.toLowerCase().includes(q);
          return matchAr || matchEn;
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') return a.priceEGP - b.priceEGP;
        if (sortBy === 'price-desc') return b.priceEGP - a.priceEGP;
        return (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0);
      });
  }, [products, activeCategory, debouncedQuery, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / ITEMS_PER_PAGE));

  const paginatedProducts = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredProducts.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filteredProducts, currentPage]);

  const handlePageChange = (newPage: number) => {
    if (newPage < 1 || newPage > totalPages || newPage === currentPage) return;
    setIsLoadingPage(true);
    setCurrentPage(newPage);
    window.scrollTo({ top: 120, behavior: 'smooth' });
    setTimeout(() => {
      setIsLoadingPage(false);
    }, 240);
  };

  const handleCategoryChange = (catId: ProductCategory | 'all') => {
    setIsLoadingPage(true);
    setActiveCategory(catId);
    setCurrentPage(1);
    setTimeout(() => {
      setIsLoadingPage(false);
    }, 220);
  };

  const categories: { id: ProductCategory | 'all'; ar: string; en: string }[] = [
    { id: 'all', ar: 'جميع المنتجات', en: 'All Collections' },
    { id: 'moghat', ar: 'المغات الملكي بالزعفران', en: 'Royal Moghat' },
    { id: 'slimming', ar: 'أعشاب وشاي التخسيس (73 / 25 / 99)', en: 'Slimming & Detox' },
    { id: 'drinks', ar: 'سوبيا 99 والمشروبات', en: 'Sobya 99 & Drinks' },
    { id: 'bundles', ar: 'باقات التوفير والضيافة', en: 'Value Bundles' },
  ];

  return (
    <section id="store-catalog" className="py-12 sm:py-16 bg-[#0A0806]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Store Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-5">
          <div>
            <h1 className="text-3xl sm:text-5xl font-bold text-[#F5EFE6] tracking-tight mb-3">
              {lang === 'ar'
                ? 'متجر العربية للمغات الرسمي'
                : 'Arabian Moghat Apothecary Shop'}
            </h1>
            <p className="text-sm sm:text-base text-[#D6C7B2] max-w-2xl">
              {lang === 'ar'
                ? 'تصفح مجموعتنا الكاملة مع البحث الذكي الفوري، التصفية حسب الفئة، والتنقل المنظم بين الصفحات.'
                : 'Explore our authentic Egyptian blends with instant debounced search, category filters, and numbered pagination.'}
            </p>
          </div>

          {isAuthenticated && (
            <div className="px-4 py-2.5 rounded-xl bg-[#1F1810] border border-[#C8A464]/50 text-xs text-[#E6C786] flex items-center gap-2 self-start md:self-auto">
              <Crown className="w-4 h-4 text-[#C8A464]" />
              <span>
                {lang === 'ar'
                  ? 'عضوية VIP مفعلة: خصم إضافي 10% عند إتمام الطلب'
                  : 'VIP Member Active: Extra 10% OFF applied at checkout'}
              </span>
            </div>
          )}
        </div>

        {/* Search & Filter Control Bar */}
        <div className="p-4 sm:p-5 rounded-2xl bg-[#14100C] border border-[#C8A464]/25 mb-8 space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
            {/* Debounced Search Input */}
            <div className="lg:col-span-7 relative">
              <label htmlFor="product-search" className="sr-only">
                {lang === 'ar' ? 'ابحث عن منتج' : 'Search products'}
              </label>
              <Search className="w-4 h-4 text-[#C8A464] absolute top-1/2 -translate-y-1/2 start-4 pointer-events-none" />
              <input
                id="product-search"
                type="search"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder={
                  lang === 'ar'
                    ? 'ابحث عن مغات الزعفران، HERBS 73، SEEDS 25، TEA 99، سوبيا...'
                    : 'Search Zafran Moghat, HERBS 73, SEEDS 25, TEA 99, Sobya...'
                }
                className="w-full ps-11 pe-10 py-3 rounded-xl bg-[#0C0907] border border-[#C8A464]/30 text-sm text-[#F5EFE6] placeholder-[#D6C7B2]/50 focus:outline-none focus:border-[#E6C786] transition-colors"
              />
              {searchInput && (
                <button
                  onClick={() => setSearchInput('')}
                  aria-label="Clear search"
                  className="absolute top-1/2 -translate-y-1/2 end-3 p-1 text-[#D6C7B2] hover:text-[#F5EFE6] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Sort Selector */}
            <div className="lg:col-span-5 flex items-center justify-between lg:justify-end gap-3">
              <div className="flex items-center gap-2 text-xs text-[#D6C7B2]">
                <SlidersHorizontal className="w-4 h-4 text-[#C8A464]" />
                <span>{lang === 'ar' ? 'الترتيب:' : 'Sort by:'}</span>
              </div>
              <select
                aria-label={lang === 'ar' ? 'ترتيب المنتجات' : 'Sort products'}
                value={sortBy}
                onChange={(e) => {
                  setSortBy(e.target.value as 'featured' | 'price-asc' | 'price-desc');
                  setCurrentPage(1);
                }}
                className="px-3.5 py-2.5 rounded-xl bg-[#0C0907] border border-[#C8A464]/30 text-xs text-[#F5EFE6] focus:outline-none focus:border-[#E6C786] cursor-pointer"
              >
                <option value="featured">
                  {lang === 'ar' ? 'الأكثر شهرة وتميزاً' : 'Featured & Best Sellers'}
                </option>
                <option value="price-asc">
                  {lang === 'ar' ? 'السعر: من الأقل للأعلى' : 'Price: Low to High'}
                </option>
                <option value="price-desc">
                  {lang === 'ar' ? 'السعر: من الأعلى للأقل' : 'Price: High to Low'}
                </option>
              </select>
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center justify-between flex-wrap gap-3 pt-1">
            <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
              {categories.map((cat) => {
                const active = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => handleCategoryChange(cat.id)}
                    className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                      active
                        ? 'bg-[#C8A464] text-[#0A0806] shadow-sm'
                        : 'bg-[#0C0907] text-[#D6C7B2] border border-[#C8A464]/20 hover:border-[#C8A464]/60 hover:text-[#F5EFE6]'
                    }`}
                  >
                    {lang === 'ar' ? cat.ar : cat.en}
                  </button>
                );
              })}
            </div>

            <span className="text-xs text-[#D6C7B2] tabular-nums">
              {lang === 'ar'
                ? `إجمالي النتائج: ${filteredProducts.length} منتج (صفحة ${currentPage} من ${totalPages})`
                : `Showing ${paginatedProducts.length} of ${filteredProducts.length} items (Page ${currentPage} of ${totalPages})`}
            </span>
          </div>
        </div>

        {/* Product Grid or Loading Skeletons */}
        {isLoadingPage ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: ITEMS_PER_PAGE }).map((_, i) => (
              <ProductSkeleton key={i} />
            ))}
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="text-center py-16 px-4 rounded-2xl bg-[#130F0B] border border-[#C8A464]/20">
            <p className="text-lg font-bold text-[#F5EFE6] mb-2">
              {lang === 'ar'
                ? 'لم يتم العثور على منتجات مطابقة لبحثك'
                : 'No products matched your search query'}
            </p>
            <p className="text-sm text-[#D6C7B2] mb-6">
              {lang === 'ar'
                ? 'جرب البحث بكلمات أخرى أو استعرض جميع الفئات.'
                : 'Try searching for Zafran, Herbs 73, Seeds 25, Tea 99, or reset filters.'}
            </p>
            <button
              onClick={() => {
                setSearchInput('');
                setActiveCategory('all');
                setCurrentPage(1);
              }}
              className="px-5 py-2.5 rounded-xl bg-[#C8A464] text-[#0A0806] text-xs font-bold cursor-pointer"
            >
              {lang === 'ar' ? 'إعادة ضبط البحث' : 'Reset Filters'}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {paginatedProducts.map((product) => {
                const t = product[lang];
                const isFav = favorites.some((f) => f.id === product.id);
                const outOfStock = !product.inStock || product.stockCount <= 0;

                return (
                  <motion.article
                    key={product.id}
                    layout
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.25 }}
                    className="group relative flex flex-col rounded-2xl bg-[#14100C] border border-[#C8A464]/25 hover:border-[#C8A464] transition-all overflow-hidden shadow-[0_14px_34px_rgba(0,0,0,0.55)]"
                  >
                    {/* Top Image Container */}
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-black">
                      <Image
                        src={product.image}
                        alt={t.name}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#14100C] via-transparent to-black/30" />

                      {/* Product Code Badge */}
                      <span
                        className="absolute top-3 start-3 px-2.5 py-1 rounded-md text-[10px] font-mono font-bold uppercase tracking-wider text-white border border-white/15"
                        style={{ backgroundColor: `${product.accentColor}E6` }}
                      >
                        {product.code}
                      </span>

                      {/* Stock Availability Badge */}
                      <span
                        className={`absolute bottom-3 start-3 px-2.5 py-1 rounded-md text-[10px] font-bold backdrop-blur-md border ${
                          outOfStock
                            ? 'bg-red-950/90 text-red-200 border-red-500/40'
                            : 'bg-[#0A0806]/85 text-emerald-300 border-emerald-500/30'
                        }`}
                      >
                        {outOfStock
                          ? lang === 'ar'
                            ? 'نفد من المخزون'
                            : 'Out of Stock'
                          : lang === 'ar'
                          ? `متوفر (${product.stockCount} عبوة)`
                          : `In Stock (${product.stockCount})`}
                      </span>

                      {/* Favorite Heart Toggle */}
                      <button
                        onClick={() => {
                          const added = toggleFavorite(product);
                          toast(
                            added
                              ? lang === 'ar'
                                ? `أُضيف "${t.name}" إلى المفضلة`
                                : `Saved "${t.name}" to Favorites`
                              : lang === 'ar'
                              ? `تمت إزالة "${t.name}" من المفضلة`
                              : `Removed "${t.name}" from Favorites`
                          );
                        }}
                        aria-label="Toggle favorite"
                        className="absolute top-3 end-3 w-9 h-9 rounded-full bg-[#0A0806]/80 backdrop-blur-md border border-[#C8A464]/35 flex items-center justify-center text-[#F5EFE6] hover:border-[#E6C786] transition-colors cursor-pointer"
                      >
                        <Heart
                          className={`w-4 h-4 ${
                            isFav ? 'fill-[#A62626] text-[#A62626]' : 'text-[#E6C786]'
                          }`}
                        />
                      </button>

                      {/* Quick View Trigger */}
                      <button
                        onClick={() => setSelectedProduct(product)}
                        className="absolute bottom-3 end-3 px-3 py-1.5 rounded-lg bg-[#0A0806]/85 backdrop-blur-md border border-[#C8A464]/35 text-[11px] font-medium text-[#E6C786] flex items-center gap-1.5 opacity-95 group-hover:bg-[#C8A464] group-hover:text-[#0A0806] transition-colors cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>{lang === 'ar' ? 'التفاصيل' : 'Quick View'}</span>
                      </button>
                    </div>

                    {/* Card Content */}
                    <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                      <div>
                        <div className="flex items-center justify-between text-xs text-[#D6C7B2] mb-1.5 tabular-nums">
                          <span>
                            {product.weightGrams} {lang === 'ar' ? 'جرام' : 'g'}
                          </span>
                          <span className="flex items-center gap-1 text-[#E6C786]">
                            <Star className="w-3.5 h-3.5 fill-[#C8A464] text-[#C8A464]" />
                            {product.rating} ({product.reviewsCount})
                          </span>
                        </div>

                        <h3
                          onClick={() => setSelectedProduct(product)}
                          className="text-base font-bold text-[#F5EFE6] group-hover:text-[#E6C786] transition-colors line-clamp-1 cursor-pointer"
                        >
                          {t.name}
                        </h3>

                        <p className="text-xs text-[#D6C7B2] line-clamp-2 mt-1 leading-relaxed">
                          {t.subtitle}
                        </p>
                      </div>

                      {/* Price & Add to Cart Row */}
                      <div className="pt-3 border-t border-[#C8A464]/15 flex items-center justify-between gap-2">
                        <div className="tabular-nums">
                          <span className="text-lg font-bold text-[#E6C786]">
                            {product.priceEGP}
                          </span>{' '}
                          <span className="text-xs text-[#D6C7B2]">
                            {lang === 'ar' ? 'ج.م' : 'EGP'}
                          </span>
                          {product.oldPriceEGP && (
                            <span className="block text-[11px] text-[#D6C7B2]/50 line-through">
                              {product.oldPriceEGP} {lang === 'ar' ? 'ج.م' : 'EGP'}
                            </span>
                          )}
                        </div>

                        <button
                          disabled={outOfStock}
                          onClick={() => {
                            const ok = addToCart(product, 1);
                            if (ok) {
                              toast.success(
                                lang === 'ar'
                                  ? `تمت إضافة "${t.name}" إلى السلة`
                                  : `Added "${t.name}" to Cart`
                              );
                            } else {
                              toast.error(
                                lang === 'ar'
                                  ? 'وصلت للحد الأقصى المتاح في المخزون لهذا المنتج'
                                  : 'Reached maximum available warehouse stock for this item'
                              );
                            }
                          }}
                          className="px-4 py-2.5 rounded-xl bg-[#C8A464] text-[#0A0806] font-bold text-xs hover:bg-[#E6C786] disabled:opacity-40 disabled:pointer-events-none transition-colors flex items-center gap-1.5 cursor-pointer"
                        >
                          <ShoppingBag className="w-3.5 h-3.5" />
                          <span>
                            {outOfStock
                              ? lang === 'ar'
                                ? 'غير متاح'
                                : 'Sold Out'
                              : lang === 'ar'
                              ? 'أضف للسلة'
                              : 'Add to Cart'}
                          </span>
                        </button>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </div>
        )}

        {/* Numbered Pagination Bar */}
        {totalPages > 1 && (
          <nav
            aria-label="Pagination"
            className="mt-12 flex flex-wrap items-center justify-center gap-2"
          >
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="px-3.5 py-2 rounded-xl bg-[#14100C] border border-[#C8A464]/30 text-xs font-medium text-[#F5EFE6] disabled:opacity-40 disabled:pointer-events-none hover:border-[#E6C786] transition-colors flex items-center gap-1 cursor-pointer"
            >
              {lang === 'ar' ? (
                <ChevronRight className="w-4 h-4" />
              ) : (
                <ChevronLeft className="w-4 h-4" />
              )}
              <span>{lang === 'ar' ? 'السابق' : 'Previous'}</span>
            </button>

            {Array.from({ length: totalPages }).map((_, idx) => {
              const pageNum = idx + 1;
              const isCurrent = pageNum === currentPage;
              return (
                <button
                  key={pageNum}
                  onClick={() => handlePageChange(pageNum)}
                  aria-current={isCurrent ? 'page' : undefined}
                  className={`w-9 h-9 rounded-xl text-xs font-bold tabular-nums transition-all cursor-pointer ${
                    isCurrent
                      ? 'bg-[#C8A464] text-[#0A0806] shadow-md'
                      : 'bg-[#14100C] border border-[#C8A464]/25 text-[#D6C7B2] hover:border-[#C8A464] hover:text-[#F5EFE6]'
                  }`}
                >
                  {pageNum}
                </button>
              );
            })}

            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="px-3.5 py-2 rounded-xl bg-[#14100C] border border-[#C8A464]/30 text-xs font-medium text-[#F5EFE6] disabled:opacity-40 disabled:pointer-events-none hover:border-[#E6C786] transition-colors flex items-center gap-1 cursor-pointer"
            >
              <span>{lang === 'ar' ? 'التالي' : 'Next'}</span>
              {lang === 'ar' ? (
                <ChevronLeft className="w-4 h-4" />
              ) : (
                <ChevronRight className="w-4 h-4" />
              )}
            </button>
          </nav>
        )}
      </div>
    </section>
  );
}
