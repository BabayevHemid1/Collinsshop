import React, { useState } from 'react';
import { ChevronDown, HelpCircle, MessageCircle, Sparkles } from 'lucide-react';
import { FAQS, STORE_SETTINGS } from '../data/products';

export const FaqSection: React.FC = () => {
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQS[0]?.id || null);

  const toggleFaq = (id: string) => {
    setOpenFaqId(openFaqId === id ? null : id);
  };

  const whatsappQuestionUrl = `https://wa.me/${STORE_SETTINGS.whatsappNumber}?text=${encodeURIComponent(
    'Salam! Sualım var idi:'
  )}`;

  return (
    <section id="faq-section" className="py-16 sm:py-24 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-900/40 border border-purple-500/30 text-purple-300 text-[10px] font-bold uppercase tracking-widest mb-3">
            <HelpCircle className="w-3.5 h-3.5 text-purple-400" />
            <span>Məlumat Mərkəzi</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
            Tez-tez Verilən Suallar (FAQ)
          </h2>
          <p className="mt-4 text-gray-400 text-sm sm:text-base font-normal">
            Sifariş, çatdırılma və zəmanət şərtləri ilə bağlı ən çox verilən sualların cavabları.
          </p>
        </div>

        {/* Accordion list */}
        <div className="space-y-3">
          {FAQS.map((faq) => {
            const isOpen = openFaqId === faq.id;
            return (
              <div
                key={faq.id}
                className={`border rounded-2xl transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? 'bg-white/[0.05] border-purple-500/40'
                    : 'bg-white/[0.02] border-white/10 hover:border-white/20'
                }`}
              >
                <button
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full text-left p-4 sm:p-5 flex items-center justify-between gap-4 focus:outline-none"
                >
                  <span className="text-sm sm:text-base font-bold text-white flex items-center gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-purple-400 shrink-0" />
                    {faq.question}
                  </span>
                  <div className={`w-7 h-7 rounded-lg bg-white/10 flex items-center justify-center shrink-0 text-gray-300 transition-transform duration-300 ${isOpen ? 'rotate-180 bg-purple-600 text-white' : ''}`}>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-4 pb-5 sm:px-5 sm:pb-5 text-xs sm:text-sm text-gray-300 leading-relaxed border-t border-white/5 pt-3 animate-in fade-in duration-200 font-normal">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Extra Question Prompt */}
        <div className="mt-12 p-6 rounded-2xl bg-white/[0.03] border border-white/10 text-center flex flex-col sm:flex-row items-center justify-between gap-6 backdrop-blur-md">
          <div className="text-left">
            <h4 className="text-base font-bold text-white mb-1 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-purple-400" />
              Sualınıza cavab tapmadınız?
            </h4>
            <p className="text-xs text-gray-400 font-normal">
              Canlı operatorlarımız dərhal sizə köməklik göstərməyə hazırdır.
            </p>
          </div>
          <a
            href={whatsappQuestionUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-5 py-2.5 rounded-full bg-white text-black hover:bg-gray-200 font-bold text-xs uppercase tracking-wider transition-all shrink-0 flex items-center justify-center gap-2"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Bizə Sual Verin</span>
          </a>
        </div>

      </div>
    </section>
  );
};
