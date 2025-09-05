import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, Baby, Milk, Bath, Car, Bed, Shirt } from 'lucide-react';

const Categories = () => {
  const whatsappUrl = "https://wa.me/6285135912970?text=Halo%20SweetBaby%2C%20mau%20tanya%20stok%20%26%20harga%20produk...";

  const categories = [
    {
      icon: <Baby className="w-8 h-8" />,
      title: "Diapers & Wipes",
      description: "Popok & tisu basah berkualitas",
      color: "from-baby-blue to-baby-blue-dark",
      priceRange: "Rp 25.000 - 180.000"
    },
    {
      icon: <Milk className="w-8 h-8" />,
      title: "Feeding & ASI",
      description: "Botol, pompa ASI, MPASI",
      color: "from-blush-pink to-blush-pink/90",
      priceRange: "Rp 35.000 - 850.000"
    },
    {
      icon: <Bath className="w-8 h-8" />,
      title: "Bath & Care",
      description: "Perawatan kulit & mandi bayi",
      color: "from-mint to-mint-dark",
      priceRange: "Rp 15.000 - 120.000"
    },
    {
      icon: <Car className="w-8 h-8" />,
      title: "Stroller & Car Seat",
      description: "Kereta dorong & car seat aman",
      color: "from-sunshine to-sunshine/90",
      priceRange: "Rp 450.000 - 3.500.000"
    },
    {
      icon: <Bed className="w-8 h-8" />,
      title: "Bedding & Carrier",
      description: "Tempat tidur & gendongan",
      color: "from-navy to-navy/90",
      priceRange: "Rp 85.000 - 950.000"
    },
    {
      icon: <Shirt className="w-8 h-8" />,
      title: "Pakaian Bayi",
      description: "Baju, celana, perlengkapan",
      color: "from-blush-pink/90 to-baby-blue-dark",
      priceRange: "Rp 25.000 - 175.000"
    }
  ];

  return (
    <section id="katalog" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="font-poppins font-bold text-3xl lg:text-4xl text-navy mb-4">
            Katalog Lengkap Perlengkapan Bayi
          </h2>
          <p className="font-inter text-lg text-gray-600 max-w-2xl mx-auto">
            Semua kebutuhan si kecil dari lahir hingga balita tersedia dengan kualitas terbaik
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category, index) => (
            <motion.div
              key={index}
              className="group relative bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              {/* Background Gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-20`} />
              
              <div className="relative p-6">
                {/* Icon */}
                <div className={`w-16 h-16 bg-gradient-to-br ${category.color} rounded-2xl flex items-center justify-center text-white mb-4 mx-auto`}>
                  {category.icon}
                </div>
                
                {/* Content */}
                <h3 className="font-poppins font-semibold text-xl text-navy mb-2 text-center">
                  {category.title}
                </h3>
                <p className="font-inter text-navy/90 mb-3 text-center">
                  {category.description}
                </p>
                <p className="font-inter text-sm text-navy font-medium mb-4 text-center">
                  {category.priceRange}
                </p>
                
                {/* CTA Button */}
                <motion.a
                  href={`${whatsappUrl}&text=Halo%20SweetBaby%2C%20mau%20lihat%20katalog%20${encodeURIComponent(category.title)}%20dong...`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center space-x-2 bg-navy text-white px-4 py-3 rounded-2xl font-inter font-medium group-hover:bg-baby-blue transition-colors w-full"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <MessageCircle size={16} />
                  <span>Tanya Stok</span>
                </motion.a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
