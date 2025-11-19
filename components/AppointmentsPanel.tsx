import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { X, Calendar as CalendarIcon, Clock, User, FileText } from 'lucide-react';
import { Appointment } from '../types';

interface AppointmentsPanelProps {
  isOpen: boolean;
  onClose: () => void;
  appointments: Appointment[];
}

const AppointmentsPanel: React.FC<AppointmentsPanelProps> = ({ isOpen, onClose, appointments }) => {
  const [selectedDate, setSelectedDate] = useState<string>(new Date().toISOString().split('T')[0]);

  if (!isOpen) return null;

  // Filter appointments for the selected date and sort by time
  const dailyAppointments = appointments
    .filter(appt => appt.date === selectedDate)
    .sort((a, b) => a.time.localeCompare(b.time));

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-[#1f1e1c] w-full max-w-4xl max-h-[90vh] rounded-2xl border border-accent/30 shadow-2xl overflow-hidden flex flex-col"
      >
        {/* Header */}
        <div className="p-6 border-b border-white/10 bg-gradient-to-r from-[#2b2a28] to-[#1f1e1c] flex justify-between items-center">
          <button onClick={onClose} className="text-gray-400 hover:text-accent transition-colors">
            <X size={24} />
          </button>
          <div className="text-right">
            <h2 className="text-2xl font-serif text-accent font-bold">جدول المواعيد</h2>
            <p className="text-xs text-gray-400 mt-1">استعراض الحجوزات اليومية</p>
          </div>
        </div>

        {/* Date Picker Toolbar */}
        <div className="p-4 bg-[#2b2a28] border-b border-white/5 flex justify-end items-center gap-4">
          <div className="flex items-center gap-2 bg-[#1f1e1c] px-4 py-2 rounded-lg border border-gray-700">
             <input 
               type="date" 
               value={selectedDate}
               onChange={(e) => setSelectedDate(e.target.value)}
               className="bg-transparent text-white outline-none font-sans [color-scheme:dark]"
             />
             <CalendarIcon size={20} className="text-accent" />
          </div>
          <span className="text-gray-300 font-bold">
             : اختر التاريخ
          </span>
        </div>

        {/* Appointments List */}
        <div className="flex-1 overflow-y-auto p-6 custom-scrollbar bg-[#1f1e1c]">
          {dailyAppointments.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-gray-500">
              <CalendarIcon size={48} className="mb-4 opacity-20" />
              <p>لا توجد مواعيد لهذا اليوم</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4">
              {dailyAppointments.map((appt, index) => (
                <motion.div
                  key={appt.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-[#2b2a28] rounded-xl p-5 border border-white/5 hover:border-accent/50 transition-all group relative overflow-hidden"
                >
                  {/* Gold accent line on the right */}
                  <div className="absolute right-0 top-0 bottom-0 w-1 bg-accent/50 group-hover:bg-accent transition-colors"></div>

                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4" dir="rtl">
                    
                    {/* Time & Client */}
                    <div className="flex items-center gap-4 w-full md:w-1/3">
                      <div className="bg-[#1f1e1c] p-3 rounded-lg border border-white/10 text-center min-w-[80px]">
                        <Clock size={18} className="mx-auto mb-1 text-accent" />
                        <span className="font-bold text-white font-mono text-lg">{appt.time}</span>
                      </div>
                      <div>
                        <h3 className="text-white font-bold text-lg flex items-center gap-2">
                          <User size={16} className="text-gray-400" />
                          {appt.clientName}
                        </h3>
                        <p className="text-gray-500 text-sm mt-1 font-mono ltr">{appt.phone}</p>
                      </div>
                    </div>

                    {/* Services */}
                    <div className="w-full md:w-1/3">
                      <div className="flex flex-wrap gap-2">
                        {appt.services.map(s => (
                          <span key={s.id} className="text-xs bg-accent/10 text-accent-light px-2 py-1 rounded border border-accent/20">
                            {s.titleAr}
                          </span>
                        ))}
                      </div>
                      {appt.notes && (
                        <p className="text-xs text-gray-400 mt-2 flex items-center gap-1">
                          <FileText size={12} />
                          {appt.notes}
                        </p>
                      )}
                    </div>

                    {/* Price */}
                    <div className="w-full md:w-auto text-left pl-4 flex items-center justify-end">
                       <span className="text-2xl font-bold text-accent flex items-center gap-1">
                          {appt.totalPrice} <span className="text-sm text-gray-500">د.م</span>
                       </span>
                    </div>

                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>

      </motion.div>
    </motion.div>
  );
};

export default AppointmentsPanel;