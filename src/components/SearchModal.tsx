import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Search as SearchIcon, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useStore } from '../store/useStore';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const QUICK_KEYWORDS = [
  'Co-ord Set',
  'Oversized Tee',
  'Graphic Tee',
  'Trouser',
  'Trackpants',
];

export default function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const { products } = useStore();

  useEffect(() => {
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      const normalizedQuery = query.replace(/-/g, ' ');
      
      const results = products.filter(product => {
        const name = (product.name || '').toLowerCase();
        const normalizedName = name.replace(/-/g, ' ');
        const desc = (product.description || '').toLowerCase();
        const cat = (product.category || product.category_name || '').toLowerCase();
        const keywords = (product.meta_keywords || product.focus_keywords || '').toLowerCase();
        
        return (
          name.includes(query) ||
          normalizedName.includes(normalizedQuery) ||
          desc.includes(query) ||
          cat.includes(query) ||
          keywords.includes(query)
        );
      }).slice(0, 12);
      
      setSearchResults(results);
    } else {
      setSearchResults([]);
    }
  }, [searchQuery, products]);

  useEffect(() => {
    if (!isOpen) {
      setSearchQuery('');
      setSearchResults([]);
    }
  }, [isOpen]);

  const handleKeywordClick = (keyword: string) => {
    setSearchQuery(keyword);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-start justify-center pt-16 sm:pt-20 px-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.98 }}
            className="bg-white rounded-2xl w-full max-w-3xl overflow-hidden shadow-2xl border border-gray-100 font-sans"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Search Input */}
            <div className="flex items-center gap-4 p-5 sm:p-6 border-b border-gray-100">
              <SearchIcon size={22} className="text-gray-400 flex-shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search streetwear, tees, sets, trackpants..."
                className="flex-1 text-base sm:text-lg outline-none font-medium placeholder-gray-400"
                autoFocus
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="text-xs font-semibold text-gray-400 hover:text-black px-2 py-1"
                >
                  Clear
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors cursor-pointer text-gray-500 hover:text-black"
                aria-label="Close search"
              >
                <X size={20} />
              </button>
            </div>

            {/* Quick Keyword Pills / Instant Filters */}
            <div className="px-5 sm:px-6 py-3 bg-neutral-50/80 border-b border-gray-100 flex items-center gap-2 overflow-x-auto">
              <span className="text-[11px] font-bold tracking-wider uppercase text-neutral-400 flex-shrink-0 flex items-center gap-1">
                <Sparkles size={12} className="text-neutral-500" />
                Popular:
              </span>
              <div className="flex items-center gap-1.5 flex-nowrap sm:flex-wrap">
                {QUICK_KEYWORDS.map((kw) => {
                  const isSelected = searchQuery.toLowerCase() === kw.toLowerCase();
                  return (
                    <button
                      key={kw}
                      type="button"
                      onClick={() => handleKeywordClick(kw)}
                      className={`text-xs font-bold px-3 py-1.5 rounded-full transition-all cursor-pointer whitespace-nowrap ${
                        isSelected
                          ? 'bg-black text-white shadow-xs'
                          : 'bg-white text-neutral-700 border border-neutral-200 hover:border-black hover:text-black'
                      }`}
                    >
                      {kw}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Search Results */}
            <div className="max-h-[60vh] overflow-y-auto p-5 sm:p-6">
              {searchQuery.trim() === '' ? (
                <div className="text-center py-10">
                  <div className="w-12 h-12 rounded-full bg-neutral-100 flex items-center justify-center text-neutral-400 mx-auto mb-3">
                    <SearchIcon size={22} />
                  </div>
                  <h4 className="text-sm font-bold text-neutral-900 mb-1">Search Our Streetwear Drops</h4>
                  <p className="text-xs text-neutral-500 max-w-sm mx-auto mb-5">
                    Click any popular category above or start typing to discover oversized tees, co-ord sets, trousers and more.
                  </p>
                  <div className="flex flex-wrap justify-center gap-2 max-w-md mx-auto">
                    {QUICK_KEYWORDS.map((kw) => (
                      <button
                        key={kw}
                        type="button"
                        onClick={() => handleKeywordClick(kw)}
                        className="text-xs font-semibold px-3 py-1.5 bg-neutral-100 hover:bg-neutral-200 text-neutral-800 rounded-lg transition-colors cursor-pointer"
                      >
                        Search "{kw}" →
                      </button>
                    ))}
                  </div>
                </div>
              ) : searchResults.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-sm font-bold text-neutral-800 mb-1">No products found for "{searchQuery}"</p>
                  <p className="text-xs text-neutral-500 mb-4">Try checking your spelling or selecting one of our trending keywords.</p>
                  <div className="flex flex-wrap justify-center gap-2">
                    {QUICK_KEYWORDS.map((kw) => (
                      <button
                        key={kw}
                        type="button"
                        onClick={() => handleKeywordClick(kw)}
                        className="text-xs font-semibold px-3 py-1 bg-neutral-100 hover:bg-neutral-200 text-neutral-700 rounded-md transition-colors cursor-pointer"
                      >
                        {kw}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                      Found {searchResults.length} {searchResults.length === 1 ? 'drop' : 'drops'}
                    </span>
                    <span className="text-xs text-neutral-400">
                      Showing results for "{searchQuery}"
                    </span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4">
                    {searchResults.map((product) => {
                      const image = product.image_url || product.images?.[0] || product.image || 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=500&fit=crop';
                      const actualPrice = Number(product.salePrice || product.price || product.base_price || 0);
                      const comparePrice = Number(product.compare_at_price || product.compare_price || 0);
                      const hasDiscount = comparePrice > actualPrice;

                      return (
                        <Link
                          key={product.id}
                          to={`/products/${product.slug || product.id}`}
                          onClick={onClose}
                          className="group flex flex-col"
                        >
                          <div className="aspect-[3/4] rounded-xl overflow-hidden bg-neutral-100 mb-2 border border-neutral-200/80 relative">
                            <img
                              src={image}
                              alt={product.name}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                            {product.is_new_arrival && (
                              <span className="absolute top-2 left-2 bg-black text-white text-[9px] font-black px-2 py-0.5 tracking-wider uppercase">
                                NEW
                              </span>
                            )}
                          </div>
                          <h4 className="text-xs font-bold line-clamp-1 group-hover:text-black text-neutral-900 transition-colors">
                            {product.name}
                          </h4>
                          <div className="flex items-center gap-1.5 mt-1">
                            <span className="text-xs font-black text-neutral-950">
                              Rs. {actualPrice.toLocaleString()}
                            </span>
                            {hasDiscount && (
                              <span className="text-[10px] text-gray-400 line-through">
                                Rs. {comparePrice.toLocaleString()}
                              </span>
                            )}
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Footer */}
            {searchResults.length > 0 && (
              <div className="border-t border-gray-100 p-4 bg-neutral-50/50 text-center">
                <Link
                  to={`/shop?search=${encodeURIComponent(searchQuery)}`}
                  onClick={onClose}
                  className="text-xs font-bold uppercase tracking-wider text-black hover:underline"
                >
                  View all results for "{searchQuery}" →
                </Link>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
