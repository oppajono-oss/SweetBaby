import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Percent, Clock, Truck, Gift } from 'lucide-react';

const PromoSection = () => {
  const [currentPromo, setCurrentPromo] = useState(0);

  const promos = [
    {
      icon: <Percent className="w-6 h-6" />,
      title: "Diskon 25% Semua Popok Premium",
      description: "Berlaku untuk Merries, Pampers, Goon",
      color: "from-baby-blue to-blush-pink"
    },
    {
      icon: <Truck className="w-6 h-6" />,
      title: "Gratis Ongkir Tanpa Minimum",
      description: "Khusus area Pekalongan Kota",
      color: "from-mint to-sunshine"
    },
    {
      icon: <Gift className="w-6 h-6" />,
      title: "Bundling Hemat ASI + Sterilizer",
      description: "Hemat hingga Rp 150.000",
      color: "from-blush-pink to-baby-blue"
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: "Flash Sale Stroller Setiap Jumat",
      description: "Jam 10.00 - 12.00 WIB",
      color: "from-sunshine to-mint"
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentPromo((prev) => (prev + 1) % promos.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [promos.length]);

  return (
    <section className="py-8 bg-navy overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <h3 className="font-poppins font-bold text-white text-lg">
            Promo Minggu Ini
          </h3>
          
          <motion.div 
            className="flex-1 ml-8"
            key={currentPromo}
            initial={{ x: 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -100, opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center space-x-4">
              <div className={`p-2 rounded-full bg-gradient-to-r ${promos[currentPromo].color}`}>
                {promos[currentPromo].icon}
              </div>
              <div>
                <div className="font-inter font-semibold text-white">
                  {promos[currentPromo].title}
                </div>
                <div className="font-inter text-sm text-gray-300">
                  {promos[currentPromo].description}
                </div>
              </div>
            </div>
          </motion.div>
          
          {/* Dots Indicator */}
          <div className="flex space-x-2 ml-4">
            {promos.map((_, index) => (
              <button
                key={index}
                aria-label={`Go to promo ${index + 1}`}
                className={`w-2 h-2 rounded-full transition-colors ${
                  index === currentPromo ? 'bg-baby-blue' : 'bg-gray-500'
                }`}
                onClick={() => setCurrentPromo(index)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PromoSection;
