import React from 'react';
import { ShoppingBag, ShieldCheck, MessageSquare, Send, Instagram, CreditCard, Heart, Phone } from 'lucide-react';
import { STORE_SETTINGS } from '../data/products';
import { CategoryType } from '../types';

interface FooterProps {
  setActiveCategory: (cat: CategoryType) => void;
}

export const Footer: React.FC<FooterProps> = ({ setActiveCategory }) => {
  const handleCategoryClick = (cat: CategoryType) => {
    setActiveCategory(cat);
    const element = document.getElementById('products-section');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const whatsappUrl = `https://wa.me/${STORE_SETTINGS.whatsappNumber}`;
  const telegramUrl = `https://t.me/${STORE_SETTINGS.telegramUsername}`;

  return (
    <footer className="bg-[#050507] border-t border-white/5 pt-16 pb-12 relative overflow-hidden">
      
      {/* Background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-64 bg-purple-900/10 blur-[140px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/5">
          
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-tr from-blue-600 to-purple-600 p-0.5 shadow-md shadow-purple-900/30">
                <div className="w-full h-full bg-[#050507] rounded-[7px] flex items-center justify-center">
                  <span className="font-extrabold text-transparent bg-clip-text bg-gradient-to-tr from-blue-400 to-purple-400 text-base">C</span>
                </div>
              </div>
              <span className="text-xl font-black text-white tracking-tighter uppercase">
                Collins<span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Shop</span>
              </span>
            </div>
            
            <p className="text-xs text-gray-400 leading-relaxed max-w-sm font-normal">
              Azərbaycanın ən etibarlı rəqəmsal xidmət platforması. Netflix, Spotify, Canva Pro, VPN və bütün proqram lisenziyalarını rəsmi zəmanətlə təmin edirik.
            </p>

            {/* Social links */}
            <div className="flex items-center gap-2 pt-1">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl bg-white/[0.04] border border-white/10 hover:border-emerald-500/40 text-gray-400 hover:text-emerald-400 flex items-center justify-center transition-all"
                title="WhatsApp"
              >
                <MessageSquare className="w-4 h-4" />
              </a>

              <a
                href={telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl bg-white/[0.04] border border-white/10 hover:border-sky-500/40 text-gray-400 hover:text-sky-400 flex items-center justify-center transition-all"
                title="Telegram"
              >
                <Send className="w-4 h-4" />
              </a>

              <a
                href={`https://instagram.com/${STORE_SETTINGS.instagramHandle}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl bg-white/[0.04] border border-white/10 hover:border-pink-500/40 text-gray-400 hover:text-pink-400 flex items-center justify-center transition-all"
                title="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div>
            <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-4">
              Kateqoriyalar
            </h4>
            <ul className="space-y-2.5 text-xs font-normal">
              <li>
                <button
                  onClick={() => handleCategoryClick('streaming')}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Striminq (Netflix, Spotify)
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleCategoryClick('work')}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  İş & Dizayn (Canva, AI, Adobe)
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleCategoryClick('vpn')}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  VPN Xidmətləri
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleCategoryClick('gaming')}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Oyun və Lisenziyalar
                </button>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-4">
              Məlumat
            </h4>
            <ul className="space-y-2.5 text-xs font-normal">
              <li>
                <a
                  href="#faq-section"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Suallar və Cavablar (FAQ)
                </a>
              </li>
              <li>
                <a
                  href="#products-section"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Bütün Paketlər
                </a>
              </li>
              <li>
                <span className="text-gray-400 block">Zəmanət və Qaydalar</span>
              </li>
              <li>
                <span className="text-emerald-400 font-medium inline-flex items-center gap-1 text-xs">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  100% Rəsmi Zəmanət
                </span>
              </li>
            </ul>
          </div>

          {/* Payment & Contact Info */}
          <div>
            <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-4">
              Qəbul Olunan Ödənişlər
            </h4>
            <div className="flex flex-wrap gap-1.5 mb-4">
              <span className="px-2 py-0.5 rounded-lg bg-white/[0.04] border border-white/10 text-[10px] font-semibold text-gray-300">
                BirBank
              </span>
              <span className="px-2 py-0.5 rounded-lg bg-white/[0.04] border border-white/10 text-[10px] font-semibold text-gray-300">
                Leobank
              </span>
              <span className="px-2 py-0.5 rounded-lg bg-white/[0.04] border border-white/10 text-[10px] font-semibold text-gray-300">
                MilliÖN
              </span>
              <span className="px-2 py-0.5 rounded-lg bg-white/[0.04] border border-white/10 text-[10px] font-semibold text-gray-300">
                eManat
              </span>
            </div>
            <div className="text-xs text-gray-400 space-y-1">
              <p className="flex items-center gap-1.5 text-gray-300 font-medium">
                <Phone className="w-3.5 h-3.5 text-purple-400" />
                {STORE_SETTINGS.phoneFormatted}
              </p>
              <p className="text-[10px] text-gray-500">{STORE_SETTINGS.workingHours}</p>
            </div>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-gray-500 font-normal">
          <p>© {new Date().getFullYear()} {STORE_SETTINGS.storeName}. Bütün hüquqlar qorunur.</p>
          <p className="flex items-center gap-1">
            <span>Müasir texnologiyalar və</span>
            <Heart className="w-3 h-3 text-rose-500 fill-rose-500 inline" />
            <span>sevgi ilə hazırlanmışdır.</span>
          </p>
        </div>

      </div>
    </footer>
  );
};
