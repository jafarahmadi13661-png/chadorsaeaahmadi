import React, { useState } from 'react';
import { Send, CheckCircle2, AlertCircle, MessageSquare } from 'lucide-react';

export const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    subject: '',
    message: '',
  });

  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    if (status !== 'idle') {
      setStatus('idle');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate required fields
    if (
      !formData.fullName.trim() ||
      !formData.phone.trim() ||
      !formData.subject.trim() ||
      !formData.message.trim()
    ) {
      setStatus('error');
      setErrorMessage('لطفاً اطلاعات واردشده را بررسی کنید.');
      return;
    }

    // Phone validation
    const phoneClean = formData.phone.trim();
    if (phoneClean.length < 10) {
      setStatus('error');
      setErrorMessage('لطفاً اطلاعات واردشده را بررسی کنید.');
      return;
    }

    // Simulated successful submission
    setStatus('success');
    setFormData({
      fullName: '',
      phone: '',
      email: '',
      subject: '',
      message: '',
    });
  };

  return (
    <section id="contact-form-section" className="py-16 sm:py-24 bg-[#080808] border-b border-[#C9A227]/20 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Section Header - Bold Typography */}
        <div className="border-r-4 border-[#C9A227] pr-6 text-right">
          <span className="text-[11px] sm:text-xs font-bold uppercase tracking-widest text-[#C9A227] block mb-1">
            فرم پیام مستقیم
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-[#FFFFFF]">
            با ما در ارتباط باشید
          </h2>
          <p className="text-sm text-[#E5C76B] font-light mt-1">
            پیام، نظر یا سوال خود را برای کارشناسان چادر سرای احمدی ارسال فرمایید
          </p>
        </div>

        {/* Form Container */}
        <div className="bg-[#151515] border border-[#C9A227]/30 rounded-3xl p-6 sm:p-10 shadow-2xl relative overflow-hidden">
          
          {/* Status Banners */}
          {status === 'success' && (
            <div className="mb-6 p-4 rounded-xl bg-emerald-950/60 border border-emerald-500/50 flex items-center gap-3 text-emerald-300 text-sm">
              <CheckCircle2 className="w-5 h-5 flex-shrink-0 text-emerald-400" />
              <span>پیام شما با موفقیت ارسال شد.</span>
            </div>
          )}

          {status === 'error' && (
            <div className="mb-6 p-4 rounded-xl bg-rose-950/60 border border-rose-500/50 flex items-center gap-3 text-rose-300 text-sm">
              <AlertCircle className="w-5 h-5 flex-shrink-0 text-rose-400" />
              <span>{errorMessage || 'لطفاً اطلاعات واردشده را بررسی کنید.'}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6 text-right">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              
              {/* نام و نام خانوادگی */}
              <div className="space-y-2">
                <label htmlFor="fullName" className="block text-xs font-bold text-[#F5F0E6]/90">
                  نام و نام خانوادگی <span className="text-[#C9A227]">*</span>
                </label>
                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="مثال: مریم حسینی"
                  className="w-full bg-[#0D0D0D] border border-[#C9A227]/25 focus:border-[#E5C76B] focus:ring-1 focus:ring-[#E5C76B] rounded-xl px-4 py-3 text-sm text-white placeholder-[#F5F0E6]/30 focus:outline-none transition-all"
                  required
                />
              </div>

              {/* شماره تلفن */}
              <div className="space-y-2">
                <label htmlFor="phone" className="block text-xs font-bold text-[#F5F0E6]/90">
                  شماره تلفن <span className="text-[#C9A227]">*</span>
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="مثال: ۰۹۱۲۳۴۵۶۷۸۹"
                  className="w-full bg-[#0D0D0D] border border-[#C9A227]/25 focus:border-[#E5C76B] focus:ring-1 focus:ring-[#E5C76B] rounded-xl px-4 py-3 text-sm text-white placeholder-[#F5F0E6]/30 focus:outline-none transition-all text-right"
                  required
                />
              </div>

              {/* ایمیل */}
              <div className="space-y-2">
                <label htmlFor="email" className="block text-xs font-bold text-[#F5F0E6]/90">
                  ایمیل (اختیاری)
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="name@example.com"
                  className="w-full bg-[#0D0D0D] border border-[#C9A227]/25 focus:border-[#E5C76B] focus:ring-1 focus:ring-[#E5C76B] rounded-xl px-4 py-3 text-sm text-white placeholder-[#F5F0E6]/30 focus:outline-none transition-all text-right"
                />
              </div>

              {/* موضوع پیام */}
              <div className="space-y-2">
                <label htmlFor="subject" className="block text-xs font-bold text-[#F5F0E6]/90">
                  موضوع پیام <span className="text-[#C9A227]">*</span>
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="مثال: استعلام سایز یا مدل اختصاصی"
                  className="w-full bg-[#0D0D0D] border border-[#C9A227]/25 focus:border-[#E5C76B] focus:ring-1 focus:ring-[#E5C76B] rounded-xl px-4 py-3 text-sm text-white placeholder-[#F5F0E6]/30 focus:outline-none transition-all"
                  required
                />
              </div>

            </div>

            {/* متن پیام */}
            <div className="space-y-2">
              <label htmlFor="message" className="block text-xs font-bold text-[#F5F0E6]/90">
                متن پیام خود را وارد کنید <span className="text-[#C9A227]">*</span>
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                value={formData.message}
                onChange={handleChange}
                placeholder="متن پیام، پیشنهاد یا سوال خود را اینجا بنویسید..."
                className="w-full bg-[#0D0D0D] border border-[#C9A227]/25 focus:border-[#E5C76B] focus:ring-1 focus:ring-[#E5C76B] rounded-xl p-4 text-sm text-white placeholder-[#F5F0E6]/30 focus:outline-none transition-all resize-none"
                required
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              id="contact-form-submit-btn"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-10 py-3.5 rounded-xl font-black text-sm text-[#080808] bg-[#C9A227] hover:bg-[#E5C76B] shadow-xl hover:scale-105 active:scale-95 transition-all cursor-pointer"
            >
              <Send className="w-4 h-4 text-black" />
              <span>ارسال پیام</span>
            </button>
          </form>

        </div>

      </div>
    </section>
  );
};
