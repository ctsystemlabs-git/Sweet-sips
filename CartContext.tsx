import React, { useState, useEffect } from 'react';
import { ShoppingCart, Menu, X, Zap } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { cn } from '../lib/utils';

interface NavigationProps {
  currentView: string;
  onNavigate: (view: string) => void;
}

export function Navigation({ currentView, onNavigate }: NavigationProps) {
  const { cartCount } = useCart();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'shop', label: 'Shop' },
    { id: 'about', label: 'About' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleNavClick = (id: string) => {
    onNavigate(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav className={cn(
      'fixed top-0 left-0 right-0 z-50 transition-all duration-300 backdrop-blur-xl border-b border-white/10',
      isScrolled ? 'bg-black/80 py-3' : 'bg-black/40 py-5'
    )}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo */}
          <div 
            className="flex items-center gap-2 cursor-pointer group"
            onClick={() => handleNavClick('home')}
          >
            <div className="w-10 h-10 bg-gradient-to-tr from-[#39FF14] to-[#FF00FF] rounded-lg rotate-12 flex items-center justify-center group-hover:rotate-0 transition-transform">
              <span className="text-black font-black text-xl -rotate-12 group-hover:rotate-0 transition-transform">S</span>
            </div>
            <span className="text-2xl font-black tracking-tighter uppercase italic text-white hidden sm:block">
              Sweet<span className="text-[#39FF14]">Sips</span>
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={cn(
                  'text-sm font-bold uppercase tracking-widest transition-colors',
                  currentView.startsWith(link.id) ? 'text-[#39FF14] border-b-2 border-[#39FF14] pb-1' : 'text-white/70 hover:text-white pb-1 border-b-2 border-transparent'
                )}
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Cart & Mobile Toggle */}
          <div className="flex items-center space-x-4">
            <button 
              className="relative w-10 h-10 rounded-full border border-white/20 bg-white/5 flex items-center justify-center text-white hover:bg-white/10 transition-colors"
              onClick={() => handleNavClick('cart')}
            >
              <ShoppingCart className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#FF00FF] rounded-full text-[10px] flex items-center justify-center font-bold text-white">
                  {cartCount}
                </span>
              )}
            </button>
            
            <button 
              className="md:hidden text-gray-300 p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden glass absolute top-full left-0 right-0 border-t border-white/10">
          <div className="px-4 py-6 space-y-4">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={cn(
                  'block w-full text-left px-4 py-3 rounded-lg text-lg font-medium transition-colors uppercase tracking-wider',
                  currentView.startsWith(link.id) 
                    ? 'bg-white/10 text-[#00E5FF] neon-text-blue' 
                    : 'text-gray-300 hover:bg-white/5 hover:text-white'
                )}
              >
                {link.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
