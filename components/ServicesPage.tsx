import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { SERVICES } from '../constants';
import ServiceCard from './ServiceCard';

const testimonials = [
  {
    id: 1,
    name: "سارة العمري",
    text: "أفضل صالون تجميل زرته! الخدمة رائعة والجو العام مريح وفاخر جداً.",
    rating: 5
  },
  {
    id: 2,
    name: "Fatima Zahra",
    text: "Professional staff and amazing results. The facial treatment was heavenly.",
    rating: 5
  },
  {
    id: 3,
    name: "ليلى م.",
    text: "دقة في المواعيد واهتمام بالتفاصيل. أنصح به بشدة لكل سيدة تبحث عن التميز.",
    rating: 5
  }
];

const ServicesPage: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="pt-24 min-h-screen flex flex-col"
    >
      {/* Intro Section */}
      <div className="text-center px-4 max-w-4xl mx-auto mb-16 mt-8">
        <motion.h2 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-4xl md:text-5xl font-serif text-accent mb-6 font-bold"
        >
          خدماتنا المتميزة
        </motion.h2>
        <motion.p 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="text-gray-300 text-lg leading-relaxed"
        >
          نقدم لكِ سيدتي باقة مختارة من أرقى خدمات التجميل والعناية، بأيدي خبيرات محترفات 
          ومنتجات عالمية، لنضمن لكِ تجربة استثنائية تليق بجمالك.
        </motion.p>
      </div>

      {/* Services Grid */}
      <div className="max-w-7xl mx-auto px-4 mb-20 w-full">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service) => (
            <div key={service.id} className="transform transition-transform hover:z-10">
              <ServiceCard
                service={service}
                isSelected={false}
                onToggle={() => {}} // No-op for display only
              />
            </div>
          ))}
        </div>
      </div>

      {/* About Section */}
      <div className="bg-[#1f1e1c] py-20 border-y border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>
        <div className="max-w-5xl mx-auto px-6 relative z-10 text-center">
          <h3 className="text-3xl font-serif text-white mb-8">
            <span className="text-accent">RE-Beauty Center</span> قصة فخامة
          </h3>
          <p className="text-gray-400 leading-loose text-lg max-w-3xl mx-auto">
            تأسس مركز RE-Beauty ليكون وجهة الجمال الأولى، حيث نجمع بين الخبرة العريقة والتقنيات الحديثة.
            نحن نؤمن بأن كل سيدة تستحق أن تشعر بالدلال والفخامة. صُمم مركزنا ليوفر لكِ ملاذاً من الراحة
            والهدوء، مع ديكورات أنيقة وخدمة ضيافة راقية تجعل من زيارتك تجربة لا تُنسى.
          </p>
        </div>
      </div>

      {/* Reviews Section */}
      <div className="py-20 max-w-6xl mx-auto px-4">
        <div className="text-center mb-12">
          <h3 className="text-3xl font-serif text-accent mb-4">آراء عميلاتنا</h3>
          <div className="w-20 h-1 bg-accent/30 mx-auto"></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((review) => (
            <motion.div 
              key={review.id}
              whileHover={{ y: -10 }}
              className="bg-[#2b2a28] p-8 rounded-xl border border-white/5 shadow-lg relative group"
            >
              <Quote className="absolute top-4 right-4 text-accent/20" size={40} />
              <div className="flex gap-1 mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} size={16} className="fill-accent text-accent" />
                ))}
              </div>
              <p className="text-gray-300 mb-6 italic relative z-10">"{review.text}"</p>
              <h4 className="text-accent font-bold font-serif text-lg">{review.name}</h4>
              <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-accent to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default ServicesPage;