import React, { useState } from 'react';
import { HelpCircle, ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/content';

export const FAQSection: React.FC = () => {
  const [openId, setOpenId] = useState<number | null>(1);

  const toggleAccordion = (id: number) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq-section" className="py-16 sm:py-24 bg-[#080808] border-b border-[#C9A227]/20 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1C170B] border border-[#C9A227]/30 text-[#E5C76B] text-xs font-semibold">
            <HelpCircle className="w-3.5 h-3.5 text-[#C9A227]" />
            <span>پاسخ به پرسش‌های شما</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white">
            سوالات متداول
          </h2>
          <p className="text-xs sm:text-sm text-[#F5F0E6]/75 font-light">
            پاسخ سریع به متداول‌ترین پرسش‌های خریداران چادر سرای احمدی
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-3">
          {FAQ_ITEMS.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                id={`faq-item-${faq.id}`}
                className="rounded-2xl bg-[#141414] border border-[#C9A227]/25 overflow-hidden transition-all duration-200 hover:border-[#E5C76B]/60"
              >
                <button
                  onClick={() => toggleAccordion(faq.id)}
                  className="w-full p-5 text-right flex items-center justify-between gap-4 cursor-pointer focus:outline-none"
                >
                  <span className="text-sm sm:text-base font-bold text-white flex items-center gap-3">
                    <span className="w-2 h-2 rounded-full bg-[#C9A227] flex-shrink-0" />
                    {faq.question}
                  </span>
                  <div
                    className={`w-8 h-8 rounded-xl bg-[#1C170B] border border-[#C9A227]/30 flex items-center justify-center text-[#E5C76B] transition-transform duration-300 flex-shrink-0 ${
                      isOpen ? 'rotate-180 bg-[#C9A227] text-black' : ''
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-[#F5F0E6]/85 leading-relaxed font-light border-t border-[#C9A227]/10 animate-fadeIn">
                    <p className="bg-[#0D0D0D] p-4 rounded-xl border border-[#C9A227]/15">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
