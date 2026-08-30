import React from 'react';
import { X, Sparkles, CheckCircle2, ShieldCheck } from 'lucide-react';

interface FabricGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const FabricGuideModal: React.FC<FabricGuideModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const fabrics = [
    {
      name: 'کرپ ژاپن اصل (میتسوبیشی و تری استات)',
      features: 'مشکی مات جت بلک، بدون برق افتادن، ضد پرز و بسیار مقاوم در برابر چروک.',
      bestFor: 'استفاده روزمره، محیط‌های کاری و رسمی، دوام بسیار بالا.',
    },
    {
      name: 'ندا دبی اصل (حریر الاسود)',
      features: 'فوق‌العاده لَخت، سبک، ریزش چشم‌نواز و نرمی بی‌نظیر روی شانه.',
      bestFor: 'چادرهای مدل عبایی، خلیجی و فصول گرم سال.',
    },
    {
      name: 'کرپ الگانس کره',
      features: 'بافت ظریف، سبک وزن، عدم جذب الکتریسیته ساکن و گرد و غبار.',
      bestFor: 'مدل‌های دانشجویی، خبرنگاری و اداری.',
    },
    {
      name: 'کرپ کریستال اعلا',
      features: 'تراکم بافت بالا، ریزش سنگین و باوقار، رنگ مشکی یکنواخت و ماندگار.',
      bestFor: 'مدل‌های قواره‌دار سنتی، نگین‌دار و عبایی جده.',
    },
    {
      name: 'ژاکارد ابریشمی مجلسی',
      features: 'طرح‌های برجسته اسلیمی بافته‌شده در تار و پود پارچه با نخ زری مات.',
      bestFor: 'محافل رسمی، مجالس عروسی و مهمانی‌های فاخر.',
    },
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 animate-fadeIn">
      <div className="relative w-full max-w-2xl bg-[#141414] border border-[#C9A227]/40 rounded-3xl shadow-2xl overflow-hidden my-6">
        
        {/* Header */}
        <div className="bg-[#1A1A1A] border-b border-[#C9A227]/20 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[#C9A227]" />
            <h3 className="text-base sm:text-lg font-bold text-white">راهنمای تخصصی جنس پارچه‌ها</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl bg-[#0F0F0F] border border-[#C9A227]/30 text-[#E5C76B] hover:bg-[#C9A227] hover:text-black transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8 space-y-4 text-right max-h-[75vh] overflow-y-auto">
          <p className="text-xs text-[#F5F0E6]/75 font-light leading-relaxed">
            تمامی پارچه‌های استفاده‌شده در چادر سرای احمدی با وسواس خاص از برترین کارخانجات نساجی ژاپن، کره جنوبی و امارات تهیه می‌شوند تا تجربه‌ای سرشار از وقار و راحتی برای شما به ارمغان آورند.
          </p>

          <div className="space-y-3">
            {fabrics.map((fabric, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-[#0D0D0D] border border-[#C9A227]/20 space-y-2 hover:border-[#E5C76B]/40 transition-colors"
              >
                <div className="flex items-center gap-2 text-sm font-bold text-[#E5C76B]">
                  <CheckCircle2 className="w-4 h-4 text-[#C9A227] flex-shrink-0" />
                  <span>{fabric.name}</span>
                </div>
                <p className="text-xs text-[#F5F0E6]/80 font-light leading-relaxed">
                  <strong className="text-white font-medium">ویژگی‌ها:</strong> {fabric.features}
                </p>
                <p className="text-xs text-[#C9A227]/90 font-light">
                  <strong className="text-white font-medium">مناسب برای:</strong> {fabric.bestFor}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="bg-[#181818] border-t border-[#C9A227]/20 px-6 py-4 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#E5C76B] to-[#C9A227] text-xs font-bold text-black hover:opacity-90 transition-opacity"
          >
            بستن راهنما
          </button>
        </div>

      </div>
    </div>
  );
};
