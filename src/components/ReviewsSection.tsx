import React from 'react';
import { Star, Quote, CheckCircle2 } from 'lucide-react';
import { REVIEWS } from '../data/products';

export const ReviewsSection: React.FC = () => {
  return (
    <section className="py-16 sm:py-20 relative bg-black/20 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-[10px] font-bold uppercase tracking-widest mb-3">
            <Star className="w-3.5 h-3.5 fill-amber-400" />
            <span>5.0 Müştəri Qiymətləndirməsi</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            Müştərilərimizin Rəyləri
          </h2>
          <p className="mt-3 text-gray-400 text-sm font-normal">
            Xidmətlərimizdən faydalanan 10,000+ real istifadəçidən bəzi rəylər.
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {REVIEWS.map((rev) => (
            <div
              key={rev.id}
              className="bg-white/[0.03] border border-white/10 hover:border-purple-500/30 rounded-2xl p-5 flex flex-col justify-between transition-all duration-300 relative group backdrop-blur-sm"
            >
              <Quote className="w-7 h-7 text-purple-500/20 absolute top-4 right-4 group-hover:text-purple-500/30 transition-colors" />

              <div>
                {/* Rating stars */}
                <div className="flex items-center gap-1 mb-3 text-amber-400">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                  ))}
                </div>

                <p className="text-xs text-gray-300 leading-relaxed italic mb-6 font-normal">
                  "{rev.comment}"
                </p>
              </div>

              {/* Author & Product */}
              <div className="pt-3 border-t border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-600 to-purple-600 text-white font-bold text-xs flex items-center justify-center shadow-md">
                    {rev.avatarText}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white flex items-center gap-1">
                      {rev.name}
                      <CheckCircle2 className="w-3 h-3 text-emerald-400" title="Təsdiqlənmiş Alıcı" />
                    </h4>
                    <span className="text-[10px] text-gray-400 block truncate max-w-[110px]">
                      {rev.productName}
                    </span>
                  </div>
                </div>
                <span className="text-[10px] text-gray-500">{rev.date}</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
