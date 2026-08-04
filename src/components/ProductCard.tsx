import React, { useState } from 'react';
import { 
  Tv, Music, Youtube, Film, Palette, Bot, Image, FileText, 
  ShieldCheck, Lock, Globe, Gamepad2, Sparkles, Key, Check, Zap, ShoppingCart
} from 'lucide-react';
import { Product, ProductPlan } from '../types';

interface ProductCardProps {
  product: Product;
  onOrderClick: (product: Product, plan: ProductPlan) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onOrderClick }) => {
  const [selectedPlanIndex, setSelectedPlanIndex] = useState<number>(
    product.popularPlanIndex ?? 0
  );

  const selectedPlan = product.plans[selectedPlanIndex] || product.plans[0];

  // Map icon strings to Lucide icon components safely
  const renderIcon = (name: string) => {
    const iconProps = { className: "w-7 h-7 text-white" };
    switch (name) {
      case 'Tv': return <Tv {...iconProps} />;
      case 'Music': return <Music {...iconProps} />;
      case 'Youtube': return <Youtube {...iconProps} />;
      case 'Film': return <Film {...iconProps} />;
      case 'Palette': return <Palette {...iconProps} />;
      case 'Bot': return <Bot {...iconProps} />;
      case 'Image': return <Image {...iconProps} />;
      case 'FileText': return <FileText {...iconProps} />;
      case 'ShieldCheck': return <ShieldCheck {...iconProps} />;
      case 'Lock': return <Lock {...iconProps} />;
      case 'Globe': return <Globe {...iconProps} />;
      case 'Gamepad2': return <Gamepad2 {...iconProps} />;
      case 'Sparkles': return <Sparkles {...iconProps} />;
      case 'Key': return <Key {...iconProps} />;
      default: return <Sparkles {...iconProps} />;
    }
  };

  return (
    <div className="group relative bg-white/[0.03] border border-white/10 hover:border-purple-500/30 hover:bg-white/[0.05] rounded-2xl p-4 sm:p-5 flex flex-col justify-between transition-all duration-300 backdrop-blur-sm">
      
      <div>
        {/* Header: Icon + Category + Badge */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className={`w-12 h-12 rounded-xl bg-gradient-to-tr ${product.brandColor} p-0.5 shadow-lg shadow-purple-900/20 group-hover:scale-105 transition-transform duration-300`}>
            <div className="w-full h-full bg-[#050507] rounded-[10px] flex items-center justify-center">
              {renderIcon(product.iconName)}
            </div>
          </div>

          <div className="flex flex-col items-end gap-1.5">
            {product.badge && (
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-purple-900/40 border border-purple-500/30 text-purple-300 tracking-wider uppercase">
                {product.badge}
              </span>
            )}
            <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-400 bg-emerald-950/40 border border-emerald-500/20 px-2 py-0.5 rounded-full">
              <ShieldCheck className="w-3 h-3" />
              {product.guaranteeText}
            </span>
          </div>
        </div>

        {/* Title & Category label */}
        <div className="mb-2">
          <span className="text-[10px] font-semibold tracking-widest text-gray-500 uppercase">
            {product.categoryLabel}
          </span>
          <h3 className="text-lg font-bold text-white group-hover:text-purple-300 transition-colors line-clamp-1">
            {product.name}
          </h3>
        </div>

        {/* Short Description */}
        <p className="text-xs text-gray-400 leading-relaxed mb-4 line-clamp-2">
          {product.description}
        </p>

        {/* Plan Duration Selector (1 Aylıq / 1 İllik / etc.) */}
        <div className="mb-4 bg-black/40 p-1.5 rounded-xl border border-white/5">
          <div className="text-[10px] text-gray-400 font-medium px-1 mb-1.5 flex items-center justify-between uppercase tracking-wider">
            <span>Paket Müddəti:</span>
            <span className="text-purple-400 text-[10px] font-bold">
              <Zap className="w-3 h-3 inline mr-0.5" />
              {product.deliveryTime}
            </span>
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            {product.plans.map((plan, idx) => (
              <button
                key={plan.duration}
                onClick={() => setSelectedPlanIndex(idx)}
                className={`py-1.5 px-2 rounded-lg text-xs font-semibold transition-all text-center flex items-center justify-between ${
                  selectedPlanIndex === idx
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold border border-white/20 shadow-md shadow-purple-600/20'
                    : 'bg-white/[0.04] text-gray-400 hover:text-white hover:bg-white/[0.08] border border-transparent'
                }`}
              >
                <span>{plan.duration}</span>
                <span className="text-[11px] font-bold ml-1">
                  {plan.price.toFixed(2)} ₼
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Key Features bullet points */}
        <div className="space-y-1.5 mb-5">
          {product.features.map((feat, index) => (
            <div key={index} className="flex items-center gap-2 text-xs text-gray-300">
              <div className="w-3.5 h-3.5 rounded-full bg-purple-950/60 text-purple-400 flex items-center justify-center shrink-0 border border-purple-500/30">
                <Check className="w-2.5 h-2.5" />
              </div>
              <span className="truncate">{feat}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Footer: Price Display + Action Button */}
      <div className="pt-3 border-t border-white/5 flex items-center justify-between gap-3">
        <div>
          <span className="text-[9px] uppercase font-bold text-gray-500 block tracking-widest">
            Qiymət
          </span>
          <div className="flex items-baseline gap-1.5">
            <span className="text-xl font-black text-white">
              {selectedPlan.price.toFixed(2)} <span className="text-xs font-semibold text-purple-400">₼</span>
            </span>
            {selectedPlan.originalPrice && (
              <span className="text-[11px] text-gray-500 line-through font-medium">
                {selectedPlan.originalPrice.toFixed(2)} ₼
              </span>
            )}
          </div>
        </div>

        {/* Order Button */}
        <button
          onClick={() => onOrderClick(product, selectedPlan)}
          className="px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-bold text-xs uppercase tracking-wider shadow-md shadow-purple-900/30 transition-all duration-300 flex items-center gap-1.5 active:scale-95"
        >
          <ShoppingCart className="w-3.5 h-3.5" />
          <span>Sifariş Et</span>
        </button>
      </div>

    </div>
  );
};
