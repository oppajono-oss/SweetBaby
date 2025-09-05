import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, Calendar, Shield, Truck, Baby } from 'lucide-react';

const RentalSection = () => {
  const whatsappUrl = "https://wa.me/6285135912970?text=Halo%20SweetBaby%2C%20mau%20tanya%20stok%20%26%20harga%20produk...";

  const rentalItems = [
    {
      name: "Stroller Premium",
      description: "Stroller ringan & mudah dilipat",
      weeklyPrice: "Rp 45.000",
      monthlyPrice: "Rp 120.000",
      image: "/image/Produk - Stroller.webp"
    },
    {
      name: "Car Seat",
      description: "Car seat aman untuk bayi & balita",
      weeklyPrice: "Rp 55.000",
      monthlyPrice: "Rp 150.000",
      image: "/image/Produk - Car Seat.webp"
    },
    {
      name: "Box Bayi",
      description: "Tempat tidur bayi portable",
      weeklyPrice: "Rp 35.000",
      monthlyPrice: "Rp 95.000",
      image: "/image/Produk - Baby Box.webp"
    },
    {
      name: "High Chair",
      description: "Kursi makan bayi adjustable",
      weeklyPrice: "Rp 25.000",
      monthlyPrice: "Rp 70.000",
      image: "/image/Produk - High Chair.webp"
    }
  ];

  const benefits = [
    {
      icon: <Calendar className="w-6 h-6" />,
      title: "Flexible Duration",
      description: "7, 14, atau 30 hari"
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Sterilized & Clean",
      description: "Dibersihkan setiap selesai sewa"
    },
    {
      icon: <Truck className="w-6 h-6" />,
      title: "Antar-Jemput",
      description: "Gratis untuk area Pekalongan"
    }
  ];

  return (
    <section id="sewa" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Baby className="text-baby-blue" size={32} />
            <h2 className="font-poppins font-bold text-3xl lg:text-4xl text-navy">
              Sewa Perlengkapan Hemat
            </h2>
          </div>
          <p className="font-inter text-lg text-gray-600 max-w-2xl mx-auto">
            Pakai seperlunya, hemat biaya. Semua perlengkapan dalam kondisi prima.
          </p>
        </motion.div>

        {/* Benefits */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              className="text-center p-6"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="w-16 h-16 bg-gradient-to-br from-baby-blue to-blush-pink rounded-2xl flex items-center justify-center text-white mx-auto mb-4">
                {benefit.icon}
              </div>
              <h3 className="font-poppins font-semibold text-xl text-navy mb-2">
                {benefit.title}
              </h3>
              <p className="font-inter text-gray-600">
                {benefit.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Rental Items */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {rentalItems.map((item, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              <div className="aspect-video bg-gray-100 overflow-hidden">
                <img 
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover"
                />
              </div>
              
              <div className="p-4">
                <h3 className="font-poppins font-semibold text-lg text-navy mb-2">
                  {item.name}
                </h3>
                <p className="font-inter text-sm text-gray-600 mb-4">
                  {item.description}
                </p>
                
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between">
                    <span className="font-inter text-sm text-gray-600">7 hari</span>
                    <span className="font-inter font-semibold text-navy">{item.weeklyPrice}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-inter text-sm text-gray-600">30 hari</span>
                    <span className="font-inter font-semibold text-navy">{item.monthlyPrice}</span>
                  </div>
                </div>
                
                <motion.a
                  href={`${whatsappUrl}&text=Halo%20SweetBaby%2C%20mau%20sewa%20${encodeURIComponent(item.name)}%20dong...`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center space-x-2 bg-navy text-white px-4 py-3 rounded-2xl font-inter font-medium hover:bg-baby-blue transition-colors w-full"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <MessageCircle size={16} />
                  <span>Cek Jadwal</span>
                </motion.a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div 
          className="bg-gradient-to-r from-baby-blue/10 to-mint/10 rounded-2xl p-8 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h3 className="font-poppins font-bold text-2xl text-navy mb-4">
            Units Terbatas - Booking Dulu!
          </h3>
          <p className="font-inter text-gray-600 mb-6">
            Pastikan ketersediaan dengan menghubungi kami terlebih dahulu
          </p>
          <motion.a
            href={`${whatsappUrl}&text=Halo%20SweetBaby%2C%20cek%20ketersediaan%20&%20jadwal%20sewa%20dong...`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 bg-green-500 text-white px-8 py-4 rounded-2xl font-poppins font-semibold"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <MessageCircle size={20} />
            <span>Cek Ketersediaan & Jadwal Sewa</span>
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default RentalSection;
