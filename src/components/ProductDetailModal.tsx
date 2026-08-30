import React, { useState } from 'react';
import { X, Send, CheckCircle2, Ruler, ShieldCheck, Tag, Info, ArrowRight, Share2, Copy, Check, XCircle, AlertCircle } from 'lucide-react';
import { Product } from '../types';
import { formatPrice, toPersianDigits, getTelegramOrderUrl } from '../utils/persian';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onOpenSizeGuide: () => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onOpenSizeGuide,
}) => {
  if (!product) return null;

  const [activeImage, setActiveImage] = useState<string>(product.imageUrl);
  const [selectedSize, setSelectedSize] = useState<string>(product.sizes?.[1] || product.sizes?.[0] || '۱۶۰');
  const [copied, setCopied] = useState(false);

  const isOutOfStock = product.inStock === false;
  const telegramOrderUrl = getTelegramOrderUrl(product.name, product.model, selectedSize);

  const allImages = [
    product.imageUrl,
    ...(product.additionalImages || []).filter((img) => img && img !== product.imageUrl),
  ];

  const handleCopyDetails = () => {
    const textToCopy = `چادر سرای احمدی\nمحصول: ${product.name}\nمدل: ${product.model}\nجنس: ${product.fabric}\nسایز: ${toPersianDigits(selectedSize)}\nقیمت: ${formatPrice(product.price)}`;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-fadeIn text-right">
      
      {/* Modal Container */}
      <div className="relative w-full max-w-4xl bg-[#121212] border border-[#C9A227]/40 rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden my-6">
        
        {/* Modal Top Bar */}
        <div className="bg-[#181818] border-b border-[#C9A227]/20 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#C9A227]"></span>
            <h2 className="text-base sm:text-lg font-bold text-white">جزئیات و مشخصات چادر</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-[#0F0F0F] border border-[#C9A227]/30 text-[#E5C76B] hover:bg-[#C9A227] hover:text-black transition-colors"
            title="بستن پنجره"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 max-h-[80vh] overflow-y-auto space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            
            {/* Product Image & Gallery Column */}
            <div className="md:col-span-5 space-y-4">
              {/* Main Image View */}
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-[#0A0A0A] border border-[#C9A227]/30 shadow-lg">
                <img
                  src={activeImage}
                  alt={product.name}
                  className={`w-full h-full object-cover object-center transition-all ${
                    isOutOfStock ? 'grayscale-[30%]' : ''
                  }`}
                  referrerPolicy="no-referrer"
                />
                
                {/* Out of Stock Overlay / Badge */}
                {isOutOfStock ? (
                  <div className="absolute top-3 right-3 bg-red-600 text-white rounded-lg px-3 py-1 text-xs font-black shadow-lg">
                    ناموجود
                  </div>
                ) : (
                  <div className="absolute top-3 right-3 bg-[#080808]/90 border border-[#C9A227]/50 rounded-lg px-2.5 py-1 text-xs text-[#E5C76B] font-semibold">
                    {product.categoryLabel}
                  </div>
                )}
              </div>

              {/* Gallery Thumbnails */}
              {allImages.length > 1 && (
                <div className="flex items-center gap-2 overflow-x-auto pb-1">
                  {allImages.map((img, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setActiveImage(img)}
                      className={`w-16 h-20 rounded-xl overflow-hidden border-2 flex-shrink-0 transition-all cursor-pointer ${
                        activeImage === img
                          ? 'border-[#C9A227] ring-2 ring-[#C9A227]/40 scale-105'
                          : 'border-[#C9A227]/30 opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={img}
                        alt={`تصویر ${idx + 1}`}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </button>
                  ))}
                </div>
              )}

              {/* Quality Guarantee Box */}
              <div className="bg-[#181818] p-4 rounded-xl border border-[#C9A227]/15 space-y-2 text-xs">
                <div className="flex items-center gap-2 text-[#E5C76B] font-semibold">
                  <ShieldCheck className="w-4 h-4 text-[#C9A227]" />
                  <span>تضمین کیفیت چادر سرای احمدی</span>
                </div>
                <p className="text-[#F5F0E6]/70 leading-relaxed font-light">
                  کلیه چادرها با نخ درجه یک، دوخت استاندارد و پارچه اصل بدون بدن‌نمایی تولید و عرضه می‌شوند.
                </p>
              </div>
            </div>

            {/* Product Info Column */}
            <div className="md:col-span-7 space-y-6 text-right">
              
              {/* Product Header */}
              <div className="space-y-2">
                <h1 className="text-xl sm:text-2xl font-black text-white leading-snug">
                  {product.name}
                </h1>
                <div className="flex items-center gap-3 text-xs text-[#E5C76B]">
                  <span className="bg-[#1C170B] border border-[#C9A227]/40 px-2.5 py-1 rounded-md">
                    مدل: {product.model}
                  </span>
                  <span className={`flex items-center gap-1 px-2.5 py-1 rounded-md border ${
                    isOutOfStock
                      ? 'text-red-400 bg-red-950/40 border-red-800/40'
                      : 'text-emerald-400 bg-emerald-950/40 border-emerald-800/40'
                  }`}>
                    {isOutOfStock ? (
                      <>
                        <XCircle className="w-3.5 h-3.5" />
                        <span>ناموجود</span>
                      </>
                    ) : (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>{product.stockStatus || 'موجود در انبار'}</span>
                      </>
                    )}
                  </span>
                </div>
              </div>

              {/* Price Banner */}
              <div className="bg-[#181818] p-4 rounded-xl border border-[#C9A227]/30 flex items-center justify-between">
                <span className="text-sm text-[#F5F0E6]/80 font-medium">قیمت:</span>
                <div className="text-left">
                  {product.originalPrice && (
                    <span className="block text-xs text-[#F5F0E6]/40 line-through">
                      {formatPrice(product.originalPrice)}
                    </span>
                  )}
                  <span className="text-xl sm:text-2xl font-black text-[#E5C76B]">
                    {formatPrice(product.price)}
                  </span>
                </div>
              </div>

              {/* Short Description */}
              {product.shortDescription && (
                <div className="p-3.5 rounded-xl bg-[#181818]/80 border border-[#C9A227]/20 text-xs text-[#E5C76B] font-medium leading-relaxed">
                  {product.shortDescription}
                </div>
              )}

              {/* Specifications Table */}
              <div className="space-y-3">
                <h3 className="text-xs font-bold text-[#E5C76B] uppercase tracking-wider">
                  مشخصات کامل چادر
                </h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                  <div className="p-3 rounded-xl bg-[#181818] border border-[#C9A227]/15">
                    <span className="text-[#F5F0E6]/60 block mb-1">مدل چادر:</span>
                    <span className="text-white font-medium">{product.model}</span>
                  </div>
                  <div className="p-3 rounded-xl bg-[#181818] border border-[#C9A227]/15">
                    <span className="text-[#F5F0E6]/60 block mb-1">جنس پارچه:</span>
                    <span className="text-white font-medium">{product.fabric}</span>
                  </div>
                  <div className="p-3 rounded-xl bg-[#181818] border border-[#C9A227]/15">
                    <span className="text-[#F5F0E6]/60 block mb-1">رنگ:</span>
                    <span className="text-white font-medium">{product.color}</span>
                  </div>
                  <div className="p-3 rounded-xl bg-[#181818] border border-[#C9A227]/15">
                    <span className="text-[#F5F0E6]/60 block mb-1">وضعیت موجودی:</span>
                    <span className={`font-medium ${isOutOfStock ? 'text-red-400' : 'text-emerald-400'}`}>
                      {isOutOfStock ? 'ناموجود' : product.stockStatus || 'موجود در انبار'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Size Selector */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#E5C76B]">انتخاب سایز (سانتی‌متر):</span>
                  <button
                    onClick={onOpenSizeGuide}
                    className="text-xs text-[#E5C76B]/90 hover:text-white flex items-center gap-1 underline underline-offset-4 cursor-pointer"
                  >
                    <Ruler className="w-3.5 h-3.5" />
                    <span>راهنمای انتخاب سایز</span>
                  </button>
                </div>

                <div className="grid grid-cols-6 gap-2">
                  {product.sizes.map((sz) => (
                    <button
                      key={sz}
                      onClick={() => setSelectedSize(sz)}
                      className={`py-2.5 rounded-xl text-xs font-bold transition-all ${
                        selectedSize === sz
                          ? 'bg-[#C9A227] text-black shadow-md shadow-[#C9A227]/30 scale-105'
                          : 'bg-[#181818] text-[#F5F0E6] border border-[#C9A227]/20 hover:border-[#E5C76B]'
                      }`}
                    >
                      {toPersianDigits(sz)}
                    </button>
                  ))}
                </div>
              </div>

              {/* Description */}
              <div className="space-y-2">
                <h3 className="text-xs font-bold text-[#E5C76B]">توضیحات تکمیلی محصول</h3>
                <p className="text-xs sm:text-sm text-[#F5F0E6]/85 leading-relaxed font-light bg-[#181818] p-4 rounded-xl border border-[#C9A227]/15">
                  {product.description}
                </p>
              </div>

              {/* Key Features List */}
              {product.features && product.features.length > 0 && (
                <div className="space-y-2">
                  <h3 className="text-xs font-bold text-[#E5C76B]">ویژگی‌های برجسته</h3>
                  <ul className="space-y-1.5 text-xs text-[#F5F0E6]/80 font-light">
                    {product.features.map((feat, idx) => (
                      <li key={idx} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#C9A227]"></span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Action Buttons */}
              <div className="pt-4 border-t border-[#C9A227]/20 flex flex-col sm:flex-row gap-3">
                {isOutOfStock ? (
                  <div className="flex-1 p-4 rounded-xl bg-red-950/40 border border-red-500/40 text-red-200 text-xs font-bold flex items-center justify-center gap-2 text-center">
                    <AlertCircle className="w-4 h-4 text-red-400" />
                    <span>این محصول در حال حاضر ناموجود است. جهت استعلام شارژ مجدد با پشتیبانی تماس بگیرید.</span>
                  </div>
                ) : (
                  <a
                    href={telegramOrderUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    id="modal-primary-telegram-order-btn"
                    className="flex-1 inline-flex items-center justify-center gap-2.5 py-4 px-6 rounded-xl font-bold text-sm sm:text-base text-black bg-gradient-to-r from-[#E5C76B] via-[#C9A227] to-[#E5C76B] shadow-lg shadow-[#C9A227]/25 hover:opacity-95 active:scale-[0.98] transition-all text-center"
                  >
                    <Send className="w-5 h-5 text-black" />
                    <span>ثبت سفارش در تلگرام (سایز {toPersianDigits(selectedSize)})</span>
                  </a>
                )}

                {/* Copy Specs Button */}
                <button
                  onClick={handleCopyDetails}
                  className="inline-flex items-center justify-center gap-2 py-4 px-4 rounded-xl bg-[#181818] border border-[#C9A227]/40 text-xs font-medium text-[#E5C76B] hover:bg-[#1C170B] transition-colors"
                  title="کپی متن مشخصات جهت ارسال به پشتیبان"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-400" />
                      <span className="text-emerald-400">کپی شد!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>کپی مشخصات</span>
                    </>
                  )}
                </button>
              </div>

            </div>

          </div>
        </div>

      </div>
    </div>
  );
};
