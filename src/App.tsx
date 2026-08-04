import React, { useState, useEffect } from 'react';
import { CategoryType, Product, ProductPlan, User } from './types';
import { PRODUCTS } from './data/products';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProductsGrid } from './components/ProductsGrid';
import { Features } from './components/Features';
import { FaqSection } from './components/FaqSection';
import { ReviewsSection } from './components/ReviewsSection';
import { OrderModal } from './components/OrderModal';
import { Footer } from './components/Footer';
import { FloatingActions } from './components/FloatingActions';
import { AuthModal } from './components/AuthModal';
import { UserProfileModal } from './components/UserProfileModal';
import { AiChatWidget } from './components/AiChatWidget';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<CategoryType>('all');
  const [searchQuery, setSearchQuery] = useState('');
  
  // User Authentication state
  const [user, setUser] = useState<User | null>(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [profileModalOpen, setProfileModalOpen] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem('collins_shop_user');
      if (stored) {
        setUser(JSON.parse(stored));
      }
    } catch (e) {
      console.error(e);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('collins_shop_user');
    setUser(null);
  };
  
  // Order Modal state
  const [selectedProductForOrder, setSelectedProductForOrder] = useState<Product | null>(null);
  const [selectedPlanForOrder, setSelectedPlanForOrder] = useState<ProductPlan | null>(null);

  const handleOpenOrder = (product: Product, plan: ProductPlan) => {
    setSelectedProductForOrder(product);
    setSelectedPlanForOrder(plan);
  };

  const handleCloseOrder = () => {
    setSelectedProductForOrder(null);
    setSelectedPlanForOrder(null);
  };

  const scrollToProducts = () => {
    const el = document.getElementById('products-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#050507] text-white font-sans selection:bg-purple-600 selection:text-white antialiased relative overflow-x-hidden">
      {/* Immersive UI Background Atmosphere Glows */}
      <div className="fixed top-[-100px] left-[-100px] w-[500px] h-[500px] bg-purple-600/20 blur-[150px] rounded-full pointer-events-none z-0" />
      <div className="fixed bottom-[-100px] right-[-100px] w-[600px] h-[600px] bg-blue-600/10 blur-[180px] rounded-full pointer-events-none z-0" />

      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Sticky Header */}
        <Header
          activeCategory={activeCategory}
          setActiveCategory={setActiveCategory}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          user={user}
          onOpenAuth={() => setAuthModalOpen(true)}
          onOpenProfile={() => setProfileModalOpen(true)}
        />

        {/* Hero Section */}
        <Hero onExploreClick={scrollToProducts} />

        {/* Main Products Grid */}
        <ProductsGrid
          products={PRODUCTS}
          activeCategory={activeCategory}
          setActiveCategory={setActiveCategory}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          onOrderClick={handleOpenOrder}
        />

        {/* Üstünlüklərimiz (Features) */}
        <Features />

        {/* Customer Reviews */}
        <ReviewsSection />

        {/* Tez-tez Verilən Suallar (FAQ Accordion) */}
        <FaqSection />

        {/* Footer */}
        <Footer setActiveCategory={setActiveCategory} />

        {/* Floating Quick Action Buttons (WhatsApp / Telegram) */}
        <FloatingActions />

        {/* Collins AI Assistant Floating Widget */}
        <AiChatWidget />

        {/* Auth Modal (Login / Register) */}
        {authModalOpen && (
          <AuthModal
            onClose={() => setAuthModalOpen(false)}
            onLoginSuccess={(loggedInUser) => setUser(loggedInUser)}
          />
        )}

        {/* User Profile & Orders Modal */}
        {profileModalOpen && user && (
          <UserProfileModal
            user={user}
            onClose={() => setProfileModalOpen(false)}
            onLogout={handleLogout}
          />
        )}

        {/* Quick Order Modal */}
        {selectedProductForOrder && (
          <OrderModal
            product={selectedProductForOrder}
            initialPlan={selectedPlanForOrder}
            onClose={handleCloseOrder}
            user={user}
          />
        )}
      </div>
    </div>
  );
}

