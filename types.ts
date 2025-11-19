export interface Service {
  id: string;
  titleEn: string;
  titleAr: string;
  price: number;
  imageUrl: string;
}

export interface ClientInfo {
  fullName: string;
  phone: string;
  email: string;
  notes: string;
  date: string;
  time: string;
}

export interface Appointment {
  id: string;
  clientName: string;
  phone: string;
  services: Service[];
  date: string; // YYYY-MM-DD
  time: string; // HH:mm
  notes?: string;
  totalPrice: number;
}

export interface BookingState {
  step: 'landing' | 'form' | 'services' | 'summary' | 'confirmed';
  clientInfo: ClientInfo;
  selectedServiceIds: string[];
}

// Helper to get local date string YYYY-MM-DD
const getTodayString = () => {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const day = String(today.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

export const INITIAL_CLIENT_INFO: ClientInfo = {
  fullName: '',
  phone: '',
  email: '',
  notes: '',
  date: getTodayString(),
  time: '10:00'
};
