import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Sparkles } from 'lucide-react';
import contactBg from '../assets/bg2.png';

const ContactPage = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="bg-brand-light-gray py-20 relative overflow-hidden min-h-screen"
    >
      {/* Decorative Sparkles */}
      <motion.div
        className="absolute left-10 top-10 z-0"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 0.3, y: 0 }}
        transition={{ duration: 1.2, delay: 0.2 }}
      >
        <Sparkles size={60} className="text-brand-gold" />
      </motion.div>
      <motion.div
        className="absolute right-10 bottom-10 z-0"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 0.3, y: 0 }}
        transition={{ duration: 1.2, delay: 0.2 }}
      >
        <Sparkles size={48} className="text-brand-gold" />
      </motion.div>

      {/* Hero Section */}
      <div className="relative w-full h-80 mb-12 rounded-3xl overflow-hidden shadow-xl bg-gradient-to-br from-brand-gold/30 via-white/60 to-brand-light-gray/80 flex flex-col items-center justify-center backdrop-blur-lg">
        <h1 className="text-5xl font-serif gold-text mb-4 drop-shadow-lg">Contact Royal Perfume</h1>
        <p className="text-lg text-gray-700">We'd love to hear from you. Reach out for bespoke fragrance advice or partnership opportunities.</p>
      </div>

      {/* Decorative Divider */}
      <div className="flex justify-center mb-12">
        <div className="w-32 h-1 rounded-full bg-gradient-to-r from-brand-gold via-yellow-200 to-brand-gold shadow-lg"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 glass-card p-8 rounded-3xl shadow-2xl backdrop-blur-xl bg-white/70 border border-brand-gold/30">
          {/* Contact Form */}
          <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <form className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-gray-700 font-sans mb-2">Full Name</label>
                <input type="text" id="name" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-gold bg-white/80" />
              </div>
              <div>
                <label htmlFor="email" className="block text-gray-700 font-sans mb-2">Email Address</label>
                <input type="email" id="email" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-gold bg-white/80" />
              </div>
              <div>
                <label htmlFor="message" className="block text-gray-700 font-sans mb-2">Message</label>
                <textarea id="message" rows="5" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-gold bg-white/80"></textarea>
              </div>
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: '0 0 16px #bfa14a' }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full bg-gradient-to-r from-brand-gold via-yellow-400 to-brand-gold text-white font-bold py-3 px-6 rounded-lg shadow-md hover:shadow-xl hover:bg-opacity-95 transition-all border-2 border-brand-gold text-lg tracking-wide"
              >
                Send Message
              </motion.button>
            </form>
          </motion.div>

          {/* Contact Info */}
          <motion.div initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.2 }}>
            <div className="space-y-8">
              <motion.div whileHover={{ scale: 1.04 }} className="flex items-start space-x-4 p-4 rounded-xl bg-white/60 shadow-md border border-brand-gold/20">
                <MapPin className="text-brand-gold mt-1 animate-bounce-slow" size={28} />
                <div>
                  <h3 className="text-lg font-semibold text-brand-gold">Royal Showroom</h3>
                  <p className="text-gray-600">Fragrance Palace, Patna, Bihar, 800001</p>
                </div>
              </motion.div>
              <motion.div whileHover={{ scale: 1.04 }} className="flex items-start space-x-4 p-4 rounded-xl bg-white/60 shadow-md border border-brand-gold/20">
                <Mail className="text-brand-gold mt-1 animate-pulse" size={28} />
                <div>
                  <h3 className="text-lg font-semibold text-brand-gold">Email Us</h3>
                  <p className="text-gray-600">contact@royalperfume.com</p>
                </div>
              </motion.div>
              <motion.div whileHover={{ scale: 1.04 }} className="flex items-start space-x-4 p-4 rounded-xl bg-white/60 shadow-md border border-brand-gold/20">
                <Phone className="text-brand-gold mt-1 animate-wiggle" size={28} />
                <div>
                  <h3 className="text-lg font-semibold text-brand-gold">Call Us</h3>
                  <p className="text-gray-600">+91 987 654 3210</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Floating Testimonial Card */}
        <motion.div
          className="absolute left-1/2 -translate-x-1/2 -bottom-24 w-full max-w-md bg-white/90 rounded-2xl shadow-2xl border-2 border-brand-gold p-6 flex flex-col items-center z-20"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <Sparkles className="text-brand-gold mb-2" size={32} />
          <p className="text-lg italic text-gray-700 text-center mb-2">“The Royal Perfume team helped me discover my signature scent. The experience was truly luxurious!”</p>
          <span className="text-brand-gold font-semibold">— A Royal Customer</span>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default ContactPage;