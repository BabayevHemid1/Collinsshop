import React, { useState } from 'react';
import { ShoppingBag, Search, MessageSquare, Menu, X, ShieldCheck, Zap, PhoneCall, User as UserIcon, LogIn } from 'lucide-react';
import { CategoryType, User } from '../types';
import { STORE_SETTINGS } from '../data/products';

interface HeaderProps {
  activeCategory: CategoryType;
  setActiveCategory: (cat: CategoryType) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  user?: User | null;
  onOpenAuth?: () => void;
  onOpenProfile?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeCategory,
  setActiveCategory,
  searchQuery,
  setSearchQuery,
  user,
  onOpenAuth,
  onOpenProfile,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const categories = [
    { id: 'all', label: 'Bütün Məhsullar' },
    { id: 'streaming', label: 'Striminq' },
    { id: 'work', label: 'İş / AI / Təhsil' },
  ];

  const handleCategoryClick = (id: string) => {
    setActiveCategory(id as CategoryType);
    setMobileMenuOpen(false);
    const element = document.getElementById('products-section');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const directWhatsappUrl = `https://wa.me/${STORE_SETTINGS.whatsappNumber}?text=${encodeURIComponent(
    `Salam! ${STORE_SETTINGS.storeName} saytından məhsullar və qiymətlər haqqında məlumat almaq istəyirəm.`
  )}`;

  return (
    <header className="sticky top-0 z-40 backdrop-blur-md bg-black/30 border-b border-white/5 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          
          {/* Logo */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-tr from-blue-600 to-purple-600 p-0.5 shadow-lg shadow-purple-900/30 group-hover:scale-105 transition-transform duration-300">
              <div className="w-full h-full bg-[#050507] rounded-[7px] flex items-center justify-center">
                <span className="font-extrabold text-transparent bg-clip-text bg-gradient-to-tr from-blue-400 to-purple-400 text-lg">C</span>
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-lg md:text-xl font-black tracking-tighter uppercase text-white flex items-center gap-1.5">
                Collins<span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Shop</span>
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 inline" title="Rəsmi Zəmanətli" />
              </span>
              <span className="text-[9px] text-gray-400 font-semibold uppercase tracking-widest">Rəqəmsal Abunəlik Mərkəzi</span>
            </div>
          </a>

          {/* Desktop Search Bar */}
          <div className="hidden lg:flex items-center flex-1 max-w-xs mx-6">
            <div className="relative w-full">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Məhsul axtar (Netflix, Spotify...)"
                className="w-full bg-white/[0.04] border border-white/10 rounded-full pl-10 pr-4 py-1.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-400 hover:text-white"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => handleCategoryClick(cat.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wider transition-all ${
                  activeCategory === cat.id
                    ? 'bg-purple-900/40 border border-purple-500/40 text-purple-300'
                    : 'text-gray-400 hover:text-white hover:bg-white/[0.05]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </nav>

          {/* Action Call & User Auth Buttons */}
          <div className="hidden sm:flex items-center gap-2.5">
            {user ? (
              <button
                onClick={onOpenProfile}
                className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-white transition-all"
              >
                <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-blue-500 to-purple-600 flex items-center justify-center text-[10px] font-bold uppercase">
                  {user.name ? user.name.slice(0, 1) : 'U'}
                </div>
                <span className="max-w-[100px] truncate">{user.name.split(' ')[0]}</span>
              </button>
            ) : (
              <button
                onClick={onOpenAuth}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-purple-600/20 hover:bg-purple-600/30 border border-purple-500/30 text-purple-300 font-semibold text-xs transition-all"
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>Daxil Ol</span>
              </button>
            )}

            <a
              href={directWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-black hover:bg-gray-200 font-bold text-xs uppercase tracking-widest transition-all duration-300 transform hover:-translate-y-0.5 shadow-md"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Sifariş Et</span>
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex md:hidden items-center gap-2">
            {user ? (
              <button
                onClick={onOpenProfile}
                className="p-2 rounded-lg bg-purple-600/20 text-purple-300 border border-purple-500/30"
              >
                <UserIcon className="w-5 h-5" />
              </button>
            ) : (
              <button
                onClick={onOpenAuth}
                className="p-2 rounded-lg bg-white/5 text-gray-200 border border-white/10"
              >
                <LogIn className="w-5 h-5" />
              </button>
            )}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-200 hover:text-white focus:outline-none"
              aria-label="Menyu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-slate-950/95 border-b border-slate-800 px-4 pt-3 pb-6 space-y-3 animate-in slide-in-from-top-4 duration-200">
          <div className="relative mb-3">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Məhsul axtar..."
              className="w-full bg-slate-900 border border-slate-700 rounded-xl pl-10 pr-4 py-2.5 text-sm text-slate-200 placeholder-slate-400 focus:outline-none focus:border-violet-500"
            />
          </div>
          
          <div className="grid grid-cols-2 gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => handleCategoryClick(cat.id)}
                className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  activeCategory === cat.id
                    ? 'bg-violet-600 text-white font-semibold shadow-md shadow-violet-600/30'
                    : 'bg-slate-900/80 text-slate-300 hover:bg-slate-800'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="pt-2 flex flex-col gap-2">
            {!user ? (
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  if (onOpenAuth) onOpenAuth();
                }}
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-purple-600/20 text-purple-300 border border-purple-500/30 font-bold text-sm"
              >
                <LogIn className="w-4 h-4" />
                Daxil Ol / Qeydiyyat
              </button>
            ) : (
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  if (onOpenProfile) onOpenProfile();
                }}
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-white/10 text-white font-bold text-sm"
              >
                <UserIcon className="w-4 h-4 text-purple-400" />
                Şəxsi Hesabım ({user.name.split(' ')[0]})
              </button>
            )}

            <a
              href={directWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-emerald-600 text-white font-bold text-sm shadow-lg shadow-emerald-600/30"
            >
              <MessageSquare className="w-4 h-4" />
              WhatsApp ilə Sürətli Əlaqə
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
