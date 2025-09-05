import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const Testimonials = () => {
  // Generate testimonials with Indonesian context
  const testimonials = [
    {
      name: "Ibu Sari Wijaya",
      location: "Pekalongan Kota",
      rating: 5,
      review: "Pelayanannya ramah banget! Chat WA langsung dibalas cepat. Paket lahiran RS-nya lengkap dan harga terjangkau. Pokoknya recommended deh!",
      image: "/image/Avatar testimoni.webp"
    },
    {
      name: "Ibu Rina Pratama", 
      location: "Kedungwuni",
      rating: 5,
      review: "Beli hampers batiknya untuk kado kelahiran keponakan. Packagingnya cantik banget, khas Pekalongan! Adek ipar sampai terharu.",
      image: "/image/Avatar testimoni.webp"
    },
    {
      name: "Ibu Maya Kusuma",
      location: "Wiradesa", 
      rating: 5,
      review: "Sewa stroller untuk jalan-jalan sama bayi. Kondisinya bersih, ringan, dan mudah dilipat. Harga sewanya juga masuk akal. Sangat hemat dan membantu sekali!",
      image: "/image/Produk - Stroller.webp"
    },
    {
      name: "Ibu Diana Safitri",
      location: "Batang",
      rating: 5,
      review: "Udah langganan beli popok di sini. Stocknya lengkap, harga bersaing, dan bisa COD. Kirim ke Batang juga aman dan cepat.",
      image: "/image/Avatar testimoni.webp"
    },
    {
      name: "Ibu Fitri Handayani",
      location: "Kajen",
      rating: 5,
      review: "Pompa ASI yang dibeli di sini awet dan berkualitas. Mbaknya juga sabar kasih rekomendasi yang sesuai budget. Makasih SweetBaby!",
      image: "/image/Avatar testimoni.webp"
    },
    {
      name: "Ibu Novi Anggraini",
      location: "Pekalongan Timur",
      rating: 5,
      review: "Beli car seat untuk si kecil di sini. Dapat garansi dan penjelasan cara pakainya detail. Safety first memang harus di SweetBaby!",
      image: "/image/Avatar testimoni.webp"
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Quote className="text-baby-blue" size={32} />
            <h2 className="font-poppins font-bold text-3xl lg:text-4xl text-navy">
              Kata Ibu-Ibu Pekalongan
            </h2>
          </div>
          <p className="font-inter text-lg text-gray-600 max-w-2xl mx-auto">
            Kepuasan pelanggan adalah prioritas utama kami
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              className="bg-gradient-to-br from-baby-blue/5 to-mint/5 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              {/* Quote Icon */}
              <div className="text-baby-blue mb-4">
                <Quote size={24} />
              </div>
              
              {/* Review */}
              <p className="font-inter text-gray-700 mb-6 leading-relaxed">
                "{testimonial.review}"
              </p>
              
              {/* Rating */}
              <div className="flex space-x-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-sunshine text-sunshine" />
                ))}
              </div>
              
              {/* Customer Info */}
              <div className="flex items-center space-x-3">
                <img 
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full"
                />
                <div>
                  <h4 className="font-poppins font-semibold text-navy">
                    {testimonial.name}
                  </h4>
                  <p className="font-inter text-sm text-gray-600">
                    {testimonial.location}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Overall Rating */}
        <motion.div 
          className="bg-navy rounded-2xl p-8 text-center mt-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center justify-center space-x-2 mb-4">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-8 h-8 fill-sunshine text-sunshine" />
            ))}
          </div>
          <h3 className="font-poppins font-bold text-2xl text-white mb-2">
            Rating 4.9/5
          </h3>
          <p className="font-inter text-gray-300">
            Dari 150+ review pelanggan di seluruh Pekalongan & sekitarnya
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
