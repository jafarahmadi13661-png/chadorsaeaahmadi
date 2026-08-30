import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { CATEGORIES_DATA } from '../data/products';
import { ChadorCategory, CategoryInfo, Product } from '../types';
import { toPersianDigits } from '../utils/persian';

interface CategoriesProps {
  products?: Product[];
  categories?: CategoryInfo[];
  onSelectCategory: (categoryId: ChadorCategory) => void;
}

export const Categories: React.FC<CategoriesProps> = ({
  products,
  categories,
  onSelectCategory,
}) => {
  const activeCategories = categories && categories.length > 0 ? categories : CATEGORIES_DATA;

  return (
    <section id="categories-section" className="py-16 sm:py-20 bg-[#080808] border-b border-[#C9A227]/20 relative text-right">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header - Bold Typography Style */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 border-r-4 border-[#C9A227] pr-6 text-right">
          <div>
            <span className="text-[11px] sm:text-xs font-bold uppercase tracking-widest text-[#C9A227] block mb-1">
              دسته‌بندی و تنوع طرح‌ها
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-[#FFFFFF]">
              مدل‌های چادر
            </h2>
            <p className="text-sm text-[#E5C76B] font-light mt-1">
              مدل مورد علاقه خود را بر اساس سلیقه و نوع کاربرد انتخاب کنید
            </p>
          </div>
          <div className="text-xs sm:text-sm font-bold text-[#E5C76B] opacity-80 flex items-center gap-1">
            <span>تنوع کامل مدل‌های روز</span>
            <span>←</span>
          </div>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {activeCategories.map((category) => {
            const count = products
              ? products.filter((p) => p.category === category.id).length
              : category.itemCount || 0;

            return (
              <div
                key={category.id}
                id={`category-card-${category.id}`}
                onClick={() => onSelectCategory(category.id as ChadorCategory)}
                className="group relative rounded-2xl overflow-hidden bg-[#151515] border border-[#C9A227]/20 hover:border-[#C9A227] transition-all duration-300 hover:shadow-2xl hover:shadow-[#C9A227]/15 cursor-pointer flex flex-col justify-between"
              >
                {/* Corner Glow Effect */}
                <div className="absolute -top-4 -left-4 w-20 h-20 bg-[#C9A227]/10 rounded-full blur-xl group-hover:bg-[#C9A227]/25 transition-all pointer-events-none" />

                {/* Category Image */}
                <div className="relative aspect-[16/10] overflow-hidden bg-[#121212]">
                  <img
                    src={category.imageUrl}
                    alt={category.name}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#151515] via-[#151515]/40 to-transparent" />
                  
                  <div className="absolute top-3 right-3 bg-[#080808]/90 backdrop-blur-sm border border-[#C9A227]/40 px-3 py-1 rounded-full text-xs text-[#E5C76B] font-bold">
                    {toPersianDigits(count)} مدل موجود
                  </div>
                </div>

                {/* Category Info */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    <span className="text-[10px] uppercase tracking-widest text-[#C9A227] font-bold block mb-1">
                      کالکشن اصیل
                    </span>
                    <h3 className="text-lg font-bold text-white group-hover:text-[#E5C76B] transition-colors">
                      {category.name}
                    </h3>
                    <p className="text-xs text-[#F5F0E6]/65 mt-2 line-clamp-2 leading-relaxed font-light">
                      {category.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#C9A227]/15 flex items-center justify-between text-xs font-bold text-[#E5C76B]">
                    <span>مشاهده همه مدل‌های {category.name}</span>
                    <span className="p-2 rounded-lg bg-[#1C170B] border border-[#C9A227]/30 group-hover:bg-[#C9A227] group-hover:text-black transition-colors">
                      <ArrowLeft className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
