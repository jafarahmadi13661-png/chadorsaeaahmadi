import React, { useState, useEffect } from 'react';
import {
  X,
  Save,
  Plus,
  Trash2,
  Image as ImageIcon,
  Sparkles,
  Check,
  Tag,
  AlertCircle,
  ArrowUp,
  ArrowDown,
  Star,
} from 'lucide-react';
import { Product, CategoryInfo } from '../types';
import { toPersianDigits, formatToman } from '../utils/persian';
import { CHADOR_IMAGE_PRESETS } from '../data/productImages';

interface ProductEditModalProps {
  isOpen: boolean;
  product: Product | null; // null means adding a new product
  categories?: CategoryInfo[];
  onClose: () => void;
  onSave: (product: Product) => void;
}

const DEFAULT_CATEGORIES: { id: string; label: string }[] = [
  { id: 'khabarnegar', label: 'چادر خبرنگاری' },
  { id: 'abaya', label: 'چادر عبایی' },
  { id: 'shaldar', label: 'چادر شالدار' },
  { id: 'negindar', label: 'چادر نگیندار' },
  { id: 'sadeh', label: 'چادر ساده' },
  { id: 'majlesi', label: 'چادر مجلسی' },
];

const DEFAULT_SIZES = ['۱۵۰', '۱۵۵', '۱۶۰', '۱۶۵', '۱۷۰', '۱۷۵'];

