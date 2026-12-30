import { Service, Trainer } from '@/types';

export const services: Service[] = [
  {
    id: 'pulse-yoga',
    name: 'Pulse Yoga Studio',
    category: 'Yoga',
    location: 'R.S. Puram, Coimbatore',
    distance: '0.8 km',
    rating: 4.9,
    reviews: 128,
    price: 24,
    featured: true,
    image: require('../../assets/app/yoga.jpg'),
  },
  {
    id: 'core-club',
    name: 'Core Training Club',
    category: 'Gym',
    location: 'Saibaba Colony, Coimbatore',
    distance: '1.2 km',
    rating: 4.8,
    reviews: 96,
    price: 18,
    image: require('../../assets/app/gym.jpg'),
  },
  {
    id: 'fight-form',
    name: 'Fight Form Boxing',
    category: 'Boxing',
    location: 'Gandhipuram, Coimbatore',
    distance: '2.1 km',
    rating: 4.7,
    reviews: 74,
    price: 22,
    image: require('../../assets/app/boxing.jpg'),
  },
  {
    id: 'reform-pilates',
    name: 'Reform Pilates',
    category: 'Pilates',
    location: 'Peelamedu, Coimbatore',
    distance: '1.7 km',
    rating: 4.9,
    reviews: 112,
    price: 28,
    image: require('../../assets/app/zumba.jpg'),
  },
];

export const trainers: Trainer[] = [
  {
    id: 'maya',
    name: 'Lakshmi',
    specialty: 'Yoga & Mobility',
    rating: 4.9,
    image: require('../../assets/app/lakshmi.jpg'),
  },
  {
    id: 'leo',
    name: 'Ram',
    specialty: 'Strength Coach',
    rating: 4.8,
    image: require('../../assets/app/ram.jpg'),
  },
  {
    id: 'ava',
    name: 'Saira',
    specialty: 'Boxing',
    rating: 4.9,
    image: require('../../assets/app/saira.jpg'),
  },
];
