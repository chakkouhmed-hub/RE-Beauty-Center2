import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Scissors, Star, Clock, MapPin, Menu, X } from 'lucide-react';
import { HERO_IMAGE, SERVICES } from './constants';
import { Appointment, Service } from './types';
import BookingFlow from './components/BookingFlow';
import WhatsAppButton from './components/WhatsAppButton';
import ServicesPage from './components/ServicesPage';
import ContactPage from './components/ContactPage';
import AppointmentsPanel from './components/AppointmentsPanel';

type ViewState = 'home' | 'services' | 'contact';

// Helper to generate mock appointments for demonstration
const generateMockAppointments = (date: string): Appointment[] => {
  const count = date.endsWith('5') || date.endsWith('0') ? 2 : 4;
  const appointments: Appointment[] = [];
  
  const names = ["سارة محمد", "هدى العلي", "نورة كمال", "فاطمة الزهراء", "ياسمين ت"];
  const times = ["10:00", "11:30", "14:00", "16:30", "18:00"];
  
  for (let i = 0; i < count; i++) {
    const numServices = Math.floor(Math.random() * 2) + 1;
    const selectedServices: Service[] = [];
    let total = 0;
    
    for (let j = 0; j < numServices; j++) {
      const randomService = SERVICES[Math.floor(Math.random() * SERVICES.length)];
      if (!selectedServices.find(s => s.id === randomService.id)) {
        selectedServices.push(randomService);
        total += randomService.price;
      }
    }

    if (selectedServices.length === 0) {
        const fallback = SERVICES[0];
        selectedServices.push(fallback);
        total += fallback.price;
    }

    appointments.push({
      id: `appt-${date}-${i}`,
      clientName: names[i % names.length],
      phone: "0600000000",
      services: selectedServices,
      date: date,
      time: times[i % times.length],
      totalPrice: total,
      notes: i % 2 === 0 ? "بشرة حساسة" : undefined
    });
  }
  
  return appointments.sort((a, b) => a.time.localeCompare(b.time));
};

