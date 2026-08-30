import React, { useState } from 'react';
import { X, Ruler, CheckCircle2, HelpCircle, ArrowLeft } from 'lucide-react';
import { SIZE_GUIDE_DATA } from '../data/content';
import { toPersianDigits } from '../utils/persian';

interface SizeGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SizeGuideModal: React.FC<SizeGuideModalProps> = ({ isOpen, onClose }) => {
  const [userHeight, setUserHeight] = useState<number>(160);

  if (!isOpen) return null;

  // Calculate recommended size
  const getRecommendedSize = (height: number): string => {
    if (height < 155) return '۱۵۰';
    if (height < 160) return '۱۵۵';
    if (height < 165) return '۱۶۰';
    if (height < 170) return '۱۶۵';
    if (height < 175) return '۱۷۰';
    return '۱۷۵';
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 animate-fadeIn">
      <div className="relative w-full max-w-2xl bg-[#141414] border border-[#C9A227]/40 rounded-3xl shadow-2xl overflow-hidden my-6">
        
        {/* Header */}
        <div className="bg-[#1A1A1A] border-b border-[#C9A227]/20 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Ruler className="w-5 h-5 text-[#C9A227]" />
            <h3 className="text-base sm:text-lg font-bold text-white">راهنمای انتخاب سایز چادر زنانه</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl bg-[#0F0F0F] border border-[#C9A227]/30 text-[#E5C76B] hover:bg-[#C9A227] hover:text-black transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8 space-y-6 text-right max-h-[75vh] overflow-y-auto">
          
          {/* Interactive Calculator */}
          <div className="p-5 rounded-2xl bg-[#0F0F0F] border border-[#C9A227]/30 space-y-4">
            <h4 className="text-sm font-bold text-[#E5C76B]">محاسبه‌گر هوشمند سایز مناسب شما</h4>
            <p className="text-xs text-[#F5F0E6]/70 font-light">
              قد کامل خود (از فرق سر تا کف پا بدون کفش) را با لغزنده زیر مشخص کنید:
            </p>
            
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs text-[#E5C76B] font-bold">
                <span>قد شما:</span>
                <span className="text-base text-white bg-[#1C170B] px-3 py-1 rounded-lg border border-[#C9A227]/40">
                  {toPersianDigits(userHeight)} سانتی‌متر
                </span>
              </div>
              
              <input
                type="range"
                min={145}
                max={185}
                value={userHeight}
                onChange={(e) => setUserHeight(Number(e.target.value))}
                className="w-full accent-[#C9A227] cursor-pointer"
              />

              <div className="flex justify-between text-[10px] text-[#F5F0E6]/40">
                <span>{toPersianDigits(145)} سانتی‌متر</span>
                <span>{toPersianDigits(185)} سانتی‌متر</span>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-[#1C170B] border border-[#C9A227]/50 flex items-center justify-between">
              <span className="text-xs text-[#F5F0E6]/90 font-medium">سایز پیشنهادی برای شما:</span>
              <span className="text-base font-black text-[#E5C76B]">
                سایز {getRecommendedSize(userHeight)}
              </span>
            </div>
          </div>

          {/* Standard Size Table */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-[#E5C76B] uppercase tracking-wider">
              جدول استاندارد قدهای متداول
            </h4>
            
            <div className="overflow-hidden rounded-2xl border border-[#C9A227]/20 bg-[#0F0F0F]">
              <table className="w-full text-right text-xs">
                <thead className="bg-[#181818] text-[#E5C76B] border-b border-[#C9A227]/20">
                  <tr>
                    <th className="py-3 px-4 font-bold">محدوده قد</th>
                    <th className="py-3 px-4 font-bold">سایز چادر</th>
                    <th className="py-3 px-4 font-bold">توضیحات</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#C9A227]/10 text-[#F5F0E6]/80">
                  {SIZE_GUIDE_DATA.map((row, idx) => (
                    <tr key={idx} className="hover:bg-[#151515] transition-colors">
                      <td className="py-3 px-4 font-medium">{row.height}</td>
                      <td className="py-3 px-4 font-bold text-[#E5C76B]">{row.size}</td>
                      <td className="py-3 px-4 text-[#F5F0E6]/60 font-light">{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Important Advice */}
          <div className="p-4 rounded-xl bg-[#1A1A1A] border border-[#C9A227]/20 text-xs text-[#F5F0E6]/80 space-y-2 leading-relaxed font-light">
            <div className="flex items-center gap-2 text-[#E5C76B] font-bold">
              <HelpCircle className="w-4 h-4 text-[#C9A227]" />
              <span>نکته مهم برای استفاده با کفش پاشنه‌دار:</span>
            </div>
            <p>
              اگر معمولاً از کفش پاشنه‌دار استفاده می‌فرمایید، پیشنهاد می‌کنیم یک سایز (۵ سانتی‌متر) بلندتر از قد معمول خود را انتخاب نمایید تا چادر روی کفش قرار گیرد.
            </p>
          </div>

        </div>

        {/* Footer */}
        <div className="bg-[#181818] border-t border-[#C9A227]/20 px-6 py-4 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#E5C76B] to-[#C9A227] text-xs font-bold text-black hover:opacity-90 transition-opacity"
          >
            متوجه شدم
          </button>
        </div>

      </div>
    </div>
  );
};
