import React, { useState } from 'react';
import { ArrowLeft, Star, ShoppingCart, Info, Minus, Plus } from 'lucide-react';
import { DUMMY_PRODUCTS } from '../data/products';
import { useCart } from '../context/CartContext';
import { ProductCard } from '../components/ProductCard';
import { cn } from '../lib/utils';
import * as motion from "motion/react-client";

interface ProductPageProps {
  productId: string;
  onNavigate: (view: string, itemId?: string) => void;
}

export function ProductPage({ productId, onNavigate }: ProductPageProps) {
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  
  const product = DUMMY_PRODUCTS.find(p => p.id === productId);

  if (!product) {
    return (
      <div className="pt-32 pb-20 text-center min-h-screen">
        <h1 className="text-2xl mb-4">Product Not Found</h1>
        <button onClick={() => onNavigate('shop')} className="text-[#00E5FF] hover:underline">
          Return to Shop
        </button>
      </div>
    );
  }

  const relatedProducts = DUMMY_PRODUCTS
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleAddToCart = () => {
    addToCart(product, quantity);
  };

  return (
    <div className="pt-24 pb-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 relative">
        <button 
          onClick={() => onNavigate('shop')}
          className="flex items-center gap-2 text-[#39FF14] hover:text-white transition-colors mb-8 font-black uppercase tracking-widest text-xs"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Shop
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          
          {/* Image Gallery */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="relative lg:sticky top-32 h-max"
          >
            <div className="aspect-square bg-black/40 rounded-sm overflow-hidden border border-white/10 p-8 flex items-center justify-center relative group">
              <div className="absolute inset-0 bg-[#39FF14]/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <img 
                src={product.image} 
                alt={product.name}
                className="w-full h-full object-contain filter drop-shadow-[0_0_30px_rgba(255,255,255,0.1)] group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            
            {/* Stock indicator below image */}
            {product.stock > 0 && product.stock <= 5 && (
              <div className="mt-6 flex items-center justify-center gap-2 text-[#FF00FF] bg-[#FF00FF]/10 py-4 rounded-sm border border-[#FF00FF]/20 font-black uppercase tracking-widest text-xs">
                <Info className="w-4 h-4" /> Only {product.stock} left in stock!
              </div>
            )}
            {product.stock === 0 && (
              <div className="mt-6 flex items-center justify-center gap-2 text-red-500 bg-red-500/10 py-4 rounded-sm border border-red-500/20 font-black uppercase tracking-widest text-xs">
                <Info className="w-4 h-4" /> Out of Stock
              </div>
            )}
          </motion.div>

          {/* Product Info */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col"
          >
            {/* Breadcrumbs & Tags */}
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <span className="text-[10px] text-white/50 font-black uppercase tracking-widest">{product.category}</span>
              {product.tags.map(tag => (
                <span 
                  key={tag} 
                  className={cn(
                    "px-3 py-1 text-[10px] font-black uppercase tracking-widest rounded-sm",
                    tag === 'New' || tag === 'Trending' ? 'bg-[#39FF14] text-black' : 
                    tag === 'Best Seller' ? 'bg-[#FF00FF] text-white' : 
                    tag === 'Sold Out' ? 'bg-red-600 text-white' : 'bg-white/20 text-white'
                  )}
                >
                  {tag}
                </span>
              ))}
            </div>

            <h1 className="font-display text-5xl md:text-7xl font-black italic uppercase mb-4 leading-[0.85] tracking-tighter text-white">
              {product.name}
            </h1>

            <div className="flex items-center gap-2 mb-8 border-b border-white/10 pb-8">
              <div className="flex items-center gap-1">
                {Array.from({length: 5}).map((_, i) => (
                  <Star key={i} className={`w-5 h-5 ${i < Math.floor(product.rating) ? 'fill-[#39FF14] text-[#39FF14]' : 'text-white/20'}`} />
                ))}
              </div>
              <span className="text-white font-bold ml-2 text-xl">{product.rating}</span>
            </div>

            <div className="mb-8">
              <div className="flex items-baseline gap-4 mb-4">
                <span className="font-display text-5xl font-black italic text-[#39FF14] tracking-tighter">LKR {product.price.toFixed(2)}</span>
                {product.originalPrice && (
                  <span className="text-2xl text-white/40 line-through">LKR {product.originalPrice.toFixed(2)}</span>
                )}
                {product.originalPrice && (
                  <span className="text-xs px-3 py-1 bg-[#FF00FF]/20 text-[#FF00FF] font-black uppercase tracking-widest rounded-sm border border-[#FF00FF]/30">
                    SAVE LKR {(product.originalPrice - product.price).toFixed(2)}
                  </span>
                )}
              </div>
              <p className="text-white/60 font-light leading-relaxed text-lg">
                {product.description}
              </p>
            </div>

            {/* Quick Actions (Sticky on Mobile Desktop) */}
            <div className="bg-transparent rounded-sm p-6 border border-white/10 mb-12 shadow-[0_0_20px_rgba(255,255,255,0.02)]">
              <div className="flex items-center gap-6 mb-8">
                <div className="flex flex-col gap-2">
                  <span className="text-[10px] font-black uppercase tracking-widest text-white/50">Quantity</span>
                  <div className="flex items-center bg-white/5 rounded-sm border border-white/10 w-fit">
                    <button 
                      disabled={quantity <= 1 || product.stock === 0}
                      onClick={() => setQuantity(q => Math.max(1, q - 1))}
                      className="w-12 h-12 flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 disabled:opacity-50 transition-colors"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-12 text-center font-bold text-lg">{quantity}</span>
                    <button 
                      disabled={quantity >= product.stock || product.stock === 0}
                      onClick={() => setQuantity(q => Math.min(product.stock, q + 1))}
                      className="w-12 h-12 flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 disabled:opacity-50 transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                
                <div className="flex flex-col gap-2 ml-auto text-right">
                  <span className="text-[10px] font-black uppercase tracking-widest text-[#39FF14]">Subtotal</span>
                  <span className="text-3xl font-black italic tracking-tighter text-white">LKR {(product.price * quantity).toFixed(2)}</span>
                </div>
              </div>
              
              <button
                onClick={handleAddToCart}
                disabled={product.stock === 0}
                className="w-full flex items-center justify-center gap-3 bg-[#39FF14] text-black py-5 rounded-sm font-black italic uppercase tracking-tighter text-2xl hover:shadow-[0_0_20px_rgba(57,255,20,0.4)] transition-all disabled:opacity-50 disabled:cursor-not-allowed group"
              >
                <ShoppingCart className="w-6 h-6 group-hover:scale-110 transition-transform" /> 
                {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Recommended */}
      {relatedProducts.length > 0 && (
        <div className="mt-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-white/10 pt-20">
          <h2 className="font-display text-4xl md:text-5xl font-black italic uppercase tracking-tighter mb-10 text-center">You May Also Like</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map(p => (
              <ProductCard key={p.id} product={p} onClick={(id) => onNavigate('product', id)} />
            ))}
          </div>
        </div>
      )}

      {/* Sticky Add to Cart (Mobile) */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-black/90 backdrop-blur-xl border-t border-white/10 md:hidden z-40 transform translate-y-0 transition-transform flex items-center justify-between gap-4">
        <div className="flex flex-col">
          <span className="text-[10px] uppercase font-black text-white/50 tracking-widest">Total</span>
          <span className="text-2xl font-black italic text-[#39FF14] tracking-tighter">LKR {(product.price * quantity).toFixed(2)}</span>
        </div>
        <button
          onClick={handleAddToCart}
          disabled={product.stock === 0}
          className="flex-1 bg-[#39FF14] text-black py-4 rounded-sm font-black uppercase italic tracking-tighter disabled:opacity-50 flex items-center justify-center gap-2 hover:bg-white transition-colors"
        >
          <ShoppingCart className="w-5 h-5" />
          {product.stock === 0 ? 'Out of Stock' : `Add`}
        </button>
      </div>

    </div>
  );
}
