import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, Instagram, Facebook, ShoppingBag, Heart, Shield, Clock } from 'lucide-react';

const Footer = () => {
  const whatsappUrl = "https://wa.me/6285135912970?text=Halo%20SweetBaby%2C%20mau%20tanya%20stok%20%26%20harga%20produk...";

  return (
    <footer className="bg-navy text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Info */}
          <motion.div 
            className="space-y-4"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-baby-blue to-blush-pink rounded-2xl flex items-center justify-center">
                <span className="text-white font-bold text-lg">S</span>
              </div>
              <div>
                <h3 className="font-poppins font-bold text-xl">SweetBaby</h3>
                <p className="font-inter text-sm text-gray-300">Pekalongan</p>
              </div>
            </div>
            <p className="font-inter text-gray-300 leading-relaxed">
              Toko perlengkapan bayi terlengkap di Pekalongan. Melayani dengan sepenuh hati untuk kebahagiaan si kecil.
            </p>
            <div className="flex space-x-4">
              <a 
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-green-400 hover:text-green-300 transition-colors"
                aria-label="Chat on WhatsApp"
              >
                <MessageCircle size={24} />
              </a>
              <a 
                href="#"
                className="text-pink-400 hover:text-pink-300 transition-colors"
                aria-label="Visit our Instagram"
              >
                <Instagram size={24} />
              </a>
              <a 
                href="#"
                className="text-blue-400 hover:text-blue-300 transition-colors"
                aria-label="Visit our Facebook"
              >
                <Facebook size={24} />
              </a>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div 
            className="space-y-4"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h4 className="font-poppins font-semibold text-lg">Menu</h4>
            <ul className="space-y-3 font-inter">
              <li><a href="#katalog" className="text-gray-300 hover:text-white transition-colors">Katalog Produk</a></li>
              <li><a href="#paket" className="text-gray-300 hover:text-white transition-colors">Paket & Bundle</a></li>
              <li><a href="#sewa" className="text-gray-300 hover:text-white transition-colors">Sewa Perlengkapan</a></li>
              <li><a href="#lokasi" className="text-gray-300 hover:text-white transition-colors">Lokasi & Jam Buka</a></li>
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div 
            className="space-y-4"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h4 className="font-poppins font-semibold text-lg">Layanan</h4>
            <ul className="space-y-3 font-inter">
              <li className="flex items-center space-x-2">
                <Shield size={16} className="text-baby-blue" />
                <span className="text-gray-300">Tukar Size 7 Hari</span>
              </li>
              <li className="flex items-center space-x-2">
                <Clock size={16} className="text-baby-blue" />
                <span className="text-gray-300">Same-Day Delivery</span>
              </li>
              <li className="flex items-center space-x-2">
                <Heart size={16} className="text-baby-blue" />
                <span className="text-gray-300">Konsultasi Gratis</span>
              </li>
              <li className="flex items-center space-x-2">
                <ShoppingBag size={16} className="text-baby-blue" />
                <span className="text-gray-300">COD Available</span>
              </li>
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div 
            className="space-y-4"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <h4 className="font-poppins font-semibold text-lg">Kontak</h4>
            <div className="space-y-3 font-inter text-gray-300">
              <p>Jl. Veteran No. 123<br />Pekalongan Kota, Jawa Tengah</p>
              <p>Senin - Minggu<br />08.30 - 20.30 WIB</p>
              <p>+62 XXX-XXXX-XXXX</p>
            </div>
            <motion.a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 bg-green-500 text-white px-4 py-2 rounded-2xl font-inter font-medium hover:bg-green-600 transition-colors"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <MessageCircle size={16} />
              <span>Chat Sekarang</span>
            </motion.a>
          </motion.div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="font-inter text-gray-400 text-sm">
              © 2025 SweetBaby Pekalongan. Semua hak dilindungi.
            </p>
            <p className="font-inter text-gray-400 text-sm mt-2 md:mt-0">
              Made with ❤️ by <a href="https://Larispage.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Larispage</a>
            </p>
            <div className="flex space-x-6 font-inter text-sm">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">Kebijakan Privasi</a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">Syarat & Ketentuan</a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">Kebijakan Retur</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
