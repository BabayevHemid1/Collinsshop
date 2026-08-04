import React, { useState } from 'react';
import { MessageSquare, Send, X, MessageCircle } from 'lucide-react';
import { STORE_SETTINGS } from '../data/products';

export const FloatingActions: React.FC = () => {
  const [showTooltip, setShowTooltip] = useState(true);

  const whatsappUrl = `https://wa.me/${STORE_SETTINGS.whatsappNumber}?text=${encodeURIComponent(
    'Salam! Saytdan yazıram, rəqəmsal hesab sifariş etmək istəyirəm.'
  )}`;

  const telegramUrl = `https://t.me/${STORE_SETTINGS.telegramUsername}`;

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3">
      
      {/* Floating Chat Tooltip */}
      {showTooltip && (
        <div className="relative bg-[#0a0a0f] border border-white/10 text-white text-xs py-2 px-3.5 rounded-full shadow-2xl flex items-center gap-2 animate-bounce">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
          <span className="font-medium text-[11px]">Suallarınız var? 7/24 Canlı Dəstək</span>
          <button
            onClick={() => setShowTooltip(false)}
            className="text-gray-400 hover:text-white ml-1"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Buttons */}
      <div className="flex items-center gap-2.5">
        
        {/* Telegram Button */}
        <a
          href={telegramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-12 h-12 rounded-full bg-sky-500 hover:bg-sky-400 text-white shadow-lg shadow-sky-500/30 flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95 group"
          title="Telegram ilə Əlaqə"
        >
          <Send className="w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </a>

        {/* WhatsApp Button */}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-14 h-14 rounded-full bg-gradient-to-tr from-emerald-600 to-teal-500 text-white shadow-xl shadow-emerald-600/40 flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95 relative group"
          title="WhatsApp ilə Sürətli Sifariş"
        >
          <MessageSquare className="w-6 h-6" />
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-[10px] font-extrabold rounded-full flex items-center justify-center border-2 border-slate-950">
            1
          </span>
        </a>

      </div>

    </div>
  );
};
