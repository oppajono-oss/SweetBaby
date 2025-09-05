import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Menu, X, MessageCircle } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const whatsappUrl = "https://wa.me/6285135912970?text=Halo%20SweetBaby%2C%20mau%20tanya%20stok%20%26%20harga%20produk...";

  return (
    <motion.header 
      className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-sm"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <motion.div 
            className="flex items-center space-x-2"
            whileHover={{ scale: 1.05 }}
          >
            <div className="w-10 h-10 bg-gradient-to-br from-baby-blue to-blush-pink rounded-2xl flex items-center justify-center">
              <span className="text-white font-bold text-lg">S</span>
            </div>
            <div>
              <h1 className="font-poppins font-bold text-xl text-navy">SweetBaby</h1>
              <p className="font-inter text-xs text-gray-600">Pekalongan</p>
            </div>
          </motion.div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#katalog" className="font-inter text-navy hover:text-baby-blue transition-colors">Katalog</a>
            <a href="#paket" className="font-inter text-navy hover:text-baby-blue transition-colors">Paket</a>
            <a href="#sewa" className="font-inter text-navy hover:text-baby-blue transition-colors">Sewa</a>
            <a href="#lokasi" className="font-inter text-navy hover:text-baby-blue transition-colors">Lokasi</a>
          </nav>

          {/* Contact Buttons */}
          <div className="hidden md:flex items-center space-x-3">
            <motion.a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 bg-green-500 text-white px-4 py-2 rounded-2xl font-inter font-medium"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <MessageCircle size={16} />
              <span>Chat WA</span>
            </motion.a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <motion.div 
          className="md:hidden bg-white border-t"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
        >
          <div className="px-4 py-4 space-y-4">
            <a href="#katalog" onClick={() => setIsMenuOpen(false)} className="block font-inter text-navy">Katalog</a>
            <a href="#paket" onClick={() => setIsMenuOpen(false)} className="block font-inter text-navy">Paket</a>
            <a href="#sewa" onClick={() => setIsMenuOpen(false)} className="block font-inter text-navy">Sewa</a>
            <a href="#lokasi" onClick={() => setIsMenuOpen(false)} className="block font-inter text-navy">Lokasi</a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 bg-green-500 text-white px-4 py-2 rounded-2xl font-inter font-medium w-fit"
            >
              <MessageCircle size={16} />
              <span>Chat WhatsApp</span>
            </a>
          </div>
        </motion.div>
      )}
    </motion.header>
  );
};

export default Header;
