import { useEffect, useState } from 'react';
import { Search } from 'lucide-react';
import api from '../api/client';
import type { Product } from '../types';
import ProductCard from '../components/ProductCard';
import LoadingSpinner from '../components/LoadingSpinner';

const CATEGORY_LABELS: Record<string, string> = {
  all: 'All',
  signature: 'Signature',
  pizzas: 'Pizzas',
  salads: 'Salads',
  drinks: 'Drinks',
  'cheese-sticks': 'Cheese Sticks',
};

export default function MenuPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState('all');
  const [search, setSearch] = useState('');

  useEffect(() => {
    api.get('/products').then((res) => {
      setProducts(res.data);
      setLoading(false);
    });
  }, []);

  const categories = ['all', ...Object.keys(CATEGORY_LABELS).filter((k) => k !== 'all')];
  const availableCategories = categories.filter(
    (c) => c === 'all' || products.some((p) => p.category === c)
  );

  const filtered = products.filter((p) => {
    const matchCategory = category === 'all' || p.category === category;
    const matchSearch =
      !search ||
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.description.toLowerCase().includes(search.toLowerCase());
    return matchCategory && matchSearch;
  });

  const signatureProducts = filtered.filter((p) => p.isSignature);
  const regularProducts = filtered.filter((p) => !p.isSignature);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <div className="bg-gradient-to-br from-primary-600 via-primary-500 to-primary-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-3">
            Our Menu
          </h1>
          <p className="text-primary-100 text-base sm:text-lg max-w-2xl">
            Handcrafted with the finest ingredients. From our signature Whole Cheese Head to classic favorites.
          </p>

          {/* Search */}
          <div className="mt-8 max-w-md">
            <div className="relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search the menu..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-11 pr-4 py-3 bg-white/95 backdrop-blur rounded-xl text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-white/50 text-sm"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Category Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-4 mb-6 scrollbar-hide">
          {availableCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                category === cat
                  ? 'bg-primary-500 text-white shadow-md shadow-primary-500/25'
                  : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              {CATEGORY_LABELS[cat] || cat}
            </button>
          ))}
        </div>

        {loading ? (
          <LoadingSpinner />
        ) : filtered.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-gray-400 text-lg">No items found</p>
            <p className="text-gray-300 text-sm mt-1">Try a different search or category</p>
          </div>
        ) : (
          <>
            {/* Signature Products */}
            {signatureProducts.length > 0 && (
              <div className="mb-10">
                <h2 className="text-xl font-bold text-gray-900 mb-5 flex items-center gap-2">
                  <span className="w-1.5 h-6 bg-primary-500 rounded-full" />
                  Signature Specials
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {signatureProducts.map((p) => (
                    <ProductCard key={p.id} product={p} />
                  ))}
                </div>
              </div>
            )}

            {/* Regular Products */}
            {regularProducts.length > 0 && (
              <div>
                {signatureProducts.length > 0 && (
                  <h2 className="text-xl font-bold text-gray-900 mb-5 flex items-center gap-2">
                    <span className="w-1.5 h-6 bg-gray-300 rounded-full" />
                    {category === 'all' ? 'Full Menu' : CATEGORY_LABELS[category]}
                  </h2>
                )}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                  {regularProducts.map((p) => (
                    <ProductCard key={p.id} product={p} />
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
