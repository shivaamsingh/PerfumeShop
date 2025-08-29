import React from 'react';
import { motion } from 'framer-motion';
import aboutHero from '../assets/ourStory.png';
import aboutImg from '../assets/craftmanship.png';

const AboutPage = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="bg-white"
    >
      {/* Hero Section */}
  <div className="relative h-96 bg-cover bg-center" style={{ backgroundImage: `url(${aboutHero})` }}>
        <div className="absolute inset-0 bg-brand-deep-blue/60 flex items-center justify-center">
          <motion.h1
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-6xl font-serif text-white font-bold"
          >
            The Royal Essence
          </motion.h1>
        </div>
      </div>

      {/* Our Story Section */}
      <div className="container mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="text-4xl font-serif text-brand-gold mb-6">Our Royal Story</h2>
            <p className="font-sans text-gray-700 leading-relaxed mb-4">
              Royal Perfume was born from a passion to create fragrances fit for royalty. We believe every scent should be a crown you wear, a memory you cherish, and a story you tell.
            </p>
            <p className="font-sans text-gray-700 leading-relaxed">
              Our journey began in a small atelier, inspired by the opulence of royal courts and the timeless elegance of classic perfumery. Today, we blend tradition and innovation to craft scents that leave a lasting impression.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.7 }}
            className="rounded-lg overflow-hidden shadow-xl"
          >
            <img src={aboutImg} alt="Royal Perfume" className="w-full h-full object-cover" />
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default AboutPage;