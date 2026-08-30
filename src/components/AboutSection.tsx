import React from 'react';
import { Sparkles, HeartHandshake, Award, Shield } from 'lucide-react';
import { ABOUT_CONTENT, STORE_NAME, STORE_SLOGAN } from '../data/content';

export const AboutSection: React.FC = () => {
  return (
    <section id="about-section" className="py-16 sm:py-24 bg-[#080808] border-b border-[#C9A227]/20 relative overflow-hidden">
      
      {/* Background Accent */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-[#C9A227]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header - Bold Typography */}
        <div className="border-r-4 border-[#C9A227] pr-6 text-right mb-10">
          <span className="text-[11px] sm:text-xs font-bold uppercase tracking-widest text-[#C9A227] block mb-1">
            درباره مجموعه
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-[#FFFFFF]">
            داستان چادر سرای احمدی
          </h2>
          <p className="text-sm text-[#E5C76B] font-light mt-1">
            اصالت، ظرافت و تعهد به پوشش برازنده و باوقار بانوان
          </p>
        </div>

        <div className="bg-[#151515] rounded-3xl border border-[#C9A227]/30 p-8 sm:p-12 lg:p-14 shadow-2xl relative overflow-hidden">
          
          {/* Subtle Golden Emblem in Top Corner */}
          <div className="absolute top-6 left-6 opacity-10 text-[#C9A227] hidden sm:block">
            <Sparkles className="w-32 h-32" />
          </div>

          <div className="relative z-10 max-w-3xl space-y-6 text-right">
            
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1C170B] border border-[#C9A227]/40 text-[#E5C76B] text-xs font-bold">
              <Award className="w-4 h-4 text-[#C9A227]" />
              <span>اصالت و تعهد به بانوان ایران‌زمین</span>
            </div>

            <h3 className="text-2xl sm:text-3xl md:text-4xl font-black text-white leading-snug">
              {ABOUT_CONTENT.title}
            </h3>

            <p className="text-base sm:text-lg text-[#F5F0E6]/90 leading-relaxed font-light">
              {ABOUT_CONTENT.text}
            </p>

            <blockquote className="border-r-4 border-[#C9A227] pr-4 py-3 text-sm sm:text-base text-[#E5C76B] font-medium italic bg-[#1C170B]/70 rounded-l-xl">
              «{ABOUT_CONTENT.quote}»
            </blockquote>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 text-xs font-bold text-[#F5F0E6]/90">
              <div className="flex items-center gap-2.5 p-3.5 rounded-xl bg-[#0C0C0C] border border-[#C9A227]/20">
                <HeartHandshake className="w-4 h-4 text-[#C9A227]" />
                <span>احترام به سلیقه مخاطب</span>
              </div>
              <div className="flex items-center gap-2.5 p-3.5 rounded-xl bg-[#0C0C0C] border border-[#C9A227]/20">
                <Shield className="w-4 h-4 text-[#C9A227]" />
                <span>ضمانت کیفیت پارچه</span>
              </div>
              <div className="flex items-center gap-2.5 p-3.5 rounded-xl bg-[#0C0C0C] border border-[#C9A227]/20">
                <Sparkles className="w-4 h-4 text-[#C9A227]" />
                <span>الگوهای استاندارد و راحت</span>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
