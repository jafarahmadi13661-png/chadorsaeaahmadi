import React from 'react';
import { Send, Eye, Sparkles, ShieldCheck, HeartHandshake, CheckCircle2 } from 'lucide-react';
import { HERO_CONTENT, STORE_NAME, STORE_SLOGAN } from '../data/content';
import { TELEGRAM_BOT_URL } from '../utils/persian';

interface HeroProps {
  onViewProducts: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onViewProducts }) => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#151515] to-[#080808] border-b border-[#C9A227]/20 py-16 sm:py-24 lg:py-28">
      {/* Background Radial Dotted Grid */}
      <div className="absolute inset-0 bg-grid-dots opacity-10 pointer-events-none" />

      {/* Subtle luxury ambient background glows */}
      <div className="absolute top-1/4 right-1/2 translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#C9A227]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-[#E5C76B]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Main Content Column */}
          <div className="lg:col-span-7 text-right space-y-6">
            
            {/* Top luxury badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1C170B] border border-[#C9A227]/40 text-[#E5C76B] text-xs sm:text-sm font-bold shadow-inner">
              <Sparkles className="w-4 h-4 text-[#C9A227]" />
              <span>فروشگاه تخصصی {STORE_NAME}</span>
              <span className="text-[#C9A227]/50">•</span>
              <span className="text-[#F5F0E6]/80 font-medium">{STORE_SLOGAN}</span>
            </div>

            {/* Main Headline - Bold Typography Theme */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[58px] font-black leading-[1.2] tracking-tight text-[#FFFFFF] drop-shadow-lg">
              {HERO_CONTENT.title}
            </h1>

            {/* Subtitle / Description */}
            <p className="text-base sm:text-lg md:text-xl text-[#E5C76B] italic font-light leading-relaxed max-w-2xl">
              {HERO_CONTENT.subtitle}
            </p>

            {/* Feature Highlights Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2 text-xs sm:text-sm text-[#F5F0E6]/90 font-medium">
              <div className="flex items-center gap-2 p-3 rounded-xl bg-[#151515] border border-[#C9A227]/20 shadow-sm">
                <CheckCircle2 className="w-4 h-4 text-[#C9A227] flex-shrink-0" />
                <span>پارچه مشکی جت بلک</span>
              </div>
              <div className="flex items-center gap-2 p-3 rounded-xl bg-[#151515] border border-[#C9A227]/20 shadow-sm">
                <CheckCircle2 className="w-4 h-4 text-[#C9A227] flex-shrink-0" />
                <span>دوخت تمیز و مزونی</span>
              </div>
              <div className="flex items-center gap-2 p-3 rounded-xl bg-[#151515] border border-[#C9A227]/20 shadow-sm col-span-2 sm:col-span-1">
                <CheckCircle2 className="w-4 h-4 text-[#C9A227] flex-shrink-0" />
                <span>ایستایی عالی روی سر</span>
              </div>
            </div>

            {/* Call to Action Buttons - Bold Typography Style */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
              <button
                onClick={onViewProducts}
                id="hero-view-products-btn"
                className="inline-flex items-center justify-center gap-2.5 px-8 sm:px-10 py-3.5 sm:py-4 rounded-xl font-bold text-base sm:text-lg text-[#080808] bg-[#C9A227] hover:bg-[#E5C76B] shadow-xl hover:scale-105 active:scale-95 transition-all cursor-pointer"
              >
                <Eye className="w-5 h-5 text-black" />
                <span>{HERO_CONTENT.primaryCta}</span>
              </button>

              <a
                href={TELEGRAM_BOT_URL}
                target="_blank"
                rel="noopener noreferrer"
                id="hero-telegram-cta-btn"
                className="inline-flex items-center justify-center gap-2.5 px-8 sm:px-10 py-3.5 sm:py-4 rounded-xl font-bold text-base sm:text-lg text-[#F5F0E6] bg-transparent border-2 border-[#F5F0E6] hover:bg-[#F5F0E6]/10 active:scale-95 transition-all"
              >
                <Send className="w-5 h-5 text-[#C9A227]" />
                <span>{HERO_CONTENT.secondaryCta}</span>
              </a>
            </div>
          </div>

          {/* Hero Visual Card / Showcase */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Outer Golden Glow Border */}
              <div className="absolute -inset-1.5 bg-gradient-to-r from-[#C9A227]/40 via-[#E5C76B]/30 to-[#C9A227]/40 rounded-3xl blur-md opacity-75"></div>
              
              {/* Card Container */}
              <div className="relative rounded-2xl overflow-hidden bg-[#151515] border border-[#C9A227]/40 shadow-2xl">
                <div className="relative aspect-[4/5] overflow-hidden bg-[#0A0A0A]">
                  <img
                    src="https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=1000&q=80"
                    alt="چادر مشکی زنانه سرای احمدی"
                    className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  {/* Subtle Dark Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-black/20" />
                  
                  {/* Floating Luxury Tag */}
                  <div className="absolute top-4 right-4 bg-[#080808]/90 backdrop-blur-md border border-[#C9A227]/50 rounded-xl px-3.5 py-1.5 flex items-center gap-2 text-xs font-bold text-[#E5C76B] shadow-lg">
                    <Sparkles className="w-3.5 h-3.5 text-[#C9A227]" />
                    <span>کالکشن جدید چادر زنانه</span>
                  </div>

                  {/* Bottom Image Info Banner */}
                  <div className="absolute bottom-4 inset-x-4 bg-[#0F0F0F]/95 backdrop-blur-md border border-[#C9A227]/30 rounded-xl p-4 shadow-xl">
                    <div className="flex items-center justify-between">
                      <div className="text-right">
                        <h4 className="text-sm font-bold text-white">کیفیت اعلای دوخت و قواره</h4>
                        <p className="text-xs text-[#E5C76B] mt-0.5 font-light">پارچه‌های کرپ ژاپن، الگانس و ندا دبی</p>
                      </div>
                      <div className="w-9 h-9 rounded-full bg-[#1C170B] border border-[#C9A227]/40 flex items-center justify-center text-[#E5C76B]">
                        <ShieldCheck className="w-5 h-5" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
