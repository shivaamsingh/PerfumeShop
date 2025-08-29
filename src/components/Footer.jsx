import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Facebook, Twitter } from 'lucide-react'; // Social icons

const Footer = () => {
  return (
    <footer className="bg-brand-deep-blue text-white py-12 font-sans">
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-2xl font-serif font-extrabold text-brand-gold mb-4">👑 Royal Perfume</h3>
          <p className="text-gray-300 text-sm">
            Experience the royal touch. Discover luxury fragrances crafted for kings and queens.
          </p>
          <div className="flex space-x-4 mt-4">
            <a href="#" className="text-gray-300 hover:text-brand-gold transition-colors"><Instagram size={20} /></a>
            <a href="#" className="text-gray-300 hover:text-brand-gold transition-colors"><Facebook size={20} /></a>
            <a href="#" className="text-gray-300 hover:text-brand-gold transition-colors"><Twitter size={20} /></a>
          </div>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
          <ul>
            <li className="mb-2"><Link to="/shop" className="text-gray-300 hover:text-brand-gold transition-colors">Shop All</Link></li>
            <li className="mb-2"><Link to="/about" className="text-gray-300 hover:text-brand-gold transition-colors">About Us</Link></li>
            <li className="mb-2"><Link to="/contact" className="text-gray-300 hover:text-brand-gold transition-colors">Contact</Link></li>
            <li className="mb-2"><Link to="#" className="text-gray-300 hover:text-brand-gold transition-colors">FAQ</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
          <p className="text-gray-300 text-sm mb-2">123 Perfume St, Scent City, PC 12345</p>
          <p className="text-gray-300 text-sm mb-2">aura@example.com</p>
          <p className="text-gray-300 text-sm">+1 (555) 123-4567</p>
        </div>
      </div>
      <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400 text-sm">
  &copy; {new Date().getFullYear()} Royal Perfume. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;