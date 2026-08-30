import React, { useState, useMemo } from 'react';
import { Search, SlidersHorizontal, ArrowUpDown, X, Ruler, Sparkles } from 'lucide-react';
import { Product, ChadorCategory, SortOption, CategoryInfo } from '../types';
import { PRODUCTS_DATA } from '../data/products';
import { ProductCard } from './ProductCard';
import { toPersianDigits } from '../utils/persian';

interface ProductCatalogProps {
  products?: Product[];
  categories?: CategoryInfo[];
  selectedCategory: ChadorCategory;
  onSelectCategory: (category: ChadorCategory) => void;
  onViewProductDetails: (product: Product) => void;
  onOpenSizeGuide: () => void;
  onOpenFabricGuide: () => void;
  onOpenAdmin?: () => void;
}

const DEFAULT_CATEGORIES: { id: ChadorCategory; label: string }[] = [
  { id: 'all', label: 'همه مدل‌ها' },
  { id: 'khabarnegar', label: 'چادر خبرنگاری' },
  { id: 'abaya', label: 'چادر عبایی' },
  { id: 'shaldar', label: 'چادر شالدار' },
  { id: 'negindar', label: 'چادر نگیندار' },
  { id: 'sadeh', label: 'چادر ساده' },
  { id: 'majlesi', label: 'چادر مجلسی' },
];

