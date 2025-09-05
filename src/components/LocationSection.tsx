import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Clock, Phone, MessageCircle, Navigation } from 'lucide-react';

const LocationSection = () => {
  const whatsappUrl = "https://wa.me/6285135912970?text=Halo%20SweetBaby%2C%20mau%20tanya%20stok%20%26%20harga%20produk...";

  const storeInfo = {
    address: "Jl. Veteran No. 123, Pekalongan Kota, Jawa Tengah 51111",
    hours: "Senin - Minggu: 08.30 - 20.30 WIB",
    phone: "+62 XXX-XXXX-XXXX",
    googleMapsUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7921.928012955659!2d109.67195003701782!3d-6.89490883033649!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e70242ca490fe13%3A0xc0c68a126b258cb6!2sPekalongan%2C%20Kota%20Pekalongan%2C%20Jawa%20Tengah!5e0!3m2!1sid!2sid!4v1757055589414!5m2!1sid!2sid"
  };

  const serviceAreas = [
    "Pekalongan Kota (Free Ongkir ≥ Rp150k)",
    "Kajen",
    "Kedungwuni", 
    "Wiradesa",
    "Batang",
    "Area lain (JNE/J&T)"
  ];

  return (
    <section id="lokasi" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center justify-center space-x-2 mb-4">
            <MapPin className="text-baby-blue" size={32} />
            <h2 className="font-poppins font-bold text-3xl lg:text-4xl text-navy">
              Lokasi & Jam Buka
            </h2>
          </div>
          <p className="font-inter text-lg text-gray-600 max-w-2xl mx-auto">
            Kunjungi toko kami untuk pengalaman belanja yang lebih lengkap
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Store Information */}
          <motion.div 
            className="space-y-8"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            {/* Address */}
            <div className="bg-gradient-to-br from-baby-blue/20 to-mint/20 rounded-2xl p-6">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-baby-blue-dark to-blush-pink/90 rounded-2xl flex items-center justify-center text-white">
                  <MapPin size={24} />
                </div>
                <div>
                  <h3 className="font-poppins font-semibold text-xl text-navy mb-2">
                    Alamat Toko
                  </h3>
                  <p className="font-inter text-gray-600 leading-relaxed">
                    {storeInfo.address}
                  </p>
                </div>
              </div>
            </div>

            {/* Hours */}
            <div className="bg-gradient-to-br from-mint/20 to-sunshine/20 rounded-2xl p-6">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-mint-dark to-sunshine/90 rounded-2xl flex items-center justify-center text-white">
                  <Clock size={24} />
                </div>
                <div>
                  <h3 className="font-poppins font-semibold text-xl text-navy mb-2">
                    Jam Operasional
                  </h3>
                  <p className="font-inter text-gray-600">
                    {storeInfo.hours}
                  </p>
                  <p className="font-inter text-sm text-green-600 mt-1">
                    • Buka setiap hari
                  </p>
                </div>
              </div>
            </div>

            {/* Contact */}
            <div className="bg-gradient-to-br from-blush-pink/20 to-baby-blue/20 rounded-2xl p-6">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blush-pink/90 to-baby-blue-dark rounded-2xl flex items-center justify-center text-white">
                  <Phone size={24} />
                </div>
                <div>
                  <h3 className="font-poppins font-semibold text-xl text-navy mb-2">
                    Kontak
                  </h3>
                  <p className="font-inter text-gray-600 mb-4">
                    {storeInfo.phone}
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <motion.a
                      href={`tel:${storeInfo.phone.replace(/\s/g, '')}`}
                      className="flex items-center space-x-2 bg-navy text-white px-4 py-2 rounded-2xl font-inter font-medium text-center"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Phone size={16} />
                      <span>Telepon</span>
                    </motion.a>
                    <motion.a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-2 bg-green-500 text-white px-4 py-2 rounded-2xl font-inter font-medium text-center"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <MessageCircle size={16} />
                      <span>WhatsApp</span>
                    </motion.a>
                  </div>
                </div>
              </div>
            </div>

            {/* Service Areas */}
            <div className="bg-gradient-to-br from-sunshine/20 to-mint/20 rounded-2xl p-6">
              <h3 className="font-poppins font-semibold text-xl text-navy mb-4">
                Area Layanan Pengiriman
              </h3>
              <div className="grid grid-cols-2 gap-2">
                {serviceAreas.map((area, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-baby-blue rounded-full" />
                    <span className="font-inter text-sm text-gray-600">{area}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Map */}
          <motion.div 
            className="space-y-6"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="bg-gray-100 rounded-2xl overflow-hidden shadow-lg">
              <iframe
                src={storeInfo.googleMapsUrl}
                width="100%"
                height="400"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Lokasi SweetBaby Pekalongan"
                className="w-full h-96"
              />
            </div>

            {/* Directions Button */}
            <motion.a
              href="https://www.google.com/maps/dir//SweetBaby+Pekalongan"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center space-x-2 bg-navy text-white px-8 py-4 rounded-2xl font-poppins font-semibold w-full hover:bg-baby-blue transition-colors"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Navigation size={20} />
              <span>Arahkan ke Toko</span>
            </motion.a>

            {/* Additional Info */}
            <div className="bg-gradient-to-br from-navy/10 to-baby-blue/10 rounded-2xl p-6">
              <h4 className="font-poppins font-semibold text-lg text-navy mb-3">
                Tips Berkunjung
              </h4>
              <ul className="space-y-2 font-inter text-sm text-gray-600">
                <li className="flex items-start space-x-2">
                  <div className="w-1.5 h-1.5 bg-baby-blue rounded-full mt-2" />
                  <span>Parkir luas tersedia di depan toko</span>
                </li>
                <li className="flex items-start space-x-2">
                  <div className="w-1.5 h-1.5 bg-baby-blue rounded-full mt-2" />
                  <span>Akses mudah dengan stroller/kereta bayi</span>
                </li>
                <li className="flex items-start space-x-2">
                  <div className="w-1.5 h-1.5 bg-baby-blue rounded-full mt-2" />
                  <span>Area bermain anak tersedia</span>
                </li>
                <li className="flex items-start space-x-2">
                  <div className="w-1.5 h-1.5 bg-baby-blue rounded-full mt-2" />
                  <span>Free konsultasi produk dengan tim ahli</span>
                </li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default LocationSection;
