import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import heroBanner from '../assets/headbanner.png';
import bg1 from '../assets/bg1.png';
import bg2 from '../assets/bg2.png';
import lifestyle1 from '../assets/storefront.png';
import goldPattern from '../assets/brandvalue.png';
import floral from '../assets/floralcollection.png';
import luxury from '../assets/productdisplay(shopsection).png';
import fresh from '../assets/freshNatureCollection.png';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

const HomePage = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        // We'll fetch just a few for the homepage
        const { data } = await axios.get('http://localhost:5000/api/products');
        setProducts(data.slice(0, 4)); // Show only the first 4 as "featured"
      } catch (err) {
        console.error("Error fetching products:", err);
      }
    };
    fetchProducts();
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.7 }}
      className="bg-brand-light-gray font-sans relative overflow-hidden"
    >
      {/* Decorative Sparkles */}
      <motion.div className="absolute left-10 top-10 z-0" initial={{ opacity: 0, y: -20 }} animate={{ opacity: 0.3, y: 0 }} transition={{ duration: 1.2, delay: 0.2 }}>
        <Sparkles size={60} className="text-brand-gold" />
      </motion.div>
      <motion.div className="absolute right-10 bottom-10 z-0" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 0.3, y: 0 }} transition={{ duration: 1.2, delay: 0.2 }}>
        <Sparkles size={48} className="text-brand-gold" />
      </motion.div>
      {/* Decorative Backgrounds */}
      <img src={bg1} alt="Luxury Background 1" className="hidden md:block absolute top-0 left-0 w-1/2 h-auto opacity-30 pointer-events-none z-0 animate-fade-in" style={{maxWidth:'600px'}} />

      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        className="relative h-[80vh] flex items-center justify-center text-white"
      >
        <img src={heroBanner} alt="Royal Perfume Hero" className="absolute inset-0 w-full h-full object-cover object-center z-0 scale-105 md:scale-100 transition-transform duration-700" style={{filter:'brightness(0.85)'}} />
        <div className="absolute inset-0 bg-gradient-to-br from-black/60 via-transparent to-black/40 z-10"></div>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8, type: 'spring' }}
          className="z-20 text-center p-8 max-w-3xl mx-auto shadow-2xl bg-white/40 backdrop-blur-lg rounded-3xl border border-brand-gold/30"
        >
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.7 }}
            className="text-6xl font-serif font-extrabold gold-text mb-4 leading-tight drop-shadow-lg"
          >
            Welcome to <span className="gold-text">Royal Perfume</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.7 }}
            className="text-2xl mb-8 text-white/90 font-sans"
          >
            Unveil your royal aura. Explore our exclusive collection of luxury fragrances, crafted for distinction and elegance.
          </motion.p>
          <motion.button
            whileHover={{ scale: 1.08, backgroundColor: '#fffbe6', color: '#bfa14a', boxShadow: '0 0 16px #bfa14a' }}
            whileTap={{ scale: 0.97 }}
            className="royal-btn py-4 px-10 text-lg border-2 border-brand-gold shadow-xl transition-all duration-300 bg-gradient-to-r from-brand-gold via-yellow-400 to-brand-gold text-white"
          >
            <Link to="/shop">Shop Royal Collection</Link>
          </motion.button>
        </motion.div>
      </motion.div>

      {/* Decorative Divider */}
      <div className="flex justify-center mb-12 mt-8">
        <div className="w-32 h-1 rounded-full bg-gradient-to-r from-brand-gold via-yellow-200 to-brand-gold shadow-lg"></div>
      </div>

          {/* Fragrance Collections Section */}
          <motion.div
            id="fragrance-collections"
            className="container mx-auto px-6 py-16"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
          >
            <motion.h2
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
              className="text-5xl font-serif text-center gold-text mb-12 drop-shadow-lg"
            >
              Explore Our Fragrance Collections
            </motion.h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-16">
              {/* Floral Collection */}
              <motion.div
                className="glass-card p-6 flex flex-col items-center royal-shadow hover:scale-105 transition-transform duration-300"
                whileHover={{ scale: 1.07 }}
              >
                <img src={floral} alt="Floral Collection" className="w-40 h-40 object-cover rounded-full mb-4 border-4 border-pink-200 shadow-lg" />
                <h3 className="text-2xl font-serif gold-text mb-2">Floral Collection</h3>
                <p className="text-gray-700 text-center mb-2">Roses, jasmine, and lavender in dreamy pastel harmony.</p>
              </motion.div>
              {/* Luxury Collection */}
              <motion.div
                className="glass-card p-6 flex flex-col items-center royal-shadow hover:scale-105 transition-transform duration-300"
                whileHover={{ scale: 1.07 }}
              >
                <img src={luxury} alt="Luxury Collection" className="w-40 h-40 object-cover rounded-full mb-4 border-4 border-yellow-300 shadow-lg" />
                <h3 className="text-2xl font-serif gold-text mb-2">Luxury Collection</h3>
                <p className="text-gray-700 text-center mb-2">Matte black & gold bottles, glowing under a spotlight.</p>
              </motion.div>
              {/* Fresh Collection */}
              <motion.div
                className="glass-card p-6 flex flex-col items-center royal-shadow hover:scale-105 transition-transform duration-300"
                whileHover={{ scale: 1.07 }}
              >
                <img src={fresh} alt="Fresh Collection" className="w-40 h-40 object-cover rounded-full mb-4 border-4 border-green-200 shadow-lg" />
                <h3 className="text-2xl font-serif gold-text mb-2">Fresh Collection</h3>
                <p className="text-gray-700 text-center mb-2">Nature-inspired, with green leaves and morning dew.</p>
              </motion.div>
            </div>
            {/* Featured Product Grid Section */}
            <motion.h2
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
              className="text-4xl font-serif text-center gold-text mb-8 drop-shadow-lg"
            >
              Featured Royal Collection
            </motion.h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
              {products.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          </motion.div>

          {/* Lifestyle Section */}
          <motion.div
            className="container mx-auto px-6 py-16 flex flex-col md:flex-row items-center gap-12"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
          >
            <div className="flex-1">
              <motion.img
                src={lifestyle1}
                alt="Luxury Lifestyle"
                className="w-full h-96 object-cover rounded-3xl shadow-2xl border-4 border-brand-gold"
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7 }}
                viewport={{ once: true, amount: 0.2 }}
              />
            </div>
            <div className="flex-1 text-center md:text-left">
              <h2 className="text-4xl font-serif gold-text mb-4">Live the Royal Experience</h2>
              <p className="text-gray-700 text-lg mb-6">A stylish model with Royal Perfume, captured in a luxury fashion magazine style. Elevate your senses and your style.</p>
              <motion.button
                whileHover={{ scale: 1.08, backgroundColor: '#fffbe6', color: '#bfa14a' }}
                whileTap={{ scale: 0.97 }}
                className="royal-btn py-3 px-8 text-lg shadow-lg"
                onClick={() => {
                  const section = document.getElementById('fragrance-collections');
                  if (section) section.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Discover More
              </motion.button>
            </div>
          </motion.div>

          {/* Decorative Background Section */}
          <motion.div
            className="w-full h-72 md:h-96 bg-no-repeat bg-center bg-contain my-12 rounded-3xl shadow-xl overflow-hidden flex items-center justify-center"
            style={{backgroundImage:`url(${goldPattern})`}}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
          >
            {/* fallback for accessibility */}
            <img src={goldPattern} alt="Brand Value Decorative" className="hidden" />
          </motion.div>
        </motion.div>
      );
    };

    export default HomePage;