const App: React.FC = () => {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isAppointmentsOpen, setIsAppointmentsOpen] = useState(false);
  const [currentView, setCurrentView] = useState<ViewState>('home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [appointments, setAppointments] = useState<Appointment[]>([]);

  // Scroll to top on view change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setIsMobileMenuOpen(false);
  }, [currentView]);

  // Initialize with mock appointments for today
  useEffect(() => {
    const today = new Date().toISOString().split('T')[0];
    const initialAppointments = generateMockAppointments(today);
    setAppointments(initialAppointments);
  }, []);

  const handleNewAppointment = (newAppointment: Appointment) => {
    setAppointments(prev => [...prev, newAppointment]);
  };

  const navItems = [
    { id: 'home', label: 'الرئيسية' },
    { id: 'services', label: 'خدماتنا' },
    { id: 'contact', label: 'اتصل بنا' },
  ];

  return (
    <div className="min-h-screen bg-primary text-white relative font-sans selection:bg-accent selection:text-primary">
      
      {/* Navigation Bar (Fixed/Overlay) */}
      <nav className="absolute top-0 left-0 right-0 z-40 p-6 w-full">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div 
            className="text-2xl font-serif font-bold text-accent tracking-wider cursor-pointer z-50"
            onClick={() => setCurrentView('home')}
          >
            RE-Beauty
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex gap-12">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setCurrentView(item.id as ViewState)}
                className={`
                  text-base uppercase tracking-widest transition-all duration-300 relative group py-2
                  ${currentView === item.id ? 'text-accent font-bold' : 'text-accent/80 hover:text-accent'}
                `}
              >
                {item.label}
                <span className={`absolute bottom-0 left-0 h-0.5 bg-accent transition-all duration-300 ${currentView === item.id ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
              </button>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-accent z-50"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 bg-[#1f1e1c] z-30 flex flex-col items-center justify-center space-y-8 md:hidden"
          >
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setCurrentView(item.id as ViewState)}
                className={`text-2xl font-serif ${currentView === item.id ? 'text-accent' : 'text-white'}`}
              >
                {item.label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {currentView === 'home' && (
          <motion.div
            key="home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Hero Section */}
            <header className="relative h-screen w-full overflow-hidden flex items-center justify-center">
              {/* Background Image with Parallax Effect */}
              <div className="absolute inset-0 z-0">
                <img 
                  src={HERO_IMAGE} 
                  alt="Luxury Salon" 
                  className="w-full h-full object-cover opacity-70 scale-105 animate-[pulse_10s_ease-in-out_infinite_alternate]"
                />
                {/* Dark Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-primary"></div>
                
                {/* Texture Overlay */}
                <div className="absolute inset-0 opacity-[0.03] bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>
              </div>

              {/* Hero Content */}
              <div className="relative z-10 text-center px-4 max-w-4xl mx-auto flex flex-col items-center">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1, ease: "easeOut" }}
                >
                  <p className="text-accent uppercase tracking-[0.3em] text-sm md:text-base mb-4 font-semibold">
                    Welcome to Elegance
                  </p>
                  <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-white mb-4 text-shadow-gold leading-tight">
                    RE-Beauty <br/> <span className="text-stroke-gold text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">Center</span>
                  </h1>
                  <div className="w-24 h-1 bg-accent mx-auto mb-6 rounded-full shadow-[0_0_15px_#dab66f]"></div>
                  <p className="text-xl md:text-2xl font-light text-gray-200 italic font-serif mb-10">
                    Your Beauty • Our Passion
                  </p>
                </motion.div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-6 items-center">
                  <motion.button
                    onClick={() => setIsAppointmentsOpen(true)}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ delay: 0.6, duration: 0.3 }}
                    className="bg-transparent text-accent font-bold text-lg md:text-xl px-10 py-4 border border-accent hover:bg-accent hover:text-primary transition-all duration-300 uppercase tracking-widest shadow-[0_0_20px_rgba(218,182,111,0.1)]"
                  >
                    مواعيد اليوم
                  </motion.button>

                  <motion.button
                    onClick={() => setIsBookingOpen(true)}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ delay: 0.5, duration: 0.3 }}
                    className="gold-shine bg-accent text-primary font-bold text-lg md:text-xl px-10 py-4 border border-accent hover:bg-transparent hover:text-accent transition-all duration-300 uppercase tracking-widest shadow-[0_0_20px_rgba(218,182,111,0.3)]"
                  >
                    احجز موعد جديد
                  </motion.button>
                </div>
              </div>

              {/* Scroll Indicator */}
              <motion.div 
                className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50"
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
              >
                <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-1">
                  <div className="w-1 h-2 bg-accent rounded-full"></div>
                </div>
              </motion.div>
            </header>

            {/* Features Strip */}
            <section className="bg-[#1f1e1c] py-12 border-b border-white/5 relative z-10">
              <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                <div className="flex flex-col items-center group cursor-default">
                  <div className="w-16 h-16 rounded-full bg-[#2b2a28] flex items-center justify-center text-accent mb-4 border border-white/5 group-hover:border-accent/50 transition-colors">
                    <Scissors size={28} />
                  </div>
                  <h3 className="text-lg font-serif text-white mb-2">Expert Stylists</h3>
                  <p className="text-gray-500 text-sm px-8">Professional care for your unique beauty needs.</p>
                </div>
                <div className="flex flex-col items-center group cursor-default">
                  <div className="w-16 h-16 rounded-full bg-[#2b2a28] flex items-center justify-center text-accent mb-4 border border-white/5 group-hover:border-accent/50 transition-colors">
                    <Star size={28} />
                  </div>
                  <h3 className="text-lg font-serif text-white mb-2">Luxury Products</h3>
                  <p className="text-gray-500 text-sm px-8">Only the finest brands for your skin and hair.</p>
                </div>
                <div className="flex flex-col items-center group cursor-default">
                  <div className="w-16 h-16 rounded-full bg-[#2b2a28] flex items-center justify-center text-accent mb-4 border border-white/5 group-hover:border-accent/50 transition-colors">
                    <Clock size={28} />
                  </div>
                  <h3 className="text-lg font-serif text-white mb-2">Relaxing Atmosphere</h3>
                  <p className="text-gray-500 text-sm px-8">An oasis of calm in the middle of the city.</p>
                </div>
              </div>
            </section>
          </motion.div>
        )}

        {currentView === 'services' && (
           <ServicesPage key="services" />
        )}

        {currentView === 'contact' && (
           <ContactPage key="contact" />
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer className="bg-primary-dark py-12 border-t border-white/5 mt-auto">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <h2 className="text-2xl font-serif font-bold text-accent">RE-Beauty Center</h2>
            <p className="text-gray-500 text-sm mt-2">Luxury Beauty Services in Morocco</p>
          </div>
          
          <div className="flex items-center gap-2 text-gray-400 text-sm">
             <MapPin size={16} className="text-accent" />
             <span>حي ودادية الوفاق، زاكورة</span>
          </div>

          <div className="text-gray-600 text-sm">
            &copy; {new Date().getFullYear()} RE-Beauty Center. All rights reserved.
          </div>
        </div>
      </footer>

      {/* Modals & Overlays */}
      <BookingFlow 
        isOpen={isBookingOpen} 
        onClose={() => setIsBookingOpen(false)} 
        onConfirm={handleNewAppointment}
      />
      <AppointmentsPanel 
        isOpen={isAppointmentsOpen} 
        onClose={() => setIsAppointmentsOpen(false)} 
        appointments={appointments}
      />
      
      {/* Floating WhatsApp */}
      <WhatsAppButton />

    </div>
  );
};

export default App;