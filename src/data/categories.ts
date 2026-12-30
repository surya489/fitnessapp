import { Category } from '@/types';

export const categories: Category[] = [
  { id: 'fitness', name: 'Fitness', icon: 'F', color: '#FFF4EB', image: require('../../assets/categories/fitness.png') },
  { id: 'healthcare', name: 'Healthcare', icon: 'H', color: '#EDF4FF', image: require('../../assets/categories/healthcare.png') },
  { id: 'education', name: 'Education', icon: 'E', color: '#FFF0F0', image: require('../../assets/categories/education.png') },
  { id: 'sports', name: 'Sports', icon: 'S', color: '#EAF8EF', image: require('../../assets/categories/sports.png') },
  { id: 'shop', name: 'Shop - B2B', icon: 'B', color: '#FFF4E6', image: require('../../assets/categories/shop.png') },
];
