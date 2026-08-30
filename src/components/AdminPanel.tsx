import React, { useState, useMemo } from 'react';
import {
  Sparkles,
  Plus,
  Search,
  Edit,
  Trash2,
  Copy,
  Eye,
  CheckCircle,
  AlertTriangle,
  Download,
  Upload,
  RotateCcw,
  Store,
  Layers,
  Check,
  X,
  Package,
  Tag,
  LogOut,
  LayoutDashboard,
  Clock,
  ShieldCheck,
  User as UserIcon,
} from 'lucide-react';
import { Product, CategoryInfo, User } from '../types';
import { toPersianDigits, formatToman } from '../utils/persian';
import { ProductEditModal } from './ProductEditModal';
import { CategoryManager } from './CategoryManager';
import { exportProductsToJSON } from '../utils/productStorage';

interface AdminPanelProps {
  currentUser: User | null;
  products: Product[];
  categories: CategoryInfo[];
  onSaveProduct: (product: Product) => Promise<boolean | void> | void;
  onDeleteProduct: (productId: string) => Promise<boolean | void> | void;
  onDuplicateProduct: (product: Product) => Promise<boolean | void> | void;
  onResetProducts: () => Promise<boolean | void> | void;
  onImportProducts: (products: Product[]) => void;
  onCreateCategory: (cat: CategoryInfo) => void;
  onUpdateCategory: (id: string, updates: Partial<CategoryInfo>) => void;
  onDeleteCategory: (id: string) => void;
  onViewProductDetails: (product: Product) => void;
  onBackToShop: () => void;
  onLogout: () => void;
}

type AdminTab = 'dashboard' | 'products' | 'categories';

