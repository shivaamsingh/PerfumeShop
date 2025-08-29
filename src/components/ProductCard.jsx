
import React from 'react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useToast } from '../context/ToastContext';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import goldBottle from '../assets/productdisplay(shopsection).png';
import crystalBottle from '../assets/royal.png';
import blackBottle from '../assets/royal.png';

const bottleImages = [goldBottle, crystalBottle, blackBottle];

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const { wishlist, addToWishlist, removeFromWishlist } = useWishlist();
  const { showToast } = useToast();
  // For demo: cycle bottle images for visual variety
  const bottleImg = bottleImages[product._id ? product._id.length % bottleImages.length : 0] || goldBottle;
  const isWishlisted = wishlist.some(item => item._id === product._id);
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5 }}
      whileHover={{ scale: 1.05, boxShadow: "0 10px 30px 0 #bfa14a33" }}
      className="glass-card group border border-gray-200 cursor-pointer royal-shadow relative"
    >
      {/* Wishlist Heart Icon */}
      <button
        className={`absolute top-4 right-4 z-10 p-2 rounded-full shadow-lg transition-colors ${isWishlisted ? 'bg-brand-gold text-white' : 'bg-white text-brand-gold hover:bg-brand-gold hover:text-white'}`}
        onClick={e => {
          e.stopPropagation();
          if (isWishlisted) {
            removeFromWishlist(product._id);
            showToast('Removed from Wishlist', 'error');
          } else {
            addToWishlist(product);
            showToast('Added to Wishlist!', 'success');
          }
        }}
        aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill={isWishlisted ? '#fff' : 'none'} viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.014-4.5-4.5-4.5-1.74 0-3.41 1.01-4.5 2.623C10.91 4.76 9.24 3.75 7.5 3.75 5.014 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
        </svg>
      </button>
      <Link to={`/product/${product._id}`} className="block">
        <div className="relative h-72 overflow-hidden">
          <img
            src={bottleImg}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-black bg-opacity-10 group-hover:bg-opacity-30 transition-all duration-300 flex items-center justify-center">
            <span className="gold-text text-lg font-sans font-semibold border-2 border-white rounded-full px-6 py-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-white hover:text-brand-deep-blue">
              View Product
            </span>
          </div>
        </div>
        <div className="p-5 text-center">
          <h3 className="text-xl font-serif font-extrabold gold-text truncate drop-shadow">{product.name}</h3>
          <p className="text-gray-700 text-base mb-3 font-sans italic">by Royal Perfume</p>
          <p className="font-sans font-extrabold text-brand-deep-blue text-2xl">${product.price.toFixed(2)}</p>
        </div>
      </Link>
      <button
        className="w-full bg-brand-gold hover:bg-opacity-90 text-white font-bold py-2 px-4 rounded-b-xl text-lg shadow transition-all duration-300"
        onClick={() => {
          addToCart(product);
          showToast('Added to Cart!', 'success');
        }}
      >
        Add to Cart
      </button>
    </motion.div>
  );
};

export default ProductCard;