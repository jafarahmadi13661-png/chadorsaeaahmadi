import React from 'react';
import { Eye, Send, CheckCircle2, XCircle } from 'lucide-react';
import { Product } from '../types';
import { formatPrice, toPersianDigits, getTelegramOrderUrl } from '../utils/persian';

interface ProductCardProps {
  product: Product;
  onViewDetails: (product: Product) => void;
  onOrderDirect?: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onViewDetails,
}) => {
  const telegramUrl = getTelegramOrderUrl(product.name, product.model);
  const isOutOfStock = product.inStock === false;

  return (
    <div
      id={`product-card-${product.id}`}
      className={`group rounded-2xl overflow-hidden bg-[#151515] border transition-all duration-300 hover:shadow-2xl hover:shadow-[#C9A227]/15 flex flex-col justify-between relative ${
        isOutOfStock
          ? 'border-red-500/30 opacity-90'
          : 'border-[#C9A227]/20 hover:border-[#C9A227]'
      }`}
    >
      {/* Ambient corner glow */}
      <div className="absolute -top-4 -left-4 w-16 h-16 bg-[#C9A227]/10 rounded-full blur-xl group-hover:bg-[#C9A227]/25 transition-all pointer-events-none" />

      {/* Product Image and Badges */}
      <div className="relative aspect-[4/5] overflow-hidden bg-[#0D0D0D]">
        <img
          src={product.imageUrl}
          alt={product.name}
          className={`w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ${
            isOutOfStock ? 'grayscale-[40%]' : ''
          }`}
          referrerPolicy="no-referrer"
          loading="lazy"
        />
        
        {/* Subtle Dark Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#151515] via-transparent to-black/20" />

        {/* Top Badges */}
        <div className="absolute top-3 right-3 flex flex-col gap-1.5 items-end">
          {isOutOfStock ? (
            <span className="bg-red-600 text-white text-[11px] font-black px-2.5 py-1 rounded-md shadow-md">
              ناموجود
            </span>
          ) : (
            <>
              {product.isNew && (
                <span className="bg-[#C9A227] text-black text-[11px] font-black px-2.5 py-1 rounded-md shadow-md">
                  جدید
                </span>
              )}
              {product.isPopular && (
                <span className="bg-[#1C170B] border border-[#C9A227]/60 text-[#E5C76B] text-[11px] font-bold px-2 py-0.5 rounded-md backdrop-blur-sm">
                  محبوب‌ترین
                </span>
              )}
            </>
          )}
        </div>

        {/* Category Label Badge */}
        <div className="absolute bottom-3 right-3 bg-[#080808]/90 border border-[#C9A227]/40 px-2.5 py-1 rounded-lg text-xs text-[#E5C76B] font-bold">
          مدل: {product.model}
        </div>
      </div>

      {/* Product Details Body */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        
        <div className="space-y-2">
          {/* Eyebrow model & Fabric */}
          <div className="flex items-center justify-between text-[11px]">
            <span className="uppercase tracking-widest text-[#C9A227] font-bold">
              مدل {product.model}
            </span>
            <span className="text-[#F5F0E6]/50 font-light truncate max-w-[120px]">
              {product.fabric}
            </span>
          </div>

          {/* Product Name */}
          <h3
            onClick={() => onViewDetails(product)}
            className="text-lg font-bold text-white group-hover:text-[#E5C76B] transition-colors line-clamp-2 cursor-pointer"
          >
            {product.name}
          </h3>

          {/* Short Description */}
          <p className="text-xs text-[#F5F0E6]/60 line-clamp-2 leading-relaxed font-light">
            {product.shortDescription || product.description}
          </p>
        </div>

        {/* Sizes & Stock status */}
        <div className="pt-2 border-t border-[#C9A227]/15 flex items-center justify-between text-xs">
          <div className={`flex items-center gap-1.5 font-medium ${isOutOfStock ? 'text-red-400' : 'text-[#E5C76B]'}`}>
            {isOutOfStock ? (
              <XCircle className="w-3.5 h-3.5 text-red-400" />
            ) : (
              <CheckCircle2 className="w-3.5 h-3.5 text-[#C9A227]" />
            )}
            <span>{isOutOfStock ? 'ناموجود' : product.stockStatus || 'موجود در انبار'}</span>
          </div>
          <div className="text-[#F5F0E6]/60 text-[11px]">
            سایزها: {toPersianDigits(product.sizes.join('، '))}
          </div>
        </div>

        {/* Pricing Block */}
        <div className="bg-[#0D0D0D] p-3 rounded-xl border border-[#C9A227]/20 flex items-center justify-between">
          <span className="text-xs text-[#F5F0E6]/70 font-medium">قیمت:</span>
          <div className="text-left">
            {product.originalPrice && (
              <span className="block text-[11px] text-[#F5F0E6]/40 line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
            <span className="text-base font-bold text-[#C9A227]">
              {formatPrice(product.price)}
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-2 pt-1">
          <button
            onClick={() => onViewDetails(product)}
            id={`view-details-${product.id}`}
            className="w-full flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-[#1C170B] border border-[#C9A227]/40 text-xs font-bold text-[#E5C76B] hover:bg-[#C9A227] hover:text-black transition-all cursor-pointer"
          >
            <Eye className="w-4 h-4" />
            <span>جزئیات</span>
          </button>

          {isOutOfStock ? (
            <button
              disabled
              className="w-full flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-[#1C170B]/50 border border-red-500/30 text-red-400 text-xs font-bold cursor-not-allowed opacity-80"
            >
              <span>ناموجود</span>
            </button>
          ) : (
            <a
              href={telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              id={`order-telegram-${product.id}`}
              className="w-full flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-white text-black hover:bg-[#E5C76B] text-xs font-black transition-all shadow-md text-center"
            >
              <Send className="w-3.5 h-3.5" />
              <span>ثبت سفارش</span>
            </a>
          )}
        </div>

      </div>
    </div>
  );
};
