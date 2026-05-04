import React from 'react';
import { ArrowRight, Zap, Target, Star, Leaf } from 'lucide-react';
import { DUMMY_PRODUCTS, TESTIMONIALS } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { cn } from '../lib/utils';
import * as motion from "motion/react-client";

interface HomeProps {
  onNavigate: (view: string, itemId?: string) => void;
}

export function Home({ onNavigate }: HomeProps) {
  const trendingProducts = DUMMY_PRODUCTS.filter(p => p.tags.includes('Trending') || p.tags.includes('Best Seller')).slice(0, 4);

  return (
    <div className="pt-0">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center pt-20 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 bg-black z-0">
          <img 
            src="https://images.unsplash.com/photo-1556888335-95371827d5bb?auto=format&fit=crop&q=80&w=2000" 
            alt="Hero Background" 
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 border border-white/10 rounded-full w-fit mb-6">
                <span className="flex h-2 w-2 rounded-full bg-[#39FF14] animate-pulse"></span>
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#39FF14]">Trending: Cyber Berry Blast</span>
              </div>
              <h1 className="font-display text-6xl md:text-8xl font-black italic uppercase leading-[0.85] tracking-tighter mb-6">
                Fuel Your <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-[#39FF14] to-[#FF00FF]">Vibe.</span>
              </h1>
              <p className="text-white/50 text-lg md:text-xl font-light mb-10 max-w-2xl leading-relaxed">
                Ditch the dull. Experience the world's most intense energy blends and imported premium snacks. Fuel your game, power your work, treat yourself.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button 
                  onClick={() => onNavigate('shop')}
                  className="px-10 py-5 bg-[#39FF14] text-black font-black uppercase italic tracking-tighter text-xl rounded-sm shadow-[0_0_15px_rgba(57,255,20,0.3)] hover:shadow-[0_0_25px_rgba(57,255,20,0.6)] transition-all flex items-center justify-center gap-2"
                >
                  Shop Now <ArrowRight className="w-5 h-5" />
                </button>
                <button 
                  onClick={() => onNavigate('about')}
                  className="px-10 py-5 border-2 border-white/20 font-black uppercase italic tracking-tighter text-xl rounded-sm hover:bg-white/10 transition-all flex items-center justify-center"
                >
                  Our Story
                </button>
              </div>
            </motion.div>
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce flex flex-col items-center">
          <span className="text-[10px] uppercase font-bold tracking-widest text-gray-500 mb-2 mt-4 inline-block transform -rotate-90">Scroll</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-gray-500 to-transparent" />
        </div>
      </section>

      {/* Feature Grid */}
      <section className="py-20 bg-transparent relative z-10">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white/5 border border-white/10 p-8 rounded-2xl group hover:border-[#39FF14]/50 transition-colors relative overflow-hidden">
               <div className="absolute -right-4 -top-4 w-24 h-24 bg-[#39FF14]/10 blur-2xl group-hover:bg-[#39FF14]/20 transition-all"></div>
              <div className="w-12 h-12 rounded-lg bg-[#39FF14]/20 flex items-center justify-center mb-6 group-hover:scale-105 transition-transform">
                <Zap className="text-[#39FF14] w-6 h-6" />
              </div>
              <h3 className="text-xl font-display font-black italic uppercase tracking-tighter mb-3">Zero Crash Energy</h3>
              <p className="text-white/50 text-sm leading-relaxed font-light">Formulated with nootropics and clean natural caffeine for sustained focus without the jitters.</p>
            </div>
            <div className="bg-white/5 border border-white/10 p-8 rounded-2xl group hover:border-[#FF00FF]/50 transition-colors relative overflow-hidden">
               <div className="absolute -right-4 -top-4 w-24 h-24 bg-[#FF00FF]/10 blur-2xl group-hover:bg-[#FF00FF]/20 transition-all"></div>
              <div className="w-12 h-12 rounded-lg bg-[#FF00FF]/20 flex items-center justify-center mb-6 group-hover:scale-105 transition-transform">
                <Target className="text-[#FF00FF] w-6 h-6" />
              </div>
              <h3 className="text-xl font-display font-black italic uppercase tracking-tighter mb-3">Imported Exclusives</h3>
              <p className="text-white/50 text-sm leading-relaxed font-light">We source hard-to-find treats and limited edition snacks from Japan, Europe, and beyond.</p>
            </div>
            <div className="bg-white/5 border border-white/10 p-8 rounded-2xl group hover:border-white/30 transition-colors relative overflow-hidden">
               <div className="absolute -right-4 -top-4 w-24 h-24 bg-white/5 blur-2xl group-hover:bg-white/10 transition-all"></div>
              <div className="w-12 h-12 rounded-lg bg-white/10 flex items-center justify-center mb-6 group-hover:scale-105 transition-transform">
                <Leaf className="text-white/70 w-6 h-6" />
              </div>
              <h3 className="text-xl font-display font-black italic uppercase tracking-tighter mb-3">Premium Ingredients</h3>
              <p className="text-white/50 text-sm leading-relaxed font-light">Our chocolates use 100% ethically sourced cocoa and natural flavorings. Real taste, real fuel.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Trending Now */}
      <section className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="flex items-end justify-between mb-12">
            <div>
              <div className="flex items-center justify-between max-w-xs mb-2">
                <h3 className="text-xs font-black uppercase tracking-widest text-white/40">Hot Right Now</h3>
                <div className="flex gap-2">
                  <div className="w-8 h-1 bg-white/20"></div>
                  <div className="w-8 h-1 bg-[#39FF14]"></div>
                  <div className="w-8 h-1 bg-white/20"></div>
                </div>
              </div>
              <h2 className="font-display text-5xl md:text-6xl font-black italic uppercase tracking-tighter">Trending Now</h2>
            </div>
            <button 
              onClick={() => onNavigate('shop')}
              className="hidden md:flex items-center gap-2 text-sm font-black italic uppercase tracking-widest text-[#39FF14] hover:text-white transition-colors"
            >
              View All <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {trendingProducts.map((product, i) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="h-full"
              >
                <ProductCard product={product} onClick={(id) => onNavigate('product', id)} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-transparent relative z-10">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <h2 className="font-display text-5xl md:text-6xl font-black italic uppercase tracking-tighter text-center mb-16">The Verdict</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t, i) => (
              <motion.div 
                key={t.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white/5 border border-white/10 p-8 rounded-2xl relative overflow-hidden group hover:border-[#FF00FF]/30 transition-colors"
              >
                <div className="absolute -right-10 -top-10 w-32 h-32 bg-[#FF00FF]/10 blur-3xl group-hover:bg-[#FF00FF]/20 transition-all pointer-events-none"></div>
                <div className="flex gap-1 mb-6">
                  {Array.from({length: 5}).map((_, idx) => (
                    <Star key={idx} className={cn("w-4 h-4", idx < t.rating ? "fill-[#FF00FF] text-[#FF00FF]" : "text-white/20")} />
                  ))}
                </div>
                <p className="text-white/70 mb-8 font-light italic leading-relaxed">"{t.content}"</p>
                <div>
                  <h4 className="font-black italic uppercase text-lg">{t.name}</h4>
                  <p className="text-[10px] text-[#39FF14] font-bold uppercase tracking-widest mt-1">{t.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
