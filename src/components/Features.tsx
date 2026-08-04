import React from 'react';
import { Zap, Headphones, ShieldCheck, CreditCard, Sparkles, Lock, RefreshCw } from 'lucide-react';

export const Features: React.FC = () => {
  const featureItems = [
    {
      icon: <Zap className="w-6 h-6 text-amber-400" />,
      iconBg: 'bg-amber-500/10 border-amber-500/20',
      title: 'Ultra Tez Çatdırılma',
      description: 'Sifariş və ödəniş təsdiqləndikdən sonra 5-15 dəqiqə ərzində hesab məlumatları çatınıza göndərilir.'
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-emerald-400" />,
      iconBg: 'bg-emerald-500/10 border-emerald-500/20',
      title: 'Orijinal Lisenziya Zəmanəti',
      description: 'Bütün hesablar və giriş kodları 100% rəsmi zəmanətlidir. Abunəlik müddəti ərzində tam dəstək verilir.'
    },
    {
      icon: <Headphones className="w-6 h-6 text-violet-400" />,
      iconBg: 'bg-violet-500/10 border-violet-500/20',
      title: '24/7 Canlı Dəstək',
      description: 'Hər gün, günün 24 saatı WhatsApp və Telegram operatorlarımız istənilən sualınızı cavablandırmağa hazırdır.'
    },
    {
      icon: <CreditCard className="w-6 h-6 text-blue-400" />,
      iconBg: 'bg-blue-500/10 border-blue-500/20',
      title: 'Rahat Və Təhlükəsiz Ödəniş',
      description: 'BirBank, Leobank, İstənilən Kartdan-karta transfer, MilliÖN və eManat terminalları ilə ödəniş imkanı.'
    },
    {
      icon: <RefreshCw className="w-6 h-6 text-cyan-400" />,
      iconBg: 'bg-cyan-500/10 border-cyan-500/20',
      title: 'Avtomatik Əvəzlənmə',
      description: 'Fors-major texniki nasazlıq olduqda hesabınız növbəsiz olaraq dərhal yenisi ilə bərpa olunur.'
    },
    {
      icon: <Lock className="w-6 h-6 text-rose-400" />,
      iconBg: 'bg-rose-500/10 border-rose-500/20',
      title: 'Məxfilik və Təhlükəsizlik',
      description: 'Şəxsi məlumatlarınız və sifariş tarixçəniz 3-cü tərəflərlə paylaşılmır və tam məxfi saxlanılır.'
    }
  ];

  return (
    <section className="py-16 sm:py-24 relative overflow-hidden bg-black/20 border-y border-white/5">
      
      {/* Background Subtle Gradient */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[350px] bg-purple-600/10 blur-[150px] pointer-events-none rounded-full" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-900/40 border border-purple-500/30 text-purple-300 text-[10px] font-bold uppercase tracking-widest mb-4">
            <Sparkles className="w-3.5 h-3.5 text-purple-400" />
            <span>Niyə Məhz Collins Shop?</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
            Üstünlüklərimiz və Etibarlılığımız
          </h2>
          <p className="mt-4 text-gray-400 text-base sm:text-lg font-normal">
            Sizə ən keyfiyyətli xidməti təqdim etmək üçün yaratdığımız standartlar.
          </p>
        </div>

        {/* Grid of features */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featureItems.map((item, index) => (
            <div
              key={index}
              className="bg-white/[0.03] border border-white/10 hover:border-purple-500/30 hover:bg-white/[0.05] rounded-2xl p-6 transition-all duration-300 group backdrop-blur-sm"
            >
              <div className={`w-12 h-12 rounded-xl ${item.iconBg} border flex items-center justify-center mb-5 group-hover:scale-105 transition-transform duration-300`}>
                {item.icon}
              </div>
              <h3 className="text-lg font-bold text-white mb-2 group-hover:text-purple-300 transition-colors">
                {item.title}
              </h3>
              <p className="text-xs text-gray-400 leading-relaxed font-normal">
                {item.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
