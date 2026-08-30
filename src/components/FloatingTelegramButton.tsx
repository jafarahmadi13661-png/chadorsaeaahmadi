import React from 'react';
import { Send, Sparkles } from 'lucide-react';
import { TELEGRAM_BOT_URL } from '../utils/persian';

export const FloatingTelegramButton: React.FC = () => {
  return (
    <div className="fixed bottom-5 left-5 z-40">
      <a
        href={TELEGRAM_BOT_URL}
        target="_blank"
        rel="noopener noreferrer"
        id="floating-telegram-cta-button"
        className="group relative flex items-center gap-3 px-5 sm:px-6 py-3 rounded-full bg-[#C9A227] text-[#080808] font-black text-xs sm:text-sm shadow-2xl hover:bg-[#E5C76B] hover:scale-105 active:scale-95 transition-all duration-300 border border-[#F5F0E6]/20"
      >
        <div className="w-6 h-6 rounded-full bg-[#080808] text-[#C9A227] flex items-center justify-center text-xs font-black shadow-inner">
          <Send className="w-3.5 h-3.5 text-[#C9A227] transform -rotate-12 group-hover:rotate-0 transition-transform" />
        </div>
        
        <span className="whitespace-nowrap font-bold">ثبت سفارش در تلگرام</span>
      </a>
    </div>
  );
};
