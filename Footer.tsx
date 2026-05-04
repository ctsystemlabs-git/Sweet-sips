import React, { useState, useEffect } from 'react';
import { CartProvider } from './context/CartContext';
import { Navigation } from './components/Navigation';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { Shop } from './pages/Shop';
import { ProductPage } from './pages/ProductPage';
import { Cart } from './pages/Cart';
import { About } from './pages/About';
import { Contact } from './pages/Contact';

export default function App() {
  const [currentView, setCurrentView] = useState('home');
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);

  // Handle URL hash changes for simple routing without react-router
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '') || 'home';
      
      if (hash.startsWith('product-')) {
        setCurrentView('product');
        setSelectedProductId(hash.replace('product-', ''));
      } else {
        setCurrentView(hash);
        setSelectedProductId(null);
      }
      window.scrollTo(0, 0);
    };

    window.addEventListener('hashchange', handleHashChange);
    handleHashChange(); // Init

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = (view: string, itemId?: string) => {
    if (view === 'product' && itemId) {
      window.location.hash = `product-${itemId}`;
    } else {
      window.location.hash = view;
    }
  };

  const renderView = () => {
    switch (currentView) {
      case 'home':
        return <Home onNavigate={navigate} />;
      case 'shop':
        return <Shop onNavigate={navigate} />;
      case 'product':
        return selectedProductId ? (
          <ProductPage productId={selectedProductId} onNavigate={navigate} />
        ) : (
          <Shop onNavigate={navigate} />
        );
      case 'cart':
        return <Cart onNavigate={navigate} />;
      case 'about':
        return <About />;
      case 'contact':
        return <Contact />;
      default:
        return <Home onNavigate={navigate} />;
    }
  };

  return (
    <CartProvider>
      <div className="flex flex-col min-h-screen bg-[#050505] text-white relative overflow-hidden">
        <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-[#39FF14]/10 rounded-full blur-[100px] pointer-events-none z-0"></div>
        <div className="absolute top-60 -right-20 w-[500px] h-[500px] bg-[#FF00FF]/10 rounded-full blur-[100px] pointer-events-none z-0"></div>
        <div className="absolute bottom-40 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#39FF14]/5 rounded-full blur-[120px] pointer-events-none z-0"></div>
        
        <Navigation currentView={currentView} onNavigate={navigate} />
        <main className="flex-grow relative z-10">
          {renderView()}
        </main>
        <Footer />
      </div>
    </CartProvider>
  );
}

