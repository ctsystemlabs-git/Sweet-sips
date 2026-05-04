import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { Trash2, ArrowRight, Minus, Plus, ShoppingBag } from 'lucide-react';
import * as motion from "motion/react-client";

interface CartProps {
  onNavigate: (view: string) => void;
}

export function Cart({ onNavigate }: CartProps) {
  const { items, removeFromCart, updateQuantity, cartTotal } = useCart();
  const [promoCode, setPromoCode] = useState('');
  const [discount, setDiscount] = useState(0);

  const handleApplyPromo = () => {
    // Dummy promo code logic
    if (promoCode.toLowerCase() === 'sweet15') {
      setDiscount(cartTotal * 0.15);
    } else {
      alert('Invalid promo code');
      setDiscount(0);
    }
  };

  const finalTotal = cartTotal - discount;

  if (items.length === 0) {
    return (
      <div className="pt-32 pb-40 min-h-screen flex flex-col items-center justify-center text-center px-4">
        <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center mb-6">
          <ShoppingBag className="w-10 h-10 text-gray-500" />
        </div>
        <h1 className="font-display text-5xl md:text-6xl font-black uppercase italic tracking-tighter mb-4 text-[#39FF14]">Empty Cart</h1>
        <p className="text-white/50 mb-8 max-w-md font-light text-lg">Looks like you haven't added anything yet. Explore our shop to find something sweet.</p>
        <button 
          onClick={() => onNavigate('shop')}
          className="bg-[#39FF14] text-black px-10 py-5 rounded-sm font-black uppercase italic tracking-tighter text-xl hover:shadow-[0_0_20px_rgba(57,255,20,0.5)] transition-all"
        >
          Start Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="pt-28 pb-20 min-h-screen max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h1 className="font-display text-5xl md:text-7xl font-black italic uppercase tracking-tighter mb-12 border-b border-white/10 pb-6 text-white">
        Your <span className="text-[#39FF14]">Cart</span>
      </h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-6">
          {items.map((item, index) => (
            <motion.div 
              key={item.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="flex flex-col sm:flex-row items-start sm:items-center gap-6 bg-white/5 border border-white/10 p-4 rounded-sm relative group hover:border-white/20 transition-colors"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#39FF14]/5 blur-3xl pointer-events-none group-hover:bg-[#39FF14]/10 transition-colors"></div>
              <div className="w-24 h-24 sm:w-32 sm:h-32 bg-black/50 border border-white/5 rounded-sm overflow-hidden flex-shrink-0 z-10 relative">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
              </div>
              
              <div className="flex-1 w-full">
                <div className="flex justify-between items-start mb-2 relative z-10">
                  <h3 className="font-display text-xl sm:text-2xl font-black italic uppercase tracking-tighter text-white hover:text-[#39FF14] transition-colors cursor-pointer" onClick={() => onNavigate(`product-${item.id}`)}>
                    {item.name}
                  </h3>
                  <button 
                    onClick={() => removeFromCart(item.id)}
                    className="text-gray-500 hover:text-red-500 transition-colors p-2"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
                
                <p className="font-black text-[#39FF14] text-lg mb-4 italic tracking-tighter relative z-10">LKR {item.price.toFixed(2)}</p>
                
                <div className="flex items-center justify-between mt-auto relative z-10">
                  <div className="flex items-center bg-transparent border border-white/20 rounded-sm">
                    <button 
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="w-10 h-10 flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 transition-colors"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="w-8 text-center text-sm font-bold">{item.quantity}</span>
                    <button 
                      disabled={item.quantity >= item.stock}
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="w-10 h-10 flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 disabled:opacity-50 transition-colors"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                  
                  <span className="font-display font-black italic text-2xl text-white tracking-tighter">
                    LKR {(item.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-transparent border border-[#FF00FF]/30 p-8 rounded-sm sticky top-28 shadow-[0_0_20px_rgba(255,0,255,0.05)] relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#FF00FF]/5 blur-3xl pointer-events-none"></div>
            <h2 className="font-display text-3xl font-black italic uppercase tracking-tighter mb-8 text-[#FF00FF]">Order Summary</h2>
            
            <div className="space-y-4 text-sm mb-8 relative z-10 font-bold uppercase tracking-widest text-[10px]">
              <div className="flex justify-between text-white/50">
                <span>Subtotal</span>
                <span className="text-white text-sm">LKR {cartTotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-white/50">
                <span>Shipping</span>
                <span className="text-white text-[10px]">Calculated at checkout</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-[#39FF14] font-black">
                  <span>Discount</span>
                  <span className="text-sm">-LKR {discount.toFixed(2)}</span>
                </div>
              )}
            </div>

            <div className="border-t border-white/10 pt-6 mb-8 flex justify-between items-end relative z-10">
              <span className="font-black italic uppercase tracking-tighter text-white">Total</span>
              <span className="font-display text-4xl font-black italic text-[#39FF14] tracking-tighter">LKR {finalTotal.toFixed(2)}</span>
            </div>

            <div className="mb-8 relative z-10">
              <p className="text-[10px] text-white/50 uppercase tracking-widest mb-2 font-black">Promo Code</p>
              <div className="flex">
                <input 
                  type="text" 
                  value={promoCode}
                  onChange={e => setPromoCode(e.target.value)}
                  placeholder="e.g. SWEET15"
                  className="flex-1 bg-white/5 border border-white/20 rounded-l-sm px-4 py-3 focus:outline-none focus:border-[#FF00FF] text-sm uppercase font-bold text-white placeholder-white/30"
                />
                <button 
                  onClick={handleApplyPromo}
                  className="bg-white/10 border border-white/20 border-l-0 hover:bg-[#FF00FF] hover:border-[#FF00FF] text-white px-4 py-3 rounded-r-sm font-black transition-colors text-sm uppercase tracking-widest"
                >
                  Apply
                </button>
              </div>
            </div>

            <button className="w-full bg-[#FF00FF] text-white py-5 rounded-sm font-black italic uppercase tracking-tighter text-2xl flex items-center justify-center gap-2 hover:shadow-[0_0_20px_rgba(255,0,255,0.4)] transition-all group relative z-10">
              Checkout <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
