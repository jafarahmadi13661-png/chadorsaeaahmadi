import React from 'react';
import { Phone, Mail, Send, Headphones, Clock, Sparkles } from 'lucide-react';
import { SUPPORT_CONTENT } from '../data/content';
import { TELEGRAM_BOT_URL, PHONE_RAW, EMAIL_ADDRESS } from '../utils/persian';

export const SupportSection: React.FC = () => {
  return (
    <section id="support-section" className="py-16 sm:py-24 bg-[#080808] border-b border-[#C9A227]/20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header - Bold Typography */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-r-4 border-[#C9A227] pr-6 text-right">
          <div>
            <span className="text-[11px] sm:text-xs font-bold uppercase tracking-widest text-[#C9A227] block mb-1">
              راه‌های ارتباط مستقیم
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-[#FFFFFF]">
              {SUPPORT_CONTENT.title}
            </h2>
            <p className="text-sm text-[#E5C76B] font-light mt-1">
              {SUPPORT_CONTENT.description}
            </p>
          </div>
        </div>

        {/* 3 Channels Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          
          {/* Phone Card */}
          <div className="p-7 rounded-2xl bg-[#151515] border border-[#C9A227]/20 hover:border-[#C9A227] transition-all hover:shadow-2xl hover:shadow-[#C9A227]/15 flex flex-col justify-between space-y-6 text-right group relative overflow-hidden">
            <div className="absolute -top-4 -left-4 w-16 h-16 bg-[#C9A227]/10 rounded-full blur-xl group-hover:bg-[#C9A227]/25 transition-all pointer-events-none" />

            <div className="space-y-4 relative z-10">
              <div className="w-12 h-12 rounded-xl bg-[#1C170B] border border-[#C9A227]/50 flex items-center justify-center text-[#E5C76B] group-hover:scale-110 transition-transform">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-widest text-[#C9A227] font-bold block mb-1">ارتباط تلفنی</span>
                <h3 className="text-lg font-bold text-white">{SUPPORT_CONTENT.phone.title}</h3>
                <p className="text-xs text-[#F5F0E6]/65 mt-1 font-light">پاسخگویی به سوالات قبل و بعد از خرید</p>
              </div>
              <div className="p-3 bg-[#0D0D0D] rounded-xl border border-[#C9A227]/20 text-center">
                <span className="text-lg font-bold text-[#E5C76B] tracking-wider">
                  {SUPPORT_CONTENT.phone.number}
                </span>
              </div>
            </div>

            <a
              href={`tel:${PHONE_RAW}`}
              id="support-phone-cta-btn"
              className="w-full py-3 px-4 rounded-xl bg-[#1C170B] border border-[#C9A227]/40 text-xs font-bold text-[#E5C76B] hover:bg-[#C9A227] hover:text-black transition-all text-center relative z-10"
            >
              {SUPPORT_CONTENT.phone.ctaText}
            </a>
          </div>

          {/* Telegram Bot Card */}
          <div className="p-7 rounded-2xl bg-[#181818] border-2 border-[#C9A227] hover:border-[#E5C76B] transition-all hover:shadow-2xl hover:shadow-[#C9A227]/25 flex flex-col justify-between space-y-6 text-right relative overflow-hidden group">
            <div className="absolute top-3 left-3 bg-[#C9A227] text-black text-[10px] font-black px-2.5 py-1 rounded-full shadow-md">
              سریع‌ترین روش
            </div>

            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-[#1C170B] border border-[#C9A227]/60 flex items-center justify-center text-[#E5C76B] group-hover:scale-110 transition-transform">
                <Send className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-widest text-[#C9A227] font-bold block mb-1">ربات هوشمند</span>
                <h3 className="text-lg font-bold text-white">{SUPPORT_CONTENT.telegram.title}</h3>
                <p className="text-xs text-[#E5C76B] mt-1 font-light">{SUPPORT_CONTENT.telegram.subtitle}</p>
              </div>
              <div className="p-3 bg-[#0D0D0D] rounded-xl border border-[#C9A227]/20 text-center">
                <span className="text-xs text-[#F5F0E6]/90 font-mono font-bold">
                  {SUPPORT_CONTENT.telegram.username}
                </span>
              </div>
            </div>

            <a
              href={TELEGRAM_BOT_URL}
              target="_blank"
              rel="noopener noreferrer"
              id="support-telegram-cta-btn"
              className="w-full py-3.5 px-4 rounded-xl bg-[#C9A227] hover:bg-[#E5C76B] text-xs font-black text-black shadow-lg shadow-[#C9A227]/25 transition-all text-center"
            >
              {SUPPORT_CONTENT.telegram.ctaText}
            </a>
          </div>

          {/* Email Card */}
          <div className="p-7 rounded-2xl bg-[#151515] border border-[#C9A227]/20 hover:border-[#C9A227] transition-all hover:shadow-2xl hover:shadow-[#C9A227]/15 flex flex-col justify-between space-y-6 text-right group relative overflow-hidden">
            <div className="absolute -top-4 -left-4 w-16 h-16 bg-[#C9A227]/10 rounded-full blur-xl group-hover:bg-[#C9A227]/25 transition-all pointer-events-none" />

            <div className="space-y-4 relative z-10">
              <div className="w-12 h-12 rounded-xl bg-[#1C170B] border border-[#C9A227]/50 flex items-center justify-center text-[#E5C76B] group-hover:scale-110 transition-transform">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-widest text-[#C9A227] font-bold block mb-1">مکاتبات رسمی</span>
                <h3 className="text-lg font-bold text-white">{SUPPORT_CONTENT.email.title}</h3>
                <p className="text-xs text-[#F5F0E6]/65 mt-1 font-light">ارسال پیشنهادات، سوالات و پیگیری رسمی</p>
              </div>
              <div className="p-3 bg-[#0D0D0D] rounded-xl border border-[#C9A227]/20 text-center overflow-x-auto">
                <span className="text-xs text-[#E5C76B] font-mono break-all font-bold">
                  {SUPPORT_CONTENT.email.address}
                </span>
              </div>
            </div>

            <a
              href={`mailto:${EMAIL_ADDRESS}`}
              id="support-email-cta-btn"
              className="w-full py-3 px-4 rounded-xl bg-[#1C170B] border border-[#C9A227]/40 text-xs font-bold text-[#E5C76B] hover:bg-[#C9A227] hover:text-black transition-all text-center relative z-10"
            >
              {SUPPORT_CONTENT.email.ctaText}
            </a>
          </div>

        </div>

      </div>
    </section>
  );
};
