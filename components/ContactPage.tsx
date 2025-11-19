import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Instagram, Facebook } from 'lucide-react';

const ContactPage: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="pt-24 min-h-screen flex flex-col items-center"
    >
      <div className="max-w-5xl w-full px-4 mb-12 mt-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif text-accent mb-4 font-bold">اتصل بنا</h2>
          <p className="text-gray-400">نحن هنا للإجابة على استفساراتك وتلبية احتياجاتك</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            <motion.div 
              initial={{ x: 50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="flex items-start gap-6 bg-[#1f1e1c] p-6 rounded-xl border border-white/5 group hover:border-accent/30 transition-colors"
            >
              <div className="w-12 h-12 bg-[#2b2a28] rounded-full flex items-center justify-center text-accent shrink-0 group-hover:scale-110 transition-transform">
                <MapPin size={24} />
              </div>
              <div>
                <h3 className="text-xl text-white font-serif mb-2">العنوان</h3>
                <p className="text-gray-400">حي ودادية الوفاق، زاكورة</p>
                <p className="text-gray-500 text-sm mt-1">المغرب</p>
              </div>
            </motion.div>

            <motion.div 
              initial={{ x: 50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="flex items-start gap-6 bg-[#1f1e1c] p-6 rounded-xl border border-white/5 group hover:border-accent/30 transition-colors"
            >
              <div className="w-12 h-12 bg-[#2b2a28] rounded-full flex items-center justify-center text-accent shrink-0 group-hover:scale-110 transition-transform">
                <Phone size={24} />
              </div>
              <div>
                <h3 className="text-xl text-white font-serif mb-2">رقم الهاتف</h3>
                <p className="text-gray-400 text-lg ltr text-right" dir="ltr">+212 6 04 17 92 83</p>
                <p className="text-gray-500 text-sm mt-1">متاح يومياً من 10:00 ص إلى 8:00 م</p>
              </div>
            </motion.div>

            <motion.div 
              initial={{ x: 50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="flex items-start gap-6 bg-[#1f1e1c] p-6 rounded-xl border border-white/5 group hover:border-accent/30 transition-colors"
            >
              <div className="w-12 h-12 bg-[#2b2a28] rounded-full flex items-center justify-center text-accent shrink-0 group-hover:scale-110 transition-transform">
                <Mail size={24} />
              </div>
              <div>
                <h3 className="text-xl text-white font-serif mb-2">البريد الإلكتروني</h3>
                <p className="text-gray-400">contact@rebeautycenter.ma</p>
              </div>
            </motion.div>
            
             {/* Socials */}
             <div className="flex justify-center gap-6 pt-6">
                <a href="#" className="text-gray-400 hover:text-accent transition-colors"><Instagram size={30} /></a>
                <a href="#" className="text-gray-400 hover:text-accent transition-colors"><Facebook size={30} /></a>
             </div>
          </div>

          {/* Map / Image Placeholder */}
          <motion.div 
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="h-full min-h-[400px] bg-[#1f1e1c] rounded-2xl border-2 border-accent/20 p-2 relative overflow-hidden group"
          >
             <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1521590832896-72f0e470235a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80')] bg-cover bg-center opacity-40 transition-transform duration-700 group-hover:scale-110"></div>
             <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-black/60 backdrop-blur-sm p-6 rounded-xl text-center border border-white/10">
                    <MapPin className="text-accent mx-auto mb-3" size={40} />
                    <p className="text-white font-bold">موقعنا على الخريطة</p>
                    <p className="text-gray-300 text-sm">زاكورة، المغرب</p>
                </div>
             </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default ContactPage;