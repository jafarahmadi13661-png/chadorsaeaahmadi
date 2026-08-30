import React from 'react';
import { Phone, Mail, Send, Sparkles } from 'lucide-react';
import { QUICK_HELP } from '../data/content';
import { TELEGRAM_BOT_URL, PHONE_RAW, EMAIL_ADDRESS } from '../utils/persian';

export const QuickHelp: React.FC = () => {
  return (
    <section className="py-14 bg-gradient-to-r from-[#141414] via-[#1A150B] to-[#141414] border-y border-[#C9A227]/30 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 text-center lg:text-right">
          
          {/* Text block */}
          <div className="space-y-2 max-w-xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#E5C76B]">
              <Sparkles className="w-3.5 h-3.5 text-[#C9A227]" />
              <span>پاسخگویی سریع کارشناسان</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-extrabold text-white">
              {QUICK_HELP.title}
            </h3>
            <p className="text-xs sm:text-sm text-[#F5F0E6]/80 font-light leading-relaxed">
              {QUICK_HELP.description}
            </p>
          </div>

          {/* 3 Quick Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            
            {/* Phone */}
            <a
              href={`tel:${PHONE_RAW}`}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#0F0F0F] border border-[#C9A227]/40 text-xs sm:text-sm font-semibold text-[#E5C76B] hover:bg-[#C9A227] hover:text-black transition-all"
            >
              <Phone className="w-4 h-4 text-[#C9A227]" />
              <span>تماس تلفنی</span>
            </a>

            {/* Email */}
            <a
              href={`mailto:${EMAIL_ADDRESS}`}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#0F0F0F] border border-[#C9A227]/40 text-xs sm:text-sm font-semibold text-[#E5C76B] hover:bg-[#C9A227] hover:text-black transition-all"
            >
              <Mail className="w-4 h-4 text-[#C9A227]" />
              <span>ارسال ایمیل</span>
            </a>

            {/* Telegram */}
            <a
              href={TELEGRAM_BOT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#E5C76B] via-[#C9A227] to-[#E5C76B] text-xs sm:text-sm font-bold text-black shadow-lg shadow-[#C9A227]/20 hover:opacity-95 transition-all"
            >
              <Send className="w-4 h-4 text-black" />
              <span>ارتباط در تلگرام</span>
            </a>

          </div>

        </div>
      </div>
    </section>
  );
};
