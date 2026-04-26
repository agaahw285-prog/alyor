import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Filter, ChevronDown } from 'lucide-react';

const PRODUCTS = [
  { id: 1, name: 'Silk Serenity Dress', price: 180, category: 'formal', image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&q=80', isNew: true },
  { id: 2, name: 'Minimalist Blazer', price: 220, category: 'formal', image: 'https://images.unsplash.com/photo-1584273143981-41c073dfe8f8?auto=format&fit=crop&q=80', isSale: true, originalPrice: 280 },
  { id: 3, name: 'Pleated Midi Skirt', price: 145, category: 'casual', image: 'https://images.unsplash.com/photo-1583391733958-d25e6112d0c2?auto=format&fit=crop&q=80' },
  { id: 4, name: 'Golden Hour Knit', price: 110, category: 'casual', image: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&q=80' },
  { id: 5, name: 'Midnight Elegance Gown', price: 350, category: 'party', image: 'https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?auto=format&fit=crop&q=80' },
  { id: 6, name: 'Linen Lounge Set', price: 130, category: 'casual', image: 'https://images.unsplash.com/photo-1619448835824-3c66f5ae4b1a?auto=format&fit=crop&q=80' },
  { id: 7, name: 'Classic Leather Tote', price: 290, category: 'accessories', image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&q=80', isNew: true },
  { id: 8, name: 'Velvet Wrap Dress', price: 195, category: 'party', image: 'https://images.unsplash.com/photo-1612336307429-8a898d10e223?auto=format&fit=crop&q=80' },
];

const CATEGORIES = ['all', 'casual', 'formal', 'party', 'accessories'];

export default function ShopPage() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'all') return PRODUCTS;
    return PRODUCTS.filter(p => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <div className="bg-secondary pt-24 pb-20 min-h-screen">
      {/* Page Header */}
      <div className="bg-blush/50 py-16 mb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-serif text-primary mb-4">The Collection</h1>
          <p className="text-primary-light max-w-xl mx-auto text-sm">
            Explore our curated selection of elegant pieces. From everyday essentials to statement evening wear.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Controls */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 pb-4 border-b border-primary/10">
          
          {/* Category Tabs (Desktop) */}
          <div className="hidden md:flex space-x-8">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`uppercase tracking-[0.2em] text-[11px] font-medium pb-1 border-b-2 transition-colors ${
                  activeCategory === cat ? 'text-accent border-accent' : 'text-primary/50 border-transparent hover:text-primary'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Mobile Filter Toggle */}
          <button 
            onClick={() => setIsFilterOpen(!isFilterOpen)}
            className="md:hidden flex items-center text-[11px] uppercase tracking-[0.2em] font-medium text-primary mb-4"
          >
            <Filter size={16} className="mr-2" /> Filters & Categories
          </button>

          {/* Sort */}
          <div className="flex items-center text-[11px] group cursor-pointer relative">
            <span className="uppercase tracking-[0.2em] mr-2 text-primary/70">Sort By:</span>
            <span className="font-medium flex items-center">Recommended <ChevronDown size={14} className="ml-1 group-hover:rotate-180 transition-transform" /></span>
            <div className="absolute top-full right-0 mt-2 bg-white shadow-xl border border-gray-100 hidden group-hover:block z-20 w-48 py-2">
              <div className="px-4 py-2 hover:bg-blush cursor-pointer text-[11px] uppercase tracking-widest">Price: Low to High</div>
              <div className="px-4 py-2 hover:bg-blush cursor-pointer text-[11px] uppercase tracking-widest">Price: High to Low</div>
              <div className="px-4 py-2 hover:bg-blush cursor-pointer text-[11px] uppercase tracking-widest">Newest</div>
            </div>
          </div>
        </div>

        {/* Mobile Filters Area */}
        <AnimatePresence>
          {isFilterOpen && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden overflow-hidden mb-8"
            >
              <div className="bg-white p-4 border border-primary/10">
                 <h4 className="font-serif text-lg mb-3">Categories</h4>
                 <div className="flex flex-col space-y-3">
                    {CATEGORIES.map(cat => (
                      <button
                        key={cat}
                        onClick={() => { setActiveCategory(cat); setIsFilterOpen(false); }}
                        className={`text-left text-sm uppercase tracking-wider ${activeCategory === cat ? 'text-accent font-bold' : 'text-primary'}`}
                      >
                        {cat}
                      </button>
                    ))}
                 </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
          {filteredProducts.map((product) => (
            <motion.div 
              key={product.id}
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="group"
            >
              <div className="relative overflow-hidden aspect-[3/4] mb-4 bg-nude">
                {product.isSale && (
                  <div className="absolute top-4 left-4 z-10 bg-accent text-white text-[9px] uppercase tracking-[0.2em] px-2 py-1">Sale</div>
                )}
                {product.isNew && (
                  <div className="absolute top-4 left-4 z-10 bg-white text-primary text-[9px] uppercase tracking-[0.2em] px-2 py-1">New</div>
                )}
                <img src={product.image} alt={product.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex justify-center text-white">
                  <button className="uppercase tracking-wider text-xs border-b border-transparent hover:border-white pb-0.5">Quick Add</button>
                </div>
              </div>
              <div className="text-center">
                <h3 className="text-primary font-medium text-[11px] uppercase tracking-widest mb-1 line-clamp-1">{product.name}</h3>
                <div className="text-primary/80 font-serif text-sm">
                  {product.isSale && product.originalPrice ? (
                    <>
                       <span className="line-through text-primary/40 mr-2">${product.originalPrice}</span>
                       <span className="text-accent font-medium">${product.price}</span>
                    </>
                  ) : (
                    <span>${product.price}</span>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
