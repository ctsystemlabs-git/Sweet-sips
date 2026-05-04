import React from 'react';
import { Zap, Instagram, Twitter, Facebook, ArrowRight } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#050505] border-t border-white/10 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16 relative z-10">
          
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-tr from-[#39FF14] to-[#FF00FF] rounded-lg rotate-12 flex items-center justify-center">
                <span className="text-black font-black text-lg -rotate-12">S</span>
              </div>
              <span className="font-display font-black italic uppercase tracking-tighter text-2xl text-white">
                Sweet<span className="text-[#39FF14]">Sips</span>
              </span>
            </div>
            <p className="text-white/40 text-sm leading-relaxed font-light">
              Fueling your game, your workouts, and your late-night study sessions with premium energy and exceptional treats.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:text-[#FF00FF] hover:border-[#FF00FF] transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:text-[#39FF14] hover:border-[#39FF14] transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-display font-black italic uppercase text-lg mb-6 tracking-wide text-[#39FF14]">Shop</h4>
            <ul className="space-y-3">
              {['Energy Drinks', 'Chocolates', 'Combos & Bundles', 'New Arrivals', 'Merch'].map(item => (
                <li key={item}>
                  <a href="#" className="text-white/60 hover:text-white transition-colors text-sm font-medium uppercase tracking-widest">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-black italic uppercase text-lg mb-6 tracking-wide text-[#FF00FF]">Support</h4>
            <ul className="space-y-3">
              {['FAQ', 'Shipping Policy', 'Returns', 'Contact Us', 'Track Order'].map(item => (
                <li key={item}>
                  <a href="#" className="text-white/60 hover:text-white transition-colors text-sm font-medium uppercase tracking-widest">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-black italic uppercase text-lg mb-6 tracking-wide text-[#39FF14]">Join the Club</h4>
            <p className="text-white/60 text-sm mb-4 font-light">Get 15% off your first order by subscribing.</p>
            <form className="flex" onSubmit={e => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="YOUR EMAIL" 
                className="bg-white/5 border border-white/20 rounded-l-sm px-4 py-3 w-full focus:outline-none focus:border-[#39FF14] text-sm uppercase font-bold"
              />
              <button 
                type="submit"
                className="bg-[#39FF14] text-black px-4 py-3 rounded-r-sm font-black hover:bg-white transition-colors"
                aria-label="Subscribe"
              >
                <ArrowRight className="w-5 h-5" />
              </button>
            </form>
          </div>

        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between">
          <p className="text-gray-500 text-sm mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} Sweet Sips. All rights reserved.
          </p>
          <div className="flex space-x-6 text-sm text-gray-500">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
