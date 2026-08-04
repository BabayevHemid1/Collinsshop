import React from 'react';
import { Search, Sparkles, SlidersHorizontal, PackageX } from 'lucide-react';
import { CategoryType, Product, ProductPlan } from '../types';
import { ProductCard } from './ProductCard';

interface ProductsGridProps {
  products: Product[];
  activeCategory: CategoryType;
  setActiveCategory: (cat: CategoryType) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  onOrderClick: (product: Product, plan: ProductPlan) => void;
}

export const ProductsGrid: React.FC<ProductsGridProps> = ({
  products,
  activeCategory,
  setActiveCategory,
  searchQuery,
  setSearchQuery,
  onOrderClick,
}) => {
  const categories: { id: CategoryType; label: string; count: number }[] = [
    { id: 'all' as CategoryType, label: 'Bütün Məhsullar', count: products.length },
    { id: 'streaming' as CategoryType, label: 'Striminq', count: products.filter(p => p.category === 'streaming').length },
    { id: 'work' as CategoryType, label: 'İş / AI / Təhsil', count: products.filter(p => p.category === 'work').length },
  ].filter(c => c.id === 'all' || c.count > 0);

  // Filter logic
  const filteredProducts = products.filter((item) => {
    const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
    const matchesSearch =
      searchQuery.trim() === '' ||
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.categoryLabel.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="products-section" className="py-12 sm:py-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-900/40 border border-purple-500/30 text-purple-300 text-[10px] font-bold uppercase tracking-widest mb-3">
              <Sparkles className="w-3.5 h-3.5 text-purple-400" />
              <span>Geniş Kataloq & Avto-Aktivasiya</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
              Kataloq və Qiymətlər
            </h2>
            <p className="text-gray-400 text-sm mt-2 max-w-xl font-normal">
              İstədiyiniz rəqəmsal abunəliyi seçin, müddətə uyğun paketi təyin edin və 1 kliklə dərhal sifariş edin.
            </p>
          </div>

          {/* Search bar inside section */}
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Axtarış (məs: Netflix, Canva, VPN)..."
              className="w-full bg-white/[0.04] border border-white/10 rounded-full pl-10 pr-4 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-all shadow-sm"
            />
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none">
          <SlidersHorizontal className="w-4 h-4 text-gray-500 mr-1 shrink-0 hidden sm:inline-block" />
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider shrink-0 transition-all flex items-center gap-2 ${
                activeCategory === cat.id
                  ? 'bg-purple-900/40 border border-purple-500/40 text-purple-300'
                  : 'bg-white/[0.04] text-gray-400 hover:text-white hover:bg-white/[0.08] border border-white/5'
              }`}
            >
              <span>{cat.label}</span>
              <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                activeCategory === cat.id ? 'bg-purple-500/30 text-purple-200' : 'bg-white/10 text-gray-400'
              }`}>
                {cat.count}
              </span>
            </button>
          ))}
        </div>

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onOrderClick={onOrderClick}
              />
            ))}
          </div>
        ) : (
          /* Empty Search State */
          <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-12 text-center max-w-md mx-auto my-12">
            <div className="w-16 h-16 rounded-2xl bg-violet-950/80 text-violet-400 flex items-center justify-center mx-auto mb-4 border border-violet-500/20">
              <PackageX className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Məhsul Tapılmadı</h3>
            <p className="text-sm text-slate-400 mb-6">
              "{searchQuery}" axtarış sorğusuna uyğun aktiv paket tapılmadı. WhatsApp vasitəsilə sorğunu göndərin, dərhal təmin edək!
            </p>
            <button
              onClick={() => {
                setActiveCategory('all');
                setSearchQuery('');
              }}
              className="px-5 py-2.5 rounded-xl bg-violet-600 text-white font-semibold text-xs sm:text-sm hover:bg-violet-500 transition-colors"
            >
              Bütün Məhsulları Göstər
            </button>
          </div>
        )}

      </div>
    </section>
  );
};
