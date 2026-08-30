import React, { useState } from 'react';
import { Menu, X, Send, Phone, User as UserIcon, ShieldCheck, LogOut, LogIn } from 'lucide-react';
import { ActivePage, User } from '../types';
import { STORE_NAME, STORE_SLOGAN } from '../data/content';
import { TELEGRAM_BOT_URL, PHONE_NUMBER } from '../utils/persian';

interface NavbarProps {
  activePage: ActivePage;
  setActivePage: (page: ActivePage) => void;
  currentUser?: User | null;
  onLogout?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activePage,
  setActivePage,
  currentUser,
  onLogout,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks: { id: ActivePage; label: string; adminOnly?: boolean }[] = [
    { id: 'home', label: 'صفحه اصلی' },
    { id: 'products', label: 'محصولات' },
    { id: 'categories', label: 'مدل‌های چادر' },
    { id: 'about', label: 'درباره ما' },
    { id: 'how-to-order', label: 'نحوه سفارش' },
    { id: 'support', label: 'پشتیبانی' },
    { id: 'contact', label: 'تماس با ما' },
    { id: 'faq', label: 'سوالات متداول' },
  ];

  const handleNavClick = (page: ActivePage) => {
    setActivePage(page);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 bg-[#151515]/95 backdrop-blur-md border-b border-[#C9A227]/30 transition-all duration-300">
      {/* Top golden announcement bar */}
      <div className="bg-gradient-to-r from-[#080808] via-[#1C170B] to-[#080808] border-b border-[#C9A227]/20 py-1.5 px-4 text-xs">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2 text-[#E5C76B]">
          <div className="flex items-center gap-2">
            <span className="inline-block w-2 h-2 rounded-full bg-[#C9A227] animate-pulse"></span>
            <span className="font-bold tracking-wide">{STORE_SLOGAN}</span>
          </div>
          <div className="flex items-center gap-4 text-xs text-[#F5F0E6]/90 font-medium">
            <a
              href="tel:09309357839"
              className="flex items-center gap-1.5 hover:text-[#E5C76B] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#C9A227]" />
              <span>پشتیبانی: <strong className="text-white font-bold">{PHONE_NUMBER}</strong></span>
            </a>
            <span className="text-[#C9A227]/40 hidden sm:inline">|</span>
            <a
              href={TELEGRAM_BOT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-[#E5C76B] transition-colors"
            >
              <Send className="w-3.5 h-3.5 text-[#C9A227]" />
              <span>ربات تلگرام: <strong className="text-white font-bold">chadorahmadibot@</strong></span>
            </a>
          </div>
        </div>
      </div>

      {/* Main navigation container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Brand Logo */}
          <button
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-3 text-right group cursor-pointer focus:outline-none"
            id="brand-logo-btn"
          >
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#1C170B] to-[#151515] border border-[#C9A227]/60 flex items-center justify-center shadow-lg shadow-black/60 group-hover:border-[#E5C76B] transition-all">
              <span className="text-2xl font-black text-[#E5C76B] select-none">چ</span>
            </div>
            <div className="flex flex-col">
              <span className="text-xl sm:text-2xl font-black tracking-wider text-[#C9A227] group-hover:text-white transition-colors">
                {STORE_NAME}
              </span>
              <span className="text-[11px] text-[#F5F0E6]/75 font-medium hidden xs:inline">
                {STORE_SLOGAN}
              </span>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map((link) => {
              const isActive = activePage === link.id;
              return (
                <button
                  key={link.id}
                  id={`nav-link-${link.id}`}
                  onClick={() => handleNavClick(link.id)}
                  className={`px-3 py-2 rounded-full text-xs xl:text-sm font-bold transition-all cursor-pointer whitespace-nowrap relative ${
                    isActive
                      ? 'text-[#C9A227] bg-[#1C170B] border border-[#C9A227]/50 shadow-sm'
                      : 'text-[#F5F0E6]/80 hover:text-[#C9A227] hover:bg-[#151515]'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}

            {/* Admin link if user is logged in as admin */}
            {currentUser?.role === 'admin' && (
              <button
                id="nav-link-admin"
                onClick={() => handleNavClick('admin')}
                className={`px-3.5 py-2 rounded-full text-xs xl:text-sm font-black transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
                  activePage === 'admin'
                    ? 'text-black bg-[#C9A227] shadow-md shadow-[#C9A227]/30'
                    : 'text-[#E5C76B] bg-[#1C170B] border border-[#C9A227]/50 hover:bg-[#C9A227] hover:text-black'
                }`}
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>پنل مدیریت</span>
              </button>
            )}
          </nav>

          {/* User Auth & CTA Buttons & Mobile Menu Toggle */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* User Auth Quick Button */}
            {currentUser ? (
              <div className="hidden sm:flex items-center gap-2">
                <button
                  onClick={() => handleNavClick(currentUser.role === 'admin' ? 'admin' : 'login')}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#1C170B] border border-[#C9A227]/40 text-xs font-bold text-[#E5C76B] hover:border-[#C9A227] transition-all"
                  title="حساب کاربری"
                >
                  <UserIcon className="w-3.5 h-3.5 text-[#C9A227]" />
                  <span className="max-w-[100px] truncate">{currentUser.name || currentUser.username}</span>
                </button>

                {onLogout && (
                  <button
                    onClick={onLogout}
                    className="p-2 rounded-xl bg-[#0D0D0D] border border-red-500/30 text-red-400 hover:bg-red-950/50 transition-all cursor-pointer"
                    title="خروج از حساب"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            ) : (
              <button
                onClick={() => handleNavClick('login')}
                id="header-login-btn"
                className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#1C170B] border border-[#C9A227]/40 text-xs font-bold text-[#E5C76B] hover:bg-[#C9A227] hover:text-black transition-all cursor-pointer"
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>ورود به حساب</span>
              </button>
            )}

            {/* Telegram CTA */}
            <a
              href={TELEGRAM_BOT_URL}
              target="_blank"
              rel="noopener noreferrer"
              id="header-order-telegram-btn"
              className="relative inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3.5 sm:px-5 py-2.5 rounded-full font-black text-xs sm:text-sm text-[#080808] bg-[#C9A227] hover:bg-[#E5C76B] shadow-md shadow-[#C9A227]/20 hover:scale-105 active:scale-95 transition-all whitespace-nowrap"
            >
              <Send className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-black" />
              <span className="hidden xs:inline">ثبت سفارش در تلگرام</span>
              <span className="xs:hidden">سفارش</span>
            </a>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              id="mobile-menu-toggle-btn"
              className="lg:hidden p-2.5 rounded-xl bg-[#151515] border border-[#C9A227]/30 text-[#E5C76B] hover:bg-[#1C170B] focus:outline-none"
              aria-label="منوی سایت"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0F0F0F] border-b border-[#C9A227]/30 px-4 pt-3 pb-6 space-y-2 shadow-2xl animate-fadeIn">
          <div className="grid grid-cols-1 gap-1.5">
            {navLinks.map((link) => {
              const isActive = activePage === link.id;
              return (
                <button
                  key={link.id}
                  id={`mobile-nav-link-${link.id}`}
                  onClick={() => handleNavClick(link.id)}
                  className={`w-full text-right px-4 py-3 rounded-xl text-sm font-medium transition-colors flex items-center justify-between ${
                    isActive
                      ? 'bg-[#1C170B] text-[#E5C76B] border border-[#C9A227]/40'
                      : 'text-[#F5F0E6] hover:bg-[#151515]'
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && <span className="w-2 h-2 rounded-full bg-[#C9A227]"></span>}
                </button>
              );
            })}

            {currentUser?.role === 'admin' ? (
              <button
                id="mobile-nav-link-admin"
                onClick={() => handleNavClick('admin')}
                className={`w-full text-right px-4 py-3 rounded-xl text-sm font-black transition-colors flex items-center justify-between ${
                  activePage === 'admin'
                    ? 'bg-[#C9A227] text-black'
                    : 'bg-[#1C170B] text-[#E5C76B] border border-[#C9A227]/40'
                }`}
              >
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4" />
                  <span>پنل مدیریت فروشگاه</span>
                </div>
                <span className="text-xs bg-black/40 px-2 py-0.5 rounded text-white font-mono">مدیر</span>
              </button>
            ) : (
              <button
                id="mobile-nav-link-login"
                onClick={() => handleNavClick('login')}
                className={`w-full text-right px-4 py-3 rounded-xl text-sm font-medium transition-colors flex items-center justify-between ${
                  activePage === 'login'
                    ? 'bg-[#1C170B] text-[#E5C76B] border border-[#C9A227]/40'
                    : 'text-[#F5F0E6] hover:bg-[#151515]'
                }`}
              >
                <div className="flex items-center gap-2">
                  <LogIn className="w-4 h-4 text-[#C9A227]" />
                  <span>ورود به حساب کاربری / مدیریت</span>
                </div>
              </button>
            )}

            {currentUser && onLogout && (
              <button
                onClick={() => {
                  onLogout();
                  setMobileMenuOpen(false);
                }}
                className="w-full text-right px-4 py-2.5 rounded-xl text-xs font-bold text-red-400 bg-red-950/30 border border-red-500/30 flex items-center justify-between"
              >
                <span>خروج از حساب کاربری</span>
                <LogOut className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className="pt-3 border-t border-[#C9A227]/20">
            <a
              href={TELEGRAM_BOT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-[#E5C76B] via-[#C9A227] to-[#E5C76B] text-black font-bold text-sm shadow-md"
            >
              <Send className="w-4 h-4" />
              <span>ثبت سفارش در تلگرام</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
