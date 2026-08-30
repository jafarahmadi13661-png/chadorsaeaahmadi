import React, { useState, useEffect, useCallback } from 'react';
import { ActivePage, ChadorCategory, Product, CategoryInfo, User } from './types';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Categories } from './components/Categories';
import { ProductCatalog } from './components/ProductCatalog';
import { ProductDetailModal } from './components/ProductDetailModal';
import { AdminPanel } from './components/AdminPanel';
import { LoginPage } from './components/LoginPage';
import { WhyUs } from './components/WhyUs';
import { HowToOrder } from './components/HowToOrder';
import { AboutSection } from './components/AboutSection';
import { SupportSection } from './components/SupportSection';
import { ContactForm } from './components/ContactForm';
import { FAQSection } from './components/FAQSection';
import { QuickHelp } from './components/QuickHelp';
import { FloatingTelegramButton } from './components/FloatingTelegramButton';
import { SizeGuideModal } from './components/SizeGuideModal';
import { FabricGuideModal } from './components/FabricGuideModal';
import { TermsModal } from './components/TermsModal';
import { PrivacyModal } from './components/PrivacyModal';
import { Footer } from './components/Footer';
import { TELEGRAM_BOT_URL } from './utils/persian';
import { INITIAL_CHADOR_PRODUCTS, CHADOR_CATEGORIES_INFO } from './data/products';
import {
  getStoredProducts,
  saveStoredProducts,
  resetStoredProducts,
} from './utils/productStorage';
import {
  getMeApi,
  logoutApi,
  fetchProductsApi,
  createProductApi,
  updateProductApi,
  deleteProductApi,
  resetProductsApi,
  fetchCategoriesApi,
  createCategoryApi,
  updateCategoryApi,
  deleteCategoryApi,
  getStoredToken,
} from './utils/api';

