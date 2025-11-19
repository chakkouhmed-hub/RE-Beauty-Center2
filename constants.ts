import { Service } from './types';

export const BRAND_COLORS = {
  primary: '#2b2a28',
  accent: '#dab66f',
};

export const SERVICES: Service[] = [
  {
    id: '1',
    titleEn: 'Hairstyle',
    titleAr: 'بروشينغ',
    price: 150,
    // High quality salon hair image
    imageUrl: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    id: '2',
    titleEn: 'Manicure',
    titleAr: 'مانيكير',
    price: 120,
    // Nail art image
    imageUrl: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    id: '3',
    titleEn: 'Pedicure',
    titleAr: 'بيديكير',
    price: 130,
    // Pedicure/Spa image
    imageUrl: 'https://images.unsplash.com/photo-1519415387722-a1c3bbef716c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    id: '4',
    titleEn: 'Makeup',
    titleAr: 'ميكياج',
    price: 250,
    // Professional makeup image
    imageUrl: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    id: '5',
    titleEn: 'Hair Treatment',
    titleAr: 'علاج شعر',
    price: 200,
    // Hair care product/treatment
    imageUrl: 'https://images.unsplash.com/photo-1522337660859-02fbefca4702?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    id: '6',
    titleEn: 'Facial / Skin-care',
    titleAr: 'عناية الوجه',
    price: 180,
    // Facial mask/spa image
    imageUrl: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  }
];

// Background for Hero
export const HERO_IMAGE = 'https://images.unsplash.com/photo-1600948836101-f9ffda59d250?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80';
