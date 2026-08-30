import React from 'react';
import { Send, LayoutGrid, FileText, MousePointerClick, Bot, ClipboardList, CheckCircle2 } from 'lucide-react';
import { ORDER_STEPS } from '../data/content';
import { TELEGRAM_BOT_URL, toPersianDigits } from '../utils/persian';

export const HowToOrder: React.FC = () => {
  const getStepIcon = (iconName: string) => {
    switch (iconName) {
      case 'LayoutGrid':
        return <LayoutGrid className="w-5 h-5 text-[#C9A227]" />;
      case 'FileText':
        return <FileText className="w-5 h-5 text-[#C9A227]" />;
      case 'MousePointerClick':
        return <MousePointerClick className="w-5 h-5 text-[#C9A227]" />;
      case 'Bot':
        return <Bot className="w-5 h-5 text-[#C9A227]" />;
      case 'ClipboardList':
        return <ClipboardList className="w-5 h-5 text-[#C9A227]" />;
      case 'CheckCircle2':
        return <CheckCircle2 className="w-5 h-5 text-[#C9A227]" />;
      default:
        return <CheckCircle2 className="w-5 h-5 text-[#C9A227]" />;
    }
  };

  return (
    <section id="how-to-order-section" className="py-16 sm:py-24 bg-[#080808] border-b border-[#C9A227]/20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header - Bold Typography */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-r-4 border-[#C9A227] pr-6 text-right">
          <div>
            <span className="text-[11px] sm:text-xs font-bold uppercase tracking-widest text-[#C9A227] block mb-1">
              راهنمای گام به گام خرید
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-[#FFFFFF]">
              چگونه سفارش خود را ثبت کنیم؟
            </h2>
            <p className="text-sm text-[#E5C76B] font-light mt-1">
              مراحل ساده و سریع ثبت سفارش از طریق ربات هوشمند تلگرام چادر سرای احمدی
            </p>
          </div>
        </div>

        {/* 6 Steps Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {ORDER_STEPS.map((step) => (
            <div
              key={step.number}
              className="relative p-6 rounded-2xl bg-[#151515] border border-[#C9A227]/20 hover:border-[#C9A227] transition-all hover:shadow-2xl hover:shadow-[#C9A227]/15 flex flex-col justify-between space-y-4 group overflow-hidden"
            >
              {/* Corner Glow */}
              <div className="absolute -top-4 -left-4 w-16 h-16 bg-[#C9A227]/10 rounded-full blur-xl group-hover:bg-[#C9A227]/25 transition-all pointer-events-none" />

              {/* Step number badge */}
              <div className="flex items-center justify-between relative z-10">
                <div className="w-10 h-10 rounded-xl bg-[#1C170B] border border-[#C9A227]/50 flex items-center justify-center group-hover:scale-110 transition-transform">
                  {getStepIcon(step.iconName)}
                </div>
                <span className="text-xs font-black text-[#080808] bg-[#C9A227] px-3.5 py-1 rounded-full shadow-sm">
                  گام {toPersianDigits(step.number)}
                </span>
              </div>

              {/* Step Text */}
              <div className="space-y-1.5 text-right relative z-10">
                <h3 className="text-base font-bold text-white group-hover:text-[#E5C76B] transition-colors">
                  {step.title}
                </h3>
                <p className="text-xs text-[#F5F0E6]/65 leading-relaxed font-light">
                  {step.description}
                </p>
              </div>

              {/* Progress Indicator line */}
              <div className="w-full h-1.5 bg-[#0D0D0D] rounded-full overflow-hidden relative z-10">
                <div
                  className="h-full bg-gradient-to-l from-[#E5C76B] to-[#C9A227] rounded-full"
                  style={{ width: `${(step.number / 6) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Big Action CTA */}
        <div className="text-center pt-4">
          <a
            href={TELEGRAM_BOT_URL}
            target="_blank"
            rel="noopener noreferrer"
            id="how-to-order-start-cta-btn"
            className="inline-flex items-center justify-center gap-3 px-10 sm:px-12 py-4 rounded-xl font-black text-base sm:text-lg text-[#080808] bg-[#C9A227] hover:bg-[#E5C76B] shadow-xl hover:scale-105 active:scale-95 transition-all"
          >
            <Send className="w-5 h-5 text-black" />
            <span>شروع ثبت سفارش</span>
          </a>
        </div>

      </div>
    </section>
  );
};
