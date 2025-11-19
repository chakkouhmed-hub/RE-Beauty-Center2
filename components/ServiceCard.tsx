import React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { Service } from '../types';

interface ServiceCardProps {
  service: Service;
  isSelected: boolean;
  onToggle: (id: string) => void;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ service, isSelected, onToggle }) => {
  return (
    <motion.div
      layout
      onClick={() => onToggle(service.id)}
      className={`
        relative overflow-hidden rounded-xl cursor-pointer group
        border-2 transition-all duration-300 ease-out
        ${isSelected ? 'border-accent shadow-[0_0_20px_rgba(218,182,111,0.3)]' : 'border-transparent hover:border-accent/50'}
        bg-primary-dark h-64 md:h-72
      `}
      whileHover={{ scale: 1.02, y: -5 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      {/* Background Image with Gradient Overlay */}
      <div className="absolute inset-0">
        <img 
          src={service.imageUrl} 
          alt={service.titleEn} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className={`absolute inset-0 transition-opacity duration-300 ${isSelected ? 'bg-black/60' : 'bg-black/40 group-hover:bg-black/50'}`} />
      </div>

      {/* Content */}
      <div className="absolute inset-0 p-6 flex flex-col justify-end text-right">
        {isSelected && (
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute top-4 right-4 bg-accent text-primary rounded-full p-1 shadow-lg"
          >
            <Check size={20} strokeWidth={3} />
          </motion.div>
        )}

        <h3 className="text-white font-serif text-xl md:text-2xl mb-1 font-bold drop-shadow-md">
          {service.titleAr}
        </h3>
        <p className="text-gray-300 text-sm font-serif italic mb-2">
          {service.titleEn}
        </p>
        <div className="mt-2 flex justify-between items-center border-t border-gray-500/50 pt-3">
          <span className={`text-lg font-bold ${isSelected ? 'text-accent' : 'text-white'}`}>
            {service.price} د.م
          </span>
          <span className="text-xs text-gray-400 uppercase tracking-wider">
            {isSelected ? 'تم الاختيار' : 'اختر الخدمة'}
          </span>
        </div>
      </div>
    </motion.div>
  );
};

export default ServiceCard;