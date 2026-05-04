import React, { useState, useMemo } from 'react';
import { Filter, Search } from 'lucide-react';
import { DUMMY_PRODUCTS, Category } from '../data/products';
import { ProductCard } from '../components/ProductCard';

interface ShopProps {
  onNavigate: (view: string, itemId?: string) => void;
}

export function Shop({ onNavigate }: ShopProps) {
  const [activeCategory, setActiveCategory] = useState<Category | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'popular' | 'price-asc' | 'price-desc'>('popular');

  const categories = ['All', 'Energy Drinks', 'Chocolates', 'Combos', 'New Arrivals', 'Imported'];

  const filteredProducts = useMemo(() => {
    let result = DUMMY_PRODUCTS;

    // Filter by Category
    if (activeCategory !== 'All') {
      result = result.filter(p => p.category === activeCategory);
    }

    // Search query
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      result = result.filter(p => 
        p.name.toLowerCase().includes(q) || 
        p.description.toLowerCase().includes(q)
      );
    }

    // Sort
    result = [...result].sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      // Default / popular: just sort by rating
      return b.rating - a.rating;
    });

    return result;
  }, [activeCategory, searchQuery, sortBy]);

  return (
    <div className="pt-28 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-screen">
      
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <h1 className="font-display text-6xl md:text-8xl font-black italic uppercase tracking-tighter mb-2">The Shop</h1>
          <p className="text-white/60 font-light text-xl">Everything you need to fuel your session.</p>
        </div>
        
        {/* Search Bar */}
        <div className="relative w-full md:w-72">
          <input 
            type="text" 
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-sm px-5 py-3 pl-12 focus:outline-none focus:border-[#39FF14] transition-colors font-light"
          />
          <Search className="w-5 h-5 text-gray-500 absolute left-4 top-1/2 -translate-y-1/2" />
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        
        {/* Sidebar Filters */}
        <aside className="w-full lg:w-64 flex-shrink-0 space-y-8">
          <div>
            <div className="flex items-center gap-2 mb-4 text-[10px] font-black uppercase tracking-widest text-[#39FF14]">
              <Filter className="w-4 h-4" /> Categories
            </div>
            <div className="flex flex-row lg:flex-col gap-2 overflow-x-auto pb-2 lg:pb-0 hide-scrollbar">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat as any)}
                  className={`px-4 py-3 rounded-sm text-sm font-bold uppercase tracking-widest whitespace-nowrap text-left transition-colors border ${
                    activeCategory === cat 
                      ? 'bg-[#FF00FF]/10 text-[#FF00FF] border-[#FF00FF]/50' 
                      : 'border-transparent text-white/50 hover:text-white hover:border-white/10'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="mb-4 text-[10px] font-black uppercase tracking-widest text-[#39FF14]">Sort By</div>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="w-full bg-white/5 border border-white/10 rounded-sm px-4 py-3 focus:outline-none focus:border-[#39FF14] appearance-none cursor-pointer font-bold uppercase tracking-wider text-xs"
            >
              <option value="popular" className="bg-[#141414]">Popularity</option>
              <option value="price-asc" className="bg-[#141414]">Price: Low to High</option>
              <option value="price-desc" className="bg-[#141414]">Price: High to Low</option>
            </select>
          </div>
        </aside>

        {/* Product Grid */}
        <div className="flex-1">
          {filteredProducts.length === 0 ? (
            <div className="py-20 text-center text-gray-400">
              <p className="text-xl mb-4">No products found for "{searchQuery}"</p>
              <button 
                onClick={() => {setSearchQuery(''); setActiveCategory('All');}}
                className="text-[#39FF14] hover:underline font-bold uppercase tracking-widest text-sm"
              >
                Clear filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map(product => (
                <ProductCard 
                  key={product.id} 
                  product={product} 
                  onClick={(id) => onNavigate('product', id)} 
                />
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
