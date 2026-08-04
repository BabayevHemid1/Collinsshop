import React from 'react';
import { ArrowRight, ShieldCheck, Zap, Star, Sparkles, CheckCircle2 } from 'lucide-react';
import { STORE_SETTINGS } from '../data/products';

interface HeroProps {
  onExploreClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreClick }) => {
  const directWhatsappUrl = `https://wa.me/${STORE_SETTINGS.whatsappNumber}?text=${encodeURIComponent(
    'Salam! Rəqəmsal xidmətlər haqqında məlumat almaq və dərhal sifariş etmək istəyirəm.'
  )}`;

  return (
    <section className="relative overflow-hidden pt-12 pb-16 lg:pt-20 lg:pb-24">
      {/* Immersive Background Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full pointer-events-none z-0">
        <div className="absolute top-10 left-1/3 w-[450px] h-[450px] bg-purple-600/20 blur-[130px] rounded-full" />
        <div className="absolute top-20 right-10 w-[400px] h-[400px] bg-blue-600/15 blur-[140px] rounded-full" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        {/* Top Highlight Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-900/40 border border-purple-500/30 text-purple-300 text-[11px] sm:text-xs font-bold uppercase tracking-widest mb-6 backdrop-blur-md">
          <Sparkles className="w-3.5 h-3.5 text-purple-400 shrink-0" />
          <span>Premium Rəqəmsal Xidmətlər</span>
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
        </div>

        {/* Main Headline */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black text-white tracking-tight max-w-4xl mx-auto leading-[1.08] mb-6">
          Rəqəmsal Xidmətlər <br className="hidden sm:block"/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-500 font-black">
            Ən Sərfəli Qiymətə!
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-base sm:text-lg text-gray-400 max-w-2xl mx-auto font-normal leading-relaxed mb-10">
          Netflix, Spotify, Canva Pro, ChatGPT Plus, VPN və Oyun lisenziyalarını rəsmi zəmanətlə 5 dəqiqə ərzində anında əldə edin.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto">
          <button
            onClick={onExploreClick}
            className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-bold text-xs uppercase tracking-widest shadow-xl shadow-purple-600/25 hover:shadow-purple-600/40 transition-all duration-300 transform hover:-translate-y-0.5 flex items-center justify-center gap-2.5 group"
          >
            <span>Məhsulları İncələyin</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>

          <a
            href={directWhatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-white/[0.05] border border-white/10 hover:border-emerald-500/40 text-white font-bold text-xs uppercase tracking-widest hover:bg-white/[0.08] transition-all duration-300 flex items-center justify-center gap-2.5"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>Sürətli Sifariş</span>
          </a>
        </div>

        {/* Guarantee & Trust Badges */}
        <div className="mt-16 pt-8 border-t border-white/5 max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4 text-left">
          
          <div className="bg-white/[0.03] border border-white/10 p-4 rounded-2xl flex items-center gap-3 backdrop-blur-sm hover:bg-white/[0.05] transition-all">
            <div className="w-9 h-9 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center shrink-0">
              <Zap className="w-4 h-4" />
            </div>
            <div>
              <p className="text-white font-bold text-xs">5 Dəqiqəyə</p>
              <p className="text-gray-500 text-[10px]">Anında Çatdırılma</p>
            </div>
          </div>

          <div className="bg-white/[0.03] border border-white/10 p-4 rounded-2xl flex items-center gap-3 backdrop-blur-sm hover:bg-white/[0.05] transition-all">
            <div className="w-9 h-9 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <p className="text-white font-bold text-xs">100% Zəmanət</p>
              <p className="text-gray-500 text-[10px]">Rəsmi Aktivasiya</p>
            </div>
          </div>

          <div className="bg-white/[0.03] border border-white/10 p-4 rounded-2xl flex items-center gap-3 backdrop-blur-sm hover:bg-white/[0.05] transition-all">
            <div className="w-9 h-9 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0">
              <Star className="w-4 h-4 fill-amber-400/20" />
            </div>
            <div>
              <p className="text-white font-bold text-xs">10,000+ Müştəri</p>
              <p className="text-gray-500 text-[10px]">Məmnuniyyət Əmsalı</p>
            </div>
          </div>

          <div className="bg-white/[0.03] border border-white/10 p-4 rounded-2xl flex items-center gap-3 backdrop-blur-sm hover:bg-white/[0.05] transition-all">
            <div className="w-9 h-9 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-4 h-4" />
            </div>
            <div>
              <p className="text-white font-bold text-xs">7/24 Dəstək</p>
              <p className="text-gray-500 text-[10px]">Canlı Operator</p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