export default function App() {
  // Navigation & User state
  const [activePage, setActivePage] = useState<ActivePage>('home');
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState<boolean>(true);

  // Products & Categories state
  const [products, setProducts] = useState<Product[]>(() => getStoredProducts());
  const [categories, setCategories] = useState<CategoryInfo[]>(() => CHADOR_CATEGORIES_INFO);
  const [selectedCategory, setSelectedCategory] = useState<ChadorCategory>('all');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  
  // Modals state
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [fabricGuideOpen, setFabricGuideOpen] = useState(false);
  const [termsOpen, setTermsOpen] = useState(false);
  const [privacyOpen, setPrivacyOpen] = useState(false);

  // 1. Initial Authentication Check
  useEffect(() => {
    const checkAuth = async () => {
      const token = getStoredToken();
      if (token) {
        try {
          const res = await getMeApi();
          if (res.success && res.user) {
            setCurrentUser(res.user);
          } else {
            setCurrentUser(null);
          }
        } catch {
          setCurrentUser(null);
        }
      }
      setAuthLoading(false);
    };

    checkAuth();
  }, []);

  // 2. Fetch remote products & categories from server
  const loadDataFromServer = useCallback(async () => {
    try {
      const remoteProducts = await fetchProductsApi();
      if (remoteProducts && remoteProducts.length > 0) {
        setProducts(remoteProducts);
        saveStoredProducts(remoteProducts);
      }
    } catch {
      // Fallback to local products
      const local = getStoredProducts();
      if (local && local.length > 0) {
        setProducts(local);
      }
    }

    try {
      const remoteCategories = await fetchCategoriesApi();
      if (remoteCategories && remoteCategories.length > 0) {
        setCategories(remoteCategories);
      }
    } catch {
      // Fallback
      setCategories(CHADOR_CATEGORIES_INFO);
    }
  }, []);

  useEffect(() => {
    loadDataFromServer();
  }, [loadDataFromServer]);

  // 3. Sync URL pathname / hash on load and popstate
  useEffect(() => {
    const handleUrlRoute = () => {
      const path = window.location.pathname.toLowerCase();
      const hash = window.location.hash.toLowerCase();

      if (path === '/admin' || hash === '#admin') {
        setActivePage('admin');
      } else if (path === '/login' || hash === '#login') {
        setActivePage('login');
      }
    };

    handleUrlRoute();
    window.addEventListener('popstate', handleUrlRoute);
    return () => window.removeEventListener('popstate', handleUrlRoute);
  }, []);

  // 4. Protect admin route
  useEffect(() => {
    if (!authLoading && activePage === 'admin' && currentUser?.role !== 'admin') {
      // User is not logged in as admin, redirect to login page
      setActivePage('login');
    }
  }, [activePage, currentUser, authLoading]);

  // Handle Login / Logout
  const handleLoginSuccess = (user: User) => {
    setCurrentUser(user);
    if (user.role === 'admin') {
      setActivePage('admin');
    } else {
      setActivePage('home');
    }
  };

  const handleLogout = async () => {
    await logoutApi();
    setCurrentUser(null);
    setActivePage('login');
    if (window.history.pushState) {
      window.history.pushState(null, '', '/login');
    }
  };

  // Safe Navigation Handler
  const handleNavigate = (page: ActivePage) => {
    if (page === 'admin' && currentUser?.role !== 'admin') {
      setActivePage('login');
    } else {
      setActivePage(page);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Product CRUD actions with Server Sync
  const handleSaveProduct = async (updatedOrNewProduct: Product) => {
    const existsIndex = products.findIndex((p) => p.id === updatedOrNewProduct.id);

    // Optimistic UI update
    let updatedList: Product[];
    if (existsIndex >= 0) {
      updatedList = [...products];
      updatedList[existsIndex] = updatedOrNewProduct;
    } else {
      updatedList = [updatedOrNewProduct, ...products];
    }
    setProducts(updatedList);
    saveStoredProducts(updatedList);

    // Server update
    try {
      if (existsIndex >= 0) {
        await updateProductApi(updatedOrNewProduct.id, updatedOrNewProduct);
      } else {
        await createProductApi(updatedOrNewProduct);
      }
    } catch (err) {
      console.error('Server save error:', err);
    }
  };

  const handleDeleteProduct = async (productId: string) => {
    const updated = products.filter((p) => p.id !== productId);
    setProducts(updated);
    saveStoredProducts(updated);

    try {
      await deleteProductApi(productId);
    } catch (err) {
      console.error('Server delete error:', err);
    }
  };

  const handleDuplicateProduct = async (productToDuplicate: Product) => {
    const newProduct: Product = {
      ...productToDuplicate,
      id: `chador-${Date.now().toString(36)}`,
      name: `${productToDuplicate.name} (طرح جدید)`,
      model: `${productToDuplicate.model} (طرح جدید)`,
      isNew: true,
    };
    const updated = [newProduct, ...products];
    setProducts(updated);
    saveStoredProducts(updated);

    try {
      await createProductApi(newProduct);
    } catch (err) {
      console.error('Server duplicate error:', err);
    }
  };

  const handleResetProducts = async () => {
    try {
      const res = await resetProductsApi();
      if (res.success && res.products) {
        setProducts(res.products);
        saveStoredProducts(res.products);
        return;
      }
    } catch (err) {
      console.error('Reset error:', err);
    }
    const initialData = resetStoredProducts();
    setProducts(initialData);
  };

  const handleImportProducts = (importedProducts: Product[]) => {
    setProducts(importedProducts);
    saveStoredProducts(importedProducts);
  };

  // Category Actions
  const handleCreateCategory = async (cat: CategoryInfo) => {
    const updated = [...categories, cat];
    setCategories(updated);
    try {
      await createCategoryApi(cat);
    } catch (err) {
      console.error('Create category server error:', err);
    }
  };

  const handleUpdateCategory = async (id: string, updates: Partial<CategoryInfo>) => {
    const updated = categories.map((c) => (c.id === id ? { ...c, ...updates } : c));
    setCategories(updated);
    try {
      await updateCategoryApi(id, updates);
    } catch (err) {
      console.error('Update category server error:', err);
    }
  };

  const handleDeleteCategory = async (id: string) => {
    const updated = categories.filter((c) => c.id !== id);
    setCategories(updated);
    try {
      await deleteCategoryApi(id);
    } catch (err) {
      console.error('Delete category server error:', err);
    }
  };

  const handleSelectCategoryFromHeroOrCategories = (cat: ChadorCategory) => {
    setSelectedCategory(cat);
    setActivePage('products');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleViewProductsFromHero = () => {
    setActivePage('products');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#080808] text-[#F5F0E6] flex flex-col justify-between selection:bg-[#C9A227] selection:text-black font-sans">
      
      {/* Top Navbar */}
      <Navbar
        activePage={activePage}
        setActivePage={handleNavigate}
        currentUser={currentUser}
        onLogout={handleLogout}
      />

      {/* Main Content Area based on Active Page */}
      <main className="flex-1">
        {/* LOGIN PAGE */}
        {activePage === 'login' && (
          <div className="animate-fadeIn">
            <LoginPage
              onLoginSuccess={handleLoginSuccess}
              onNavigateHome={() => handleNavigate('home')}
              setActivePage={handleNavigate}
            />
          </div>
        )}

        {/* HOME PAGE */}
        {activePage === 'home' && (
          <div className="animate-fadeIn space-y-0">
            <Hero onViewProducts={handleViewProductsFromHero} />
            <Categories
              products={products}
              categories={categories}
              onSelectCategory={handleSelectCategoryFromHeroOrCategories}
            />
            <WhyUs />
            <ProductCatalog
              products={products}
              categories={categories}
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
              onViewProductDetails={setSelectedProduct}
              onOpenSizeGuide={() => setSizeGuideOpen(true)}
              onOpenFabricGuide={() => setFabricGuideOpen(true)}
              onOpenAdmin={() => handleNavigate('admin')}
            />
            <HowToOrder />
            <AboutSection />
            <SupportSection />
            <QuickHelp />
            <FAQSection />
            <ContactForm />
          </div>
        )}

        {/* PRODUCTS CATALOG PAGE */}
        {activePage === 'products' && (
          <div className="animate-fadeIn py-4">
            <ProductCatalog
              products={products}
              categories={categories}
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
              onViewProductDetails={setSelectedProduct}
              onOpenSizeGuide={() => setSizeGuideOpen(true)}
              onOpenFabricGuide={() => setFabricGuideOpen(true)}
              onOpenAdmin={() => handleNavigate('admin')}
            />
            <QuickHelp />
          </div>
        )}

        {/* CATEGORIES EXPLORATION PAGE */}
        {activePage === 'categories' && (
          <div className="animate-fadeIn py-4 space-y-8">
            <Categories
              products={products}
              categories={categories}
              onSelectCategory={handleSelectCategoryFromHeroOrCategories}
            />
            <ProductCatalog
              products={products}
              categories={categories}
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
              onViewProductDetails={setSelectedProduct}
              onOpenSizeGuide={() => setSizeGuideOpen(true)}
              onOpenFabricGuide={() => setFabricGuideOpen(true)}
              onOpenAdmin={() => handleNavigate('admin')}
            />
          </div>
        )}

        {/* ADMIN MANAGEMENT PANEL */}
        {activePage === 'admin' && (
          <div className="animate-fadeIn">
            <AdminPanel
              currentUser={currentUser}
              products={products}
              categories={categories}
              onSaveProduct={handleSaveProduct}
              onDeleteProduct={handleDeleteProduct}
              onDuplicateProduct={handleDuplicateProduct}
              onResetProducts={handleResetProducts}
              onImportProducts={handleImportProducts}
              onCreateCategory={handleCreateCategory}
              onUpdateCategory={handleUpdateCategory}
              onDeleteCategory={handleDeleteCategory}
              onViewProductDetails={setSelectedProduct}
              onBackToShop={() => handleNavigate('home')}
              onLogout={handleLogout}
            />
          </div>
        )}

        {/* ABOUT PAGE */}
        {activePage === 'about' && (
          <div className="animate-fadeIn py-8 space-y-12">
            <AboutSection />
            <WhyUs />
            <QuickHelp />
          </div>
        )}

        {/* HOW TO ORDER PAGE */}
        {activePage === 'how-to-order' && (
          <div className="animate-fadeIn py-8 space-y-12">
            <HowToOrder />
            <SupportSection />
            <QuickHelp />
          </div>
        )}

        {/* SUPPORT PAGE */}
        {activePage === 'support' && (
          <div className="animate-fadeIn py-8 space-y-12">
            <SupportSection />
            <QuickHelp />
            <ContactForm />
          </div>
        )}

        {/* CONTACT PAGE */}
        {activePage === 'contact' && (
          <div className="animate-fadeIn py-8 space-y-12">
            <ContactForm />
            <SupportSection />
          </div>
        )}

        {/* FAQ PAGE */}
        {activePage === 'faq' && (
          <div className="animate-fadeIn py-8 space-y-12">
            <FAQSection />
            <QuickHelp />
          </div>
        )}

        {/* TERMS PAGE */}
        {activePage === 'terms' && (
          <div className="max-w-4xl mx-auto px-4 py-16 text-right animate-fadeIn space-y-8">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white border-b border-[#C9A227]/30 pb-4">
              قوانین و شرایط خرید چادر سرای احمدی
            </h1>
            <div className="space-y-6 text-sm text-[#F5F0E6]/85 leading-relaxed font-light">
              <p>تمامی سفارش‌های مشتریان گرامی از طریق ربات رسمی تلگرام ثبت و پردازش می‌شوند.</p>
              <p>سفارش‌ها با بسته‌بندی محکم و ضد ضربه از طریق پست پیشتاز به تمام نقاط کشور ارسال می‌گردند.</p>
              <p>در صورت وجود هرگونه مغایرت در سایز درخواستی یا ایراد در دوخت و پارچه، هماهنگی‌های لازم جهت تعویض با پشتیبانی فروشگاه انجام می‌پذیرد.</p>
            </div>
          </div>
        )}

        {/* PRIVACY PAGE */}
        {activePage === 'privacy' && (
          <div className="max-w-4xl mx-auto px-4 py-16 text-right animate-fadeIn space-y-8">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white border-b border-[#C9A227]/30 pb-4">
              حریم خصوصی کاربران چادر سرای احمدی
            </h1>
            <div className="space-y-6 text-sm text-[#F5F0E6]/85 leading-relaxed font-light">
              <p>چادر سرای احمدی حفظ حریم خصوصی کاربران را خط قرمز خود می‌داند.</p>
              <p>اطلاعات تماس و آدرس پستی ثبت‌شده صرفاً برای پردازش و ارسال سفارش‌های شما استفاده شده و تحت هیچ عنوان در اختیار اشخاص یا سازمان‌های ثالث قرار نمی‌گیرد.</p>
              <p>ارتباط با مشتریان از طریق بسترهای امن و ربات رسمی تلگرام انجام می‌شود و سوابق گفتگوها کاملاً محرمانه تلقی می‌گردد.</p>
            </div>
          </div>
        )}
      </main>

      {/* Floating Telegram Order Button */}
      <FloatingTelegramButton />

      {/* Product Detail Modal */}
      {selectedProduct && (
        <ProductDetailModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onOpenSizeGuide={() => setSizeGuideOpen(true)}
        />
      )}

      {/* Helper Modals */}
      <SizeGuideModal
        isOpen={sizeGuideOpen}
        onClose={() => setSizeGuideOpen(false)}
      />

      <FabricGuideModal
        isOpen={fabricGuideOpen}
        onClose={() => setFabricGuideOpen(false)}
      />

      <TermsModal
        isOpen={termsOpen}
        onClose={() => setTermsOpen(false)}
      />

      <PrivacyModal
        isOpen={privacyOpen}
        onClose={() => setPrivacyOpen(false)}
      />

      {/* Luxury Footer */}
      <Footer
        setActivePage={handleNavigate}
        onOpenTerms={() => setTermsOpen(true)}
        onOpenPrivacy={() => setPrivacyOpen(true)}
      />

    </div>
  );
}
