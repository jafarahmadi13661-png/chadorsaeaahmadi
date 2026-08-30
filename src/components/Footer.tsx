import React from 'react';
import { Phone, Mail, Send, Heart, ShieldCheck, Sparkles, ArrowUp } from 'lucide-react';
import { STORE_NAME, STORE_SLOGAN } from '../data/content';
import { TELEGRAM_BOT_URL, TELEGRAM_BOT_ID, PHONE_NUMBER, EMAIL_ADDRESS, PHONE_RAW } from '../utils/persian';
import { ActivePage } from '../types';

interface FooterProps {
  setActivePage: (page: ActivePage) => void;
  onOpenTerms: () => void;
  onOpenPrivacy: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  setActivePage,
  onOpenTerms,
  onOpenPrivacy,
}) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNav = (page: ActivePage) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#151515] border-t border-[#C9A227]/30 text-[#F5F0E6] relative">
      {/* Decorative top gold line */}
      <div className="h-1 w-full bg-gradient-to-r from-transparent via-[#C9A227] to-transparent opacity-80" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-12">
        
        {/* Main Footer Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 text-right">
          
          {/* Brand & Slogan Column */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-[#1C170B] border border-[#C9A227]/60 flex items-center justify-center shadow-lg">
                <span className="text-2xl font-black text-[#E5C76B]">چ</span>
              </div>
              <div>
                <h3 className="text-xl sm:text-2xl font-black text-[#C9A227] tracking-wider">{STORE_NAME}</h3>
                <p className="text-xs text-[#F5F0E6]/80 font-bold tracking-wide">{STORE_SLOGAN}</p>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-[#F5F0E6]/75 leading-relaxed font-light max-w-sm">
              تولید و عرضه انواع چادر زنانه مشکی با برترین پارچه‌های کرپ ژاپن، الگانس و ندا دبی. همراه همیشگی شما در انتخاب وقار، اصالت و زیبایی.
            </p>

            <div className="pt-2">
              <a
                href={TELEGRAM_BOT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1C170B] border border-[#C9A227]/50 text-xs font-black text-[#E5C76B] hover:bg-[#C9A227] hover:text-black transition-all"
              >
                <Send className="w-4 h-4 text-[#C9A227]" />
                <span>عضویت در ربات رسمی: {TELEGRAM_BOT_ID}</span>
              </a>
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs uppercase tracking-wider text-[#C9A227] font-black border-r-2 border-[#C9A227] pr-2.5">
              دسترسی سریع
            </h4>
            <ul className="space-y-2.5 text-xs text-[#F5F0E6]/80 font-medium">
              <li>
                <button
                  onClick={() => handleNav('home')}
                  className="hover:text-[#E5C76B] transition-colors cursor-pointer"
                >
                  صفحه اصلی
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('products')}
                  className="hover:text-[#E5C76B] transition-colors cursor-pointer"
                >
                  محصولات
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('about')}
                  className="hover:text-[#E5C76B] transition-colors cursor-pointer"
                >
                  درباره ما
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('how-to-order')}
                  className="hover:text-[#E5C76B] transition-colors cursor-pointer"
                >
                  نحوه سفارش
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('support')}
                  className="hover:text-[#E5C76B] transition-colors cursor-pointer"
                >
                  پشتیبانی
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('contact')}
                  className="hover:text-[#E5C76B] transition-colors cursor-pointer"
                >
                  تماس با ما
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('faq')}
                  className="hover:text-[#E5C76B] transition-colors cursor-pointer"
                >
                  سوالات متداول
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('admin')}
                  className="text-[#E5C76B] hover:underline font-bold transition-colors cursor-pointer flex items-center gap-1.5"
                >
                  <span>مدیریت و ویرایش محصولات</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Information Column */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="text-xs uppercase tracking-wider text-[#C9A227] font-black border-r-2 border-[#C9A227] pr-2.5">
              اطلاعات تماس و پشتیبانی
            </h4>
            
            <div className="space-y-3 text-xs text-[#F5F0E6]/80 font-medium">
              <div className="flex items-center gap-3 p-3 rounded-xl bg-[#0D0D0D] border border-[#C9A227]/20">
                <Phone className="w-4 h-4 text-[#C9A227] flex-shrink-0" />
                <div className="text-right">
                  <span className="text-[#F5F0E6]/50 block text-[10px] uppercase font-bold">شماره تماس:</span>
                  <a href={`tel:${PHONE_RAW}`} className="text-white font-bold hover:text-[#E5C76B]">
                    {PHONE_NUMBER}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 rounded-xl bg-[#0D0D0D] border border-[#C9A227]/20">
                <Mail className="w-4 h-4 text-[#C9A227] flex-shrink-0" />
                <div className="text-right overflow-hidden">
                  <span className="text-[#F5F0E6]/50 block text-[10px] uppercase font-bold">پست الکترونیک:</span>
                  <a href={`mailto:${EMAIL_ADDRESS}`} className="text-white font-mono hover:text-[#E5C76B] text-[11px] truncate block">
                    {EMAIL_ADDRESS}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 rounded-xl bg-[#0D0D0D] border border-[#C9A227]/20">
                <Send className="w-4 h-4 text-[#C9A227] flex-shrink-0" />
                <div className="text-right">
                  <span className="text-[#F5F0E6]/50 block text-[10px] uppercase font-bold">ربات تلگرام:</span>
                  <a href={TELEGRAM_BOT_URL} target="_blank" rel="noopener noreferrer" className="text-[#E5C76B] font-bold">
                    {TELEGRAM_BOT_ID}
                  </a>
                </div>
              </div>
            </div>

          </div>

        </div>

        {/* Legal & Back-to-top Bar */}
        <div className="pt-8 border-t border-[#C9A227]/20 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F5F0E6]/70">
          
          {/* Copyright text matching prompt */}
          <div className="text-center sm:text-right font-medium">
            <span>© تمامی حقوق برای چادر سرای احمدی محفوظ است.</span>
          </div>

          {/* Links & Scroll to top */}
          <div className="flex items-center gap-6">
            <button
              onClick={onOpenTerms}
              className="hover:text-[#E5C76B] transition-colors cursor-pointer"
            >
              قوانین و شرایط
            </button>
            <button
              onClick={onOpenPrivacy}
              className="hover:text-[#E5C76B] transition-colors cursor-pointer"
            >
              حریم خصوصی
            </button>
            <button
              onClick={scrollToTop}
              className="p-2.5 rounded-xl bg-[#0D0D0D] border border-[#C9A227]/30 text-[#E5C76B] hover:bg-[#C9A227] hover:text-black transition-colors"
              title="بازگشت به ابتدای صفحه"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>

        </div>

      </div>
    </footer>
  );
};
