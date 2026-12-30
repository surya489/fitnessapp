import { Service, Trainer } from '@/types';

export const services: Service[] = [
  {
    id: 'pulse-yoga',
    name: 'Pulse Yoga Studio',
    category: 'Yoga',
    location: 'Downtown',
    distance: '0.8 km',
    rating: 4.9,
    reviews: 128,
    price: 24,
    featured: true,
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 'core-club',
    name: 'Core Training Club',
    category: 'Gym',
    location: 'West Side',
    distance: '1.2 km',
    rating: 4.8,
    reviews: 96,
    price: 18,
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 'fight-form',
    name: 'Fight Form Boxing',
    category: 'Boxing',
    location: 'Old Town',
    distance: '2.1 km',
    rating: 4.7,
    reviews: 74,
    price: 22,
    image: 'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 'reform-pilates',
    name: 'Reform Pilates',
    category: 'Pilates',
    location: 'Riverside',
    distance: '1.7 km',
    rating: 4.9,
    reviews: 112,
    price: 28,
    image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=900&q=85',
  },
];

export const trainers: Trainer[] = [
  {
    id: 'maya',
    name: 'Maya Chen',
    specialty: 'Yoga & Mobility',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?auto=format&fit=crop&w=500&q=85',
  },
  {
    id: 'leo',
    name: 'Leo Martin',
    specialty: 'Strength Coach',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1567013127542-490d757e6349?auto=format&fit=crop&w=500&q=85',
  },
  {
    id: 'ava',
    name: 'Ava Rivera',
    specialty: 'Boxing',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1609899537878-88d5ba429bdb?auto=format&fit=crop&w=500&q=85',
  },
];