export const ProductEditModal: React.FC<ProductEditModalProps> = ({
  isOpen,
  product,
  categories,
  onClose,
  onSave,
}) => {
  const isEditing = Boolean(product);

  // Form State
  const [name, setName] = useState('');
  const [category, setCategory] = useState('khabarnegar');
  const [model, setModel] = useState('');
  const [fabric, setFabric] = useState('');
  const [color, setColor] = useState('مشکی مات جت بلک');
  const [price, setPrice] = useState<number | ''>(1500000);
  const [originalPrice, setOriginalPrice] = useState<number | ''>('');
  const [inStock, setInStock] = useState(true);
  const [stockStatus, setStockStatus] = useState('موجود در انبار');
  const [sizes, setSizes] = useState<string[]>(['۱۵۰', '۱۵۵', '۱۶۰', '۱۶۵', '۱۷۰']);
  const [customSizeInput, setCustomSizeInput] = useState('');
  const [shortDescription, setShortDescription] = useState('');
  const [description, setDescription] = useState('');
  const [features, setFeatures] = useState<string[]>([]);
  const [newFeatureInput, setNewFeatureInput] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [additionalImages, setAdditionalImages] = useState<string[]>([]);
  const [newGalleryImageInput, setNewGalleryImageInput] = useState('');
  const [isPopular, setIsPopular] = useState(false);
  const [isNew, setIsNew] = useState(false);

  // UI Tabs / Modals inside
  const [showPresets, setShowPresets] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // Category options list
  const categoryOptions = categories && categories.length > 0
    ? categories.map((c) => ({ id: c.id, label: c.name }))
    : DEFAULT_CATEGORIES;

  // Populate form when product changes
  useEffect(() => {
    if (product) {
      setName(product.name || '');
      setCategory(product.category || 'khabarnegar');
      setModel(product.model || '');
      setFabric(product.fabric || '');
      setColor(product.color || 'مشکی مات');
      setPrice(product.price || 0);
      setOriginalPrice(product.originalPrice || '');
      setInStock(product.inStock !== false);
      setStockStatus(product.stockStatus || 'موجود در انبار');
      setSizes(product.sizes && product.sizes.length > 0 ? product.sizes : DEFAULT_SIZES);
      setShortDescription(product.shortDescription || (product.description ? product.description.slice(0, 110) + '...' : ''));
      setDescription(product.description || '');
      setFeatures(product.features && product.features.length > 0 ? [...product.features] : []);
      setImageUrl(product.imageUrl || '');
      setAdditionalImages(product.additionalImages && product.additionalImages.length > 0 ? [...product.additionalImages] : []);
      setIsPopular(Boolean(product.isPopular));
      setIsNew(Boolean(product.isNew));
    } else {
      // New product defaults
      setName('');
      setCategory('khabarnegar');
      setModel('');
      setFabric('');
      setColor('مشکی مات جت بلک');
      setPrice(1500000);
      setOriginalPrice('');
      setInStock(true);
      setStockStatus('موجود در انبار');
      setSizes(['۱۵۰', '۱۵۵', '۱۶۰', '۱۶۵', '۱۷۰', '۱۷۵']);
      setShortDescription('');
      setDescription('');
      setFeatures([
        'پارچه اعلا و بدون چروک‌پذیری',
        'ایستایی فوق‌العاده روی سر',
        'دوخت تمیز و مزونی با نخ ابریشم',
      ]);
      setImageUrl(CHADOR_IMAGE_PRESETS[0].url);
      setAdditionalImages([]);
      setIsPopular(false);
      setIsNew(true);
    }
    setErrorMessage('');
    setShowPresets(false);
    setNewGalleryImageInput('');
  }, [product, isOpen]);

  if (!isOpen) return null;

  // Toggle Size
  const handleToggleSize = (size: string) => {
    if (sizes.includes(size)) {
      if (sizes.length === 1) {
        setErrorMessage('حداقل یک سایز باید برای محصول فعال باشد.');
        return;
      }
      setSizes(sizes.filter((s) => s !== size));
    } else {
      setSizes([...sizes, size]);
    }
    setErrorMessage('');
  };

  // Add custom size
  const handleAddCustomSize = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanSize = customSizeInput.trim();
    if (!cleanSize) return;
    if (!sizes.includes(cleanSize)) {
      setSizes([...sizes, cleanSize]);
    }
    setCustomSizeInput('');
  };

  // Add feature item
  const handleAddFeature = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanFeature = newFeatureInput.trim();
    if (!cleanFeature) return;
    setFeatures([...features, cleanFeature]);
    setNewFeatureInput('');
  };

  // Remove feature item
  const handleRemoveFeature = (index: number) => {
    setFeatures(features.filter((_, i) => i !== index));
  };

  // Gallery image handlers
  const handleAddGalleryImage = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanUrl = newGalleryImageInput.trim();
    if (!cleanUrl) return;
    setAdditionalImages([...additionalImages, cleanUrl]);
    setNewGalleryImageInput('');
  };

  const handleRemoveGalleryImage = (index: number) => {
    setAdditionalImages(additionalImages.filter((_, i) => i !== index));
  };

  const handleMoveGalleryImage = (index: number, direction: 'up' | 'down') => {
    const targetIdx = direction === 'up' ? index - 1 : index + 1;
    if (targetIdx < 0 || targetIdx >= additionalImages.length) return;
    const updated = [...additionalImages];
    const temp = updated[index];
    updated[index] = updated[targetIdx];
    updated[targetIdx] = temp;
    setAdditionalImages(updated);
  };

  const handleSetMainImage = (img: string) => {
    // Swap main and gallery image
    const oldMain = imageUrl;
    setImageUrl(img);
    setAdditionalImages(additionalImages.map((i) => (i === img ? oldMain : i)));
  };

  // Save submit handler
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim()) {
      setErrorMessage('لطفاً عنوان و نام کامل محصول را وارد فرمایید.');
      return;
    }

    if (!model.trim()) {
      setModel(name.trim());
    }

    if (!fabric.trim()) {
      setErrorMessage('لطفاً مشخصات جنس پارچه را تکمیل فرمایید.');
      return;
    }

    const numericPrice = typeof price === 'number' ? price : Number(price);
    if (!numericPrice || numericPrice <= 0) {
      setErrorMessage('لطفاً قیمت معتبر به تومان وارد نمایید.');
      return;
    }

    if (!imageUrl.trim()) {
      setErrorMessage('لطفاً آدرس تصویر اصلی یا یکی از تصاویر پیشنهادی را انتخاب فرمایید.');
      return;
    }

    const currentCatObj = categoryOptions.find((c) => c.id === category);
    const categoryLabel = currentCatObj ? currentCatObj.label : 'چادر';

    const savedProduct: Product = {
      id: product?.id || `chador-${Date.now().toString(36)}`,
      name: name.trim(),
      category,
      categoryLabel,
      model: model.trim() || name.trim(),
      fabric: fabric.trim(),
      color: color.trim() || 'مشکی مات',
      sizes: sizes.length > 0 ? sizes : DEFAULT_SIZES,
      price: numericPrice,
      originalPrice: originalPrice ? Number(originalPrice) : undefined,
      inStock,
      stockStatus: inStock ? (stockStatus.trim() || 'موجود در انبار') : 'ناموجود',
      shortDescription: shortDescription.trim() || (description ? description.slice(0, 110) + '...' : ''),
      description: description.trim() || `چادر مدل ${model.trim() || name.trim()} با پارچه ${fabric.trim()}`,
      features: features.length > 0 ? features : ['تراکم بافت بالا و ماندگاری رنگ'],
      imageUrl: imageUrl.trim(),
      additionalImages: additionalImages.filter(Boolean),
      isPopular,
      isNew,
    };

    onSave(savedProduct);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md overflow-y-auto animate-fadeIn text-right">
      <div
        className="relative w-full max-w-3xl bg-[#121212] border-2 border-[#C9A227]/40 rounded-3xl shadow-2xl overflow-hidden my-auto flex flex-col max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-[#181818] border-b border-[#C9A227]/25 text-right">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#1C170B] border border-[#C9A227]/50 flex items-center justify-center text-[#E5C76B]">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-black text-white">
                {isEditing ? 'ویرایش محصول' : 'افزودن محصول جدید'}
              </h2>
              <p className="text-xs text-[#E5C76B] font-light mt-0.5">
                {isEditing ? `شناسه محصول: ${product?.id}` : 'مشخصات کامل چادر جدید را تکمیل فرمایید'}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-[#0D0D0D] border border-[#C9A227]/30 text-[#F5F0E6]/70 hover:text-white hover:bg-[#C9A227]/20 transition-all cursor-pointer"
            aria-label="بستن"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body - Scrollable Form */}
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-6 text-right">
          {/* Error Alert */}
          {errorMessage && (
            <div className="p-4 rounded-xl bg-red-950/60 border border-red-500/50 text-red-200 text-xs font-bold flex items-center gap-3 animate-fadeIn">
              <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* 1. Basic Info Section */}
          <div className="space-y-4">
            <h3 className="text-xs uppercase tracking-widest text-[#C9A227] font-black border-r-2 border-[#C9A227] pr-2.5">
              ۱. اطلاعات و عنوان چادر
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Product Full Name */}
              <div className="sm:col-span-2 space-y-1.5">
                <label className="block text-xs font-bold text-[#F5F0E6]/90">
                  نام محصول <span className="text-[#C9A227]">*</span>
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="مثال: چادر خبرنگاری مدل صدف با پارچه کرپ رویال"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#0A0A0A] border border-[#C9A227]/30 text-white text-xs sm:text-sm focus:outline-none focus:border-[#C9A227] transition-all"
                  required
                />
              </div>

              {/* Category */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-[#F5F0E6]/90">
                  دسته‌بندی <span className="text-[#C9A227]">*</span>
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#0A0A0A] border border-[#C9A227]/30 text-white text-xs sm:text-sm focus:outline-none focus:border-[#C9A227] transition-all cursor-pointer"
                >
                  {categoryOptions.map((opt) => (
                    <option key={opt.id} value={opt.id} className="bg-[#151515] text-white">
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Model Name */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-[#F5F0E6]/90">
                  مدل چادر <span className="text-[#C9A227]">*</span>
                </label>
                <input
                  type="text"
                  value={model}
                  onChange={(e) => setModel(e.target.value)}
                  placeholder="مثال: خبرنگاری صدف، عبایی جده، شالدار حلزونی"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#0A0A0A] border border-[#C9A227]/30 text-white text-xs sm:text-sm focus:outline-none focus:border-[#C9A227] transition-all"
                  required
                />
              </div>

              {/* Fabric */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-[#F5F0E6]/90">
                  جنس پارچه <span className="text-[#C9A227]">*</span>
                </label>
                <input
                  type="text"
                  value={fabric}
                  onChange={(e) => setFabric(e.target.value)}
                  placeholder="مثال: کرپ رویال اعلا، کرپ الگانس ژاپن، حریر ندا دبی"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#0A0A0A] border border-[#C9A227]/30 text-white text-xs sm:text-sm focus:outline-none focus:border-[#C9A227] transition-all"
                  required
                />
              </div>

              {/* Color */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-[#F5F0E6]/90">
                  رنگ
                </label>
                <input
                  type="text"
                  value={color}
                  onChange={(e) => setColor(e.target.value)}
                  placeholder="مثال: مشکی مات جت بلک، زغالی عمیق"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#0A0A0A] border border-[#C9A227]/30 text-white text-xs sm:text-sm focus:outline-none focus:border-[#C9A227] transition-all"
                />
              </div>
            </div>
          </div>

          {/* 2. Price and Inventory Section */}
          <div className="space-y-4 pt-4 border-t border-[#C9A227]/15">
            <h3 className="text-xs uppercase tracking-widest text-[#C9A227] font-black border-r-2 border-[#C9A227] pr-2.5">
              ۲. قیمت و وضعیت موجودی
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Main Price */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-[#F5F0E6]/90">
                  قیمت (تومان) <span className="text-[#C9A227]">*</span>
                </label>
                <input
                  type="number"
                  value={price}
                  onChange={(e) => setPrice(e.target.value === '' ? '' : Number(e.target.value))}
                  placeholder="مثال: 1550000"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#0A0A0A] border border-[#C9A227]/30 text-white text-xs sm:text-sm focus:outline-none focus:border-[#C9A227] transition-all font-mono"
                  required
                />
                {typeof price === 'number' && price > 0 && (
                  <p className="text-[11px] text-[#E5C76B] font-bold">
                    معادل: {formatToman(price)}
                  </p>
                )}
              </div>

              {/* Original / Strikethrough Price */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-[#F5F0E6]/90">
                  قیمت قبل از تخفیف (تومان - اختیاری)
                </label>
                <input
                  type="number"
                  value={originalPrice}
                  onChange={(e) => setOriginalPrice(e.target.value === '' ? '' : Number(e.target.value))}
                  placeholder="مثال: 1800000"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#0A0A0A] border border-[#C9A227]/30 text-white text-xs sm:text-sm focus:outline-none focus:border-[#C9A227] transition-all font-mono"
                />
                {typeof originalPrice === 'number' && originalPrice > 0 && (
                  <p className="text-[11px] text-[#F5F0E6]/50">
                    قیمت خط‌خورده: {formatToman(originalPrice)}
                  </p>
                )}
              </div>

              {/* In Stock Switch */}
              <div className="space-y-2">
                <label className="block text-xs font-bold text-[#F5F0E6]/90">
                  وضعیت موجودی
                </label>
                <div className="flex items-center gap-3 p-2 bg-[#0A0A0A] rounded-xl border border-[#C9A227]/25">
                  <button
                    type="button"
                    onClick={() => setInStock(true)}
                    className={`flex-1 py-1.5 px-3 rounded-lg text-xs font-bold transition-all ${
                      inStock
                        ? 'bg-[#C9A227] text-black shadow'
                        : 'text-[#F5F0E6]/60 hover:text-white'
                    }`}
                  >
                    موجود
                  </button>
                  <button
                    type="button"
                    onClick={() => setInStock(false)}
                    className={`flex-1 py-1.5 px-3 rounded-lg text-xs font-bold transition-all ${
                      !inStock
                        ? 'bg-red-700 text-white shadow'
                        : 'text-[#F5F0E6]/60 hover:text-white'
                    }`}
                  >
                    ناموجود
                  </button>
                </div>
              </div>

              {/* Custom Stock Text */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-[#F5F0E6]/90">
                  متن برچسب موجودی
                </label>
                <input
                  type="text"
                  value={stockStatus}
                  onChange={(e) => setStockStatus(e.target.value)}
                  placeholder="موجود در انبار / سفارش‌دوزی"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#0A0A0A] border border-[#C9A227]/30 text-white text-xs sm:text-sm focus:outline-none focus:border-[#C9A227] transition-all"
                />
              </div>
            </div>
          </div>

          {/* 3. Sizes Section */}
          <div className="space-y-4 pt-4 border-t border-[#C9A227]/15">
            <h3 className="text-xs uppercase tracking-widest text-[#C9A227] font-black border-r-2 border-[#C9A227] pr-2.5">
              ۳. سایزبندی (سانتی‌متر)
            </h3>

            <div className="space-y-3">
              <div className="flex flex-wrap gap-2">
                {DEFAULT_SIZES.map((s) => {
                  const isSelected = sizes.includes(s);
                  return (
                    <button
                      key={s}
                      type="button"
                      onClick={() => handleToggleSize(s)}
                      className={`px-4 py-2 rounded-xl text-xs font-bold border transition-all flex items-center gap-1.5 ${
                        isSelected
                          ? 'bg-[#1C170B] border-[#C9A227] text-[#E5C76B] shadow-sm'
                          : 'bg-[#0A0A0A] border-[#C9A227]/20 text-[#F5F0E6]/50 hover:border-[#C9A227]/40'
                      }`}
                    >
                      {isSelected && <Check className="w-3.5 h-3.5 text-[#C9A227]" />}
                      <span>قد {s}</span>
                    </button>
                  );
                })}
              </div>

              {/* Add other custom size */}
              <div className="flex items-center gap-2 max-w-sm">
                <input
                  type="text"
                  value={customSizeInput}
                  onChange={(e) => setCustomSizeInput(e.target.value)}
                  placeholder="افزودن سایز سفارشی (مثال: ۱۸۰ یا آزاد)"
                  className="flex-1 px-3 py-1.5 rounded-xl bg-[#0A0A0A] border border-[#C9A227]/20 text-xs text-white focus:outline-none focus:border-[#C9A227]"
                />
                <button
                  type="button"
                  onClick={handleAddCustomSize}
                  className="px-3 py-1.5 rounded-xl bg-[#1C170B] border border-[#C9A227]/40 text-xs font-bold text-[#E5C76B] hover:bg-[#C9A227] hover:text-black transition-all"
                >
                  افزودن
                </button>
              </div>
            </div>
          </div>

          {/* 4. Product Image & Gallery Management */}
          <div className="space-y-4 pt-4 border-t border-[#C9A227]/15">
            <div className="flex items-center justify-between">
              <h3 className="text-xs uppercase tracking-widest text-[#C9A227] font-black border-r-2 border-[#C9A227] pr-2.5">
                ۴. مدیریت تصاویر (تصویر اصلی و گالری)
              </h3>

              <button
                type="button"
                onClick={() => setShowPresets(!showPresets)}
                className="text-xs font-bold text-[#E5C76B] hover:text-white flex items-center gap-1.5 underline decoration-[#C9A227]"
              >
                <ImageIcon className="w-3.5 h-3.5 text-[#C9A227]" />
                <span>{showPresets ? 'بستن تصاویر پیشنهادی' : 'انتخاب از تصاویر پیشنهادی'}</span>
              </button>
            </div>

            {/* Presets Gallery Dropdown */}
            {showPresets && (
              <div className="p-4 rounded-2xl bg-[#0A0A0A] border border-[#C9A227]/30 space-y-3 animate-fadeIn">
                <span className="text-xs text-[#E5C76B] font-bold block">
                  روی تصویر مورد نظر کلیک کنید تا به عنوان تصویر اصلی تنظیم شود:
                </span>
                <div className="grid grid-cols-3 sm:grid-cols-5 gap-2.5">
                  {CHADOR_IMAGE_PRESETS.map((preset) => (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => {
                        setImageUrl(preset.url);
                        setShowPresets(false);
                      }}
                      className={`group relative aspect-[3/4] rounded-xl overflow-hidden border-2 transition-all text-right ${
                        imageUrl === preset.url
                          ? 'border-[#C9A227] ring-2 ring-[#C9A227]/50'
                          : 'border-[#C9A227]/20 hover:border-[#C9A227]/60'
                      }`}
                    >
                      <img
                        src={preset.url}
                        alt={preset.title}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-1">
                        <span className="text-[10px] text-white font-bold truncate">
                          {preset.title}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Main Image URL Input */}
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 items-center">
              <div className="sm:col-span-3 space-y-1.5">
                <label className="block text-xs font-bold text-[#F5F0E6]/90">
                  تصویر اصلی محصول (آدرس URL) <span className="text-[#C9A227]">*</span>
                </label>
                <input
                  type="url"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full px-4 py-2.5 rounded-xl bg-[#0A0A0A] border border-[#C9A227]/30 text-white text-xs sm:text-sm focus:outline-none focus:border-[#C9A227] transition-all font-mono"
                  required
                />
              </div>

              {/* Main Image Live Preview Box */}
              <div className="sm:col-span-1 flex flex-col items-center justify-center p-2 rounded-xl bg-[#0A0A0A] border border-[#C9A227]/20 aspect-[3/4] max-h-28 sm:max-h-none overflow-hidden relative">
                {imageUrl ? (
                  <img
                    src={imageUrl}
                    alt="پیش‌نمایش تصویر اصلی"
                    className="w-full h-full object-cover rounded-lg"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="text-center text-[10px] text-[#F5F0E6]/40">
                    بدون تصویر
                  </div>
                )}
              </div>
            </div>

            {/* Gallery / Additional Images Manager */}
            <div className="space-y-3 pt-2">
              <label className="block text-xs font-bold text-[#F5F0E6]/90">
                تصاویر بیشتر (گالری تصاویر)
              </label>

              {/* Gallery Images List */}
              {additionalImages.length > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {additionalImages.map((img, idx) => (
                    <div
                      key={idx}
                      className="relative rounded-xl overflow-hidden bg-[#0A0A0A] border border-[#C9A227]/30 group aspect-[3/4] flex flex-col justify-between p-1.5"
                    >
                      <img
                        src={img}
                        alt={`تصویر ${idx + 1}`}
                        className="absolute inset-0 w-full h-full object-cover -z-10"
                        referrerPolicy="no-referrer"
                      />
                      <div className="flex items-center justify-between z-10">
                        <span className="text-[10px] bg-black/70 px-1.5 py-0.5 rounded text-white font-mono">
                          {toPersianDigits(idx + 1)}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleRemoveGalleryImage(idx)}
                          className="p-1 rounded bg-red-900/80 text-white hover:bg-red-700 transition-colors"
                          title="حذف این تصویر"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between z-10 bg-black/60 backdrop-blur-xs rounded-lg p-1">
                        <button
                          type="button"
                          onClick={() => handleSetMainImage(img)}
                          className="text-[9px] text-[#E5C76B] hover:text-white font-bold flex items-center gap-0.5"
                          title="تبدیل به تصویر اصلی"
                        >
                          <Star className="w-2.5 h-2.5" />
                          <span>اصلی</span>
                        </button>

                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            disabled={idx === 0}
                            onClick={() => handleMoveGalleryImage(idx, 'up')}
                            className="p-0.5 rounded text-white/80 hover:text-white disabled:opacity-30"
                            title="انتقال به قبل"
                          >
                            <ArrowUp className="w-3 h-3" />
                          </button>
                          <button
                            type="button"
                            disabled={idx === additionalImages.length - 1}
                            onClick={() => handleMoveGalleryImage(idx, 'down')}
                            className="p-0.5 rounded text-white/80 hover:text-white disabled:opacity-30"
                            title="انتقال به بعد"
                          >
                            <ArrowDown className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Add New Gallery Image Input */}
              <div className="flex items-center gap-2">
                <input
                  type="url"
                  value={newGalleryImageInput}
                  onChange={(e) => setNewGalleryImageInput(e.target.value)}
                  placeholder="آدرس URL تصویر جدید برای گالری..."
                  className="flex-1 px-3.5 py-2 rounded-xl bg-[#0A0A0A] border border-[#C9A227]/25 text-xs text-white focus:outline-none focus:border-[#C9A227] font-mono"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleAddGalleryImage(e);
                    }
                  }}
                />
                <button
                  type="button"
                  onClick={handleAddGalleryImage}
                  className="px-4 py-2 rounded-xl bg-[#1C170B] border border-[#C9A227]/40 text-xs font-bold text-[#E5C76B] hover:bg-[#C9A227] hover:text-black transition-all flex items-center gap-1.5"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>افزودن تصویر به گالری</span>
                </button>
              </div>
            </div>
          </div>

          {/* 5. Short Description, Full Description & Features */}
          <div className="space-y-4 pt-4 border-t border-[#C9A227]/15">
            <h3 className="text-xs uppercase tracking-widest text-[#C9A227] font-black border-r-2 border-[#C9A227] pr-2.5">
              ۵. توضیحات کوتاه، توضیحات کامل و ویژگی‌ها
            </h3>

            {/* Short Description */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-[#F5F0E6]/90">
                توضیحات کوتاه (نمایش در کارت و خلاصه محصول)
              </label>
              <input
                type="text"
                value={shortDescription}
                onChange={(e) => setShortDescription(e.target.value)}
                placeholder="خلاصه ویژگی‌های کلیدی در یک یا دو خط..."
                className="w-full px-4 py-2.5 rounded-xl bg-[#0A0A0A] border border-[#C9A227]/30 text-white text-xs sm:text-sm focus:outline-none focus:border-[#C9A227] transition-all"
              />
            </div>

            {/* Full Description textarea */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-[#F5F0E6]/90">
                توضیحات کامل محصول
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={4}
                placeholder="توضیحات مفصل در مورد دوخت، نحوه ایستایی، جزئیات طراحی و مزایای استفاده..."
                className="w-full px-4 py-2.5 rounded-xl bg-[#0A0A0A] border border-[#C9A227]/30 text-white text-xs sm:text-sm focus:outline-none focus:border-[#C9A227] transition-all leading-relaxed"
              />
            </div>

            {/* Dynamic Features List */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-[#F5F0E6]/90">
                ویژگی‌های شاخص (نمایش در بخش مشخصات)
              </label>

              <div className="space-y-2">
                {features.map((feat, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-[#0A0A0A] border border-[#C9A227]/20 text-xs text-[#F5F0E6]"
                  >
                    <div className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#C9A227]" />
                      <span>{feat}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleRemoveFeature(idx)}
                      className="p-1 text-red-400 hover:text-red-300 hover:bg-red-950/40 rounded transition-all"
                      title="حذف ویژگی"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>

              {/* Add feature input */}
              <div className="flex items-center gap-2 pt-1">
                <input
                  type="text"
                  value={newFeatureInput}
                  onChange={(e) => setNewFeatureInput(e.target.value)}
                  placeholder="افزودن ویژگی جدید (مثال: مچ مرواریدی شیک، جیب مخفی زیپ‌دار)"
                  className="flex-1 px-3.5 py-2 rounded-xl bg-[#0A0A0A] border border-[#C9A227]/25 text-xs text-white focus:outline-none focus:border-[#C9A227]"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleAddFeature(e);
                    }
                  }}
                />
                <button
                  type="button"
                  onClick={handleAddFeature}
                  className="px-4 py-2 rounded-xl bg-[#1C170B] border border-[#C9A227]/40 text-xs font-bold text-[#E5C76B] hover:bg-[#C9A227] hover:text-black transition-all flex items-center gap-1.5"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>ثبت ویژگی</span>
                </button>
              </div>
            </div>
          </div>

          {/* 6. Badges & Highlighting */}
          <div className="space-y-4 pt-4 border-t border-[#C9A227]/15">
            <h3 className="text-xs uppercase tracking-widest text-[#C9A227] font-black border-r-2 border-[#C9A227] pr-2.5">
              ۶. برچسب‌ها و وضعیت ویژه
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="flex items-center gap-3 p-3 rounded-xl bg-[#0A0A0A] border border-[#C9A227]/20 cursor-pointer hover:border-[#C9A227]/50 transition-colors">
                <input
                  type="checkbox"
                  checked={isPopular}
                  onChange={(e) => setIsPopular(e.target.checked)}
                  className="w-4 h-4 accent-[#C9A227] rounded cursor-pointer"
                />
                <div>
                  <span className="text-xs font-bold text-white block">
                    محصول پرفروش (محبوب‌ترین)
                  </span>
                  <span className="text-[11px] text-[#F5F0E6]/60 font-light">
                    نمایش نشان طلایی محبوب‌ترین در کاتالوگ
                  </span>
                </div>
              </label>

              <label className="flex items-center gap-3 p-3 rounded-xl bg-[#0A0A0A] border border-[#C9A227]/20 cursor-pointer hover:border-[#C9A227]/50 transition-colors">
                <input
                  type="checkbox"
                  checked={isNew}
                  onChange={(e) => setIsNew(e.target.checked)}
                  className="w-4 h-4 accent-[#C9A227] rounded cursor-pointer"
                />
                <div>
                  <span className="text-xs font-bold text-white block">
                    محصول جدید
                  </span>
                  <span className="text-[11px] text-[#F5F0E6]/60 font-light">
                    نمایش نشان درخشان «جدید» در لیست
                  </span>
                </div>
              </label>
            </div>
          </div>

          {/* Form Actions Footer */}
          <div className="pt-6 border-t border-[#C9A227]/30 flex flex-col sm:flex-row items-center justify-end gap-3 sticky bottom-0 bg-[#121212] py-2">
            <button
              type="button"
              onClick={onClose}
              className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-[#0D0D0D] border border-[#C9A227]/30 text-xs font-bold text-[#F5F0E6]/80 hover:bg-[#1A1A1A] transition-all cursor-pointer"
            >
              انصراف
            </button>
            <button
              type="submit"
              id="save-product-submit-btn"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-2.5 rounded-xl font-black text-xs sm:text-sm text-[#080808] bg-[#C9A227] hover:bg-[#E5C76B] shadow-xl hover:scale-105 active:scale-95 transition-all cursor-pointer"
            >
              <Save className="w-4 h-4 text-black" />
              <span>{isEditing ? 'ذخیره تغییرات' : 'افزودن محصول'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
