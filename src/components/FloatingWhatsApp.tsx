import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';

const FloatingWhatsApp = () => {
  const WA_NUMBER = "6285135912970"; // nomor WA admin
  const whatsappUrl = `https://wa.me/${WA_NUMBER}?text=Halo%2C%20admin.%20Saya%20mau%20tanya%20stok%20%26%20harga%20produk...`;

  useEffect(() => {
    const pageTitle = document.title;
    const pageURL = window.location.href;
    const message = `Halo, admin. Saya mau pesan website seperti demo ini.\n\nJudul: ${pageTitle}\nURL: ${pageURL}`;
    const waLink = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;
    
    const demoOrderButton = document.getElementById("demo-order");
    if (demoOrderButton) {
      demoOrderButton.setAttribute("href", waLink);
    }
  }, []);

  return (
    <>
      {/* Floating Button: Mau Web Ini */}
      <motion.a
        id="demo-order"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 left-6 z-50 flex items-center gap-2 rounded-full bg-blue-600 text-white shadow-lg
                   px-4 py-3 font-semibold hover:bg-blue-700 active:scale-95 transition"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        {/* Icon: monitor */}
        <svg xmlns="http://www.w3.org/2000/svg" className="size-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                d="M4 5h16v10H4zM2 19h20M12 15v4"/>
        </svg>
        Mau Web Ini
      </motion.a>

      {/* Floating WhatsApp Button */}
      <motion.a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-6 right-6 z-50 bg-green-500 text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        animate={{
          y: [0, -10, 0],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        <MessageCircle size={24} />
        
        {/* Notification Badge */}
        <motion.div
          className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 1, repeat: Infinity }}
        />
        
        {/* Pulse Effect */}
        <div className="absolute inset-0 bg-green-500 rounded-full animate-ping opacity-20" />
      </motion.a>
    </>
  );
};

export default FloatingWhatsApp;
