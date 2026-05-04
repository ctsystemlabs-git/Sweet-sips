import React from 'react';
import { Product } from '../data/products';
import { useCart } from '../context/CartContext';
import { Star, ShoppingCart, Plus } from 'lucide-react';
import { cn } from '../lib/utils';
import * as motion from "motion/react-client";

interface ProductCardProps {
  product: Product;
  onClick: (id: string) => void;
  key?: React.Key;
}

export function ProductCard({ product, onClick }: ProductCardProps) {
  const { addToCart } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product, 1);
  };

  return (
    <motion.div 
      whileHover={{ y: -4 }}
      className="group relative rounded-2xl bg-white/5 border border-white/10 overflow-hidden cursor-pointer flex flex-col h-full hover:border-[#39FF14]/50 transition-colors shadow-lg hover:shadow-[0_0_30px_rgba(57,255,20,0.15)]"
      onClick={() => onClick(product.id)}
    >
      <div className="absolute -right-4 -top-4 w-32 h-32 bg-[#39FF14]/10 blur-3xl pointer-events-none group-hover:bg-[#39FF14]/20 transition-colors"></div>
      
      {/* Product Image */}
      <div className="relative aspect-square overflow-hidden bg-black/60 flex items-center justify-center p-6 border-b border-white/5">
        <div className="w-full h-full bg-gradient-to-b from-white/5 to-black/50 rounded-xl shadow-2xl relative overflow-hidden group-hover:scale-105 transition-transform duration-500">
           <img 
            src={product.image} 
            alt={product.name} 
            className="absolute inset-0 w-full h-full object-cover opacity-80 mix-blend-overlay"
            loading="lazy"
          />
          <div className="absolute inset-0 border border-white/10 rounded-xl"></div>
        </div>
        
        {/* Tags */}
        <div className="absolute top-4 left-4 flex flex-col gap-2 z-10">
          {product.tags.map(tag => (
            <span 
              key={tag} 
              className={cn(
                "px-2 py-1 text-[9px] font-black uppercase tracking-widest rounded-sm backdrop-blur-md",
                tag === 'New' || tag === 'Trending' ? 'bg-[#39FF14] text-black' : 
                tag === 'Best Seller' ? 'bg-[#FF00FF] text-white' : 
                tag === 'Sold Out' ? 'bg-red-600 text-white' : 'bg-white/20 text-white'
              )}
            >
              {tag}
            </span>
          ))}
        </div>
        
        {/* Quick Add Overlay */}
        {product.stock > 0 && (
          <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 z-10 hidden md:block bg-gradient-to-t from-black to-transparent">
            <button 
              onClick={handleAddToCart}
              className="w-full py-3 bg-[#39FF14] text-black font-black italic uppercase tracking-tighter rounded-sm flex items-center justify-center gap-2 hover:shadow-[0_0_15px_rgba(57,255,20,0.5)] transition-all"
            >
              <ShoppingCart className="w-4 h-4" /> Quick Add
            </button>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-1 relative z-10 bg-gradient-to-b from-transparent to-black/50">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-1">
            <Star className="w-3 h-3 fill-[#39FF14] text-[#39FF14]" />
            <span className="text-xs font-bold text-white/80">{product.rating}</span>
            <span className="text-white/40 text-[10px] ml-1 uppercase">({product.reviews.length})</span>
          </div>
        </div>
        
        <h4 className="font-display font-black italic uppercase text-lg text-white mb-1 group-hover:text-[#39FF14] transition-colors line-clamp-1">
          {product.name}
        </h4>
        <p className="text-white/40 font-light text-xs mb-4 line-clamp-2">{product.description}</p>
        
        <div className="mt-auto flex items-center justify-between pt-2">
          <div className="flex items-baseline gap-2">
            <span className="text-xl font-black italic text-[#39FF14] tracking-tighter">LKR {product.price.toFixed(2)}</span>
            {product.originalPrice && (
              <span className="text-xs text-white/40 line-through">LKR {product.originalPrice.toFixed(2)}</span>
            )}
          </div>
          
          <button 
            onClick={handleAddToCart}
            disabled={product.stock === 0}
            className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-xl font-light text-white hover:bg-[#39FF14] hover:text-black transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Plus className="w-5 h-5" />
          </button>
        </div>
      </div>
      
      {/* Stock warning line indicator */}
      {product.stock > 0 && product.stock <= 5 && (
        <div className="absolute bottom-0 left-0 h-[2px] bg-[#FF00FF] transition-all" style={{ width: `${(product.stock / 10) * 100}%` }} />
      )}
    </motion.div>
  );
}
