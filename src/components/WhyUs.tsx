import React from 'react';
import { Sparkles, ShieldCheck, Scissors, Send, Check } from 'lucide-react';
import { WHY_US_ITEMS } from '../data/content';
import { toPersianDigits } from '../utils/persian';

export const WhyUs: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Sparkles':
        return <Sparkles className="w-6 h-6 text-[#C9A227]" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-6 h-6 text-[#C9A227]" />;
      case 'Scissors':
        return <Scissors className="w-6 h-6 text-[#C9A227]" />;
      case 'Send':
        return <Send className="w-6 h-6 text-[#C9A227]" />;
      default:
        return <Check className="w-6 h-6 text-[#C9A227]" />;
    }
  };

  return (
    <section className="py-16 sm:py-24 bg-[#080808] border-b border-[#C9A227]/20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Section Header - Bold Typography */}
        <div className="border-r-4 border-[#C9A227] pr-6 text-right">
          <span className="text-[11px] sm:text-xs font-bold uppercase tracking-widest text-[#C9A227] block mb-1">
            مزایای خرید و استانداردهای کیفی
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-[#FFFFFF]">
            چرا چادر سرای احمدی؟
          </h2>
          <p className="text-sm text-[#E5C76B] font-light mt-1">
            تعهد به کیفیت اعلا، دوخت تمیز و مزونی، و ارسال سریع به سراسر کشور
          </p>
        </div>

        {/* 4 Feature Items Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {WHY_US_ITEMS.map((item, index) => (
            <div
              key={index}
              className="p-6 rounded-2xl bg-[#151515] border border-[#C9A227]/20 hover:border-[#C9A227] transition-all hover:shadow-2xl hover:shadow-[#C9A227]/15 flex flex-col justify-between text-right space-y-4 group relative overflow-hidden"
            >
              {/* Ambient glow */}
              <div className="absolute -top-4 -left-4 w-16 h-16 bg-[#C9A227]/10 rounded-full blur-xl group-hover:bg-[#C9A227]/25 transition-all pointer-events-none" />

              <div className="w-12 h-12 rounded-xl bg-[#1C170B] border border-[#C9A227]/50 flex items-center justify-center group-hover:scale-110 transition-transform shadow-inner">
                {getIcon(item.iconName)}
              </div>
              <div className="space-y-2">
                <span className="text-[10px] uppercase tracking-widest text-[#C9A227] font-bold block">
                  مزیت شماره {toPersianDigits(index + 1)}
                </span>
                <h3 className="text-base font-bold text-white group-hover:text-[#E5C76B] transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-[#F5F0E6]/65 leading-relaxed font-light">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
