import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle } from 'lucide-react';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "Apakah bisa COD dan same-day delivery?",
      answer: "Bisa! Kami melayani COD untuk area Pekalongan Kota. Same-day delivery tersedia via GoSend/GrabExpress untuk order sebelum jam 16.00 WIB."
    },
    {
      question: "Bisa tukar size atau warna produk?",
      answer: "Bisa dalam 7 hari setelah pembelian. Syarat: produk masih dalam kondisi baik, segel/tag masih utuh, dan bukan kategori intimate/personal."
    },
    {
      question: "Bagaimana cara memastikan produk asli?",
      answer: "Semua produk kami 100% original dari distributor resmi. Kami berikan garansi produk asli dan bisa diklaim ke after sales service resmi."
    },
    {
      question: "Area pengiriman sampai mana saja?",
      answer: "Melayani Pekalongan Kota (gratis ongkir ≥ Rp150k), Kajen, Kedungwuni, Wiradesa, dan Batang. Luar area bisa via JNE/J&T dengan packing aman."
    },
    {
      question: "Apakah ada garansi untuk produk elektronik?",
      answer: "Ya, produk elektronik seperti pompa ASI, sterilizer, dan baby monitor bergaransi resmi distributor 1-2 tahun sesuai merk."
    },
    {
      question: "Bagaimana cara pesan paket lahiran custom?",
      answer: "Chat WhatsApp kami dengan info: budget, tanggal HPL, dan preferensi produk. Kami bantu susun paket sesuai kebutuhan dan budget Anda."
    }
  ];

  return (
    <section className="py-16 bg-gradient-to-br from-baby-blue/5 to-mint/5">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center justify-center space-x-2 mb-4">
            <HelpCircle className="text-baby-blue" size={32} />
            <h2 className="font-poppins font-bold text-3xl lg:text-4xl text-navy">
              Pertanyaan Sering Ditanya
            </h2>
          </div>
          <p className="font-inter text-lg text-gray-600 max-w-2xl mx-auto">
            Jawaban untuk pertanyaan umum seputar produk dan layanan kami
          </p>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-2xl shadow-lg overflow-hidden"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
            >
              <button
                className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <h3 className="font-poppins font-semibold text-lg text-navy pr-4">
                  {faq.question}
                </h3>
                <motion.div
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <ChevronDown className="text-baby-blue" size={24} />
                </motion.div>
              </button>
              
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-4 pt-2">
                      <p className="font-inter text-gray-600 leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {/* Still Have Questions CTA */}
        <motion.div 
          className="bg-white rounded-2xl p-8 text-center shadow-lg mt-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h3 className="font-poppins font-bold text-2xl text-navy mb-4">
            Masih Ada Pertanyaan?
          </h3>
          <p className="font-inter text-gray-600 mb-6">
            Tim customer service kami siap membantu Anda 24/7
          </p>
          <a
            href="https://wa.me/62XXXXXXXXXXX?text=Halo%20SweetBaby%2C%20saya%20ada%20pertanyaan%20nih..."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 bg-green-500 text-white px-8 py-4 rounded-2xl font-poppins font-semibold hover:bg-green-600 transition-colors"
          >
            <HelpCircle size={20} />
            <span>Tanya Langsung via WhatsApp</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQ;