export const AdminPanel: React.FC<AdminPanelProps> = ({
  currentUser,
  products,
  categories,
  onSaveProduct,
  onDeleteProduct,
  onDuplicateProduct,
  onResetProducts,
  onImportProducts,
  onCreateCategory,
  onUpdateCategory,
  onDeleteCategory,
  onViewProductDetails,
  onBackToShop,
  onLogout,
}) => {
  // Navigation tab
  const [activeTab, setActiveTab] = useState<AdminTab>('dashboard');

  // Search & Filter State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [stockFilter, setStockFilter] = useState<'all' | 'inStock' | 'outOfStock'>('all');
  const [sortBy, setSortBy] = useState<'id' | 'priceAsc' | 'priceDesc' | 'name'>('id');

  // Modals & Action States
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [productToDelete, setProductToDelete] = useState<Product | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Category map helper
  const categoryMap = useMemo(() => {
    const map: Record<string, string> = {
      all: 'همه دسته‌ها',
      khabarnegar: 'چادر خبرنگاری',
      abaya: 'چادر عبایی',
      shaldar: 'چادر شالدار',
      negindar: 'چادر نگیندار',
      sadeh: 'چادر ساده',
      majlesi: 'چادر مجلسی',
    };
    categories.forEach((c) => {
      map[c.id] = c.name;
    });
    return map;
  }, [categories]);

  // Show temporary toast notification
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  // Quick In-Stock Toggle
  const handleToggleStock = async (product: Product) => {
    const updated: Product = {
      ...product,
      inStock: !product.inStock,
      stockStatus: !product.inStock ? 'موجود در انبار' : 'ناموجود',
    };
    await onSaveProduct(updated);
    showToast(`وضعیت موجودی «${product.model || product.name}» به‌روزرسانی شد.`);
  };

  // Confirm Delete
  const handleConfirmDelete = async () => {
    if (productToDelete) {
      await onDeleteProduct(productToDelete.id);
      showToast(`محصول با موفقیت حذف شد.`);
      setProductToDelete(null);
    }
  };

  // File Import Handler
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const text = event.target?.result as string;
        const importedData = JSON.parse(text);
        if (Array.isArray(importedData) && importedData.length > 0 && importedData[0].id) {
          onImportProducts(importedData);
          showToast(`تعداد ${toPersianDigits(importedData.length)} محصول با موفقیت بارگذاری شد.`);
        } else {
          alert('فرمت فایل پشتیبان معتبر نیست.');
        }
      } catch (err) {
        alert('خطا در خواندن فایل JSON.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  // Filtered Products
  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        const matchCategory = selectedCategory === 'all' || p.category === selectedCategory;
        const matchStock =
          stockFilter === 'all'
            ? true
            : stockFilter === 'inStock'
            ? p.inStock
            : !p.inStock;

        const query = searchQuery.trim().toLowerCase();
        const matchSearch =
          !query ||
          p.name.toLowerCase().includes(query) ||
          p.model.toLowerCase().includes(query) ||
          p.fabric.toLowerCase().includes(query) ||
          p.id.toLowerCase().includes(query);

        return matchCategory && matchStock && matchSearch;
      })
      .sort((a, b) => {
        if (sortBy === 'priceAsc') return a.price - b.price;
        if (sortBy === 'priceDesc') return b.price - a.price;
        if (sortBy === 'name') return a.name.localeCompare(b.name, 'fa');
        return 0;
      });
  }, [products, searchQuery, selectedCategory, stockFilter, sortBy]);

  // Statistics
  const totalCount = products.length;
  const inStockCount = products.filter((p) => p.inStock).length;
  const outOfStockCount = totalCount - inStockCount;
  const newProductsCount = products.filter((p) => p.isNew).length;
  const popularCount = products.filter((p) => p.isPopular).length;

  // Latest added products (first 5)
  const latestProducts = useMemo(() => {
    return [...products].slice(0, 5);
  }, [products]);

  return (
    <div id="admin-panel-container" className="py-6 sm:py-10 bg-[#080808] text-[#F5F0E6] min-h-screen text-right">
      {/* Floating Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 p-4 rounded-2xl bg-[#1C170B] border-2 border-[#C9A227] text-[#E5C76B] shadow-2xl flex items-center gap-3 text-xs sm:text-sm font-bold animate-fadeIn">
          <CheckCircle className="w-5 h-5 text-[#C9A227] flex-shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-8">
        
        {/* Top Header Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 bg-[#121212] border border-[#C9A227]/30 rounded-3xl p-6 shadow-xl">
          <div className="border-r-4 border-[#C9A227] pr-5 space-y-1">
            <div className="flex items-center gap-2.5">
              <span className="text-[11px] font-black uppercase tracking-widest text-[#C9A227]">
                پنل مدیریت فروشگاه چادر سرای احمدی
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-[#1C170B] border border-[#C9A227]/40 text-[#E5C76B] text-[10px] font-black flex items-center gap-1">
                <ShieldCheck className="w-3 h-3 text-[#C9A227]" />
                <span>نقش: مدیر سایت</span>
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-white">
              مدیریت و کنترل محصولات و دسته‌بندی‌ها
            </h1>
            <p className="text-xs text-[#E5C76B] font-light">
              کاربر فعال: <strong className="text-white font-bold">{currentUser?.name || currentUser?.username || 'مدیر فروشگاه'}</strong> ({currentUser?.email || 'admin@chadorahmadi.ir'})
            </p>
          </div>

          {/* Quick Action Controls */}
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              onClick={() => {
                setEditingProduct(null);
                setIsEditModalOpen(true);
              }}
              id="admin-add-product-btn"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-black text-xs sm:text-sm text-[#080808] bg-[#C9A227] hover:bg-[#E5C76B] shadow-xl hover:scale-105 active:scale-95 transition-all cursor-pointer"
            >
              <Plus className="w-4 h-4 text-black" />
              <span>افزودن محصول جدید</span>
            </button>

            <button
              onClick={onBackToShop}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#1C170B] border border-[#C9A227]/50 text-xs font-black text-[#E5C76B] hover:bg-[#C9A227] hover:text-black transition-all cursor-pointer"
            >
              <Store className="w-4 h-4" />
              <span>مشاهده فروشگاه</span>
            </button>

            <button
              onClick={onLogout}
              id="admin-logout-btn"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-red-950/40 border border-red-500/40 text-xs font-black text-red-300 hover:bg-red-900/60 transition-all cursor-pointer"
              title="خروج از حساب مدیر"
            >
              <LogOut className="w-4 h-4" />
              <span>خروج از حساب</span>
            </button>
          </div>
        </div>

        {/* Tab Navigation Menu */}
        <div className="flex items-center gap-2 border-b border-[#C9A227]/30 pb-3">
          <button
            onClick={() => setActiveTab('dashboard')}
            id="tab-admin-dashboard"
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-black transition-all cursor-pointer ${
              activeTab === 'dashboard'
                ? 'bg-[#C9A227] text-black shadow-lg shadow-[#C9A227]/20'
                : 'bg-[#151515] text-[#F5F0E6]/80 hover:bg-[#1C170B] hover:text-[#C9A227] border border-[#C9A227]/20'
            }`}
          >
            <LayoutDashboard className="w-4 h-4" />
            <span>داشبورد مدیر</span>
          </button>

          <button
            onClick={() => setActiveTab('products')}
            id="tab-admin-products"
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-black transition-all cursor-pointer ${
              activeTab === 'products'
                ? 'bg-[#C9A227] text-black shadow-lg shadow-[#C9A227]/20'
                : 'bg-[#151515] text-[#F5F0E6]/80 hover:bg-[#1C170B] hover:text-[#C9A227] border border-[#C9A227]/20'
            }`}
          >
            <Package className="w-4 h-4" />
            <span>مدیریت محصولات ({toPersianDigits(totalCount)})</span>
          </button>

          <button
            onClick={() => setActiveTab('categories')}
            id="tab-admin-categories"
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-black transition-all cursor-pointer ${
              activeTab === 'categories'
                ? 'bg-[#C9A227] text-black shadow-lg shadow-[#C9A227]/20'
                : 'bg-[#151515] text-[#F5F0E6]/80 hover:bg-[#1C170B] hover:text-[#C9A227] border border-[#C9A227]/20'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>مدیریت دسته‌بندی‌ها ({toPersianDigits(categories.length)})</span>
          </button>
        </div>

        {/* ========================================================
            TAB 1: DASHBOARD
        ======================================================== */}
        {activeTab === 'dashboard' && (
          <div className="space-y-8 animate-fadeIn">
            {/* Statistical Summary Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="p-5 rounded-2xl bg-[#121212] border border-[#C9A227]/30 relative overflow-hidden group shadow-lg">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-[#F5F0E6]/80 font-bold">تعداد کل محصولات</span>
                  <Package className="w-5 h-5 text-[#C9A227]" />
                </div>
                <div className="mt-3">
                  <span className="text-3xl sm:text-4xl font-black text-white">
                    {toPersianDigits(totalCount)}
                  </span>
                  <span className="text-xs text-[#E5C76B] font-light mr-2">مدل چادر</span>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-[#121212] border border-[#C9A227]/30 relative overflow-hidden group shadow-lg">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-[#F5F0E6]/80 font-bold">محصولات موجود</span>
                  <CheckCircle className="w-5 h-5 text-emerald-400" />
                </div>
                <div className="mt-3">
                  <span className="text-3xl sm:text-4xl font-black text-emerald-400">
                    {toPersianDigits(inStockCount)}
                  </span>
                  <span className="text-xs text-[#F5F0E6]/50 font-light mr-2">موجود در انبار</span>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-[#121212] border border-[#C9A227]/30 relative overflow-hidden group shadow-lg">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-[#F5F0E6]/80 font-bold">محصولات ناموجود</span>
                  <AlertTriangle className="w-5 h-5 text-amber-400" />
                </div>
                <div className="mt-3">
                  <span className="text-3xl sm:text-4xl font-black text-amber-400">
                    {toPersianDigits(outOfStockCount)}
                  </span>
                  <span className="text-xs text-[#F5F0E6]/50 font-light mr-2">عدم موجودی</span>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-[#121212] border border-[#C9A227]/30 relative overflow-hidden group shadow-lg">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-[#F5F0E6]/80 font-bold">محصولات جدید</span>
                  <Sparkles className="w-5 h-5 text-[#E5C76B]" />
                </div>
                <div className="mt-3">
                  <span className="text-3xl sm:text-4xl font-black text-[#E5C76B]">
                    {toPersianDigits(newProductsCount)}
                  </span>
                  <span className="text-xs text-[#F5F0E6]/50 font-light mr-2">کالکشن جدید</span>
                </div>
              </div>
            </div>

            {/* Latest Added Products Section */}
            <div className="p-6 rounded-3xl bg-[#121212] border border-[#C9A227]/30 space-y-5 shadow-xl">
              <div className="flex items-center justify-between border-b border-[#C9A227]/20 pb-4">
                <div className="flex items-center gap-2.5">
                  <Clock className="w-5 h-5 text-[#C9A227]" />
                  <h2 className="text-lg sm:text-xl font-black text-white">آخرین محصولات اضافه‌شده</h2>
                </div>
                <button
                  onClick={() => setActiveTab('products')}
                  className="text-xs font-bold text-[#E5C76B] hover:text-white underline decoration-[#C9A227]"
                >
                  مشاهده تمام محصولات ({toPersianDigits(totalCount)}) ←
                </button>
              </div>

              <div className="space-y-3">
                {latestProducts.map((product) => (
                  <div
                    key={product.id}
                    className="p-3.5 rounded-2xl bg-[#181818] border border-[#C9A227]/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-[#C9A227]/60 transition-all"
                  >
                    <div className="flex items-center gap-3.5">
                      <img
                        src={product.imageUrl}
                        alt={product.name}
                        className="w-14 h-16 rounded-xl object-cover border border-[#C9A227]/30 flex-shrink-0"
                        referrerPolicy="no-referrer"
                      />
                      <div className="space-y-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="px-2 py-0.5 rounded-full bg-[#1C170B] text-[#E5C76B] text-[10px] font-bold">
                            {categoryMap[product.category] || product.categoryLabel}
                          </span>
                          {product.isNew && (
                            <span className="px-1.5 py-0.5 rounded bg-[#C9A227] text-black text-[9px] font-black">
                              جدید
                            </span>
                          )}
                        </div>
                        <h4 className="text-sm font-bold text-white truncate max-w-md">
                          {product.name}
                        </h4>
                        <div className="text-xs text-[#E5C76B] font-mono font-bold">
                          {formatToman(product.price)}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => handleToggleStock(product)}
                        className={`px-2.5 py-1 rounded-lg text-xs font-bold border transition-all ${
                          product.inStock
                            ? 'bg-emerald-950/50 text-emerald-300 border-emerald-500/40'
                            : 'bg-red-950/50 text-red-300 border-red-500/40'
                        }`}
                      >
                        {product.inStock ? 'موجود' : 'ناموجود'}
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setEditingProduct(product);
                          setIsEditModalOpen(true);
                        }}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#1C170B] border border-[#C9A227]/40 text-xs font-bold text-[#E5C76B] hover:bg-[#C9A227] hover:text-black transition-all"
                      >
                        <Edit className="w-3.5 h-3.5" />
                        <span>ویرایش</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Admin Backup & Actions Card */}
            <div className="p-6 rounded-3xl bg-[#121212] border border-[#C9A227]/25 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <h3 className="text-base font-black text-white">پشتیبان‌گیری و بازنشانی اطلاعات کاتالوگ</h3>
                <p className="text-xs text-[#E5C76B] font-light">
                  دانلود فایل پشتیبان محصولات به همراه تصاویر و ویژگی‌ها جهت نگهداری آفلاین
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => exportProductsToJSON(products)}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#181818] border border-[#C9A227]/40 text-xs font-bold text-[#E5C76B] hover:bg-[#1C170B] transition-all cursor-pointer"
                >
                  <Download className="w-4 h-4 text-[#C9A227]" />
                  <span>دانلود پشتیبان JSON</span>
                </button>

                <label className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#181818] border border-[#C9A227]/40 text-xs font-bold text-[#E5C76B] hover:bg-[#1C170B] transition-all cursor-pointer">
                  <Upload className="w-4 h-4 text-[#C9A227]" />
                  <span>بارگذاری پشتیبان</span>
                  <input
                    type="file"
                    accept=".json"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                </label>

                <button
                  onClick={async () => {
                    if (window.confirm('آیا از بازنشانی کلیه محصولات به کاتالوگ پیش‌فرض اطمینان دارید؟')) {
                      await onResetProducts();
                      showToast('محصولات به حالت پیش‌فرض بازنشانی شدند.');
                    }
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#181818] border border-red-500/30 text-xs font-bold text-red-300 hover:bg-red-950/50 transition-all cursor-pointer"
                  title="بازنشانی به کاتالوگ کارخانه"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>بازنشانی</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================
            TAB 2: PRODUCTS MANAGEMENT
        ======================================================== */}
        {activeTab === 'products' && (
          <div className="space-y-6 animate-fadeIn">
            {/* Search, Category and Stock Filter Bar */}
            <div className="bg-[#121212] border border-[#C9A227]/30 rounded-2xl p-4 sm:p-5 space-y-4 shadow-lg">
              <div className="flex flex-col md:flex-row items-center gap-3">
                {/* Search Input */}
                <div className="relative w-full md:flex-1">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="جستجو بر اساس نام چادر، مدل، جنس پارچه یا کد..."
                    className="w-full pl-4 pr-10 py-2.5 rounded-xl bg-[#0A0A0A] border border-[#C9A227]/30 text-white text-xs sm:text-sm focus:outline-none focus:border-[#C9A227] transition-all"
                  />
                  <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#C9A227]" />
                  {searchQuery && (
                    <button
                      onClick={() => setSearchQuery('')}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-[#F5F0E6]/60 hover:text-white"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>

                {/* Category Select */}
                <div className="w-full md:w-56">
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl bg-[#0A0A0A] border border-[#C9A227]/30 text-white text-xs sm:text-sm focus:outline-none focus:border-[#C9A227] cursor-pointer"
                  >
                    <option value="all">همه مدل‌ها ({toPersianDigits(totalCount)})</option>
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Stock Filter Select */}
                <div className="w-full md:w-48">
                  <select
                    value={stockFilter}
                    onChange={(e) => setStockFilter(e.target.value as 'all' | 'inStock' | 'outOfStock')}
                    className="w-full px-3 py-2.5 rounded-xl bg-[#0A0A0A] border border-[#C9A227]/30 text-white text-xs sm:text-sm focus:outline-none focus:border-[#C9A227] cursor-pointer"
                  >
                    <option value="all">تمام وضعیت‌های موجودی</option>
                    <option value="inStock">فقط موجود در انبار</option>
                    <option value="outOfStock">فقط ناموجودها</option>
                  </select>
                </div>

                {/* Sort By Select */}
                <div className="w-full md:w-48">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as any)}
                    className="w-full px-3 py-2.5 rounded-xl bg-[#0A0A0A] border border-[#C9A227]/30 text-white text-xs sm:text-sm focus:outline-none focus:border-[#C9A227] cursor-pointer"
                  >
                    <option value="id">ترتیب پیش‌فرض</option>
                    <option value="priceDesc">گران‌ترین به ارزان‌ترین</option>
                    <option value="priceAsc">ارزان‌ترین به گران‌ترین</option>
                    <option value="name">مرتب‌سازی الفبایی</option>
                  </select>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs text-[#F5F0E6]/70 pt-1 border-t border-[#C9A227]/15">
                <span>
                  نمایش <strong className="text-[#E5C76B] font-bold">{toPersianDigits(filteredProducts.length)}</strong> محصول از مجموع {toPersianDigits(totalCount)}
                </span>
                {(searchQuery || selectedCategory !== 'all' || stockFilter !== 'all') && (
                  <button
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedCategory('all');
                      setStockFilter('all');
                    }}
                    className="text-[#E5C76B] hover:underline cursor-pointer"
                  >
                    پاک کردن فیلترها
                  </button>
                )}
              </div>
            </div>

            {/* Products List */}
            {filteredProducts.length === 0 ? (
              <div className="p-12 text-center rounded-3xl bg-[#121212] border border-[#C9A227]/20 space-y-4">
                <Package className="w-12 h-12 text-[#C9A227]/50 mx-auto" />
                <h3 className="text-lg font-black text-white">محصولی با این مشخصات یافت نشد</h3>
                <p className="text-xs text-[#F5F0E6]/70">
                  می‌توانید فیلترهای جستجو را پاک کنید یا محصول جدیدی به فروشگاه اضافه نمایید.
                </p>
                <button
                  onClick={() => {
                    setEditingProduct(null);
                    setIsEditModalOpen(true);
                  }}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl font-bold text-xs text-[#080808] bg-[#C9A227] hover:bg-[#E5C76B] transition-all cursor-pointer"
                >
                  <Plus className="w-4 h-4 text-black" />
                  <span>افزودن اولین محصول</span>
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {filteredProducts.map((product) => {
                  const hasDiscount = Boolean(product.originalPrice && product.originalPrice > product.price);

                  return (
                    <div
                      key={product.id}
                      id={`admin-product-row-${product.id}`}
                      className="bg-[#151515] border border-[#C9A227]/25 hover:border-[#C9A227] rounded-2xl p-4 transition-all hover:shadow-xl hover:shadow-[#C9A227]/10 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                    >
                      {/* Left: Product Info & Thumb */}
                      <div className="flex items-start sm:items-center gap-4 flex-1">
                        <div className="w-20 h-24 sm:w-20 sm:h-24 rounded-xl overflow-hidden bg-[#0A0A0A] border border-[#C9A227]/30 flex-shrink-0 relative">
                          <img
                            src={product.imageUrl}
                            alt={product.name}
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                          {product.isNew && (
                            <span className="absolute top-1 right-1 bg-[#C9A227] text-black text-[9px] font-black px-1.5 py-0.2 rounded">
                              جدید
                            </span>
                          )}
                        </div>

                        <div className="space-y-1.5 flex-1 min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="px-2.5 py-0.5 rounded-full bg-[#1C170B] border border-[#C9A227]/40 text-[#E5C76B] text-[10px] font-black">
                              {categoryMap[product.category] || product.categoryLabel}
                            </span>
                            <span className="text-[11px] text-[#F5F0E6]/50 font-mono">
                              شناسه: {product.id}
                            </span>
                            {product.isPopular && (
                              <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 text-[10px] font-bold">
                                ★ پرفروش
                              </span>
                            )}
                          </div>

                          <h3 className="text-sm sm:text-base font-black text-white truncate">
                            {product.name}
                          </h3>

                          <div className="flex flex-wrap items-center gap-y-1 gap-x-4 text-xs text-[#F5F0E6]/75">
                            <span>مدل: <strong className="text-white">{product.model}</strong></span>
                            <span>پارچه: <strong className="text-[#E5C76B]">{product.fabric}</strong></span>
                            <span className="hidden sm:inline">
                              سایزها: {product.sizes.map((s) => toPersianDigits(s)).join('، ')}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Right: Price, Stock, Actions */}
                      <div className="flex flex-wrap items-center justify-between lg:justify-end gap-3 pt-3 lg:pt-0 border-t lg:border-t-0 border-[#C9A227]/15">
                        {/* Price */}
                        <div className="text-right lg:text-left min-w-[130px]">
                          <div className="text-sm sm:text-base font-black text-[#E5C76B] font-mono">
                            {formatToman(product.price)}
                          </div>
                          {hasDiscount && product.originalPrice && (
                            <div className="text-[11px] text-[#F5F0E6]/40 line-through font-mono">
                              {formatToman(product.originalPrice)}
                            </div>
                          )}
                        </div>

                        {/* Stock Toggle */}
                        <button
                          type="button"
                          onClick={() => handleToggleStock(product)}
                          className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer border ${
                            product.inStock
                              ? 'bg-emerald-950/40 text-emerald-300 border-emerald-500/40 hover:bg-emerald-900/40'
                              : 'bg-red-950/40 text-red-300 border-red-500/40 hover:bg-red-900/40'
                          }`}
                          title="تغییر وضعیت موجودی"
                        >
                          <span className={`w-2 h-2 rounded-full ${product.inStock ? 'bg-emerald-400' : 'bg-red-400'}`} />
                          <span>{product.inStock ? 'موجود' : 'ناموجود'}</span>
                        </button>

                        {/* Action Buttons */}
                        <div className="flex items-center gap-1.5">
                          {/* Preview */}
                          <button
                            onClick={() => onViewProductDetails(product)}
                            className="p-2 rounded-xl bg-[#0D0D0D] border border-[#C9A227]/30 text-[#E5C76B] hover:bg-[#C9A227] hover:text-black transition-all cursor-pointer"
                            title="پیش‌نمایش جزئیات"
                          >
                            <Eye className="w-4 h-4" />
                          </button>

                          {/* Edit */}
                          <button
                            onClick={() => {
                              setEditingProduct(product);
                              setIsEditModalOpen(true);
                            }}
                            id={`edit-btn-${product.id}`}
                            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#1C170B] border border-[#C9A227]/50 text-xs font-black text-[#E5C76B] hover:bg-[#C9A227] hover:text-black transition-all cursor-pointer"
                          >
                            <Edit className="w-3.5 h-3.5" />
                            <span>ویرایش</span>
                          </button>

                          {/* Duplicate */}
                          <button
                            onClick={async () => {
                              await onDuplicateProduct(product);
                              showToast(`یک نسخه کپی از «${product.model || product.name}» ایجاد شد.`);
                            }}
                            className="p-2 rounded-xl bg-[#0D0D0D] border border-[#C9A227]/30 text-[#F5F0E6]/70 hover:text-white hover:bg-[#1A1A1A] transition-all cursor-pointer"
                            title="ایجاد مدل مشابه"
                          >
                            <Copy className="w-4 h-4" />
                          </button>

                          {/* Delete */}
                          <button
                            onClick={() => setProductToDelete(product)}
                            id={`delete-btn-${product.id}`}
                            className="p-2 rounded-xl bg-[#0D0D0D] border border-red-500/30 text-red-400 hover:bg-red-950/60 transition-all cursor-pointer"
                            title="حذف محصول"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* ========================================================
            TAB 3: CATEGORIES MANAGEMENT
        ======================================================== */}
        {activeTab === 'categories' && (
          <div className="animate-fadeIn">
            <CategoryManager
              categories={categories}
              products={products}
              onCreateCategory={(cat) => {
                onCreateCategory(cat);
                showToast(`دسته‌بندی «${cat.name}» با موفقیت ایجاد شد.`);
              }}
              onUpdateCategory={(id, updates) => {
                onUpdateCategory(id, updates);
                showToast(`دسته‌بندی با موفقیت ویرایش شد.`);
              }}
              onDeleteCategory={(id) => {
                onDeleteCategory(id);
                showToast(`دسته‌بندی با موفقیت حذف شد.`);
              }}
            />
          </div>
        )}

        {/* Product Edit / Create Modal */}
        <ProductEditModal
          isOpen={isEditModalOpen}
          product={editingProduct}
          categories={categories}
          onClose={() => {
            setIsEditModalOpen(false);
            setEditingProduct(null);
          }}
          onSave={async (saved) => {
            await onSaveProduct(saved);
            showToast(
              editingProduct
                ? `اطلاعات محصول با موفقیت به‌روزرسانی شد.`
                : `محصول با موفقیت اضافه شد.`
            );
          }}
        />

        {/* Delete Confirmation Modal */}
        {productToDelete && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn text-right">
            <div className="w-full max-w-md bg-[#151515] border-2 border-red-500/40 rounded-3xl p-6 shadow-2xl space-y-5">
              <div className="flex items-center gap-3 text-red-400">
                <div className="w-10 h-10 rounded-xl bg-red-950/60 border border-red-500/40 flex items-center justify-center flex-shrink-0">
                  <AlertTriangle className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-black text-white">حذف محصول</h3>
              </div>

              <p className="text-xs sm:text-sm text-[#F5F0E6]/80 leading-relaxed font-light">
                آیا مطمئن هستید که می‌خواهید این محصول را حذف کنید؟
              </p>
              <p className="text-xs text-[#E5C76B] font-bold">
                «{productToDelete.name}»
              </p>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  id="cancel-delete-btn"
                  onClick={() => setProductToDelete(null)}
                  className="px-5 py-2.5 rounded-xl bg-[#0D0D0D] border border-[#C9A227]/30 text-xs font-bold text-[#F5F0E6]/80 hover:bg-[#1A1A1A] transition-all cursor-pointer"
                >
                  انصراف
                </button>
                <button
                  type="button"
                  id="confirm-delete-btn"
                  onClick={handleConfirmDelete}
                  className="px-6 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white font-black text-xs shadow-xl transition-all cursor-pointer"
                >
                  بله، حذف کن
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
