import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, ShoppingBag, Truck, Clock, Shield } from 'lucide-react';

const Hero = () => {
  const whatsappUrl = "https://wa.me/6285135912970?text=Halo%20SweetBaby%2C%20mau%20tanya%20stok%20%26%20harga%20produk...";

  return (
    <section className="relative bg-gradient-to-br from-baby-blue/10 via-mint/10 to-blush-pink/10 py-12 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div 
            className="space-y-6"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="font-poppins font-bold text-4xl lg:text-6xl text-navy leading-tight">
              Toko Perlengkapan Bayi 
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-baby-blue to-blush-pink"> Terlengkap</span> 
              <br />di Pekalongan
            </h1>
            
            <p className="font-inter text-lg lg:text-xl text-gray-600 leading-relaxed">
              Belanja cepat, harga jelas, support ibu baru. Paket lahiran & hampers batik siap kirim hari ini.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <motion.a
                href="#katalog"
                className="bg-navy text-white px-8 py-4 rounded-2xl font-poppins font-semibold text-center"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <ShoppingBag className="inline mr-2" size={20} />
                Lihat Katalog
              </motion.a>
              
              <motion.a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-500 text-white px-8 py-4 rounded-2xl font-poppins font-semibold text-center"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <MessageCircle className="inline mr-2" size={20} />
                Chat WhatsApp
              </motion.a>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-8">
              <div className="flex items-center space-x-2">
                <Truck className="text-baby-blue" size={20} />
                <span className="font-inter text-sm text-gray-600">Gratis ongkir ≥ Rp150k</span>
              </div>
              <div className="flex items-center space-x-2">
                <Shield className="text-mint" size={20} />
                <span className="font-inter text-sm text-gray-600">Tukar size 7 hari</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="text-sunshine" size={20} />
                <span className="font-inter text-sm text-gray-600">Respon {'<'}5 menit</span>
              </div>
            </div>
          </motion.div>

          {/* Hero Image */}
          <motion.div 
            className="relative"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className="aspect-square bg-gradient-to-br from-baby-blue/20 to-blush-pink/20 rounded-2xl overflow-hidden">
              <img 
                src="/image/hero.webp"
                alt="Happy baby and mother at SweetBaby Pekalongan"
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Floating Elements */}
            <motion.div 
              className="absolute -top-4 -right-4 bg-white rounded-2xl p-4 shadow-lg"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <div className="text-center">
                <div className="text-2xl font-bold text-navy">500+</div>
                <div className="text-sm text-gray-600">Produk</div>
              </div>
            </motion.div>
            
            <motion.div 
              className="absolute -bottom-4 -left-4 bg-white rounded-2xl p-4 shadow-lg"
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 3, repeat: Infinity, delay: 1.5 }}
            >
              <div className="text-center">
                <div className="text-2xl font-bold text-navy">★★★★★</div>
                <div className="text-sm text-gray-600">Rating</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
