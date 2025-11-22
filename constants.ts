import { ServiceCategory, Cleaner } from './types';

export const SERVICES: ServiceCategory[] = [
  {
    id: 'standard',
    name: 'Standard Clean',
    icon: 'fa-broom',
    image: 'https://picsum.photos/400/300?random=1',
    description: 'General dusting, vacuuming, and mopping for all rooms.',
    basePrice: 50,
  },
  {
    id: 'deep',
    name: 'Deep Clean',
    icon: 'fa-hands-bubbles',
    image: 'https://picsum.photos/400/300?random=2',
    description: 'Intensive cleaning including inside appliances and baseboards.',
    basePrice: 120,
  },
  {
    id: 'laundry',
    name: 'Laundry & Ironing',
    icon: 'fa-shirt',
    image: 'https://picsum.photos/400/300?random=3',
    description: 'Washing, drying, folding, and ironing of clothes.',
    basePrice: 40,
  },
  {
    id: 'dishes',
    name: 'Dishes & Kitchen',
    icon: 'fa-sink',
    image: 'https://picsum.photos/400/300?random=4',
    description: 'Washing dishes and sanitizing kitchen surfaces.',
    basePrice: 35,
  },
  {
    id: 'maid',
    name: 'Maid for a Day',
    icon: 'fa-user-tie',
    image: 'https://picsum.photos/400/300?random=5',
    description: 'Hire a professional helper for 8 hours.',
    basePrice: 200,
  }
];

export const MOCK_CLEANERS: Cleaner[] = [
  {
    id: 'c1',
    name: 'Alice Johnson',
    rating: 4.9,
    jobsCompleted: 142,
    image: 'https://picsum.photos/100/100?random=10',
    hourlyRate: 25,
    isSubscribed: false
  },
  {
    id: 'c2',
    name: 'Robert Smith',
    rating: 4.8,
    jobsCompleted: 89,
    image: 'https://picsum.photos/100/100?random=11',
    hourlyRate: 22,
    isSubscribed: true // Example of a subscribed cleaner
  },
  {
    id: 'c3',
    name: 'Maria Garcia',
    rating: 5.0,
    jobsCompleted: 310,
    image: 'https://picsum.photos/100/100?random=12',
    hourlyRate: 30,
    isSubscribed: false
  }
];