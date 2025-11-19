import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, X, CalendarCheck, User, Sparkles, ShoppingBag, Calendar, Clock } from 'lucide-react';
import { BookingState, ClientInfo, INITIAL_CLIENT_INFO, Appointment } from '../types';
import { SERVICES } from '../constants';
import ServiceCard from './ServiceCard';

interface BookingFlowProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (appointment: Appointment) => void;
}

const BookingFlow: React.FC<BookingFlowProps> = ({ isOpen, onClose, onConfirm }) => {
  const [booking, setBooking] = useState<BookingState>({
    step: 'form',
    clientInfo: INITIAL_CLIENT_INFO,
    selectedServiceIds: [],
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Reset state when modal opens
  useEffect(() => {
    if (isOpen) {
      setBooking({
        step: 'form',
        clientInfo: INITIAL_CLIENT_INFO,
        selectedServiceIds: [],
      });
      setIsSubmitting(false);
    }
  }, [isOpen]);

  const handleInfoChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setBooking(prev => ({
      ...prev,
      clientInfo: { ...prev.clientInfo, [name]: value }
    }));
  };

  const toggleService = (id: string) => {
    setBooking(prev => {
      const exists = prev.selectedServiceIds.includes(id);
      if (exists) {
        return { ...prev, selectedServiceIds: prev.selectedServiceIds.filter(sid => sid !== id) };
      }
      return { ...prev, selectedServiceIds: [...prev.selectedServiceIds, id] };
    });
  };

  const nextStep = () => {
    if (booking.step === 'form') {
        if (!booking.clientInfo.fullName || !booking.clientInfo.phone) {
            alert('المرجو إدخال الاسم ورقم الهاتف');
            return;
        }
        if (!booking.clientInfo.date || !booking.clientInfo.time) {
            alert('المرجو اختيار تاريخ وتوقيت الموعد');
            return;
        }
        setBooking(prev => ({ ...prev, step: 'services' }));
    } else if (booking.step === 'services') {
        if (booking.selectedServiceIds.length === 0) {
            alert('المرجو اختيار خدمة واحدة على الأقل');
            return;
        }
        setBooking(prev => ({ ...prev, step: 'summary' }));
    }
  };

  const prevStep = () => {
    if (booking.step === 'services') setBooking(prev => ({ ...prev, step: 'form' }));
    if (booking.step === 'summary') setBooking(prev => ({ ...prev, step: 'services' }));
  };

  const totalAmount = booking.selectedServiceIds.reduce((sum, id) => {
    const service = SERVICES.find(s => s.id === id);
    return sum + (service ? service.price : 0);
  }, 0);

  const confirmBooking = () => {
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      const newAppointment: Appointment = {
        id: Date.now().toString(),
        clientName: booking.clientInfo.fullName,
        phone: booking.clientInfo.phone,
        services: SERVICES.filter(s => booking.selectedServiceIds.includes(s.id)),
        date: booking.clientInfo.date,
        time: booking.clientInfo.time,
        totalPrice: totalAmount,
        notes: booking.clientInfo.notes
      };
      
      onConfirm(newAppointment);
      setBooking(prev => ({ ...prev, step: 'confirmed' }));
      setIsSubmitting(false);
    }, 2000);
  };

  const selectedServicesList = SERVICES.filter(s => booking.selectedServiceIds.includes(s.id));

  // Generate time slots (10:00 to 20:00 in 15 min increments)
  const generateTimeSlots = () => {
    const slots = [];
    for (let i = 10; i < 20; i++) {
      slots.push(`${i}:00`);
      slots.push(`${i}:15`);
      slots.push(`${i}:30`);
      slots.push(`${i}:45`);
    }
    slots.push('20:00');
    return slots;
  };
  const timeSlots = generateTimeSlots();

  // Helper for today's date min attribute
  const getTodayString = () => {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  if (!isOpen) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-primary/95 backdrop-blur-md p-4 md:p-8 overflow-y-auto"
    >
      <div className="w-full max-w-5xl min-h-[80vh] bg-[#1f1e1c] border border-white/10 rounded-3xl shadow-2xl overflow-hidden relative flex flex-col">
        
        {/* Header */}
        <div className="p-6 md:p-8 border-b border-white/5 flex justify-between items-center bg-gradient-to-r from-[#1f1e1c] to-[#2b2a28]">
          <button onClick={onClose} className="text-gray-400 hover:text-accent transition-colors">
            <X size={24} />
          </button>
          <div className="text-right">
            <h2 className="text-2xl md:text-3xl font-serif text-accent font-bold">حجز موعد</h2>
            <p className="text-xs text-gray-400 font-sans tracking-wider mt-1">RE-BEAUTY CENTER</p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-1 bg-gray-800">
          <motion.div 
            className="h-full bg-accent shadow-[0_0_10px_#dab66f]"
            initial={{ width: '0%' }}
            animate={{ 
              width: booking.step === 'form' ? '33%' : booking.step === 'services' ? '66%' : '100%' 
            }}
            transition={{ duration: 0.5 }}
          />
        </div>

        {/* Content Area */}
        <div className="flex-1 p-6 md:p-10 relative overflow-y-auto custom-scrollbar">
          <AnimatePresence mode="wait">
            
            {/* STEP 1: Client Form */}
            {booking.step === 'form' && (
              <motion.div
                key="form"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                className="max-w-2xl mx-auto rtl"
              >
                <div className="text-center mb-10">
                  <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4 border border-accent/30">
                    <User className="text-accent" size={32} />
                  </div>
                  <h3 className="text-xl text-white mb-2">معلومات الحجز</h3>
                  <p className="text-gray-400 text-sm">المرجو ملء بياناتك واختيار الموعد المناسب</p>
                </div>

                <div className="space-y-6 text-right" dir="rtl">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="group">
                      <label className="block text-accent text-sm mb-2 font-bold">الاسم الكامل</label>
                      <input
                        type="text"
                        name="fullName"
                        value={booking.clientInfo.fullName}
                        onChange={handleInfoChange}
                        placeholder="أدخلي اسمك الكامل"
                        className="w-full bg-[#2b2a28] border border-gray-700 rounded-lg px-4 py-4 text-white focus:border-accent focus:ring-1 focus:ring-accent outline-none transition-all text-right placeholder-gray-600"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-accent text-sm mb-2 font-bold">رقم الهاتف</label>
                      <input
                        type="tel"
                        name="phone"
                        value={booking.clientInfo.phone}
                        onChange={handleInfoChange}
                        placeholder="0600000000"
                        className="w-full bg-[#2b2a28] border border-gray-700 rounded-lg px-4 py-4 text-white focus:border-accent focus:ring-1 focus:ring-accent outline-none transition-all text-right placeholder-gray-600"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-accent text-sm mb-2 font-bold">تاريخ الموعد</label>
                      <div className="relative">
                        <input
                          type="date"
                          name="date"
                          min={getTodayString()}
                          value={booking.clientInfo.date}
                          onChange={handleInfoChange}
                          className="w-full bg-[#2b2a28] border border-gray-700 rounded-lg px-4 py-4 text-white focus:border-accent focus:ring-1 focus:ring-accent outline-none transition-all text-right placeholder-gray-600 [color-scheme:dark]"
                        />
                        <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" size={20} />
                      </div>
                    </div>

                    <div>
                      <label className="block text-accent text-sm mb-2 font-bold">توقيت الموعد</label>
                      <div className="relative">
                        <select
                          name="time"
                          value={booking.clientInfo.time}
                          onChange={handleInfoChange}
                          className="w-full bg-[#2b2a28] border border-gray-700 rounded-lg px-4 py-4 text-white focus:border-accent focus:ring-1 focus:ring-accent outline-none transition-all text-right appearance-none cursor-pointer"
                        >
                          {timeSlots.map((t) => (
                            <option key={t} value={t}>{t}</option>
                          ))}
                        </select>
                        <Clock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" size={20} />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-gray-400 text-sm mb-2">البريد الإلكتروني (اختياري)</label>
                    <input
                      type="email"
                      name="email"
                      value={booking.clientInfo.email}
                      onChange={handleInfoChange}
                      placeholder="name@example.com"
                      className="w-full bg-[#2b2a28] border border-gray-700 rounded-lg px-4 py-4 text-white focus:border-accent focus:ring-1 focus:ring-accent outline-none transition-all text-right placeholder-gray-600"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-400 text-sm mb-2">ملاحظة إضافية (اختياري)</label>
                    <textarea
                      name="notes"
                      value={booking.clientInfo.notes}
                      onChange={handleInfoChange}
                      rows={3}
                      placeholder="أي تفضيلات خاصة؟"
                      className="w-full bg-[#2b2a28] border border-gray-700 rounded-lg px-4 py-4 text-white focus:border-accent focus:ring-1 focus:ring-accent outline-none transition-all text-right placeholder-gray-600 resize-none"
                    />
                  </div>
                </div>
              </motion.div>
            )}

            {/* STEP 2: Services Selection */}
            {booking.step === 'services' && (
              <motion.div
                key="services"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                className="h-full"
              >
                 <div className="text-center mb-8">
                  <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4 border border-accent/30">
                    <Sparkles className="text-accent" size={32} />
                  </div>
                  <h3 className="text-xl text-white mb-2">اختيار الخدمات</h3>
                  <p className="text-gray-400 text-sm">اختاري الخدمات التي ترغبين بها</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pb-20">
                  {SERVICES.map((service) => (
                    <ServiceCard
                      key={service.id}
                      service={service}
                      isSelected={booking.selectedServiceIds.includes(service.id)}
                      onToggle={toggleService}
                    />
                  ))}
                </div>
              </motion.div>
            )}

            {/* STEP 3: Summary */}
            {booking.step === 'summary' && (
              <motion.div
                key="summary"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="max-w-2xl mx-auto"
              >
                <div className="text-center mb-8">
                  <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4 border border-accent/30">
                    <ShoppingBag className="text-accent" size={32} />
                  </div>
                  <h3 className="text-xl text-white mb-2">ملخص الحجز</h3>
                  <p className="text-gray-400 text-sm">المرجو تأكيد تفاصيل موعدك</p>
                </div>

                <div className="bg-[#2b2a28] rounded-2xl p-6 md:p-8 border border-gray-700 relative overflow-hidden">
                   {/* Decorative Top Border */}
                   <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-accent to-transparent opacity-50"></div>

                   <div className="space-y-6" dir="rtl">
                      <div className="border-b border-gray-700 pb-4">
                        <h4 className="text-accent font-bold mb-2 text-lg">بيانات الزبونة والموعد</h4>
                        <p className="text-white flex justify-between"><span className="text-gray-400">الاسم:</span> {booking.clientInfo.fullName}</p>
                        <p className="text-white flex justify-between"><span className="text-gray-400">الهاتف:</span> {booking.clientInfo.phone}</p>
                        <p className="text-white flex justify-between"><span className="text-gray-400">التاريخ:</span> {booking.clientInfo.date}</p>
                        <p className="text-white flex justify-between"><span className="text-gray-400">الوقت:</span> {booking.clientInfo.time}</p>
                        {booking.clientInfo.notes && (
                             <p className="text-white mt-2 text-sm bg-[#1f1e1c] p-3 rounded border border-gray-800"><span className="text-accent block mb-1">ملاحظة:</span> {booking.clientInfo.notes}</p>
                        )}
                      </div>

                      <div>
                        <h4 className="text-accent font-bold mb-3 text-lg">الخدمات المختارة</h4>
                        <ul className="space-y-3">
                          {selectedServicesList.map(s => (
                            <li key={s.id} className="flex justify-between items-center text-white text-sm md:text-base">
                                <span>{s.titleAr} <span className="text-xs text-gray-500 mx-1">/ {s.titleEn}</span></span>
                                <span className="font-mono text-accent-light">{s.price} د.م</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="border-t border-dashed border-gray-600 pt-4 mt-4 flex justify-between items-center">
                        <span className="text-xl font-bold text-white">المجموع الكلي</span>
                        <span className="text-2xl font-bold text-accent">{totalAmount} د.م</span>
                      </div>
                   </div>
                </div>
              </motion.div>
            )}

            {/* STEP 4: Confirmed */}
            {booking.step === 'confirmed' && (
              <motion.div
                key="confirmed"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center h-full text-center py-10"
              >
                <div className="w-24 h-24 bg-green-500/20 rounded-full flex items-center justify-center mb-6 text-green-400 border border-green-500/50">
                  <CalendarCheck size={48} />
                </div>
                <h3 className="text-3xl font-serif text-accent mb-4">تم تأكيد الحجز بنجاح!</h3>
                <p className="text-gray-300 mb-8 max-w-md leading-relaxed">
                  شكراً لك يا {booking.clientInfo.fullName}.<br/>
                  تم حجز موعدك يوم {booking.clientInfo.date} الساعة {booking.clientInfo.time}.<br/>
                  سنتصل بك قريباً على الرقم {booking.clientInfo.phone} للتذكير.
                </p>
                <button 
                  onClick={onClose}
                  className="bg-transparent border border-accent text-accent px-8 py-3 rounded-full hover:bg-accent hover:text-primary transition-all duration-300"
                >
                  العودة للرئيسية
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer Actions */}
        {booking.step !== 'confirmed' && (
            <div className="p-6 border-t border-white/10 bg-[#1f1e1c] flex justify-between items-center">
            {booking.step === 'form' ? (
                <div /> // Spacer
            ) : (
                <button
                onClick={prevStep}
                className="flex items-center text-gray-400 hover:text-white transition-colors px-4 py-2"
                >
                <ArrowRight size={18} className="ml-2" />
                <span>رجوع</span>
                </button>
            )}

            <button
                onClick={booking.step === 'summary' ? confirmBooking : nextStep}
                disabled={isSubmitting}
                className={`
                    gold-shine bg-accent text-primary px-8 py-3 rounded-full font-bold text-lg shadow-lg
                    flex items-center gap-2 hover:shadow-[0_0_20px_rgba(218,182,111,0.4)]
                    transform transition-transform hover:-translate-y-1 active:translate-y-0 disabled:opacity-70 disabled:cursor-not-allowed
                `}
            >
                {isSubmitting ? (
                    <span className="animate-pulse">جاري الحجز...</span>
                ) : (
                    <>
                    <span>{booking.step === 'summary' ? 'تأكيد الحجز' : 'متابعة'}</span>
                    {booking.step !== 'summary' && <ArrowLeft size={18} />}
                    </>
                )}
            </button>
            </div>
        )}
      </div>
    </motion.div>
  );
};

export default BookingFlow;