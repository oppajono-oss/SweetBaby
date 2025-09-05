import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, Package, Heart, Coffee, Gift } from 'lucide-react';

const Packages = () => {
  const whatsappUrl = "https://wa.me/6285135912970?text=Halo%20SweetBaby%2C%20mau%20tanya%20stok%20%26%20harga%20produk...";

  const packages = [
    {
      icon: <Package className="w-8 h-8" />,
      title: "Paket Lahiran RS",
      subtitle: "Essential",
      description: "Popok N/B, wipes, baju 3 set, selimut, perawatan dasar",
      features: [
        "Popok Newborn & Size S",
        "Wet wipes premium",
        "3 Set baju bayi",
        "Selimut lembut",
        "Minyak telon & bedak"
      ],
      price: "Mulai Rp 350.000",
      badge: "Best Seller",
      color: "from-baby-blue to-baby-blue-dark",
      image: "/image/package-lahiran-rs.webp"
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Paket Newborn Hemat",
      subtitle: "0-3 Bulan",
      description: "Pilihan ekonomis untuk kebutuhan harian si kecil",
      features: [
        "Baju bayi 5 set",
        "Popok cloth diaper",
        "Perawatan kulit natural",
        "Bedong & sarung tangan",
        "Perlengkapan mandi"
      ],
      price: "Mulai Rp 285.000",
      badge: "Hemat",
      color: "from-mint to-mint-dark",
      image: "/image/package-newborn-hemat.webp"
    },
    {
      icon: <Coffee className="w-8 h-8" />,
      title: "Paket ASI Eksklusif",
      subtitle: "Breastfeeding Support",
      description: "Pompa ASI & perlengkapan siap tempur dari hari pertama",
      features: [
        "Pompa ASI elektrik/manual",
        "Botol ASI BPA-free",
        "Cooler bag & ice gel",
        "Breast pad & lanolin",
        "Storage cups"
      ],
      price: "Mulai Rp 650.000",
      badge: "Premium",
      color: "from-blush-pink/90 to-blush-pink",
      image: "/image/package-asi-eksklusif.webp"
    },
    {
      icon: <Gift className="w-8 h-8" />,
      title: "Hampers Batik Series",
      subtitle: "Kado Kelahiran Berkesan",
      description: "Wrapping batik khas Pekalongan + kartu ucapan personal",
      features: [
        "Paket kado pilihan",
        "Wrapping batik eksklusif",
        "Kartu ucapan custom",
        "Packaging premium",
        "Gratis delivery"
      ],
      price: "Mulai Rp 225.000",
      badge: "Signature",
      color: "from-sunshine/90 to-sunshine",
      image: "/image/package-hampers-batik-series.webp"
    }
  ];

  return (
    <section id="paket" className="py-16 bg-gradient-to-br from-baby-blue/5 to-mint/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="font-poppins font-bold text-3xl lg:text-4xl text-navy mb-4">
            Paket & Bundle Hemat
          </h2>
          <p className="font-inter text-lg text-gray-600 max-w-2xl mx-auto">
            Paket lengkap sesuai kebutuhan dengan harga lebih hemat
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {packages.map((pkg, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              {/* Header */}
              <div className={`bg-gradient-to-br ${pkg.color} p-6 relative`}>
                {pkg.badge && (
                  <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium">
                    {pkg.badge}
                  </div>
                )}
                <div className="flex items-start space-x-4">
                  <div className="bg-white/30 p-3 rounded-2xl">
                    {pkg.icon}
                  </div>
                  <div>
                    <h3 className="font-poppins font-bold text-xl text-navy mb-1">
                      {pkg.title}
                    </h3>
                    <p className="text-navy/90 text-sm font-medium">
                      {pkg.subtitle}
                    </p>
                  </div>
                </div>
                <p className="mt-4 text-navy/90 font-inter">
                  {pkg.description}
                </p>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="aspect-video bg-gray-100 overflow-hidden mb-4">
                  <img
                    src={pkg.image}
                    alt={pkg.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <ul className="space-y-3 mb-6">
                  {pkg.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-baby-blue rounded-full" />
                      <span className="font-inter text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <div className="flex items-center justify-between">
                  <div className="text-2xl font-bold text-navy">
                    {pkg.price}
                  </div>
                  <motion.a
                    href={`${whatsappUrl}&text=Halo%20SweetBaby%2C%20mau%20tanya%20detail%20${encodeURIComponent(pkg.title)}%20dong...`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-2 bg-navy text-white px-6 py-3 rounded-2xl font-inter font-medium hover:bg-baby-blue transition-colors"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <MessageCircle size={16} />
                    <span>Pesan</span>
                  </motion.a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div 
          className="bg-white rounded-2xl p-8 text-center shadow-lg"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h3 className="font-poppins font-bold text-2xl text-navy mb-4">
            Bingung Pilih Paket?
          </h3>
          <p className="font-inter text-gray-600 mb-6">
            Chat kami untuk konsultasi gratis sesuai budget dan kebutuhan
          </p>
          <motion.a
            href={`${whatsappUrl}&text=Halo%20SweetBaby%2C%20minta%20rekomendasi%20paket%20sesuai%20budget%20dong...`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 bg-green-500 text-white px-8 py-4 rounded-2xl font-poppins font-semibold"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <MessageCircle size={20} />
            <span>Minta Rekomendasi Sesuai Budget</span>
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default Packages;
