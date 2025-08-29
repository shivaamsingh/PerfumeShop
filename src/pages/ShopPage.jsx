import React, { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import axios from 'axios';
import ProductCard from '../components/ProductCard';
import { motion, AnimatePresence } from 'framer-motion';
import shopHero from '../assets/shopsection.png';
import productGrid from '../assets/productgrid.png';
import { Search, ShoppingBag } from 'lucide-react';

const ShopPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const { cart, showCart, setShowCart, removeFromCart, clearCart } = useCart();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const { data } = await axios.get('http://localhost:5000/api/products');
        setProducts(data);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching products:", err);
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="bg-brand-light-gray min-h-screen"
    >
      {/* Shop Hero Banner */}
      <div className="relative w-full h-64 md:h-80 flex items-center justify-center mb-12">
        <img src={shopHero} alt="Shop Banner" className="absolute inset-0 w-full h-full object-cover object-center opacity-80" />
        <div className="absolute inset-0 bg-gradient-to-br from-black/40 via-transparent to-black/30"></div>
        <div className="relative z-10 text-center">
          <h1 className="text-5xl md:text-6xl font-serif font-extrabold gold-text drop-shadow-lg mb-2">Shop the Royal Collection</h1>
          <p className="text-lg md:text-2xl text-white/90 font-sans">Discover our full range of luxury perfumes and exclusive sets.</p>
        </div>
      </div>
      <div className="container mx-auto px-6 py-8">
        {/* Search Bar and Cart Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between mb-10 gap-6">
          <div className="flex-1 flex items-center bg-white rounded-full shadow px-4 py-2 max-w-lg w-full relative">
            <Search className="text-brand-gold mr-2" size={22} />
            <input
              type="text"
              placeholder="Search perfumes, collections..."
              value={search}
              onChange={e => {
                setSearch(e.target.value);
                setShowSuggestions(true);
              }}
              onFocus={() => setShowSuggestions(true)}
              onBlur={() => setTimeout(() => setShowSuggestions(false), 150)}
              className="flex-1 bg-transparent outline-none text-lg font-sans text-brand-dark-gray"
              autoComplete="off"
            />
            {/* Search Suggestions Dropdown */}
            {showSuggestions && search && (
              <div className="absolute left-0 top-12 w-full bg-white border border-gray-200 rounded-xl shadow-lg z-30 max-h-60 overflow-y-auto">
                {products.filter(product =>
                  product.name.toLowerCase().includes(search.toLowerCase()) ||
                  (product.brand && product.brand.toLowerCase().includes(search.toLowerCase()))
                ).length === 0 ? (
                  <div className="p-4 text-gray-500 text-center">No results found.</div>
                ) : (
                  products.filter(product =>
                    product.name.toLowerCase().includes(search.toLowerCase()) ||
                    (product.brand && product.brand.toLowerCase().includes(search.toLowerCase()))
                  ).map(product => (
                    <div
                      key={product._id}
                      className="flex items-center px-4 py-2 hover:bg-brand-light-gray cursor-pointer"
                      onMouseDown={() => {
                        setSearch(product.name);
                        setShowSuggestions(false);
                        document.getElementById(`product-${product._id}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                      }}
                    >
                      <span className="font-semibold text-brand-gold mr-2">•</span>
                      <span className="text-brand-dark-gray">{product.name}</span>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
          <div className="flex items-center space-x-3 bg-white rounded-full shadow px-6 py-2 cursor-pointer hover:bg-brand-gold/10 transition"
            onClick={() => setShowCart(true)}
          >
            <ShoppingBag className="text-brand-gold" size={24} />
            <span className="font-bold text-brand-gold text-lg">Cart</span>
            <span className="bg-brand-gold text-white rounded-full px-3 py-1 font-bold ml-2">{cart.reduce((sum, item) => sum + item.qty, 0)}</span>
          </div>
        </div>
        {/* Decorative Product Grid Image */}
        <div className="flex justify-center mb-10">
          <img src={productGrid} alt="Product Grid" className="w-full max-w-3xl rounded-2xl shadow-lg border-4 border-brand-gold object-cover" />
        </div>
        <h2 className="text-4xl font-serif text-center gold-text mb-4 drop-shadow-lg">Royal Collection</h2>
        <p className="text-center text-gray-700 mb-12 font-sans text-lg">
          Browse our curated selection of luxury perfumes, crafted for royalty.
        </p>
        {loading ? (
          <div className="text-center">Loading...</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10">
            {products
              .filter(product =>
                product.name.toLowerCase().includes(search.toLowerCase()) ||
                (product.brand && product.brand.toLowerCase().includes(search.toLowerCase()))
              )
              .map((product) => (
                <div id={`product-${product._id}`} key={product._id}>
                  <ProductCard product={product} />
                </div>
              ))}
          </div>
        )}
        {/* Cart Sidebar/Modal */}
        <AnimatePresence>
          {showCart && (
            <motion.div
              className="fixed inset-0 z-50 flex justify-end bg-black/30"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowCart(false)}
            >
              <motion.div
                className="bg-white w-full max-w-md h-full shadow-2xl p-8 flex flex-col relative"
                initial={{ x: 400, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: 400, opacity: 0 }}
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                onClick={e => e.stopPropagation()}
              >
                <button className="absolute top-4 right-4 text-brand-gold text-2xl font-bold" onClick={() => setShowCart(false)}>&times;</button>
                <h2 className="text-3xl font-serif gold-text mb-6">Your Cart</h2>
                {cart.length === 0 ? (
                  <div className="flex-1 flex flex-col items-center justify-center text-gray-500">
                    <ShoppingBag className="mb-4" size={48} />
                    <p className="text-lg">Your cart is empty.</p>
                  </div>
                ) : (
                  <>
                    <div className="flex-1 overflow-y-auto mb-4">
                      {cart.map(item => (
                        <div key={item._id} className="flex items-center justify-between border-b py-4">
                          <div className="flex items-center gap-4">
                            <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded-lg border" />
                            <div>
                              <div className="font-bold text-brand-gold">{item.name}</div>
                              <div className="text-gray-700">Qty: {item.qty}</div>
                              <div className="text-brand-deep-blue font-bold">${(item.price * item.qty).toFixed(2)}</div>
                            </div>
                          </div>
                          <button className="text-red-500 font-bold text-lg" onClick={() => removeFromCart(item._id)}>&times;</button>
                        </div>
                      ))}
                    </div>
                    <div className="flex justify-between items-center mt-4">
                      <span className="font-bold text-lg">Total:</span>
                      <span className="font-bold text-brand-gold text-2xl">${cart.reduce((sum, item) => sum + item.price * item.qty, 0).toFixed(2)}</span>
                    </div>
                    <button className="w-full mt-6 bg-brand-gold text-white font-bold py-3 rounded-lg shadow hover:bg-opacity-90 transition-all" onClick={clearCart}>Clear Cart</button>
                  </>
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

export default ShopPage;