import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom'; // Use NavLink for active styling
import { ShoppingBag, Search, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../context/CartContext';
import brandLogo from '../assets/brandlogo.png';
import { useDarkMode } from '../context/DarkModeContext';
import ThemeTransition from './ThemeTransition';

const Header = () => {

  const navLinkClasses = ({ isActive }) =>
    `text-lg font-sans transition-colors duration-300 ${
      isActive ? 'text-brand-gold font-semibold' : 'text-brand-dark-gray hover:text-brand-gold'
    }`;

  const { cart, setShowCart } = useCart();
  const [showSearch, setShowSearch] = useState(false);
  const [search, setSearch] = useState('');

  const { dark, setDark } = useDarkMode();
  const [themeAnim, setThemeAnim] = useState(null);
  const handleThemeToggle = () => {
    setThemeAnim(!dark);
    setTimeout(() => setDark(d => !d), 100);
  };
  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 100, damping: 20 }}
      className="bg-white/80 backdrop-blur-md shadow-lg sticky top-0 z-50 border-b border-gray-100"
    >
      <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
        <Link to="/" className="flex items-center space-x-3 group">
          <img src={brandLogo} alt="Royal Perfume Logo" className="h-12 w-12 object-contain drop-shadow-lg transition-transform group-hover:scale-105" />
          <span className="text-3xl font-serif font-extrabold gold-text tracking-wide drop-shadow-lg">Royal Perfume</span>
        </Link>
        <div className="flex items-center space-x-8">
          <NavLink to="/" className={navLinkClasses}>Home</NavLink>
          <NavLink to="/shop" className={navLinkClasses}>Shop</NavLink>
          <NavLink to="/about" className={navLinkClasses}>Our Story</NavLink>
          <NavLink to="/contact" className={navLinkClasses}>Contact</NavLink>
        </div>
        <div className="flex items-center space-x-4">
          {/* Dark Mode Toggle */}
          <button
            className={`p-2 rounded-full transition-colors duration-200 ${dark ? 'bg-brand-gold text-white' : 'bg-gray-100 text-brand-gold'}`}
            onClick={handleThemeToggle}
            aria-label="Toggle dark mode"
          >
            {dark ? (
              <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m8.66-13.66l-.71.71M4.05 19.07l-.71.71M21 12h-1M4 12H3m16.66 5.66l-.71-.71M4.05 4.93l-.71-.71M16 12a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12.79A9 9 0 1111.21 3a7 7 0 109.79 9.79z" /></svg>
            )}
            <ThemeTransition trigger={themeAnim} />
          </button>
          {/* Search Icon */}
          <button className="p-2 rounded-full hover:bg-gray-100 transition-colors duration-200" onClick={() => setShowSearch(true)}>
            <Search className="text-brand-dark-gray hover:text-brand-gold" size={20} />
          </button>
          {/* Cart Icon */}
          <button className="relative p-2 rounded-full hover:bg-gray-100 transition-colors duration-200" onClick={() => setShowCart(true)}>
            <ShoppingBag className="text-brand-dark-gray hover:text-brand-gold" size={20} />
            <span className="absolute -top-1 -right-1 bg-brand-gold text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-sans">{cart.reduce((sum, item) => sum + item.qty, 0)}</span>
          </button>
        </div>

        {/* Search Modal */}
        <AnimatePresence>
          {showSearch && (
            <motion.div
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowSearch(false)}
            >
              <motion.div
                className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-lg relative flex flex-col"
                initial={{ scale: 0.95, y: 40 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 40 }}
                onClick={e => e.stopPropagation()}
              >
                <button className="absolute top-4 right-4 text-brand-gold" onClick={() => setShowSearch(false)}><X size={28} /></button>
                <h2 className="text-2xl font-serif gold-text mb-4">Search Perfumes</h2>
                <input
                  type="text"
                  className="w-full border border-gray-300 rounded-full px-5 py-3 text-lg focus:outline-none focus:ring-2 focus:ring-brand-gold mb-4"
                  placeholder="Type to search..."
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  autoFocus
                />
                {/* You can add search suggestions or results here if desired */}
                <p className="text-gray-500 text-center">(Search functionality can be expanded as needed.)</p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </motion.header>
  );
};

export default Header;