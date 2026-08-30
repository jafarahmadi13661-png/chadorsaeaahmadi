import React, { useState } from 'react';
import { Lock, User as UserIcon, LogIn, ArrowRight, ShieldCheck, AlertCircle, Eye, EyeOff, CheckCircle } from 'lucide-react';
import { loginApi } from '../utils/api';
import { User, ActivePage } from '../types';
import { STORE_NAME, STORE_SLOGAN } from '../data/content';

interface LoginPageProps {
  onLoginSuccess: (user: User) => void;
  onNavigateHome: () => void;
  setActivePage: (page: ActivePage) => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({
  onLoginSuccess,
  onNavigateHome,
  setActivePage,
}) => {
  const [usernameOrEmail, setUsernameOrEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    setSuccessMessage('');

    const cleanIdentifier = usernameOrEmail.trim();
    if (!cleanIdentifier) {
      setErrorMessage('لطفاً نام کاربری یا ایمیل خود را وارد نمایید.');
      return;
    }

    if (!password) {
      setErrorMessage('لطفاً رمز عبور را وارد نمایید.');
      return;
    }

    setIsLoading(true);

    try {
      const response = await loginApi(cleanIdentifier, password);

      if (response.success && response.user) {
        setSuccessMessage('ورود با موفقیت انجام شد. در حال انتقال...');
        setTimeout(() => {
          onLoginSuccess(response.user!);
          if (response.user!.role === 'admin') {
            setActivePage('admin');
            if (window.history.pushState) {
              window.history.pushState(null, '', '/admin');
            }
          } else {
            setActivePage('home');
          }
        }, 600);
      } else {
        setErrorMessage(response.message || 'نام کاربری یا رمز عبور وارد شده نادرست است.');
      }
    } catch (err: any) {
      setErrorMessage('خطا در برقراری ارتباط با سرور. لطفاً دوباره تلاش کنید.');
    } finally {
      setIsLoading(false);
    }
  };

  // Helper for quick admin fill
  const handleFillAdmin = () => {
    setUsernameOrEmail('admin');
    setPassword('admin1234password');
    setErrorMessage('');
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12 bg-[#080808] text-right">
      <div className="w-full max-w-md bg-[#121212] border-2 border-[#C9A227]/40 rounded-3xl p-6 sm:p-8 shadow-2xl shadow-black/80 relative overflow-hidden">
        {/* Ambient Top Glow */}
        <div className="absolute -top-12 -left-12 w-36 h-36 bg-[#C9A227]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-12 -right-12 w-36 h-36 bg-[#C9A227]/10 rounded-full blur-3xl pointer-events-none" />

        {/* Back Link */}
        <button
          onClick={onNavigateHome}
          className="inline-flex items-center gap-1.5 text-xs text-[#F5F0E6]/70 hover:text-[#C9A227] transition-colors mb-6 cursor-pointer"
        >
          <ArrowRight className="w-4 h-4 text-[#C9A227]" />
          <span>بازگشت به صفحه اصلی</span>
        </button>

        {/* Brand & Heading */}
        <div className="text-center space-y-3 mb-8">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#1C170B] to-[#151515] border border-[#C9A227]/60 flex items-center justify-center mx-auto shadow-lg shadow-black/60">
            <span className="text-3xl font-black text-[#E5C76B]">چ</span>
          </div>
          <div>
            <h1 className="text-2xl font-black text-white">ورود به حساب کاربری</h1>
            <p className="text-xs text-[#E5C76B] font-light mt-1">
              فروشگاه تخصصی {STORE_NAME} - {STORE_SLOGAN}
            </p>
          </div>
        </div>

        {/* Feedback Messages */}
        {errorMessage && (
          <div className="mb-6 p-3.5 rounded-xl bg-red-950/70 border border-red-500/50 text-red-200 text-xs font-bold flex items-center gap-2.5 animate-fadeIn">
            <AlertCircle className="w-4 h-4 text-red-400 flex-shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        {successMessage && (
          <div className="mb-6 p-3.5 rounded-xl bg-emerald-950/70 border border-emerald-500/50 text-emerald-200 text-xs font-bold flex items-center gap-2.5 animate-fadeIn">
            <CheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0" />
            <span>{successMessage}</span>
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Username / Email */}
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-[#F5F0E6]/90">
              نام کاربری یا ایمیل <span className="text-[#C9A227]">*</span>
            </label>
            <div className="relative">
              <input
                type="text"
                id="login-username-input"
                value={usernameOrEmail}
                onChange={(e) => setUsernameOrEmail(e.target.value)}
                placeholder="مثال: admin یا admin@chadorahmadi.ir"
                className="w-full pl-4 pr-10 py-3 rounded-xl bg-[#0A0A0A] border border-[#C9A227]/30 text-white text-xs sm:text-sm focus:outline-none focus:border-[#C9A227] transition-all"
                autoFocus
                required
              />
              <UserIcon className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#C9A227]" />
            </div>
          </div>

          {/* Password */}
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-[#F5F0E6]/90">
              رمز عبور <span className="text-[#C9A227]">*</span>
            </label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                id="login-password-input"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="رمز عبور خود را وارد کنید"
                className="w-full pl-10 pr-10 py-3 rounded-xl bg-[#0A0A0A] border border-[#C9A227]/30 text-white text-xs sm:text-sm focus:outline-none focus:border-[#C9A227] transition-all font-mono"
                required
              />
              <Lock className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#C9A227]" />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#F5F0E6]/50 hover:text-[#E5C76B] transition-colors"
                aria-label={showPassword ? 'مخفی کردن رمز' : 'نمایش رمز'}
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            id="login-submit-btn"
            disabled={isLoading}
            className="w-full py-3.5 rounded-xl bg-[#C9A227] hover:bg-[#E5C76B] disabled:bg-[#C9A227]/50 text-[#080808] font-black text-sm shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer flex items-center justify-center gap-2 mt-2"
          >
            {isLoading ? (
              <span className="inline-block w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin" />
            ) : (
              <>
                <LogIn className="w-4 h-4 text-black" />
                <span>ورود</span>
              </>
            )}
          </button>
        </form>

        {/* Fast Admin Assist Card */}
        <div className="mt-8 pt-5 border-t border-[#C9A227]/20 space-y-3 text-center">
          <div className="flex items-center justify-center gap-1.5 text-xs text-[#E5C76B]">
            <ShieldCheck className="w-4 h-4 text-[#C9A227]" />
            <span className="font-bold">حساب مدیر سایت</span>
          </div>
          <p className="text-[11px] text-[#F5F0E6]/60 leading-relaxed">
            جهت دسترسی به پنل مدیریت، با حساب مدیر سایت وارد شوید:
          </p>
          <button
            type="button"
            onClick={handleFillAdmin}
            className="px-4 py-2 rounded-xl bg-[#1C170B] border border-[#C9A227]/40 text-[#E5C76B] hover:bg-[#C9A227] hover:text-black text-xs font-bold transition-all cursor-pointer"
          >
            تکمیل خودکار اطلاعات مدیر (admin)
          </button>
        </div>
      </div>
    </div>
  );
};
