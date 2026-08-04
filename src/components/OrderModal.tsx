import React, { useState, useEffect } from 'react';
import { 
  X, MessageSquare, Send, ShieldCheck, Zap, Copy, Check, 
  CreditCard, Clock, ChevronRight, Sparkles 
} from 'lucide-react';
import { Product, ProductPlan, User, UserOrder } from '../types';
import { STORE_SETTINGS } from '../data/products';

interface OrderModalProps {
  product: Product | null;
  initialPlan: ProductPlan | null;
  onClose: () => void;
  user?: User | null;
}

export const OrderModal: React.FC<OrderModalProps> = ({ product, initialPlan, onClose, user }) => {
  if (!product) return null;

  const [selectedPlan, setSelectedPlan] = useState<ProductPlan>(
    initialPlan || product.plans[0]
  );
  const [contactMethod, setContactMethod] = useState<'whatsapp' | 'telegram'>('whatsapp');
  const [customerInfo, setCustomerInfo] = useState('');
  const [customerNote, setCustomerNote] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (user && !customerInfo) {
      setCustomerInfo(`${user.name} (${user.phone})`);
    }
  }, [user]);

  // Generate the formatted text message for WhatsApp/Telegram
  const generatedMessage = `Salam ${STORE_SETTINGS.storeName}! 

Sifariş edirəm:
📦 Məhsul: ${product.name}
⏱️ Müddət: ${selectedPlan.duration}
💰 Qiymət: ${selectedPlan.price.toFixed(2)} ₼
🛡️ Zəmanət: ${product.guaranteeText}${customerInfo ? `\n👤 Əlaqə/İstifadəçi: ${customerInfo}` : ''}${customerNote ? `\n📝 Qeyd: ${customerNote}` : ''}

Ödəniş rekvizitlərini (BirBank/MilliÖN/Leobank) göndərməyinizi xahiş edirəm.`;

  const encodedMessage = encodeURIComponent(generatedMessage);

  const whatsappUrl = `https://wa.me/${STORE_SETTINGS.whatsappNumber}?text=${encodedMessage}`;
  const telegramUrl = `https://t.me/${STORE_SETTINGS.telegramUsername}?text=${encodedMessage}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedMessage);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleProceedOrder = () => {
    // Save order to user history in localStorage if logged in
    if (user) {
      try {
        const stored = localStorage.getItem('collins_shop_user');
        if (stored) {
          const currentUser: User = JSON.parse(stored);
          const newOrder: UserOrder = {
            id: 'ORD-' + Math.floor(100000 + Math.random() * 900000),
            productName: product.name,
            duration: selectedPlan.duration,
            price: selectedPlan.price,
            contactMethod: contactMethod,
            date: new Date().toLocaleDateString('az-AZ'),
            status: 'İşlənir'
          };
          currentUser.orders = [newOrder, ...currentUser.orders];
          localStorage.setItem('collins_shop_user', JSON.stringify(currentUser));
        }
      } catch (e) {
        console.error(e);
      }
    }

    const targetUrl = contactMethod === 'whatsapp' ? whatsappUrl : telegramUrl;
    window.open(targetUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200 overflow-y-auto">
      
      <div 
        className="relative w-full max-w-lg bg-[#0a0a0f] border border-white/10 rounded-2xl p-6 sm:p-8 shadow-2xl my-8 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Glow behind modal */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-purple-600/15 rounded-full blur-[90px] pointer-events-none" />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 w-8 h-8 rounded-full bg-white/10 text-gray-400 hover:text-white flex items-center justify-center transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Title */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-purple-600 p-0.5 shrink-0 shadow-lg shadow-purple-900/30">
            <div className="w-full h-full bg-[#050507] rounded-[10px] flex items-center justify-center">
              <Zap className="w-5 h-5 text-purple-400" />
            </div>
          </div>
          <div>
            <span className="text-[10px] font-bold text-purple-400 uppercase tracking-widest block">Sürətli Sifariş</span>
            <h3 className="text-lg font-bold text-white">{product.name}</h3>
          </div>
        </div>

        {/* Product Details & Plan Picker */}
        <div className="bg-white/[0.03] border border-white/10 rounded-xl p-4 mb-5 space-y-3">
          <div className="flex items-center justify-between text-xs text-gray-400 border-b border-white/5 pb-2">
            <span className="text-[10px] uppercase font-bold tracking-wider">Seçilmiş Paketi Dəyişin:</span>
            <span className="text-emerald-400 font-semibold text-[10px] flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" />
              {product.guaranteeText}
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {product.plans.map((plan) => (
              <button
                key={plan.duration}
                onClick={() => setSelectedPlan(plan)}
                className={`py-2 px-3 rounded-lg text-xs font-bold transition-all border text-center ${
                  selectedPlan.duration === plan.duration
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white border-white/20 shadow-md shadow-purple-600/20'
                    : 'bg-white/[0.04] text-gray-400 border-transparent hover:text-white'
                }`}
              >
                <div>{plan.duration}</div>
                <div className="text-[11px] opacity-90">{plan.price.toFixed(2)} ₼</div>
              </button>
            ))}
          </div>

          <div className="pt-2 flex items-center justify-between text-sm font-bold">
            <span className="text-gray-300 text-xs">Yekun Məbləğ:</span>
            <div className="text-right">
              <span className="text-2xl text-white font-black">{selectedPlan.price.toFixed(2)} <span className="text-purple-400 text-base">₼</span></span>
              {selectedPlan.originalPrice && (
                <span className="text-[10px] text-gray-500 line-through block font-normal">
                  Rəsmi: {selectedPlan.originalPrice.toFixed(2)} ₼
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Contact Platform Selector */}
        <div className="mb-5">
          <label className="block text-[10px] font-bold text-gray-400 mb-2 uppercase tracking-widest">
            Sifarişi Hansı Platforma İlə Göndərmək İstəyirsiniz?
          </label>
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => setContactMethod('whatsapp')}
              className={`p-3 rounded-xl border font-bold text-xs flex items-center justify-center gap-2 transition-all ${
                contactMethod === 'whatsapp'
                  ? 'bg-emerald-950/80 border-emerald-500 text-emerald-300 shadow-lg'
                  : 'bg-white/[0.03] border-white/10 text-gray-400 hover:text-white'
              }`}
            >
              <MessageSquare className="w-4 h-4 text-emerald-400" />
              <span>WhatsApp</span>
            </button>

            <button
              onClick={() => setContactMethod('telegram')}
              className={`p-3 rounded-xl border font-bold text-xs flex items-center justify-center gap-2 transition-all ${
                contactMethod === 'telegram'
                  ? 'bg-sky-950/80 border-sky-500 text-sky-300 shadow-lg'
                  : 'bg-white/[0.03] border-white/10 text-gray-400 hover:text-white'
              }`}
            >
              <Send className="w-4 h-4 text-sky-400" />
              <span>Telegram</span>
            </button>
          </div>
        </div>

        {/* Optional Customer Inputs */}
        <div className="space-y-3 mb-5">
          <div>
            <label className="block text-[10px] text-gray-400 mb-1 font-semibold uppercase tracking-wider">
              Adınız / Əlaqə Nömrəniz (Könüllü):
            </label>
            <input
              type="text"
              value={customerInfo}
              onChange={(e) => setCustomerInfo(e.target.value)}
              placeholder="məs: Məhəmməd (+994 50...)"
              className="w-full bg-white/[0.04] border border-white/10 rounded-lg px-3.5 py-2 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-purple-500"
            />
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-2">
          <button
            onClick={handleProceedOrder}
            className={`w-full py-3 px-6 rounded-full font-bold text-xs uppercase tracking-wider text-white shadow-xl transition-all duration-300 flex items-center justify-center gap-2 transform active:scale-95 ${
              contactMethod === 'whatsapp'
                ? 'bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500'
                : 'bg-gradient-to-r from-blue-600 to-sky-600 hover:from-blue-500 hover:to-sky-500'
            }`}
          >
            {contactMethod === 'whatsapp' ? (
              <MessageSquare className="w-4 h-4" />
            ) : (
              <Send className="w-4 h-4" />
            )}
            <span>
              {contactMethod === 'whatsapp' ? 'WhatsApp Çatına Keçid Et' : 'Telegram Çatına Keçid Et'}
            </span>
            <ChevronRight className="w-4 h-4 ml-1" />
          </button>

          <button
            onClick={handleCopy}
            className="w-full py-2.5 rounded-full bg-white/[0.04] border border-white/10 text-gray-400 hover:text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-emerald-400">Sifariş Mətni Kopyalandı!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Mətni kopyala</span>
              </>
            )}
          </button>
        </div>

      </div>
    </div>
  );
};
