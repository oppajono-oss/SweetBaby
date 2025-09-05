import React from 'react';
import { motion } from 'framer-motion';
import { Camera, MapPin } from 'lucide-react';

const StoreGallery = () => {
  const galleryImages = [
    {
      src: "/image/Store Gallery 1.webp",
      alt: "Tampak depan SweetBaby Pekalongan",
      title: "Tampak Depan Toko"
    },
    {
      src: "/image/Store Gallery 2.webp",
      alt: "Rak utama berisi berbagai merek popok",
      title: "Rak Popok & Perawatan"
    },
    {
      src: "/image/Store Gallery 3.webp",
      alt: "Area display stroller dan car seat",
      title: "Corner Stroller & Car Seat"
    }
  ];

  return (
    <section className="py-16 bg-gradient-to-br from-mint/5 to-baby-blue/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Camera className="text-baby-blue" size={32} />
            <h2 className="font-poppins font-bold text-3xl lg:text-4xl text-navy">
              Lihat Suasana Toko Kami
            </h2>
          </div>
          <p className="font-inter text-lg text-gray-600 max-w-2xl mx-auto">
            Bersih, rapi, dan ramah keluarga. Biar makin yakin sebelum berkunjung!
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryImages.map((image, index) => (
            <motion.div
              key={index}
              className="group relative bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              <div className="aspect-square bg-gray-100 overflow-hidden">
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              <div className="absolute bottom-4 left-4 right-4 text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 opacity-0 group-hover:opacity-100">
                <h3 className="font-poppins font-semibold text-lg">
                  {image.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Store Visit CTA */}
        <motion.div 
          className="bg-white rounded-2xl p-8 text-center shadow-lg mt-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <MapPin className="text-baby-blue mx-auto mb-4" size={48} />
          <h3 className="font-poppins font-bold text-2xl text-navy mb-4">
            Yuk, Main ke Toko Kami!
          </h3>
          <p className="font-inter text-gray-600 mb-6">
            Lihat langsung produk-produk berkualitas dan rasakan pelayanan terbaik kami
          </p>
          <a
            href="#lokasi"
            className="inline-flex items-center space-x-2 bg-navy text-white px-8 py-4 rounded-2xl font-poppins font-semibold hover:bg-baby-blue transition-colors"
          >
            <MapPin size={20} />
            <span>Lihat Lokasi & Jam Buka</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default StoreGallery;