export const ProductCatalog: React.FC<ProductCatalogProps> = ({
  products = PRODUCTS_DATA,
  categories,
  selectedCategory,
  onSelectCategory,
  onViewProductDetails,
  onOpenSizeGuide,
  onOpenFabricGuide,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('newest');

  const categoriesList = useMemo(() => {
    if (!categories || categories.length === 0) return DEFAULT_CATEGORIES;
    return [
      { id: 'all' as ChadorCategory, label: 'همه مدل‌ها' },
      ...categories.map((c) => ({ id: c.id as ChadorCategory, label: c.name })),
    ];
  }, [categories]);

  const sortOptions: { id: SortOption; label: string }[] = [
    { id: 'newest', label: 'جدیدترین' },
    { id: 'cheapest', label: 'ارزان‌ترین' },
    { id: 'expensive', label: 'گران‌ترین' },
    { id: 'popular', label: 'محبوب‌ترین' },
  ];

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      // Category filter
      const matchesCategory =
        selectedCategory === 'all' || product.category === selectedCategory;

      // Search filter
      const matchesSearch =
        searchQuery.trim() === '' ||
        product.name.includes(searchQuery.trim()) ||
        product.model.includes(searchQuery.trim()) ||
        product.fabric.includes(searchQuery.trim()) ||
        product.description.includes(searchQuery.trim());

      return matchesCategory && matchesSearch;
    }).sort((a, b) => {
      if (sortBy === 'newest') {
        return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
      }
      if (sortBy === 'cheapest') {
        return a.price - b.price;
      }
      if (sortBy === 'expensive') {
        return b.price - a.price;
      }
      if (sortBy === 'popular') {
        return (b.isPopular ? 1 : 0) - (a.isPopular ? 1 : 0);
      }
      return 0;
    });
  }, [products, selectedCategory, searchQuery, sortBy]);

  const handleClearSearch = () => {
    setSearchQuery('');
  };

  return (
    <section id="products-catalog-section" className="py-16 sm:py-24 bg-[#080808] text-right">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Section Heading & Helper Modals CTAs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-r-4 border-[#C9A227] pr-6 pb-2">
          <div className="space-y-1 text-right">
            <span className="text-[11px] sm:text-xs font-bold uppercase tracking-widest text-[#C9A227] block">
              مجموعه کامل و متنوع
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-[#FFFFFF]">
              محصولات فروشگاه
            </h2>
            <p className="text-xs sm:text-sm text-[#E5C76B] font-light">
              نمایش {toPersianDigits(filteredProducts.length)} محصول از میان بهترین مدل‌های چادر زنانه
            </p>
          </div>

          {/* Quick Guides for shopping */}
          <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={onOpenSizeGuide}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#151515] border border-[#C9A227]/30 text-xs font-bold text-[#E5C76B] hover:bg-[#1C170B] hover:border-[#E5C76B] transition-colors cursor-pointer"
            >
              <Ruler className="w-4 h-4 text-[#C9A227]" />
              <span>راهنمای سایز چادر</span>
            </button>

            <button
              onClick={onOpenFabricGuide}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#151515] border border-[#C9A227]/30 text-xs font-bold text-[#E5C76B] hover:bg-[#1C170B] hover:border-[#E5C76B] transition-colors cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-[#C9A227]" />
              <span>راهنمای جنس پارچه‌ها</span>
            </button>
          </div>
        </div>

        {/* Search and Filters Controls Bar */}
        <div className="bg-[#151515] p-5 sm:p-6 rounded-2xl border border-[#C9A227]/25 shadow-xl space-y-6">
          
          {/* Search Row */}
          <div className="relative">
            <div className="relative flex items-center">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="نام محصول مورد نظر را جستجو کنید"
                id="product-search-input"
                className="w-full bg-[#0D0D0D] border border-[#C9A227]/30 focus:border-[#E5C76B] focus:ring-1 focus:ring-[#E5C76B] rounded-xl py-3.5 pr-11 pl-24 text-sm text-white placeholder-[#F5F0E6]/40 focus:outline-none transition-all"
              />
              <div className="absolute right-3.5 pointer-events-none text-[#C9A227]">
                <Search className="w-5 h-5" />
              </div>

              {searchQuery && (
                <button
                  onClick={handleClearSearch}
                  className="absolute left-20 p-1 text-[#F5F0E6]/50 hover:text-white"
                  title="پاک کردن جستجو"
                >
                  <X className="w-4 h-4" />
                </button>
              )}

              <button
                type="button"
                id="product-search-submit-btn"
                className="absolute left-2 px-5 py-2 rounded-lg bg-[#C9A227] hover:bg-[#E5C76B] text-xs font-black text-black transition-colors"
              >
                جستجو
              </button>
            </div>
          </div>

          {/* Categories Filters & Sorting Bar */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pt-2 border-t border-[#C9A227]/15">
            
            {/* Category Pills */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-[#E5C76B]">
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>فیلتر محصولات:</span>
              </div>
              <div className="flex items-center gap-1.5 flex-wrap">
                {categoriesList.map((cat) => {
                  const isActive = selectedCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      id={`filter-cat-${cat.id}`}
                      onClick={() => onSelectCategory(cat.id)}
                      className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer whitespace-nowrap ${
                        isActive
                          ? 'bg-[#C9A227] text-black font-bold shadow-md shadow-[#C9A227]/20'
                          : 'bg-[#181818] text-[#F5F0E6]/80 border border-[#C9A227]/20 hover:bg-[#222222] hover:text-white'
                      }`}
                    >
                      {cat.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Sort Options */}
            <div className="space-y-2 lg:text-left">
              <div className="flex items-center gap-2 text-xs font-bold text-[#E5C76B] lg:justify-end">
                <ArrowUpDown className="w-3.5 h-3.5" />
                <span>مرتب‌سازی بر اساس:</span>
              </div>
              <div className="flex items-center gap-1.5 flex-wrap lg:justify-end">
                {sortOptions.map((opt) => {
                  const isActive = sortBy === opt.id;
                  return (
                    <button
                      key={opt.id}
                      id={`sort-opt-${opt.id}`}
                      onClick={() => setSortBy(opt.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs transition-all cursor-pointer ${
                        isActive
                          ? 'bg-[#1C170B] border border-[#C9A227] text-[#E5C76B] font-bold'
                          : 'bg-[#181818] text-[#F5F0E6]/70 border border-transparent hover:border-[#C9A227]/20 hover:text-white'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>

          </div>

        </div>

        {/* Product Grid or Empty State */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6 sm:gap-8">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onViewDetails={onViewProductDetails}
              />
            ))}
          </div>
        ) : (
          <div className="bg-[#121212] border border-[#C9A227]/30 rounded-2xl p-12 text-center space-y-4 max-w-md mx-auto">
            <div className="w-16 h-16 rounded-full bg-[#1C170B] border border-[#C9A227]/40 flex items-center justify-center mx-auto text-[#E5C76B]">
              <Search className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-bold text-white">محصول مورد نظر پیدا نشد.</h3>
            <p className="text-xs text-[#F5F0E6]/70 leading-relaxed font-light">
              لطفاً عبارت جستجو یا فیلتر دسته‌بندی را تغییر دهید تا نتایج نمایش داده شوند.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                onSelectCategory('all');
              }}
              className="px-5 py-2.5 rounded-xl bg-[#1C170B] border border-[#C9A227]/50 text-[#E5C76B] text-xs font-semibold hover:bg-[#C9A227] hover:text-black transition-colors"
            >
              مشاهده همه محصولات
            </button>
          </div>
        )}

      </div>
    </section>
  );
};
