import type { ComponentProps } from 'react';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export type ExploreCategory = {
  id: string;
  title: string;
  icon: ComponentProps<typeof MaterialCommunityIcons>['name'];
};

export type ExploreBanner = {
  id: string;
  title: string;
  image: string;
};

export type TopService = {
  id: string;
  title: string;
  image: string;
};

export type MarketplaceListing = {
  id: string;
  name: string;
  description: string;
  location: string;
  rating: number;
  price: number;
  priceUnit: string;
  image: string;
};

export const exploreCategories: ExploreCategory[] = [
  { id: 'fitness', title: 'Fitness', icon: 'dumbbell' },
  { id: 'healthcare', title: 'Healthcare', icon: 'stethoscope' },
  { id: 'education', title: 'Education', icon: 'school' },
  { id: 'sports', title: 'Sports', icon: 'basketball' },
  { id: 'shop', title: 'Shop - B2B', icon: 'shopping' },
];

export const exploreBanners: ExploreBanner[] = [
  {
    id: 'all-levels',
    title: 'PLANS FOR EVERY FITNESS LEVEL',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'find-your-flow',
    title: 'FIND YOUR FLOW, FIND YOUR STRONG',
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'train-together',
    title: 'MAKE YOUR NEXT MOVE COUNT',
    image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1200&q=85',
  },
];

export const topServices: TopService[] = [
  {
    id: 'gym',
    title: 'Gym / Fitness Centre',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=800&q=85',
  },
  {
    id: 'yoga',
    title: 'Yoga',
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=800&q=85',
  },
  {
    id: 'zumba',
    title: 'Zumba',
    image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=800&q=85',
  },
  {
    id: 'crossfit',
    title: 'CrossFit',
    image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=800&q=85',
  },
  {
    id: 'pilates',
    title: 'Pilates',
    image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1000&q=85',
  },
];

export const worldwideFitness: (TopService & { serviceId: string })[] = [
  {
    id: 'world-gym',
    title: 'Gym / Fitness Centre',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1000&q=85',
    serviceId: 'core-club',
  },
  {
    id: 'world-yoga',
    title: 'Yoga Studio',
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=1000&q=85',
    serviceId: 'pulse-yoga',
  },
];

export const nearbyStudios: MarketplaceListing[] = [
  {
    id: 'core-club',
    name: 'Core Training Club',
    description: 'Strength, cardio & group classes',
    location: 'West Coimbatore',
    rating: 4.9,
    price: 399,
    priceUnit: 'session',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=800&q=85',
  },
  {
    id: 'pulse-yoga',
    name: 'Pulse Yoga Studio',
    description: 'Mindful movement for every body',
    location: 'R.S. Puram',
    rating: 4.8,
    price: 299,
    priceUnit: 'class',
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=800&q=85',
  },
  {
    id: 'fight-form',
    name: 'Fight Form Boxing',
    description: 'Boxing and conditioning studio',
    location: 'Race Course',
    rating: 4.7,
    price: 349,
    priceUnit: 'session',
    image: 'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?auto=format&fit=crop&w=800&q=85',
  },
];

export const doorstepTrainers: MarketplaceListing[] = [
  {
    id: 'trainer-maya',
    name: 'Maya Chen',
    description: 'Certified yoga & mobility coach',
    location: 'Saibaba Colony',
    rating: 4.9,
    price: 799,
    priceUnit: 'session',
    image: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?auto=format&fit=crop&w=800&q=85',
  },
  {
    id: 'trainer-leo',
    name: 'Leo Martin',
    description: 'Strength and conditioning coach',
    location: 'Peelamedu',
    rating: 4.8,
    price: 899,
    priceUnit: 'session',
    image: 'https://images.unsplash.com/photo-1567013127542-490d757e6349?auto=format&fit=crop&w=800&q=85',
  },
  {
    id: 'trainer-ava',
    name: 'Ava Rivera',
    description: 'Boxing coach, all levels welcome',
    location: 'Gandhipuram',
    rating: 4.9,
    price: 749,
    priceUnit: 'session',
    image: 'https://images.unsplash.com/photo-1609899537878-88d5ba429bdb?auto=format&fit=crop&w=800&q=85',
  },
];

export const yogaStudios: MarketplaceListing[] = [
  {
    id: 'yoga-lotus',
    name: 'Lotus House Yoga',
    description: 'A calm space to reset and recharge',
    location: 'R.S. Puram',
    rating: 4.9,
    price: 299,
    priceUnit: 'class',
    image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=800&q=85',
  },
  {
    id: 'yoga-breathe',
    name: 'Breathe Yoga Co.',
    description: 'Vinyasa, restorative & prenatal',
    location: 'Vadavalli',
    rating: 4.8,
    price: 349,
    priceUnit: 'class',
    image: 'https://images.unsplash.com/photo-1575052814086-f385e2e2ad1b?auto=format&fit=crop&w=800&q=85',
  },
  {
    id: 'yoga-still',
    name: 'Still Studio',
    description: 'Small-group classes, big calm',
    location: 'Race Course',
    rating: 4.7,
    price: 325,
    priceUnit: 'class',
    image: 'https://images.unsplash.com/photo-1599447421416-3414500d18a5?auto=format&fit=crop&w=800&q=85',
  },
];

export const onlineTrainers: MarketplaceListing[] = [
  {
    id: 'online-ravi',
    name: 'Ravi Narayan',
    description: 'Personal strength coach',
    location: 'Online',
    rating: 4.9,
    price: 599,
    priceUnit: 'session',
    image: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=800&q=85',
  },
  {
    id: 'online-nina',
    name: 'Nina Thomas',
    description: 'Pilates & mobility specialist',
    location: 'Online',
    rating: 4.8,
    price: 549,
    priceUnit: 'session',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=85',
  },
  {
    id: 'online-jay',
    name: 'Jay Walker',
    description: 'Run coaching, made personal',
    location: 'Online',
    rating: 4.8,
    price: 499,
    priceUnit: 'session',
    image: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=800&q=85',
  },
];
