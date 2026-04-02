import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Filter, Star, Heart, ShoppingCart } from 'lucide-react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import api from '../services/api';
import { useStore } from '../store/useStore';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // URL Query parsing
  const location = useLocation();
  const navigate = useNavigate();
  const searchParams = new URLSearchParams(location.search);
  const currentCategory = searchParams.get('category') || '';

  const { addToCart, toggleWishlist, wishlist } = useStore();

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const queryStr = currentCategory ? `?category=${currentCategory}` : '';
        const { data } = await api.get(`/products${queryStr}`);
        setProducts(data.products);
      } catch (error) {
        console.error('Error fetching products', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [currentCategory]);

  return (
    <div className="container mx-auto px-4 py-8 flex flex-col md:flex-row gap-8">
      <Helmet>
        <title>Shop {currentCategory || 'All'} | Stitch Store</title>
      </Helmet>

      {/* Sidebar Filters */}
      <aside className="w-full md:w-64 flex-shrink-0">
        <div className="bg-white p-6 rounded-2xl shadow-sm sticky top-24">
          <div className="flex items-center space-x-2 mb-6 text-ocean border-b pb-4">
            <Filter size={20} />
            <h2 className="font-heading font-bold text-xl">Filters</h2>
          </div>

          <div className="mb-6">
            <h3 className="font-bold mb-3 text-sm tracking-wider uppercase text-gray-500">Categories</h3>
            <div className="space-y-2 text-gray-600">
              {['All', 'Men', 'Women', 'Kids', 'Accessories'].map(cat => (
                <label key={cat} className="flex items-center space-x-2 cursor-pointer hover:text-teal transition-colors">
                  <input 
                    type="radio" 
                    name="category"
                    className="text-teal focus:ring-teal cursor-pointer"
                    checked={cat === 'All' ? !currentCategory : currentCategory === cat}
                    onChange={() => navigate(cat === 'All' ? '/products' : `/products?category=${cat}`)}
                  />
                  <span>{cat}</span>
                </label>
              ))}
            </div>
          </div>
          
          {/* Mock filters for visual completeness matching prompt */}
          <div className="mb-6">
            <h3 className="font-bold mb-3 text-sm tracking-wider uppercase text-gray-500">Price Range</h3>
            <input type="range" className="w-full accent-teal" min="0" max="200" />
            <div className="flex justify-between text-xs text-gray-500 mt-2">
              <span>$0</span>
              <span>$200+</span>
            </div>
          </div>

        </div>
      </aside>

      {/* Product Grid */}
      <div className="flex-grow">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-heading font-bold text-ocean">
            {currentCategory || 'All Styles'}
          </h1>
          <select className="border border-gray-200 rounded-md px-3 py-1.5 focus:outline-none focus:border-teal text-sm bg-white">
            <option value="newest">Sort By: Newest Arrivals</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
            <option value="rating_desc">Highest Rated</option>
          </select>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1,2,3,4,5,6].map(i => (
              <div key={i} className="animate-pulse flex flex-col bg-white rounded-2xl h-80">
                <div className="h-2/3 bg-gray-200 rounded-t-2xl"></div>
                <div className="p-4 space-y-3">
                  <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                  <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                </div>
              </div>
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-xl shadow-sm">
            <p className="text-gray-500 text-lg">No products found matching your criteria.</p>
            <button 
              onClick={() => navigate('/products')}
              className="mt-4 text-teal font-bold hover:underline"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map(product => (
              <motion.div 
                key={product.id} 
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow relative group"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <button 
                  onClick={() => toggleWishlist(product)}
                  className="absolute top-3 right-3 z-20 w-8 h-8 bg-white/80 backdrop-blur rounded-full flex items-center justify-center hover:bg-white transition-colors"
                >
                  <Heart size={16} className={wishlist.some(p => p.id === product.id) ? "fill-coral text-coral" : "text-gray-500"} />
                </button>

                <div className="h-64 relative bg-gray-100 overflow-hidden cursor-pointer">
                  <img 
                    src={product.images[0]?.url || ''} 
                    alt={product.name} 
                    className="w-full h-full object-cover mix-blend-multiply group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 bg-gradient-to-t from-black/50 to-transparent">
                    <button 
                      onClick={() => addToCart(product, 1, product.sizes[0] || 'M')}
                      className="w-full bg-teal hover:bg-teal/90 text-ocean font-bold py-2 rounded-full flex items-center justify-center space-x-2"
                    >
                      <ShoppingCart size={16} />
                      <span>Add to Cart</span>
                    </button>
                  </div>
                </div>

                <div className="p-4">
                  <div className="text-xs text-lavender font-bold tracking-wider mb-1 uppercase">{product.brand}</div>
                  <h3 className="font-heading font-bold text-ocean leading-tight mb-2 truncate" title={product.name}>
                    {product.name}
                  </h3>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="font-bold text-coral">${product.price.toFixed(2)}</span>
                      {product.originalPrice > product.price && (
                        <span className="text-gray-400 text-sm line-through">${product.originalPrice.toFixed(2)}</span>
                      )}
                    </div>
                    <div className="flex items-center text-xs text-gray-500">
                      <Star size={12} className="fill-yellow-400 text-yellow-400 mr-1" />
                      {product.rating} ({product.numReviews})
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Products;
